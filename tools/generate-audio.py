#!/usr/bin/env python3
"""全絵本の読み上げ音声を Irodori-TTS v5 で一括生成し MP3 に変換するスクリプト。

使い方（Irodori-TTS の uv 環境から実行）:
  PYTHONPATH=/path/to/Irodori-TTS uv run --directory /path/to/Irodori-TTS --no-sync \
    python /path/to/ehon/tools/generate-audio.py \
    --device cpu

声は、リポジトリにある ももたろう の音声（NARRATOR_PAGES）を参照音声にして全絵本でそろえる。

オプション:
  --device cpu                  推論デバイス (mps / cuda / cpu)。CPU 版は `uv sync --extra cpu` で用意する
  --cpu-bf16                    CPU でモデル本体を bf16 で計算する（AMX / AVX512-BF16 対応 CPU で 2 倍ほど速い）
  --ref-dir /path/to/ref        かわりに、このフォルダの参照音声(ref_clip1〜3.wav)を使う（なければ作る）
  --only momotaro:03,tsuru:07   指定した絵本・ページのみ再生成
  --force                       既存 MP3 があっても上書き生成
  --seed 100                    シード値を上書き（聞き取りにくいページは --only と --force で別のシードを試す）
"""

from __future__ import annotations

import argparse
import json
import subprocess
import tempfile
import time
from pathlib import Path

from irodori_tts.inference_runtime import (
    InferenceRuntime,
    RuntimeKey,
    SamplingRequest,
    download_hf_checkpoint,
    save_wav,
)

REPO_ROOT = Path(__file__).resolve().parent.parent
SCRIPTS_PATH = REPO_ROOT / "tools" / "audio-scripts.json"
# 語り手の声の参照音声（約 30 秒。地の文・せりふ・おわりの語り）
NARRATOR_PAGES = [("momotaro", 2), ("momotaro", 8), ("momotaro", 13)]


def page_mp3(book_id: str, idx: int) -> Path:
    return REPO_ROOT / "books" / book_id / "audio" / f"page{idx:02d}.mp3"


def encode_mp3(wav_path: Path, mp3_path: Path) -> None:
    """48kHz WAV をラウドネス正規化しつつモノラル 96kbps MP3 に変換する。"""
    mp3_path.parent.mkdir(parents=True, exist_ok=True)
    cmd = [
        "ffmpeg",
        "-y",
        "-hide_banner",
        "-loglevel",
        "error",
        "-i",
        str(wav_path),
        "-af",
        "loudnorm=I=-16:TP=-1.5:LRA=11",
        "-ac",
        "1",
        "-ar",
        "48000",
        "-c:a",
        "libmp3lame",
        "-b:a",
        "96k",
        str(mp3_path),
    ]
    subprocess.run(cmd, check=True)


def enable_cpu_bf16() -> None:
    """拡散モデルの各ブロックだけを bf16 で計算させる（コーデックなどは fp32 のまま）。"""
    import torch
    from irodori_tts.model import DiffusionBlock

    forward = DiffusionBlock.forward

    def forward_bf16(self, *args, **kwargs):
        with torch.autocast("cpu", dtype=torch.bfloat16):
            out = forward(self, *args, **kwargs)
        return out.float() if torch.is_tensor(out) else out

    DiffusionBlock.forward = forward_bf16


def ensure_narrator_refs(runtime: InferenceRuntime, ref_dir: Path, cfg: dict) -> list[str]:
    """全絵本で一貫した語り手の声を使うための 3 クリップ参照音声（約 30 秒）を用意する。"""
    ref_dir.mkdir(parents=True, exist_ok=True)
    clip1 = ref_dir / "ref_clip1.wav"
    clip2 = ref_dir / "ref_clip2.wav"
    clip3 = ref_dir / "ref_clip3.wav"

    voice_caption = cfg["voice_caption"]
    style_caption = cfg["style_caption"]

    clip1_text = (
        "[warm, gentle narration]むかしむかし、あるところに、おじいさんと、"
        "おばあさんがいました。[brief pause]まいにち、なかよく、しあわせにくらしていました。"
    )
    if not clip1.exists():
        print("[ref] Generating ref_clip1.wav ...", flush=True)
        res1 = runtime.synthesize(
            SamplingRequest(
                text=clip1_text,
                voice_caption=voice_caption,
                style_caption=style_caption,
                seed=42,
                duration_scale=1.08,
            )
        )
        save_wav(str(clip1), res1.audio, res1.sample_rate)

    if not clip2.exists():
        print("[ref] Generating ref_clip2.wav ...", flush=True)
        text2 = (
            "[cheerful, warm narration]ある、はれたひのこと。[brief pause]"
            "もりのなかから、かわいいことりのうたごえがきこえてきました。"
            "[bright, cheerful]「わあ、たのしいね！いっしょにあそぼう！」"
        )
        res2 = runtime.synthesize(
            SamplingRequest(
                text=text2,
                continuation_wav=str(clip1),
                original_text=clip1_text,
                style_caption=style_caption,
                seed=42,
                duration_scale=1.08,
            )
        )
        save_wav(str(clip2), res2.audio, res2.sample_rate)

    if not clip3.exists():
        print("[ref] Generating ref_clip3.wav ...", flush=True)
        text3 = (
            "[soft, gentle narration]よるになると、おそらにまんまるのおつきさまがのぼりました。"
            "[brief pause]みんな、にっこりわらって、やすらかにねむりました。[brief pause]おしまい。"
        )
        res3 = runtime.synthesize(
            SamplingRequest(
                text=text3,
                ref_wavs=[str(clip1), str(clip2)],
                style_caption=style_caption,
                seed=42,
                duration_scale=1.08,
            )
        )
        save_wav(str(clip3), res3.audio, res3.sample_rate)

    return [str(clip1), str(clip2), str(clip3)]


def parse_only(raw: str | None) -> set[tuple[str, int]] | None:
    if not raw:
        return None
    targets: set[tuple[str, int]] = set()
    for token in raw.split(","):
        token = token.strip()
        if not token:
            continue
        if ":" in token:
            book_id, page_str = token.split(":", 1)
            targets.add((book_id.strip(), int(page_str)))
        else:
            for p in range(1, 100):
                targets.add((token, p))
    return targets


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate ehon narration MP3s with Irodori-TTS v5.")
    parser.add_argument("--ref-dir", type=Path, default=None, help="参照音声(3クリップ)の保存・読み込みディレクトリ（省略時はももたろうの音声を使う）")
    parser.add_argument("--device", default="mps", help="モデル推論デバイス (mps / cuda / cpu)")
    parser.add_argument("--cpu-bf16", action="store_true", help="CPU でモデル本体を bf16 で計算する")
    parser.add_argument("--only", default=None, help="生成対象を限定 (例: momotaro:03,tsuru)")
    parser.add_argument("--force", action="store_true", help="既存 MP3 があっても上書き")
    parser.add_argument("--seed", type=int, default=None, help="シード値の上書き")
    args = parser.parse_args()

    cfg = json.loads(SCRIPTS_PATH.read_text(encoding="utf-8"))
    style_caption = cfg["style_caption"]
    duration_scale = float(cfg["duration_scale"])
    base_seed = int(args.seed if args.seed is not None else cfg["seed"])
    only_targets = parse_only(args.only)

    # 事前に生成対象をリストアップ
    jobs: list[tuple[str, int, str, Path]] = []
    for book_id, pages in cfg["books"].items():
        for idx, text in enumerate(pages, start=1):
            if only_targets is not None and (book_id, idx) not in only_targets:
                continue
            mp3_path = page_mp3(book_id, idx)
            if mp3_path.exists() and not args.force:
                continue
            jobs.append((book_id, idx, text, mp3_path))

    if not jobs:
        print("生成対象はありません（すべて生成済み）。", flush=True)
        return

    print(f"生成対象: {len(jobs)} ページ", flush=True)
    if args.cpu_bf16:
        if args.device != "cpu":
            parser.error("--cpu-bf16 は --device cpu のときだけ使えます")
        enable_cpu_bf16()
    ckpt = download_hf_checkpoint("Aratako/Irodori-TTS-v5-Small")
    runtime = InferenceRuntime.from_key(
        RuntimeKey(
            checkpoint=ckpt,
            model_device=args.device,
            model_precision="fp32",
            codec_device="cpu",
            codec_precision="fp32",
        )
    )
    if args.ref_dir is not None:
        ref_wavs = ensure_narrator_refs(runtime, args.ref_dir, cfg)
    else:
        ref_wavs = [str(page_mp3(b, p)) for b, p in NARRATOR_PAGES]

    t_all = time.time()
    with tempfile.TemporaryDirectory() as tmpdir:
        tmp = Path(tmpdir)
        for n, (book_id, idx, text, mp3_path) in enumerate(jobs, start=1):
            t0 = time.time()
            # ページごとに決定的なシードを使用
            page_seed = base_seed + idx
            res = runtime.synthesize(
                SamplingRequest(
                    text=text,
                    ref_wavs=ref_wavs,
                    style_caption=style_caption,
                    seed=page_seed,
                    duration_scale=duration_scale,
                )
            )
            wav_path = tmp / f"{book_id}_page{idx:02d}.wav"
            save_wav(str(wav_path), res.audio, res.sample_rate)
            encode_mp3(wav_path, mp3_path)
            dur = res.audio.shape[-1] / res.sample_rate
            size_kb = mp3_path.stat().st_size / 1024
            print(
                f"[{n:3d}/{len(jobs)}] {book_id}/page{idx:02d}.mp3 "
                f"dur={dur:5.2f}s size={size_kb:5.1f}KB elapsed={time.time()-t0:4.1f}s",
                flush=True,
            )

    print(f"完了！全 {len(jobs)} ページを {time.time()-t_all:.1f} 秒で生成しました。", flush=True)


if __name__ == "__main__":
    main()

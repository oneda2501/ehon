#!/usr/bin/env node
// ほんだな用の表紙 JPG を書き出す（開発用。アプリ本体からは使いません）
//
// 使い方:
//   node tools/make-covers.js                  … ぜんぶの本の books/<id>/cover.jpg を作る
//   node tools/make-covers.js kaguya tsuru     … 指定した本だけ
//   node tools/make-covers.js --out=/tmp/c     … 確認用に べつの場所へ <id>.jpg で書き出す
//
// 絵は books/registry.js の coverScripts、レイアウトは tools/cover-designs.js。
// 必要なもの: Node 22 以上（WebSocket 内蔵）と Chromium（環境変数 CHROME で場所を指定できる）。
// 題名のフォント（どちらも SIL Open Font License）は、はじめの1回だけ Google Fonts から取得する。
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const vm = require('vm');
const { spawn } = require('child_process');
const { pathToFileURL } = require('url');

const ROOT = path.resolve(__dirname, '..');
const CHROME = process.env.CHROME || '/usr/bin/chromium';
const OUT_W = 660, OUT_H = 880;   // 本棚での表示は最大 約305px 幅。2倍の画面でも くっきり見える大きさ
const QUALITY = 0.84;
const SUPERSAMPLE = 2;            // 2倍で描いてから縮小し、文字や線を なめらかにする
const FONT_DIR = path.join(os.tmpdir(), 'ehon-cover-fonts');
const FONTS = {
  CoverLively: 'pottaone/PottaOne-Regular.ttf',
  CoverGentle: 'tsukimirounded/TsukimiRounded-Bold.ttf',
};

async function fetchFonts() {
  fs.mkdirSync(FONT_DIR, { recursive: true });
  for (const file of Object.values(FONTS)) {
    const dest = path.join(FONT_DIR, path.basename(file));
    if (fs.existsSync(dest)) continue;
    const res = await fetch('https://raw.githubusercontent.com/google/fonts/main/ofl/' + file);
    if (!res.ok) throw new Error('フォントを取得できません: ' + file + ' (' + res.status + ')');
    fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
  }
}

function readBooks() {
  const win = {};
  win.window = win;
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'books/registry.js'), 'utf8'), win);
  return win.BOOKS;
}

function pageHtml(book) {
  const url = p => pathToFileURL(p).href;
  const faces = Object.entries(FONTS).map(([name, file]) =>
    `@font-face{font-family:${name};src:url("${url(path.join(FONT_DIR, path.basename(file)))}")}`).join('');
  const scripts = [...book.coverScripts, 'tools/cover-designs.js']
    .map(s => `<script src="${url(path.join(ROOT, s))}"></script>`).join('');
  // 静止画なので、絵の中の CSS アニメーションは すべて止めた姿で描く
  return `<!doctype html><meta charset="utf-8"><style>${faces}html,body{margin:0}#c svg{display:block}*{animation:none!important}</style>
<div id="c"></div><script>window.EHON_LITE=false;window.ART_BASE=${JSON.stringify(url(ROOT) + '/')}</script>${scripts}`;
}

// Chromium を DevTools プロトコルで動かす
async function launch() {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'ehon-chrome-'));
  const proc = spawn(CHROME, ['--headless', '--no-sandbox', '--disable-gpu', '--hide-scrollbars',
    '--remote-debugging-port=0', '--user-data-dir=' + profile, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const endpoint = await new Promise((resolve, reject) => {
    let log = '';
    proc.stderr.on('data', d => { log += d; const m = /DevTools listening on (ws:\S+)/.exec(log); if (m) resolve(m[1]); });
    proc.on('error', reject);
    proc.on('exit', () => reject(new Error('Chromium を起動できません\n' + log.slice(-800))));
  });
  const ws = new WebSocket(endpoint);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  let seq = 0;
  const waiting = new Map();
  ws.onmessage = m => {
    const d = JSON.parse(m.data), w = waiting.get(d.id);
    if (!w) return;
    waiting.delete(d.id);
    if (d.error) w.reject(new Error(d.error.message)); else w.resolve(d.result);
  };
  const send = (method, params, sessionId) => new Promise((resolve, reject) => {
    waiting.set(++seq, { resolve, reject });
    ws.send(JSON.stringify({ id: seq, method, params, sessionId }));
  });
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const cmd = (method, params = {}) => send(method, params, sessionId);
  const run = async expression => {
    const r = await cmd('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  };
  const close = async () => {
    ws.close();
    const gone = new Promise(r => proc.on('exit', r));
    proc.kill();
    await gone;
    fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
  };
  return { cmd, run, close };
}

async function render(chrome, book, tmp) {
  const html = path.join(tmp, book.id + '.html');
  fs.writeFileSync(html, pageHtml(book));
  await chrome.cmd('Page.navigate', { url: pathToFileURL(html).href });
  await chrome.run(`(async () => {
    if (document.readyState !== 'complete') await new Promise(r => addEventListener('load', r, { once: true }));
    document.getElementById('c').innerHTML = drawCover(${JSON.stringify(book.id)});
    const loaded = await Promise.all(${JSON.stringify(Object.keys(FONTS))}.map(f => document.fonts.load('40px ' + f, 'あ')));
    if (loaded.some(f => !f.length)) throw new Error('フォントを読めません');
    await document.fonts.ready;
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  })()`);
  const { data } = await chrome.cmd('Page.captureScreenshot', { format: 'png' });
  // 縮小と JPG への変換も Chromium の canvas で行う（ほかの画像ツールは いらない）
  const jpg = await chrome.run(`(async () => {
    const png = await (await fetch('data:image/png;base64,${data}')).blob();
    const bmp = await createImageBitmap(png, { resizeWidth: ${OUT_W}, resizeHeight: ${OUT_H}, resizeQuality: 'high' });
    const c = document.createElement('canvas'); c.width = ${OUT_W}; c.height = ${OUT_H};
    c.getContext('2d').drawImage(bmp, 0, 0);
    return c.toDataURL('image/jpeg', ${QUALITY}).split(',')[1];
  })()`);
  return Buffer.from(jpg, 'base64');
}

(async () => {
  const args = process.argv.slice(2);
  const out = (args.find(a => a.startsWith('--out=')) || '').slice(6);
  const ids = args.filter(a => !a.startsWith('--'));
  const all = readBooks();
  const unknown = ids.filter(id => !all.some(b => b.id === id));
  if (unknown.length) throw new Error('books/registry.js に ない本です: ' + unknown.join(', '));
  const books = ids.length ? all.filter(b => ids.includes(b.id)) : all;

  await fetchFonts();
  if (out) fs.mkdirSync(out, { recursive: true });
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ehon-covers-'));
  const chrome = await launch();
  try {
    const scale = OUT_W / 900 * SUPERSAMPLE;
    await chrome.cmd('Page.enable');
    await chrome.cmd('Emulation.setDeviceMetricsOverride', { width: 900, height: 1200, deviceScaleFactor: scale, mobile: false });
    for (const book of books) {
      const jpg = await render(chrome, book, tmp);
      const dest = out ? path.join(out, book.id + '.jpg') : path.join(ROOT, book.coverImage);
      fs.writeFileSync(dest, jpg);
      console.log(`${path.relative(process.cwd(), dest)}  ${(jpg.length / 1024).toFixed(0)}KB`);
    }
  } finally {
    await chrome.close();
    fs.rmSync(tmp, { recursive: true, force: true });
  }
})().catch(e => { console.error(e.message || e); process.exit(1); });

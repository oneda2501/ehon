#!/usr/bin/env node
// さしえ SVG の確認用レンダラ（開発用。アプリ本体からは使いません）
//
// 使い方:
//   node tools/render.js page 1 3          … svg/page01.js, page03.js を描画
//   node tools/render.js sheet             … キャラクター一覧（全ポーズ・表情）
//   node tools/render.js props             … 小物・背景パーツ一覧
//   node tools/render.js expr NAME "JS式"  … SVGKit を使った任意の式（SVG文字列を返す）
//   node tools/render.js app 1             … index.html と同じ CSS でスマホ横向き(915x412)表示
//   オプション: --size=W,H  (既定 1600,1200)
//
// 出力: /tmp/render/NAME.png と NAME.html（SVG のバイト数も表示）
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const OUT = '/tmp/render';
const CHROME = process.env.CHROME || '/usr/bin/chromium';
fs.mkdirSync(OUT, { recursive: true });

let args = process.argv.slice(2);
let size = [1600, 1200];
args = args.filter(a => {
  const m = /^--size=(\d+),(\d+)$/.exec(a);
  if (m) { size = [+m[1], +m[2]]; return false; }
  return true;
});

// SVGKit とページを node の中で評価する（純粋な文字列ビルダーなので DOM 不要）
function context() {
  const win = {};
  win.window = win;
  vm.createContext(win);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'svg/common.js'), 'utf8'), win, { filename: 'common.js' });
  for (const f of fs.readdirSync(path.join(ROOT, 'svg')).sort()) {
    if (/^page\d+\.js$/.test(f)) vm.runInContext(fs.readFileSync(path.join(ROOT, 'svg', f), 'utf8'), win, { filename: f });
  }
  return win;
}

function shoot(name, svg, w, h, extraHead, body) {
  const html = `<!doctype html><html><head><meta charset="utf-8">${extraHead || ''}
<style>html,body{margin:0;background:#fff}#a>svg{display:block;width:${w}px;height:${h}px}</style></head>
<body>${body || `<div id="a">${svg}</div>`}</body></html>`;
  const hp = path.join(OUT, name + '.html');
  const pp = path.join(OUT, name + '.png');
  fs.writeFileSync(hp, html);
  try {
    execFileSync(CHROME, ['--headless', '--no-sandbox', '--disable-gpu', '--hide-scrollbars',
      '--force-device-scale-factor=1', `--window-size=${w},${h}`, `--screenshot=${pp}`, 'file://' + hp],
      { stdio: 'pipe', timeout: 90000 });
  } catch (e) { console.error(String(e.stderr || e).slice(-800)); process.exit(1); }
  console.log(`${pp}  svg=${(Buffer.byteLength(svg) / 1024).toFixed(1)}KB`);
}

const ctx = context();
const K = ctx.SVGKit;
const mode = args[0];

if (mode === 'page') {
  for (const n of args.slice(1)) {
    const fn = ctx.SVG_PAGES && ctx.SVG_PAGES[+n];
    if (!fn) { console.error('no page ' + n); continue; }
    shoot('page' + String(n).padStart(2, '0'), fn(), size[0], size[1]);
  }
} else if (mode === 'expr') {
  const name = args[1];
  const svg = vm.runInContext(args[2], ctx);
  shoot(name, svg, size[0], size[1]);
} else if (mode === 'sheet' || mode === 'props') {
  const fn = mode === 'sheet' ? K._sheet : K._props;
  shoot(mode, fn(), size[0], size[1]);
} else if (mode === 'app') {
  const n = +args[1];
  const fn = ctx.SVG_PAGES[n];
  const svg = fn();
  const css = fs.readFileSync(path.join(ROOT, 'style.css'), 'utf8');
  const w = args.includes('--tablet') ? 1280 : 915, h = args.includes('--tablet') ? 800 : 412;
  const body = `<main id="book"><div id="art"><div class="stage">${svg}</div></div><p id="text">（ぶんしょう）</p></main>
<nav id="controls"><button>◀ まえ</button><button id="read">🔊 さいせい</button><button>つぎ ▶</button></nav>`;
  shoot('app' + String(n).padStart(2, '0'), svg, w, h, `<style>${css}</style>`, body);
} else {
  console.log(fs.readFileSync(__filename, 'utf8').split('\n').slice(1, 13).join('\n'));
}

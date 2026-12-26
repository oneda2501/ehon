#!/usr/bin/env node
// ももたろうの さしえを 塗って 書き出す
//
//   node books/momotaro/src/build.js              … 全13ページ（4つ並行で 数分かかる）
//   node books/momotaro/src/build.js 3 8          … そのページだけ塗りなおす
//   node books/momotaro/src/build.js --draft 3    … 塗る前の下絵を /tmp/momotaro/draft-03.png に出すだけ（はやい）
//   node books/momotaro/src/build.js --shot       … できあがりの絵を /tmp/momotaro/pageNN.png に出す
//
// 出力: books/momotaro/art/pNN-bg.webp（はいけい）, pNN-parts.webp（うごく部品のシート）, book.js, cover.js
//       src/layout/pNN.svg は 部品の置き場所の ひかえ（1ページだけ塗りなおす時に ほかのページを そのまま使うため）
// 必要なもの: Node 22 以上と Chromium（環境変数 CHROME で場所を指定できる）
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { pathToFileURL } = require('url');
const launch = require('./chrome');
const K = require('./kit');
const PAGES = require('./pages');
const TEXTS = require('./texts');

const OUT = path.join(__dirname, '..'), ART = path.join(OUT, 'art'), LAYOUT = path.join(__dirname, 'layout'), TMP = '/tmp/momotaro';
const args = process.argv.slice(2), draft = args.includes('--draft'), shot = args.includes('--shot');
let nums = args.filter(a => /^\d+$/.test(a)).map(Number);
if (!nums.length) nums = PAGES.map((_, i) => i + 1);
const pad = v => String(v).padStart(2, '0');
const source = i => { K.begin(); const p = PAGES[i - 1]; return K.page(p.label, p.draw()); };
fs.mkdirSync(ART, { recursive: true });
fs.mkdirSync(LAYOUT, { recursive: true });
fs.mkdirSync(TMP, { recursive: true });

// 紙の目（フィルターは1枚だけ。app.js が うごかない別レイヤーに移す。?lite=1 では外す）
const PAPER = '<filter id="mp" x="0" y="0" width="1600" height="1200" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.42" numOctaves="3" seed="8" result="g"/><feDiffuseLighting in="g" surfaceScale="1.7" diffuseConstant="1" lighting-color="#fff" result="l"><feDistantLight azimuth="235" elevation="52"/></feDiffuseLighting>' +
  '<feColorMatrix in="l" values="0 0 0 0 0.34  0 0 0 0 0.27  0 0 0 0 0.24  -1.7 0 0 0 1.2" result="a"/><feColorMatrix in="l" values="0 0 0 0 1  0 0 0 0 0.98  0 0 0 0 0.92  1.7 0 0 0 -1.44" result="b"/><feMerge><feMergeNode in="a"/><feMergeNode in="b"/></feMerge></filter>';
const PAPER_RECT = '<rect width="1600" height="1200" fill="#fff" filter="url(#mp)" opacity="0.42" pointer-events="none"/>';

async function viewport(c) { await c.cmd('Emulation.setDeviceMetricsOverride', { width: 1600, height: 1200, deviceScaleFactor: 1, mobile: false }); }

async function bakePage(c, i) {
  await c.open(pathToFileURL(path.join(TMP, 'blank.html')).href);
  await c.run(fs.readFileSync(path.join(__dirname, 'paint.js'), 'utf8'));
  const r = await c.run(`(async()=>{
    const r = await EhonPaint.bake(${JSON.stringify(source(i))});
    const enc = (c, q) => c.toDataURL('image/webp', q).split(',')[1];
    return { body: r.body, n: r.n, bg: enc(r.bg, 0.74), sheet: enc(r.sheet, 0.8), w: r.sheet.width, h: r.sheet.height };
  })()`);
  const bg = Buffer.from(r.bg, 'base64'), parts = Buffer.from(r.sheet, 'base64');
  fs.writeFileSync(path.join(ART, `p${pad(i)}-bg.webp`), bg);
  fs.writeFileSync(path.join(ART, `p${pad(i)}-parts.webp`), parts);
  // SVG は「どの絵を どこに置いて どう うごかすか」だけ。@A@ は 絵の置き場所
  const svg = `<svg viewBox="0 0 1600 1200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${PAGES[i - 1].label}"><defs>@P@<image id="m${i}" href="@A@p${pad(i)}-parts.webp" width="${r.w}" height="${r.h}"/></defs>` +
    r.body.replace(/@BG@/g, `@A@p${pad(i)}-bg.webp`).replace(/@SHEET@/g, 'm' + i) + '@R@</svg>';
  fs.writeFileSync(path.join(LAYOUT, `p${pad(i)}.svg`), svg);
  console.log(`p${pad(i)}  部品 ${r.n}  シート ${r.w}x${r.h}  bg ${(bg.length / 1024).toFixed(0)}KB  parts ${(parts.length / 1024).toFixed(0)}KB  svg ${(svg.length / 1024).toFixed(1)}KB`);
}

function writeBook() {
  const svgs = PAGES.map((_, i) => fs.readFileSync(path.join(LAYOUT, `p${pad(i + 1)}.svg`), 'utf8'));
  const fill = `function F(s){var lite=window.EHON_LITE===true;return s.replace(/@A@/g,(window.ART_BASE||'')+'books/momotaro/art/').replace('@P@',lite?'':P).replace('@R@',lite?'':R);}`;
  const head = `var P=${JSON.stringify(PAPER)},R=${JSON.stringify(PAPER_RECT)};\n${fill}\n`;
  fs.writeFileSync(path.join(OUT, 'book.js'), '// ももたろう — books/momotaro/src/build.js で 生成（ちょくせつ へんしゅう しない）\n(function(){\n' + head +
    'var S=[\n' + svgs.map(s => JSON.stringify(s)).join(',\n') + '\n];\nvar T=' + JSON.stringify(TEXTS) + ';\n' +
    "window.PAGES=T.map(function(t,i){var n=(i<9?'0':'')+(i+1);return {text:t,svg:function(){return F(S[i]);},images:['books/momotaro/art/p'+n+'-bg.webp','books/momotaro/art/p'+n+'-parts.webp']};});\n})();\n");
  fs.writeFileSync(path.join(OUT, 'cover.js'), '// ももたろうの ひょうし（ほんだなの JPG の もとの え）— books/momotaro/src/build.js で 生成\n(function(){\n' + head +
    'var S=' + JSON.stringify(svgs[0]) + ';\nwindow.COVERS=window.COVERS||{};\nwindow.COVERS.momotaro=function(){return F(S);};\n})();\n');
}

(async () => {
  fs.writeFileSync(path.join(TMP, 'blank.html'), '<!doctype html><meta charset="utf-8"><body style="margin:0">');
  const queue = nums.slice(), jobs = Math.min(shot || draft ? 2 : 4, os.cpus().length, queue.length);
  if (shot) global.window = { ART_BASE: pathToFileURL(path.join(OUT, '../..')).href + '/' }, require(path.join(OUT, 'book.js'));
  await Promise.all(Array.from({ length: jobs }, async () => {
    const c = await launch();
    try {
      await viewport(c);
      for (let i; (i = queue.shift());) {
        if (!draft && !shot) { await bakePage(c, i); continue; }
        const name = (draft ? 'draft-' : 'page') + pad(i), html = path.join(TMP, name + '.html');
        fs.writeFileSync(html, '<!doctype html><meta charset="utf-8"><style>body{margin:0}svg{display:block}body>svg{width:1600px;height:1200px}</style>' + (draft ? source(i) : window.PAGES[i - 1].svg()));
        await c.open(pathToFileURL(html).href);
        await new Promise(r => setTimeout(r, 500));
        await c.shot(path.join(TMP, name + '.png'));
      }
    } finally { await c.close(); }
  }));
  if (!draft && !shot && PAGES.every((_, i) => fs.existsSync(path.join(LAYOUT, `p${pad(i + 1)}.svg`)))) writeBook();
})().catch(e => { console.error(e); process.exit(1); });

#!/usr/bin/env node
// えほんの さしえを 塗って 書き出す（ももたろう いがいの 本 ぜんぶで使う）
//
//   node tools/paint/build.js urashima              … 全ページ（4つ並行で 数分かかる）
//   node tools/paint/build.js urashima 3 8          … そのページだけ塗りなおす
//   node tools/paint/build.js urashima --draft 3    … 塗る前の下絵を /tmp/ehon/urashima/draft-03.png に出すだけ（はやい）
//   node tools/paint/build.js urashima --shot       … できあがりを /tmp/ehon/urashima/pageNN.png に出す
//   （--draft / --shot は ならべた一覧 sheet-….png も つくる）
//   node tools/paint/build.js urashima --text       … 塗らずに 文章と うごきだけ book.js に反映する
//
// 入力: books/<id>/src/pages.js（{title, grain, pages:[{label, text, draw(), story}]}。grain は 紙の目の 黒い つぶの こさ。なければ 1）
// 出力: books/<id>/art/pNN-bg.webp・pNN-parts.webp, book.js, cover.js, src/layout/pNN.svg
// 必要なもの: Node 22 以上と Chromium（環境変数 CHROME で場所を指定できる）
'use strict';
const fs = require('fs'), os = require('os'), path = require('path');
const { pathToFileURL } = require('url');
const ROOT = path.resolve(__dirname, '../..'), MOMO = path.join(ROOT, 'books/momotaro/src');
const launch = require(path.join(MOMO, 'chrome')), K = require(path.join(MOMO, 'kit'));

const args = process.argv.slice(2), id = args.find(a => /^[a-z]/.test(a)), draft = args.includes('--draft'), shot = args.includes('--shot');
if (!id) { console.error('本の id を 書いてください（例: node tools/paint/build.js urashima）'); process.exit(1); }
const OUT = path.join(ROOT, 'books', id), ART = path.join(OUT, 'art'), LAYOUT = path.join(OUT, 'src/layout'), TMP = path.join(os.tmpdir(), 'ehon', id);
const BOOK = require(path.join(OUT, 'src/pages.js')), PAGES = BOOK.pages, pad = v => String(v).padStart(2, '0');
let nums = args.filter(a => /^\d+$/.test(a)).map(Number);
if (!nums.length) nums = PAGES.map((_, i) => i + 1);
[ART, LAYOUT, TMP].forEach(d => fs.mkdirSync(d, { recursive: true }));
const source = i => { K.begin(); const p = PAGES[i - 1]; return K.page(p.label, p.draw()); };

// 紙の目（フィルターは1枚だけ。app.js が うごかない別レイヤーに移す。?lite=1 では外す）
// a = 黒い つぶ（かげ）、b = 白い つぶ（ひかり）。GRAIN は a の こさ（0.16 で 見た目の 黒さが やく 80% へる）
const GRAIN = BOOK.grain === undefined ? 1 : BOOK.grain, dim = v => +(v * GRAIN).toFixed(3);
const PAPER = '<filter id="mp" x="0" y="0" width="1600" height="1200" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.42" numOctaves="3" seed="8" result="g"/><feDiffuseLighting in="g" surfaceScale="1.7" diffuseConstant="1" lighting-color="#fff" result="l"><feDistantLight azimuth="235" elevation="52"/></feDiffuseLighting>' +
  `<feColorMatrix in="l" values="0 0 0 0 0.34  0 0 0 0 0.27  0 0 0 0 0.24  ${dim(-1.7)} 0 0 0 ${dim(1.2)}" result="a"/>` +
  '<feColorMatrix in="l" values="0 0 0 0 1  0 0 0 0 0.98  0 0 0 0 0.92  1.7 0 0 0 -1.44" result="b"/><feMerge><feMergeNode in="a"/><feMergeNode in="b"/></feMerge></filter>';
const PAPER_RECT = '<rect width="1600" height="1200" fill="#fff" filter="url(#mp)" opacity="0.42" pointer-events="none"/>';

async function bakePage(c, i) {
  await c.open(pathToFileURL(path.join(TMP, 'blank.html')).href);
  await c.run(fs.readFileSync(path.join(MOMO, 'paint.js'), 'utf8'));
  const r = await c.run(`(async()=>{
    const r = await EhonPaint.bake(${JSON.stringify(source(i))});
    const enc = (c, q) => c.toDataURL('image/webp', q).split(',')[1];
    return { body: r.body, n: r.n, bg: enc(r.bg, 0.74), sheet: enc(r.sheet, 0.78), w: r.sheet.width, h: r.sheet.height };
  })()`);
  const bg = Buffer.from(r.bg, 'base64'), parts = Buffer.from(r.sheet, 'base64');
  fs.writeFileSync(path.join(ART, `p${pad(i)}-bg.webp`), bg);
  fs.writeFileSync(path.join(ART, `p${pad(i)}-parts.webp`), parts);
  const svg = `<svg viewBox="0 0 1600 1200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${PAGES[i - 1].label}"><defs>@P@<image id="m${i}" href="@A@p${pad(i)}-parts.webp" width="${r.w}" height="${r.h}"/></defs>` +
    r.body.replace(/@BG@/g, `@A@p${pad(i)}-bg.webp`).replace(/@SHEET@/g, 'm' + i) + '@R@</svg>';
  fs.writeFileSync(path.join(LAYOUT, `p${pad(i)}.svg`), svg);
  console.log(`p${pad(i)}  部品 ${r.n}  シート ${r.w}x${r.h}  bg ${(bg.length / 1024).toFixed(0)}KB  parts ${(parts.length / 1024).toFixed(0)}KB  svg ${(svg.length / 1024).toFixed(1)}KB`);
}

function writeBook() {
  const svgs = PAGES.map((_, i) => fs.readFileSync(path.join(LAYOUT, `p${pad(i + 1)}.svg`), 'utf8')), J = JSON.stringify;
  const head = `var P=${J(PAPER)},R=${J(PAPER_RECT)};\nfunction F(s){var lite=window.EHON_LITE===true;return s.replace(/@A@/g,(window.ART_BASE||'')+'books/${id}/art/').replace('@P@',lite?'':P).replace('@R@',lite?'':R);}\n`;
  const note = `// ${BOOK.title} — tools/paint/build.js ${id} で 生成（ちょくせつ へんしゅう しない）\n(function(){\n`;
  fs.writeFileSync(path.join(OUT, 'book.js'), note + head + 'var S=[\n' + svgs.map(s => J(s)).join(',\n') + '\n];\nvar T=' + J(PAGES.map(p => p.text)) + ';\n' +
    '// ページごとの おはなしの うごき（よみかたは anim.js）\nwindow.EHON_STORY=[\n' + PAGES.map(p => J(p.story || [])).join(',\n') + '\n];\n' +
    `window.PAGES=T.map(function(t,i){var n=(i<9?'0':'')+(i+1);return {text:t,svg:function(){return F(S[i]);},images:['books/${id}/art/p'+n+'-bg.webp','books/${id}/art/p'+n+'-parts.webp']};});\n})();\n`);
  fs.writeFileSync(path.join(OUT, 'cover.js'), note.replace(' — ', ' ひょうし（ほんだなの JPG の もとの え） — ') + head + 'var S=' + J(svgs[0]) + `;\nwindow.COVERS=window.COVERS||{};\nwindow.COVERS['${id}']=function(){return F(S);};\n})();\n`);
}
const allBaked = () => PAGES.every((_, i) => fs.existsSync(path.join(LAYOUT, `p${pad(i + 1)}.svg`)));

(async () => {
  if (args.includes('--text')) return writeBook();
  fs.writeFileSync(path.join(TMP, 'blank.html'), '<!doctype html><meta charset="utf-8"><body style="margin:0">');
  const queue = nums.slice(), jobs = Math.min(4, os.cpus().length, queue.length), kind = draft ? 'draft-' : 'page';
  if (shot) global.window = { ART_BASE: pathToFileURL(ROOT).href + '/' }, require(path.join(OUT, 'book.js'));
  const view = (c, h) => c.cmd('Emulation.setDeviceMetricsOverride', { width: 1600, height: h || 1200, deviceScaleFactor: 1, mobile: false });
  await Promise.all(Array.from({ length: jobs }, async () => {
    const c = await launch();
    try {
      await view(c);
      for (let i; (i = queue.shift());) {
        if (!draft && !shot) { await bakePage(c, i); continue; }
        const name = kind + pad(i), html = path.join(TMP, name + '.html');
        fs.writeFileSync(html, '<!doctype html><meta charset="utf-8"><style>body{margin:0}svg{display:block}body>svg{width:1600px;height:1200px}</style>' + (draft ? source(i) : window.PAGES[i - 1].svg()));
        await c.open(pathToFileURL(html).href);
        await new Promise(r => setTimeout(r, 500));
        await c.shot(path.join(TMP, name + '.png'));
      }
    } finally { await c.close(); }
  }));
  if (draft || shot) { // 一覧
    const cols = nums.length > 6 ? 4 : nums.length > 1 ? 2 : 1, w = 1600 / cols, html = path.join(TMP, 'sheet.html');
    fs.writeFileSync(html, `<!doctype html><body style="margin:0;font-size:0">` + nums.map(i => `<img width="${w}" height="${w * 0.75}" src="${kind + pad(i)}.png">`).join(''));
    const c = await launch();
    try { await view(c, Math.ceil(nums.length / cols) * w * 0.75); await c.open(pathToFileURL(html).href); await c.shot(path.join(TMP, `sheet-${draft ? 'draft' : 'page'}.png`)); } finally { await c.close(); }
  } else if (allBaked()) writeBook();
})().catch(e => { console.error(e); process.exit(1); });

// node books/tsuru/src/build.js  →  books/tsuru/book.js, books/tsuru/cover.js を生成
'use strict';
const fs = require('fs');
const path = require('path');
const OUT = path.join(__dirname, '..');
const N = 13;

const pages = [];
for (let i = 1; i <= N; i++) {
  const f = path.join(__dirname, 'pages', 'p' + String(i).padStart(2, '0') + '.js');
  if (!fs.existsSync(f)) { pages.push({ i, text: '...', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1200"/>' }); continue; }
  delete require.cache[require.resolve(f)];
  const m = require(f);
  const svg = m.build();
  pages.push({ i, text: m.text, svg });
}

// 実行時の 軽量化: EHON_LITE のとき turbulence/displacement を使う フィルター参照と 紙の rect を外す
const liteFn = 'function L(s){if(window.EHON_LITE!==true)return s;' +
  'return s.replace(/<filter id="[^"]*-(wc|wco|dry|edge|paper)"[\\s\\S]*?<\\/filter>/g,"")' +
  '.replace(/ filter="url\\(#[^)]*-(wc|wco|dry|edge)\\)"/g,"")' +
  '.replace(/<rect[^>]*-paper\\)"[^>]*\\/>/g,"");}';

let book = '// つるの おんがえし — books/tsuru/src/build.js で 生成（ちょくせつ へんしゅう しない）\n' +
  '(function(){\n' + liteFn + '\nvar S=[\n' +
  pages.map((p) => JSON.stringify(p.svg)).join(',\n') + '\n];\nvar T=' + JSON.stringify(pages.map((p) => p.text)) + ';\n' +
  'window.PAGES=T.map(function(t,i){return {text:t,svg:function(){return L(S[i]);}};});\n})();\n';
fs.writeFileSync(path.join(OUT, 'book.js'), book);

const cf = path.join(__dirname, 'pages', 'cover.js');
const coverSvg = fs.existsSync(cf) ? require(cf).build() : '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1200"/>';
const cover = '// つるの おんがえし ひょうし — books/tsuru/src/build.js で 生成\n(function(){\n' + liteFn +
  '\nvar S=' + JSON.stringify(coverSvg) + ';\nwindow.COVERS=window.COVERS||{};\nwindow.COVERS[\'tsuru\']=function(){return L(S);};\n})();\n';
fs.writeFileSync(path.join(OUT, 'cover.js'), cover);

pages.forEach((p) => console.log('p' + p.i, (Buffer.byteLength(p.svg) / 1024).toFixed(1) + 'KB'));
console.log('cover', (Buffer.byteLength(coverSvg) / 1024).toFixed(1) + 'KB');
console.log('book.js', (Buffer.byteLength(book) / 1024).toFixed(1) + 'KB');

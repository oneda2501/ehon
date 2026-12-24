// node books/urashima/src/build.js  →  books/urashima/book.js, cover.js を つくる
'use strict';
const fs = require('fs'), path = require('path');
const pages = require('./pages');
const OUT = path.resolve(__dirname, '..');
// lite（window.EHON_LITE===true）のとき: かみの うわがけ と ゆらぎ系フィルターを はずす
const LITE = "function(s){if(window.EHON_LITE!==true)return s;return s.replace(/<rect[^>]*url\\(#urashima-\\w+-pp\\)[^>]*\\/>/g,'').replace(/ filter=\"url\\(#urashima-\\w+-(?:wc|wcs|wo|dry)\\)\"/g,'');}";
const only = process.argv[2] ? process.argv[2].split(',').map(Number) : null;
const svgs = [], texts = [];
pages.list.forEach((p, i) => {
  texts.push(p.text);
  svgs.push(p.svg('urashima-p' + (i + 1) + '-'));
});
let js = '// うらしまたろう（じどう せいせい: books/urashima/src/build.js）。ちょくせつ へんしゅう しないで ください。\n' +
  '(function(){\nvar lite=' + LITE + ';\nvar T=' + JSON.stringify(texts) + ';\nvar S=[\n' + svgs.map(s => JSON.stringify(s)).join(',\n') + '\n];\n' +
  'window.PAGES=T.map(function(t,i){return {text:t,svg:function(){return lite(S[i]);}};});\n})();\n';
fs.writeFileSync(path.join(OUT, 'book.js'), js);
const cover = pages.cover('urashima-cv-');
fs.writeFileSync(path.join(OUT, 'cover.js'), '// うらしまたろう ひょうし（じどう せいせい: books/urashima/src/build.js）\n(function(){\nvar lite=' + LITE + ';\nvar S=' + JSON.stringify(cover) + ';\nwindow.COVERS=window.COVERS||{};\nwindow.COVERS[\'urashima\']=function(){return lite(S);};\n})();\n');
svgs.forEach((s, i) => console.log('p' + (i + 1), (Buffer.byteLength(s) / 1024).toFixed(1) + 'KB'));
console.log('cover', (Buffer.byteLength(cover) / 1024).toFixed(1) + 'KB', ' book.js', (fs.statSync(path.join(OUT, 'book.js')).size / 1024).toFixed(1) + 'KB');

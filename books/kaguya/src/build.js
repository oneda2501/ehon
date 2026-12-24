'use strict';
// node books/kaguya/src/build.js  → books/kaguya/book.js, books/kaguya/cover.js
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'pages');
const out = path.join(__dirname, '..');
const files = fs.readdirSync(dir).filter(f => /^p\d\d\.js$/.test(f)).sort();
const pages = files.map(f => {
  const m = require(path.join(dir, f));
  const svg = m.build();
  if (/<text|foreignObject|<image/.test(svg)) throw new Error(f + ': forbidden element');
  return { f, text: m.text, svg };
});
const RT = 'function r(s){if(window.EHON_LITE===true)return s.replace(/§X§[\\s\\S]*?§\\/X§/g,"").replace(/ filter="§F:[^§]*§"/g,"").replace(/§L§|§\\/L§/g,"");' +
  'return s.replace(/§L§[\\s\\S]*?§\\/L§/g,"").replace(/§X§|§\\/X§/g,"").replace(/ filter="§F:([^§]*)§"/g,\' filter="url(#$1)"\');}';
let js = '/* かぐやひめ — 生成ファイル（books/kaguya/src/build.js で つくる。ちょくせつ へんしゅう しない） */\n(function(){\n' + RT + '\n';
js += 'var S=[\n' + pages.map(p => JSON.stringify(p.svg)).join(',\n') + '\n];\n';
js += 'var T=' + JSON.stringify(pages.map(p => p.text)) + ';\n';
js += 'window.PAGES=T.map(function(t,i){return {text:t,svg:function(){return r(S[i]);}};});\n})();\n';
fs.writeFileSync(path.join(out, 'book.js'), js);
// 表紙（p01 と おなじ絵・自己完結）
const cov = pages.find(p => p.f === 'p01.js');
if (cov) {
  let c = '/* かぐやひめ ひょうし — 生成ファイル */\n(function(){\n' + RT + '\nvar S=' + JSON.stringify(cov.svg) + ';\n';
  c += 'window.COVERS=window.COVERS||{};\nwindow.COVERS[\'kaguya\']=function(){return r(S);};\n})();\n';
  fs.writeFileSync(path.join(out, 'cover.js'), c);
}
for (const p of pages) {
  const full = p.svg.replace(/§X§|§\/X§/g, '').length, lite = p.svg.replace(/§X§[\s\S]*?§\/X§/g, '').length;
  console.log(p.f, (Buffer.byteLength(p.svg) / 1024).toFixed(1) + 'KB', 'lite', (lite / 1024).toFixed(1) + 'KB', JSON.stringify(p.text));
}
console.log('book.js', (fs.statSync(path.join(out, 'book.js')).size / 1024).toFixed(1) + 'KB');

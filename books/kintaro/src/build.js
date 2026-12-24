#!/usr/bin/env node
// きんたろう えほん の ビルド: src/*.js を くみあわせて ../book.js と ../cover.js を つくる
//   node books/kintaro/src/build.js
'use strict';
const fs = require('fs'), path = require('path');
const D = __dirname, OUT = path.join(D, '..');
const read = f => fs.readFileSync(path.join(D, f), 'utf8');
const lib = ['kit.js', 'chars.js', 'animals.js', 'scene.js', 'pages.js'].map(read).join('\n');
const head = '// きんたろう えほん（じどう せいせい: books/kintaro/src/build.js）。ちょくせつ へんしゅう しないで ください。\n';
const book = head + '(function(){\n' + lib + '\n' +
  'window.PAGES=PG.PAGES.map(function(P,i){return {text:P.text,svg:function(){return PG.render(i);}};});\n})();\n';
// ひょうし: p1 と おなじ え（せっとうじ を かえる）
const cover = head + '(function(){\n' + lib + '\n' +
  "window.COVERS=window.COVERS||{};\nwindow.COVERS['kintaro']=function(){return PG.render(0,'kintaro-cover-');};\n})();\n";
fs.writeFileSync(path.join(OUT, 'book.js'), book);
fs.writeFileSync(path.join(OUT, 'cover.js'), cover);
// おおきさ の かくにん
const vm = require('vm');
for (const lite of [false, true]) {
  const w = { EHON_LITE: lite }; w.window = w; vm.createContext(w);
  vm.runInContext(book, w);
  const sizes = w.PAGES.map(p => (Buffer.byteLength(p.svg()) / 1024).toFixed(1));
  console.log((lite ? 'lite ' : 'full ') + 'KB: ' + sizes.join(' '));
  const w2 = { EHON_LITE: lite }; w2.window = w2; vm.createContext(w2);
  vm.runInContext(cover, w2);
  console.log('  cover KB: ' + (Buffer.byteLength(w2.COVERS.kintaro()) / 1024).toFixed(1));
}
console.log('book.js ' + (book.length / 1024).toFixed(1) + 'KB, cover.js ' + (cover.length / 1024).toFixed(1) + 'KB');

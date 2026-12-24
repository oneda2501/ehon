// node books/hanasaka/src/build.js → book.js / cover.js を生成
var fs = require('fs'), path = require('path');
var dir = __dirname, out = path.join(dir, '..');
function rd(n) { return fs.readFileSync(path.join(dir, n), 'utf8'); }
var head = '// はなさかじいさん（自動生成: src/build.js。編集は src/ で）\n';
var lib = rd('kit.js') + '\n' + rd('chars.js') + '\n' + rd('scenes.js') + '\n';
var book = head + '(function(){\n' + lib + rd('pages.js') + '\nwindow.PAGES=PAGES_DEF;\n})();\n';
fs.writeFileSync(path.join(out, 'book.js'), book);
// cover.js: 表紙だけ（自己完結）。pages.js の coverScene 部分だけを取り出す
var pages = rd('pages.js');
var cov = pages.slice(0, pages.indexOf('var PAGES_DEF'));
var cover = head + '(function(){\n' + lib + cov + "\nwindow.COVERS=window.COVERS||{};\nwindow.COVERS['hanasaka']=function(){return coverScene('hs-cv-','はなさかじいさん',true);};\n})();\n";
fs.writeFileSync(path.join(out, 'cover.js'), cover);
console.log('book.js', book.length, 'cover.js', cover.length);

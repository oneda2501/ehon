// node books/kasajizo/src/build.js → book.js / cover.js を つくる
const fs = require('fs'), path = require('path');
const S = __dirname, OUT = path.join(S, '..');
const rd = f => fs.readFileSync(path.join(S, f), 'utf8');
const lib = rd('kit.js') + '\n' + rd('chars.js') + '\n' + rd('env.js') + '\n' + rd('props.js') + '\n';
const pages = fs.readdirSync(path.join(S, 'pages')).filter(f => /^p\d\d\.js$/.test(f)).sort();
let book = '/* かさじぞう えほん（自動生成: src/build.js）*/\n(function(){\nvar PG=[];\n' + lib;
pages.forEach(f => { book += rd('pages/' + f) + '\n'; });
book += 'window.PAGES=PG.map(function(p,i){return {text:p.text,svg:function(){return p.draw(\'kasajizo-p\'+(i+1));}};});\n})();\n';
fs.writeFileSync(path.join(OUT, 'book.js'), book);
let cover = '/* かさじぞう ひょうし（自動生成: src/build.js）*/\n(function(){\nvar PG=[];\n' + lib + rd('pages/p01.js') +
  '\nwindow.COVERS=window.COVERS||{};\nwindow.COVERS[\'kasajizo\']=function(){return PG[0].draw(\'kasajizo-cover\',true);};\n})();\n';
fs.writeFileSync(path.join(OUT, 'cover.js'), cover);
// けんさ
global.window = {};
eval(book);
const P = window.PAGES;
let bad = 0;
P.forEach((p, i) => {
  window.EHON_LITE = false; const a = p.svg(); window.EHON_LITE = true; const b = p.svg();
  const tx = p.text.replace(/[\n、。！？…「」 　]/g, '');
  const ok = /^[ぁ-ゖ]*$/.test(tx);
  const lines = p.text.split('\n');
  const long = lines.filter(l => l.length > 25);
  if (!ok || long.length || a.length > 150000 || /<text|foreignObject/.test(a)) bad++;
  console.log('p' + (i + 1), (a.length / 1024).toFixed(1) + 'KB', 'lite ' + (b.length / 1024).toFixed(1) + 'KB', ok ? '' : 'NOT-HIRAGANA', long.length ? 'LONG:' + long.join('|') : '', lines.length + 'lines');
});
window.EHON_LITE = false; eval(cover);
console.log('cover', (window.COVERS.kasajizo().length / 1024).toFixed(1) + 'KB', 'book.js', (book.length / 1024).toFixed(1) + 'KB', 'cover.js', (cover.length / 1024).toFixed(1) + 'KB', bad ? 'PROBLEMS ' + bad : 'OK');

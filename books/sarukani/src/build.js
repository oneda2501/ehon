// node books/sarukani/src/build.js → book.js / cover.js を つくる
var fs=require('fs'),path=require('path');
var S=__dirname,OUT=path.join(S,'..');
function rd(f){return fs.readFileSync(path.join(S,f),'utf8');}
var core=rd('lib.js')+'\n'+rd('chars.js')+'\n'+rd('scenes.js')+'\n'+rd('scenes2.js')+'\n'+rd('cover.src.js')+'\n';
var head='// さるかにがっせん（id: sarukani）— 自動生成ファイル。src/ を へんしゅうして node books/sarukani/src/build.js\n';
fs.writeFileSync(path.join(OUT,'book.js'),head+'(function(){\n"use strict";\n'+core+rd('pages.js')+'\n})();\n');
fs.writeFileSync(path.join(OUT,'cover.js'),head+'window.COVERS=window.COVERS||{};\n(function(){\n"use strict";\n'+core+"window.COVERS['sarukani']=function(){return drawCover('cv');};\n})();\n");
console.log('book.js',fs.statSync(path.join(OUT,'book.js')).size,'cover.js',fs.statSync(path.join(OUT,'cover.js')).size);

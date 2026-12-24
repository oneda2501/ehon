// node books/omusubi/src/build.js → book.js / cover.js を つくる
'use strict';
const fs=require('fs'),path=require('path');
const L=require('./lib.js');
const pages=require('./pages.js');
const out=path.join(__dirname,'..');

function render(pg,prefix){
  L.begin(prefix);L.resetIds();
  const r=pg.build();
  return L.end(r.body,{css:r.css,label:pg.label});
}
const LITE="function(s){return s.replace(/<rect[^>]*paper-hv[^>]*\\/>/g,'').replace(/ filter=\"url\\(#[^)]*-hv\\)\"/g,'').replace(/<filter id=\"[^\"]*-hv\"[\\s\\S]*?<\\/filter>/g,'');}";

const only=process.argv[2]?process.argv[2].split(',').map(Number):null;
const strs=[];
pages.forEach((pg,i)=>{
  if(only&&!only.includes(i+1)){strs.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1200"></svg>');return;}
  const s=render(pg,'omusubi-p'+(i+1)+'-');
  strs.push(s);
  console.log('p'+(i+1),(Buffer.byteLength(s)/1024).toFixed(1)+'KB');
});
let js='// おむすびころりん（src/build.js で 生成。ちょくせつ 編集しない）\n(function(){\nvar lite='+LITE+';\nvar S='+JSON.stringify(strs)+';\n'+
  'function mk(i){return function(){var s=S[i];return window.EHON_LITE===true?lite(s):s;};}\n'+
  'window.PAGES=['+pages.map((pg,i)=>'\n{text:'+JSON.stringify(pg.text)+',svg:mk('+i+')}').join(',')+'\n];\n})();\n';
fs.writeFileSync(path.join(out,'book.js'),js);
console.log('book.js',(Buffer.byteLength(js)/1024).toFixed(1)+'KB');

if(!only||only.includes(1)){
  const cv=render(pages.cover,'omusubi-cv-');
  const cj='// おむすびころりん ひょうし（src/build.js で 生成）\n(function(){\nvar lite='+LITE+';\nvar s='+JSON.stringify(cv)+';\n'+
    'window.COVERS=window.COVERS||{};\nwindow.COVERS[\'omusubi\']=function(){return window.EHON_LITE===true?lite(s):s;};\n})();\n';
  fs.writeFileSync(path.join(out,'cover.js'),cj);
  console.log('cover.js',(Buffer.byteLength(cj)/1024).toFixed(1)+'KB');
}

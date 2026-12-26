// PWAアイコン(PNG)を生成する: node tools/make-icons.js
const zlib = require('zlib'), fs = require('fs'), path = require('path');
function crc(buf){let c,t=[];for(let n=0;n<256;n++){c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;t[n]=c>>>0}
  let r=0xffffffff;for(const b of buf)r=t[(r^b)&255]^(r>>>8);return(r^0xffffffff)>>>0}
function chunk(type,data){const l=Buffer.alloc(4);l.writeUInt32BE(data.length);const td=Buffer.concat([Buffer.from(type),data]);
  const c=Buffer.alloc(4);c.writeUInt32BE(crc(td));return Buffer.concat([l,td,c])}
// ひらいた絵本の絵。u,v は中心が 0 の座標(絵は横 ±0.47、縦 ±0.34 に収まる)。[r,g,b] を返す
function roundRect(x,y,hw,hh,r){return Math.hypot(Math.max(Math.abs(x)-hw+r,0),Math.max(Math.abs(y)-hh+r,0))<r}
function heart(x,y,k){x=Math.abs(x)/k;y=-y/k;return (x*x+y*y-1)**3-x*x*y*y*y<0}
function book(u,v){
  const t=Math.abs(u)/0.42;                          // のど(中央)=0、ページの外側=1
  const p=v+0.065*Math.sin(Math.PI*Math.min(t,1)**0.6); // ページのふくらみに沿った縦位置
  const top=-0.22, bottom=0.27;
  if(t<1&&p>top&&p<bottom){
    let col=[255,253,245];                           // 紙
    const x=Math.abs(u)-0.215;                       // ページの中心からの横位置
    if(u<0){ // 左ページ: おひさまと おか の絵
      if(roundRect(x,p-0.025,0.155,0.195,0.03)){
        col=[150,214,240];                           // そら
        if(Math.hypot(u+0.285,p+0.065)<0.058) col=[255,200,60];  // おひさま
        if(Math.hypot(u+0.13,p-0.33)<0.24) col=[150,205,105];    // おくの おか
        if(Math.hypot(u+0.33,p-0.36)<0.24) col=[100,175,85];     // てまえの おか
      }
    }else{ // 右ページ: ハートと 文字の行
      if(heart(x,p+0.065,0.068)) col=[240,110,120];
      for(const [y,w] of [[0.07,0.14],[0.13,0.14],[0.19,0.09]])
        if(roundRect(x+0.14-w,p-y,w,0.014,0.014)) col=[200,178,150];
    }
    const shade=1-0.22*Math.max(0,1-t/0.16);         // のどの影
    return col.map(c=>c*shade);
  }
  if(t<1&&p>=bottom&&p<bottom+0.035) return p>bottom+0.012&&p<bottom+0.02?[205,185,150]:[238,222,190]; // 紙の束
  if(roundRect(u,v-0.02,0.47,0.32,0.045)) return Math.abs(u)<0.035?[185,50,50]:[222,75,70]; // 表紙と背
  return [255,244,214];                              // 背景(クリーム。manifest の background_color と同じ)
}
function png(size,maskable){
  const px=Buffer.alloc(size*size*4), ss=4;
  const sc = maskable ? 0.68 : 0.9; // マスカブルは安全領域(中心から半径40%の円)に収める
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    let r=0,g=0,b=0,a=0;
    for(let i=0;i<ss;i++)for(let j=0;j<ss;j++){
      const u=((x+(i+.5)/ss)/size-.5)/sc, v=((y+(j+.5)/ss)/size-.5)/sc;
      const col=book(u,v);
      r+=col[0];g+=col[1];b+=col[2];a+=255;
    }
    const n=ss*ss,o=(y*size+x)*4;px[o]=r/n;px[o+1]=g/n;px[o+2]=b/n;px[o+3]=a/n;
  }
  const raw=Buffer.alloc((size*4+1)*size);
  for(let y=0;y<size;y++){raw[y*(size*4+1)]=0;px.copy(raw,y*(size*4+1)+1,y*size*4,(y+1)*size*4)}
  const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(size,0);ihdr.writeUInt32BE(size,4);ihdr[8]=8;ihdr[9]=6;
  return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ihdr),chunk('IDAT',zlib.deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]);
}
const out=path.join(__dirname,'..','icons');
fs.mkdirSync(out,{recursive:true});
fs.writeFileSync(path.join(out,'icon-192.png'),png(192,false));
fs.writeFileSync(path.join(out,'icon-512.png'),png(512,false));
fs.writeFileSync(path.join(out,'maskable-512.png'),png(512,true));

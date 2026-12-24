// PWAアイコン(PNG)を生成する: node tools/make-icons.js
const zlib = require('zlib'), fs = require('fs'), path = require('path');
function crc(buf){let c,t=[];for(let n=0;n<256;n++){c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;t[n]=c>>>0}
  let r=0xffffffff;for(const b of buf)r=t[(r^b)&255]^(r>>>8);return(r^0xffffffff)>>>0}
function chunk(type,data){const l=Buffer.alloc(4);l.writeUInt32BE(data.length);const td=Buffer.concat([Buffer.from(type),data]);
  const c=Buffer.alloc(4);c.writeUInt32BE(crc(td));return Buffer.concat([l,td,c])}
function png(size,maskable){
  const px=Buffer.alloc(size*size*4), s=size/512, ss=3;
  const sc = maskable ? 0.62 : 0.8; // マスカブルは安全領域に収める
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    let r=0,g=0,b=0,a=0;
    for(let i=0;i<ss;i++)for(let j=0;j<ss;j++){
      const u=((x+(i+.5)/ss)/size-.5)/sc, v=((y+(j+.5)/ss)/size-.5)/sc; // -0.5..0.5 を中心に拡縮
      let col=[255,244,214]; // 背景(クリーム)
      const d=Math.hypot(u,v+0.02);
      if(d<0.40){ col=[255,170,160]; // もも
        if(Math.hypot(u+0.12,v+0.12)<0.12) col=[255,205,200]; // ハイライト
        if(Math.abs(u)<0.012&&v>0.05&&v<0.38) col=[240,130,130]; // 割れ目
      }
      if(Math.hypot(u-0.08,v+0.42)<0.1 && v<-0.36) col=[110,180,90]; // は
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

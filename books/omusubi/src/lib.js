// おむすびころりん — 水彩・ガッシュ調 SVG を つくる ための きほん ぶひん（ビルド時に node で つかう）
'use strict';

// ---- 固定シードの擬似乱数 ----
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
let _r=mulberry(1);
const L={};
L.seed=s=>{_r=mulberry(s*7919+13);};
L.rnd=()=>_r();
L.r=(a,b)=>a+(b-a)*_r();
L.ri=(a,b)=>Math.floor(L.r(a,b+1));
L.pick=arr=>arr[Math.floor(_r()*arr.length)];

// ---- 数値の書き出し（小数1けた） ----
const f=L.f=n=>{const v=Math.round(n*10)/10;return (Object.is(v,-0)?0:v).toString();};
const fi=L.fi=n=>Math.round(n).toString();

// ---- 色 ----
function hx(c){c=c.replace('#','');if(c.length===3)c=c.split('').map(x=>x+x).join('');return [0,2,4].map(i=>parseInt(c.substr(i,2),16));}
function tohex(a){return '#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');}
L.mix=(a,b,t)=>{const A=hx(a),B=hx(b);return tohex(A.map((v,i)=>v+(B[i]-v)*t));};
L.jc=(c,amt)=>{const A=hx(c);const d=L.r(-amt,amt);return tohex(A.map(v=>v+d+L.r(-amt,amt)*0.5));};
L.dark=(c,t)=>L.mix(c,'#2a1a2a',t);
L.light=(c,t)=>L.mix(c,'#fffaf0',t);

// ---- Catmull-Rom → ベジェ（なめらかな パス） ----
L.cr=function(pts,closed=true,ten=1,dec=fi){
  const n=pts.length;if(n<2)return '';
  const P=i=>closed?pts[(i%n+n)%n]:pts[Math.max(0,Math.min(n-1,i))];
  let d='M'+dec(pts[0][0])+' '+dec(pts[0][1]);
  const segs=closed?n:n-1;
  for(let i=0;i<segs;i++){
    const p0=P(i-1),p1=P(i),p2=P(i+1),p3=P(i+2);
    const c1x=p1[0]+(p2[0]-p0[0])/6*ten,c1y=p1[1]+(p2[1]-p0[1])/6*ten;
    const c2x=p2[0]-(p3[0]-p1[0])/6*ten,c2y=p2[1]-(p3[1]-p1[1])/6*ten;
    d+='C'+dec(c1x)+' '+dec(c1y)+' '+dec(c2x)+' '+dec(c2y)+' '+dec(p2[0])+' '+dec(p2[1]);
  }
  return d+(closed?'Z':'');
};

// ゆらぎ付きの まるい かたち
L.blobPts=function(cx,cy,rx,ry,o={}){
  const n=o.n||10,w=o.w==null?0.06:o.w,rot=(o.rot||0)*Math.PI/180;
  const ph1=L.r(0,6.28),ph2=L.r(0,6.28),a1=L.r(0.4,1),a2=L.r(0.3,0.8);
  const pts=[];
  for(let i=0;i<n;i++){
    const t=i/n*Math.PI*2+(o.a0||0);
    const k=1+w*(a1*Math.sin(2*t+ph1)+a2*Math.sin(3*t+ph2))*0.6+w*L.r(-0.5,0.5);
    let x=Math.cos(t)*rx*k,y=Math.sin(t)*ry*k;
    if(o.squash){ // 下を ひらたく
      if(y>0)y*=o.squash;
    }
    const X=x*Math.cos(rot)-y*Math.sin(rot),Y=x*Math.sin(rot)+y*Math.cos(rot);
    pts.push([cx+X,cy+Y]);
  }
  return pts;
};
L.blob=(cx,cy,rx,ry,o={})=>L.cr(L.blobPts(cx,cy,rx,ry,o),true,1,o.dec||fi);

// てんの ならびに ゆらぎを くわえる
L.jit=(pts,a)=>pts.map(p=>[p[0]+L.r(-a,a),p[1]+L.r(-a,a)]);
L.poly=(pts,a=0)=>{const q=a?L.jit(pts,a):pts;return 'M'+q.map(p=>fi(p[0])+' '+fi(p[1])).join('L')+'Z';};
L.shape=(pts,a=0,closed=true)=>L.cr(a?L.jit(pts,a):pts,closed);

// ---- ふでの ストローク（はしが ほそくなる ぬり形） ----
// pts: 中心線, w: 太さ, o.taper: [はじめ, おわり] の ほそり(0..1)
L.brushPts=function(pts,w,o={}){
  const n=pts.length;const t0=o.t0==null?0.15:o.t0,t1=o.t1==null?0.15:o.t1;
  const left=[],right=[];
  for(let i=0;i<n;i++){
    const a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)];
    let dx=b[0]-a[0],dy=b[1]-a[1];const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
    const t=i/(n-1);
    let k=Math.sin(Math.PI*Math.min(1,Math.max(0,t)))**0.7;
    k=t0+(1-t0)*Math.min(1,t*2.2)*(t<0.5?1:1)*(1)-0; // start
    const ks=Math.min(1,t/0.35),ke=Math.min(1,(1-t)/0.35);
    k=Math.min(t0+(1-t0)*Math.sqrt(ks),t1+(1-t1)*Math.sqrt(ke));
    const ww=w*k*(1+(o.wv||0)*L.r(-1,1))/2;
    left.push([pts[i][0]-dy*ww,pts[i][1]+dx*ww]);
    right.push([pts[i][0]+dy*ww,pts[i][1]-dx*ww]);
  }
  return left.concat(right.reverse());
};
L.brush=(pts,w,o={})=>L.cr(L.brushPts(pts,w,o),true,1,o.dec||fi);

// まっすぐ/まがった 中心線を つくる（ベジェ 3点）
L.curve=function(x0,y0,x1,y1,bend=0,n=6,jit=0){
  const mx=(x0+x1)/2,my=(y0+y1)/2;const dx=x1-x0,dy=y1-y0;const l=Math.hypot(dx,dy)||1;
  const cx=mx-dy/l*bend,cy=my+dx/l*bend;const pts=[];
  for(let i=0;i<n;i++){const t=i/(n-1);const u=1-t;
    pts.push([u*u*x0+2*u*t*cx+t*t*x1+L.r(-jit,jit),u*u*y0+2*u*t*cy+t*t*y1+L.r(-jit,jit)]);}
  return pts;
};

// ---- 要素 ----
const attr=o=>Object.keys(o).filter(k=>o[k]!=null&&o[k]!=='').map(k=>' '+k+'="'+o[k]+'"').join('');
L.attr=attr;
L.path=(d,fill,op,extra={})=>'<path d="'+d+'"'+attr(Object.assign({fill:fill,opacity:op!=null&&op<1?f(op):null},extra))+'/>';
L.ell=(cx,cy,rx,ry,fill,op,extra={})=>'<ellipse'+attr(Object.assign({cx:f(cx),cy:f(cy),rx:f(rx),ry:f(ry),fill,opacity:op!=null&&op<1?f(op):null},extra))+'/>';
L.circ=(cx,cy,rr,fill,op,extra={})=>'<circle'+attr(Object.assign({cx:f(cx),cy:f(cy),r:f(rr),fill,opacity:op!=null&&op<1?f(op):null},extra))+'/>';
L.g=(inner,extra={})=>'<g'+attr(extra)+'>'+inner+'</g>';
L.tr=(x,y,s,rot)=>{let t='translate('+f(x)+' '+f(y)+')';if(rot)t+=' rotate('+f(rot)+')';if(s!=null&&s!==1)t+=' scale('+(Array.isArray(s)?f(s[0])+' '+f(s[1]):Math.round(s*1000)/1000)+')';return t;};

// 水彩の かさね ぬり: おなじ かたちを すこし ずらして うすく かさねる
// mk(i) は i番目の パスを かえす
L.wash=function(mk,fill,o={}){
  const layers=o.layers||2;let s='';
  for(let i=0;i<layers;i++){
    const op=i===0?(o.op==null?0.92:o.op):(o.op2==null?0.28:o.op2);
    s+=L.path(mk(i),i===0?fill:(o.fill2||fill),op);
  }
  return s;
};
L.wblob=(cx,cy,rx,ry,fill,o={})=>L.wash(i=>L.blob(cx+(i?L.r(-1,1)*rx*0.04:0),cy+(i?L.r(-1,1)*ry*0.04:0),rx*(i?L.r(0.94,1.03):1),ry*(i?L.r(0.94,1.03):1),o),fill,o);

// ---- ページごとの defs ----
let C=null;
L.begin=function(prefix){C={p:prefix,defs:{},order:[]};return C;};
L.P=()=>C.p;
L.id=n=>C.p+n;
L.def=function(name,make){if(!C.defs[name]){C.defs[name]=make(C.p+name);C.order.push(name);}return 'url(#'+C.p+name+')';};
const stops=st=>st.map(s=>'<stop offset="'+s[0]+'" stop-color="'+s[1]+'"'+(s[2]!=null&&s[2]<1?' stop-opacity="'+s[2]+'"':'')+'/>').join('');
L.lin=(name,st,x1=0,y1=0,x2=0,y2=1,ex={})=>L.def(name,id=>'<linearGradient id="'+id+'"'+attr(Object.assign({x1,y1,x2,y2},ex))+'>'+stops(st)+'</linearGradient>');
L.rad=(name,st,cx=0.5,cy=0.5,rr=0.5,ex={})=>L.def(name,id=>'<radialGradient id="'+id+'"'+attr(Object.assign({cx,cy,r:rr},ex))+'>'+stops(st)+'</radialGradient>');
// ふんわり かげ・ひかり（中心から透明へ）
L.soft=(name,color,op=1)=>L.rad(name,[[0,color,op],[0.55,color,op*0.55],[1,color,0]]);
// 立体の ぬり（左上に ひかり・ふちが こい）
L.ball=(name,light,mid,edge,cx=0.38,cy=0.32)=>L.rad(name,[[0,light],[0.55,mid],[1,edge]],cx,cy,0.75);

// ---- フィルター ----
// 「-hv」は おもい（EHON_LITE で はずす）。「-bl」は ぼかしだけ（かるい）
L.fHeavy=function(name,body,region){return L.def(name+'-hv',id=>'<filter id="'+id+'" color-interpolation-filters="sRGB"'+(region||'')+'>'+body+'</filter>');};
L.fBlur=function(name,sd,region){return L.def(name+'-bl',id=>'<filter id="'+id+'"'+(region||' x="-50%" y="-50%" width="200%" height="200%"')+'><feGaussianBlur stdDeviation="'+sd+'"/></filter>');};
const U=(x,y,w,h)=>' filterUnits="userSpaceOnUse" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"';
L.U=U;

// 背景の 絵ぜんたい: ふちの ゆらぎ ＋ にじみの ムラ ＋ ふちに たまる 顔料（アンシャープ）
L.fPaint=function(o={}){
  const sc=o.scale||7,fr=o.freq||0.022;
  const lt=o.light==null?0.06:o.light,dk=o.dark==null?0.09:o.dark;
  return L.fHeavy('paint',
    '<feTurbulence type="fractalNoise" baseFrequency="'+fr+'" numOctaves="2" seed="'+(o.seed||3)+'" result="n"/>'+
    '<feDisplacementMap in="SourceGraphic" in2="n" scale="'+sc+'" xChannelSelector="R" yChannelSelector="G" result="d"/>'+
    '<feGaussianBlur in="d" stdDeviation="'+(o.edge||2.4)+'" result="b"/>'+
    '<feComposite in="d" in2="b" operator="arithmetic" k2="'+(1+(o.ek||0.6))+'" k3="-'+(o.ek||0.6)+'" result="e"/>'+
    '<feTurbulence type="fractalNoise" baseFrequency="'+(o.mfreq||'0.006 0.009')+'" numOctaves="3" seed="'+((o.seed||3)+4)+'" result="t"/>'+
    // にじみの あかるい ところ（しろく ぬける）
    '<feColorMatrix in="t" type="matrix" values="0 0 0 0 1  0 0 0 0 0.96  0 0 0 0 0.82  '+(lt*7)+' 0 0 0 -'+(lt*7*0.56)+'" result="l0"/>'+
    '<feComposite in="l0" in2="e" operator="in" result="l"/>'+
    // こい ところ（いろが たまる）
    '<feColorMatrix in="t" type="matrix" values="0 0 0 0 0.7  0 0 0 0 0.72  0 0 0 0 0.86  -'+(dk*6)+' 0 0 0 '+(dk*6*0.45)+'" result="k0"/>'+
    '<feComposite in="k0" in2="e" operator="in" result="k"/>'+
    '<feBlend in="k" in2="e" mode="multiply" result="ek"/>'+
    '<feMerge><feMergeNode in="ek"/><feMergeNode in="l"/></feMerge>',
    U(0,0,1600,1200));
};
// キャラクター用（かるめ）: ふちの ゆらぎ ＋ ムラ
L.fChar=function(o={}){
  return L.fHeavy('char',
    '<feTurbulence type="fractalNoise" baseFrequency="'+(o.freq||0.045)+'" numOctaves="2" seed="'+(o.seed||5)+'" result="n"/>'+
    '<feDisplacementMap in="SourceGraphic" in2="n" scale="'+(o.scale||5)+'" xChannelSelector="R" yChannelSelector="G" result="d"/>'+
    '<feGaussianBlur in="d" stdDeviation="'+(o.edge||1.8)+'" result="b"/>'+
    '<feComposite in="d" in2="b" operator="arithmetic" k2="1.7" k3="-0.7" result="e"/>'+
    // そとがわの ふちに 顔料が たまる
    '<feComposite in="d" in2="b" operator="out" result="r"/>'+
    '<feColorMatrix in="r" type="matrix" values="0.45 0 0 0 0  0 0.4 0 0 0  0 0 0.45 0 0.02  0 0 0 1.1 0" result="rc"/>'+
    '<feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed="'+((o.seed||5)+2)+'" result="t"/>'+
    '<feColorMatrix in="t" type="matrix" values="1.8 0 0 0 -0.1  1.8 0 0 0 -0.1  1.8 0 0 0 -0.1  0 0 0 0 1" result="g"/>'+
    '<feComposite in="e" in2="g" operator="arithmetic" k1="0.24" k2="0.76" result="m"/>'+
    '<feComposite in="m" in2="d" operator="in" result="m2"/>'+
    '<feMerge><feMergeNode in="m2"/><feMergeNode in="rc"/></feMerge>',
    ' x="-8%" y="-8%" width="116%" height="116%"');
};
// ふでの タッチを たくさん（ばらまき）: 四角い はんい の なか
L.strokes=function(x0,y0,x1,y1,n,cols,o={}){
  const items=[];const a0=o.a||0,da=o.da==null?0.3:o.da;
  for(let i=0;i<n;i++){
    const x=L.r(x0,x1),y=L.r(y0,y1);const l=L.r(o.l0||20,o.l1||60);
    items.push([L.dab(x,y,l,l*L.r(o.w0||0.12,o.w1||0.25),a0+L.r(-da,da)),L.pick(cols),L.pick(o.ops||[0.25,0.4,0.55])]);
  }
  return L.batch(items);
};
// かすれ（ドライブラシ）: ノイズで ところどころ ぬけさせる
L.fDry=function(dir='h',name){
  const bf=dir==='h'?'0.012 0.35':dir==='v'?'0.35 0.012':'0.08';
  return L.fHeavy(name||('dry'+dir),
    '<feTurbulence type="fractalNoise" baseFrequency="'+bf+'" numOctaves="2" seed="11" result="n"/>'+
    '<feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -4.5 2.9" result="a"/>'+
    '<feComposite in="SourceGraphic" in2="a" operator="in"/>',' x="-5%" y="-5%" width="110%" height="110%"');
};
// 紙の ざらざら（うわがけ。アプリが べつレイヤーに うごかす）
L.paper=function(){
  const pp=L.fHeavy('paper',
    '<feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="2" seed="8" result="n"/>'+
    '<feColorMatrix in="n" type="matrix" values="0 0 0 0 0.4  0 0 0 0 0.3  0 0 0 0 0.2  -1.5 0 0 0 0.6" result="dk"/>'+
    '<feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 0.97  1.2 0 0 0 -0.8" result="wh"/>'+
    '<feTurbulence type="fractalNoise" baseFrequency="0.02 0.03" numOctaves="3" seed="21" result="m"/>'+
    '<feColorMatrix in="m" type="matrix" values="0 0 0 0 0.42  0 0 0 0 0.32  0 0 0 0 0.24  -0.5 0 0 0 0.18" result="mm"/>'+
    '<feMerge><feMergeNode in="mm"/><feMergeNode in="dk"/><feMergeNode in="wh"/></feMerge>',U(0,0,1600,1200));
  const vg=L.rad('vign',[[0,'#5a3a20',0],[0.65,'#5a3a20',0],[1,'#4a2c18',0.2]],0.5,0.48,0.75);
  return '<rect width="1600" height="1200" fill="'+vg+'" pointer-events="none"/>'+
    '<rect width="1600" height="1200" fill="#000" filter="'+pp+'" opacity="0.7" pointer-events="none"/>';
};

// ---- かるい ぬり（はっぱ・くさ・け の タッチ）----
// アーモンド形の ひとふで: 中心(x,y), ながさ l, はば w, むき a(ラジアン)
L.dab=function(x,y,l,w,a){
  const c=Math.cos(a),s=Math.sin(a);const hx=c*l/2,hy=s*l/2,nx=-s*w,ny=c*w;
  return 'M'+fi(x-hx)+' '+fi(y-hy)+'Q'+fi(x+nx)+' '+fi(y+ny)+' '+fi(x+hx)+' '+fi(y+hy)+'Q'+fi(x-nx*0.8)+' '+fi(y-ny*0.8)+' '+fi(x-hx)+' '+fi(y-hy)+'Z';
};
// くさの は: ねもと(x,y) → さき(tx,ty)
L.blade=function(x,y,tx,ty,w,bend){
  const mx=(x+tx)/2+bend,my=(y+ty)/2;
  return 'M'+fi(x-w)+' '+fi(y)+'Q'+fi(mx-w*0.5)+' '+fi(my)+' '+fi(tx)+' '+fi(ty)+'Q'+fi(mx+w*0.5)+' '+fi(my)+' '+fi(x+w)+' '+fi(y)+'Z';
};
// おなじ いろの ものを まとめて 1つの path に（かるく する）
L.batch=function(items){ // items: [[d,color,op]]
  const m=new Map();
  for(const [d,c,op] of items){const k=c+'|'+(Math.round(op*10)/10);if(!m.has(k))m.set(k,[]);m.get(k).push(d);}
  let s='';for(const [k,ds] of m){const [c,op]=k.split('|');s+='<path d="'+ds.join('')+'" fill="'+c+'"'+(+op<1?' opacity="'+op+'"':'')+'/>';}
  return s;
};

// ---- しあげ: svg もじれつ ----
L.end=function(body,o={}){
  const paper=L.paper();
  const defs=C.order.map(k=>C.defs[k]).join('');
  const css=o.css?'<style>'+o.css+'@media (prefers-reduced-motion:reduce){.'+C.p+'a,.'+C.p+'a *{animation:none!important}}</style>':'';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1200" role="img" aria-label="'+(o.label||'')+'">'+
    '<defs>'+defs+'</defs>'+css+body+paper+'</svg>';
};

// CSS アニメーションの ヘルパー（なまえは ページの接頭辞つき）
L.kf=(name,frames)=>'@keyframes '+C.p+name+'{'+frames+'}';
L.anim=(cls,name,dur,extra='',origin='center')=>'.'+C.p+cls+'{animation:'+C.p+name+' '+dur+' '+extra+';transform-box:fill-box;transform-origin:'+origin+'}';
L.cls=(...n)=>n.map(x=>C.p+x).join(' ');

module.exports=L;

// ---- クリップ（その場かぎりの id） ----
let _cid=0;
L.clip=function(d){const id=C.p+'c'+(_cid++);C.defs[id]='<clipPath id="'+id+'"><path d="'+d+'"/></clipPath>';C.order.push(id);return 'url(#'+id+')';};
L.resetIds=()=>{_cid=0;};

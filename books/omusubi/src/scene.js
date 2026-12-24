// はいけいの ぶひん（そら・くも・やま・き・くさ・はな・いえ・あな）
'use strict';
const L=require('./lib.js');
const {f,fi,blob,brush,curve,path,ell,circ,g,tr,lin,rad,soft,clip,ball}=L;

// そら
exports.sky=function(stopsArr,o={}){
  const gsky=lin('sky',stopsArr);
  let s='<rect width="1600" height="1200" fill="'+gsky+'"/>';
  // そらの にじみ（おおきな うすい まだら）
  L.seed(o.seed||101);
  for(let i=0;i<(o.wash||5);i++){
    s+=ell(L.r(0,1600),L.r(0,o.h||500),L.r(200,420),L.r(80,160),soft('skw'+i%2,i%2?(o.washA||'#ffffff'):(o.washB||'#b9d6ee'),0.5),L.r(0.35,0.7));
  }
  return s;
};
// ひかり（たいよう・ちょうちん などの ふんわり）
exports.glow=(cx,cy,r,color,op=1,name)=>ell(cx,cy,r,r,soft(name||('glow'+color.slice(1)),color,1),op);

// くも: ふわふわの かたまり（ぼかし）
exports.cloud=function(cx,cy,w,o={}){
  L.seed(o.seed||Math.round(cx+cy));
  const c=o.color||'#ffffff',sh=o.shade||'#c7d6ea';
  let s='';
  const n=o.n||7;
  for(let i=0;i<n;i++){const t=i/(n-1)-0.5;const rx=w*L.r(0.16,0.26);
    s+=ell(cx+t*w*0.8,cy+L.r(-0.06,0.02)*w-Math.cos(t*Math.PI)*w*0.08+w*0.03,rx*1.05,rx*0.6,sh,0.55);}
  for(let i=0;i<n;i++){const t=i/(n-1)-0.5;const rx=w*L.r(0.15,0.25);
    s+=ell(cx+t*w*0.8+L.r(-8,8),cy-Math.cos(t*Math.PI)*w*0.12+L.r(-6,6),rx,rx*0.72,c,0.85);}
  s+=ell(cx-w*0.1,cy-w*0.1,w*0.25,w*0.08,'#fff',0.6);
  return g(s,{filter:L.fBlur('cl',o.blur||9),opacity:o.op||null});
};

// やまなみ（よこいっぱいの シルエット）
exports.ridge=function(y,amp,fill,o={}){
  L.seed(o.seed||Math.round(y));
  const pts=[];const step=o.step||70;
  const ph=L.r(0,6),ph2=L.r(0,6);
  for(let x=-60;x<=1660;x+=step){
    let yy=y-amp*(0.55+0.45*Math.sin(x/(o.wl||260)+ph))*(0.7+0.3*Math.sin(x/97+ph2))+L.r(-amp*0.08,amp*0.08);
    if(o.peaks)for(const p of o.peaks){yy-=p[2]*Math.max(0,1-Math.abs(x-p[0])/p[1])**1.4;}
    pts.push([x,yy]);
  }
  pts.push([1660,o.bottom||1220],[-60,o.bottom||1220]);
  const d=L.cr(pts,true,1,fi);
  let s=path(d,fill,o.op);
  if(o.edge){ // うえの ふちに こい いろの にじみ
    s+=path(L.brush(pts.slice(0,-2),o.edgeW||10,{t0:1,t1:1}),o.edge,o.edgeOp||0.25);
  }
  return s;
};

// き の しげみ: いくつかの かたまり ＋ たくさんの ふでの タッチ（ガッシュ）
// cols: [こいかげ, かげ, なか, ひかり, (つよい ひかり)]
exports.foliage=function(cx,cy,rx,ry,cols,o={}){
  L.seed(o.seed||Math.round(cx*3+cy));
  let s='';const items=[];
  let nc=o.clumps||Math.max(3,Math.round(rx*ry/9000));
  const cl=o.cl?o.cl.slice():[];if(o.cl)nc=0;
  for(let i=0;i<nc;i++){const a=L.r(0,Math.PI*2),rr=Math.sqrt(L.r(0,1))*0.6;
    cl.push([cx+Math.cos(a)*rx*rr,cy+Math.sin(a)*ry*rr*0.9,Math.min(rx,ry)*L.r(0.4,0.6)]);}
  cl.sort((p,q)=>p[1]-q[1]);
  // かげの シルエット
  let sil='';for(const [x,y,r] of cl)sil+=blob(x,y+r*0.08,r*0.88,r*0.78,{n:9,w:0.12});
  s+=path(sil,cols[0],o.baseOp||1);
  // くらい → あかるい の じゅんに ぬりかさねる
  const N=o.n||Math.round(cl.length*(12+18*Math.min(1,Math.max(o.crx||rx,rx)/350)));const sz=o.dab||1;
  const rounds=[[0,1.0,0.95],[1,0.95,0.95],[2,0.78,0.85],[3,0.6,0.8],[4,0.4,0.85]];
  for(const [ci,spread,op] of rounds){
    if(!cols[ci])continue;
    const cnt=Math.round(N*(ci===4?0.25:ci===3?0.6:ci===0?0.35:0.8));
    for(let i=0;i<cnt;i++){
      const c0=L.pick(cl);const a=L.r(0,Math.PI*2),rr=Math.pow(L.r(0,1),0.55)*spread;
      // ひかりの がわ（ひだりうえ）へ よせる
      const off=(1-spread)*c0[2]*0.55;
      const px=c0[0]-off+Math.cos(a)*c0[2]*1.08*rr,py=c0[1]-off*1.1+Math.sin(a)*c0[2]*0.95*rr;
      const l=sz*L.r(0.18,0.34)*c0[2]*(ci===4?0.7:1);
      items.push([L.dab(px,py,l,l*L.r(0.38,0.6),L.r(-1,1)+(o.dabA||0)),cols[ci],L.pick([op,op-0.2])]);
    }
  }
  s+=L.batch(items);
  return s;
};
exports.trunk=function(x,y,h,w,o={}){
  L.seed(o.seed||Math.round(x+h));
  const c=o.color||'#7a5a40',d=o.dark||'#4e3a2c';
  const bend=o.bend||0;
  let s=path(brush(curve(x,y,x+bend,y-h,bend*0.4,7,w*0.04),w,{t0:1.3,t1:0.5}),c,1);
  s+=path(brush(curve(x+w*0.25,y,x+bend+w*0.12,y-h,bend*0.4,6),w*0.35,{t0:1,t1:0.3}),d,0.4);
  s+=path(brush(curve(x-w*0.3,y-h*0.05,x+bend-w*0.2,y-h*0.9,bend*0.4,6),w*0.18,{t0:0.5,t1:0.2}),'#c9a27e',0.35);
  if(o.branches)for(const b of o.branches){s+=path(brush(curve(x+bend*b[0],y-h*b[0],x+bend*b[0]+b[1],y-h*b[0]-b[2],b[3]||0,5),w*0.4,{t0:1,t1:0.2}),c,1);}
  return s;
};

// くさ: ほそい は を たくさん（ばらつき。おなじ いろは 1つの path に まとめる）
exports.grass=function(x0,x1,y0,y1,n,cols,o={}){
  L.seed(o.seed||Math.round(x0+y0*3));
  const H=o.h||40;const items=[];
  for(let i=0;i<n;i++){
    const x=L.r(x0,x1),y=L.r(y0,y1);
    const k=o.persp?(0.4+0.6*(y-y0)/Math.max(1,y1-y0)):1;
    const h=H*k*L.r(0.5,1.3),lean=L.r(-0.45,0.45)*h+(o.wind||0)*h;
    items.push([L.blade(x,y,x+lean,y-h,(o.w||5)*k*L.r(0.6,1.3)/2,lean*0.25),L.pick(cols),L.pick([0.6,0.85,1])]);
  }
  return L.batch(items);
};
// ちいさな はな
exports.flowers=function(list,o={}){
  let s='';
  for(const fl of list){
    const [x,y,sz,c]=fl;L.seed(Math.round(x*7+y));
    s+=path(brush(curve(x,y+sz*3,x+L.r(-3,3),y,2,4),sz*0.35,{t0:1,t1:0.4}),'#6c9a55',0.8);
    for(let k=0;k<5;k++){const a=k/5*Math.PI*2+L.r(0,1);s+=ell(x+Math.cos(a)*sz*0.6,y+Math.sin(a)*sz*0.5,sz*0.55,sz*0.38,c,0.85,{transform:'rotate('+fi(a*57)+' '+f(x+Math.cos(a)*sz*0.6)+' '+f(y+Math.sin(a)*sz*0.5)+')'});}
    s+=circ(x,y,sz*0.3,o.center||'#f6d36b',0.95);
  }
  return s;
};
// あしもとの かげ
exports.shadow=(cx,cy,rx,ry,op=0.35,color='#3a2c3a')=>ell(cx,cy,rx,ry,soft('shd'+color.slice(1),color,1),op);

// ひかりの すじ
exports.rays=function(x,y,ang,len,w,n,color,op){
  let s='';L.seed(Math.round(x+ang));
  for(let i=0;i<n;i++){const a=(ang+L.r(-14,14))*Math.PI/180;const ww=w*L.r(0.4,1.2);
    const x2=x+Math.cos(a)*len,y2=y+Math.sin(a)*len;const nx=-Math.sin(a),ny=Math.cos(a);
    s+=path('M'+fi(x)+' '+fi(y)+'L'+fi(x2+nx*ww)+' '+fi(y2+ny*ww)+'L'+fi(x2-nx*ww)+' '+fi(y2-ny*ww)+'Z',lin('ray'+color.slice(1),[[0,color,op],[1,color,0]],0,0,1,0,{gradientUnits:'objectBoundingBox'}),1);}
  return s;
};

// いし・ころ
exports.stone=function(x,y,rx,ry,c='#9a9286'){
  L.seed(Math.round(x*3+y));
  return path(blob(x,y,rx,ry,{w:0.15,squash:0.6}),c,1)+path(blob(x-rx*0.2,y-ry*0.3,rx*0.6,ry*0.4,{w:0.2}),'#d8d2c6',0.5)+path(blob(x+rx*0.3,y+ry*0.2,rx*0.6,ry*0.4,{w:0.2}),'#4a4040',0.25);
};

// わらぶき やねの いえ（あしもと中心、はば 約 560×s）
exports.house=function(x,y,s,o={}){
  L.seed(o.seed||77);
  const P=L.poly;
  let S='';
  // かべ
  S+=path(P([[-250,-230],[250,-230],[252,0],[-252,0]],2),lin('wall',[[0,'#eadbbd'],[1,'#c4a982']]),1);
  S+=L.strokes(-245,-225,245,-5,40,['#b89a72','#f6ead0'],{l0:30,l1:90,a:Math.PI/2,da:0.1,ops:[0.2,0.3]});
  // はしら・はり
  for(const xx of [-246,-80,90,246])S+=path(P([[xx-8,-228],[xx+8,-228],[xx+9,0],[xx-9,0]],1),'#6e4a2e',0.92);
  S+=path(P([[-252,-236],[252,-236],[252,-214],[-252,-214]],1),'#5e3e26',0.95);
  S+=path(P([[-252,-110],[-80,-110],[-80,-98],[-252,-98]],1),'#6e4a2e',0.7);
  // いりぐち
  S+=path(P([[-62,-200],[72,-200],[72,0],[-62,0]],1.5),o.night?lin('door',[[0,'#ffe6a8'],[1,'#f3a85a']]):lin('door',[[0,'#3e2e24'],[1,'#5e4636']]),1);
  if(!o.night){S+=path(P([[8,-196],[70,-196],[70,0],[8,0]],1),'#c9b08a',0.9);for(let i=0;i<4;i++)S+=path(P([[8,-160+i*40],[70,-160+i*40],[70,-156+i*40],[8,-156+i*40]],0),'#7a5a3a',0.6);}
  // まど（れんじ）
  S+=path(P([[130,-170],[220,-170],[220,-100],[130,-100]],1.5),o.night?'#ffd98a':'#4e3c30',1);
  for(let i=0;i<5;i++)S+=path(P([[136+i*18,-170],[142+i*18,-170],[142+i*18,-100],[136+i*18,-100]],0),'#8a6a48',0.95);
  // やね（よせむね の わらぶき）
  const roof=P([[-330,-200],[-150,-470],[150,-470],[330,-200],[300,-178],[-300,-178]],3);
  S+=path(roof,lin('roof',[[0,'#dcbc7c'],[0.55,'#b88e4e'],[1,'#7d5a30']]),1);
  const rc=clip(roof);
  let RT='';const it=[];
  for(let i=0;i<Math.round(110*Math.min(1,s*1.2));i++){const yy=L.r(-470,-180);const t=(yy+470)/290;const half=150+180*t;const xx=L.r(-half,half);const ln=L.r(26,60);
    it.push([L.dab(xx,yy+ln/2,ln,L.r(2.5,4),Math.PI/2+xx/half*0.5),L.pick(['#f0d79a','#8a6434','#c9a364','#6f5028']),L.pick([0.35,0.55])]);}
  RT+=L.batch(it);
  RT+=path(P([[-340,-215],[340,-215],[340,-176],[-340,-176]],2),'#5e4226',0.35);
  RT+=path(P([[-150,-470],[150,-470],[150,-200],[-150,-200]],2),'#ffffff',0.0);
  RT+=ell(-210,-330,150,140,soft('rfl','#fff3c8',1),0.3)+ell(230,-300,170,150,soft('rfs','#3a2a20',1),0.28);
  S+=g(RT,{'clip-path':rc});
  // むね
  S+=path(P([[-170,-470],[170,-470],[150,-496],[-150,-496]],2),'#6a4a30',0.95)+path(P([[-120,-496],[120,-496],[100,-510],[-100,-510]],1),'#4e3424',0.9);
  if(o.night){S+=ell(5,-90,170,130,soft('hglow','#ffc86a',1),0.55);}
  return '<g transform="'+tr(x,y,s)+'">'+S+'</g>';
};

// ひかりの かさね（ぜんたいの いろみ）。pointer-events なし
exports.tint=function(fill,mode,op){return '<g pointer-events="none"><rect width="1600" height="1200" fill="'+fill+'" style="mix-blend-mode:'+mode+'"'+(op<1?' opacity="'+op+'"':'')+'/></g>';};

// きらきら（4つの とがり）
exports.sparkle=function(x,y,r,c='#fff8d0',cls){
  const d='M'+fi(x)+' '+fi(y-r)+'Q'+fi(x+r*0.15)+' '+fi(y-r*0.15)+' '+fi(x+r)+' '+fi(y)+'Q'+fi(x+r*0.15)+' '+fi(y+r*0.15)+' '+fi(x)+' '+fi(y+r)+'Q'+fi(x-r*0.15)+' '+fi(y+r*0.15)+' '+fi(x-r)+' '+fi(y)+'Q'+fi(x-r*0.15)+' '+fi(y-r*0.15)+' '+fi(x)+' '+fi(y-r)+'Z';
  const s=ell(x,y,r*0.9,r*0.9,soft('spk',c,0.8),0.8)+path(d,c,0.95);
  return cls?'<g class="'+cls+'">'+s+'</g>':s;
};

// あな（ねもとの ちいさな あな）: 中心 x,y はば w
exports.hole=function(x,y,w,o={}){
  L.seed(o.seed||303);
  let s='';
  s+=ell(x,y+w*0.02,w*0.85,w*0.4,soft('holes','#2a2418',1),0.6);
  // まわりの つち
  s+=path(blob(x,y+w*0.03,w*0.66,w*0.33,{w:0.08}),'#7a5a3c',0.85);
  s+=path(blob(x,y,w*0.55,w*0.26,{w:0.06}),o.glow?rad('holegw',[[0,'#e0903c'],[0.35,'#8a4a1c'],[0.75,'#2a140a'],[1,'#140a06']],0.5,0.78,0.6):rad('holeg',[[0,'#0e0806'],[0.6,'#1e120c'],[1,'#2a1a10']],0.5,0.62,0.62),1);
  s+=path(brush(curve(x-w*0.55,y-w*0.02,x+w*0.55,y-w*0.02,w*0.2,7),w*0.07,{t0:0.3,t1:0.3}),'#120a06',0.75);
  return s;
};
// き（みき・えだ・は）。x,y=ねもと、h=たかさ
exports.tree=function(x,y,h,w,o={}){
  L.seed(o.seed||Math.round(x*7+h));
  const bend=o.bend||0;const cols=o.cols;
  const tx=x+bend,ty=y-h*0.62;
  let s='';
  // えだ（さきに しげみ）
  const cl=o.cl||[];const nb=o.nb||5;const crx=o.crx||h*0.45,cry=o.cry||h*0.28;const ccx=x+bend*1.3+(o.cdx||0),ccy=y-h*0.92;
  if(!o.cl){for(let i=0;i<nb;i++){const a=-Math.PI/2+(i/(nb-1)-0.5)*2.4+L.r(-0.2,0.2);const rr=L.r(0.45,0.85);
    cl.push([ccx+Math.cos(a)*crx*rr,ccy+Math.sin(a)*cry*rr*1.2+cry*0.3,Math.min(crx,cry)*L.r(0.5,0.75)]);}
    cl.push([ccx,ccy,Math.min(crx,cry)*0.8]);}
  let br='';
  for(const c of cl){br+=path(brush(curve(tx,ty,c[0],c[1]+c[2]*0.3,L.r(-30,30),6),w*L.r(0.22,0.34),{t0:1,t1:0.3}),o.color||'#6e4e36',1);}
  // みき
  const tp=[[x-w*0.85,y+4],[x-w*0.55,y-h*0.08],[x-w*0.42+bend*0.4,y-h*0.35],[tx-w*0.3,ty],[tx+w*0.3,ty],[x+w*0.42+bend*0.4,y-h*0.35],[x+w*0.55,y-h*0.08],[x+w*0.9,y+4]];
  const tpath=L.cr(tp,true);
  s+=br+path(tpath,lin('bark',[[0,'#9a7656'],[0.45,'#7a5a40'],[1,'#4a3426']],0,0,1,0),1);
  const cp=clip(tpath);
  let B='';
  B+=L.strokes(x-w,y-h*0.65,x+w,y,Math.round(h/12),['#3e2c20','#a88866','#5e4432'],{l0:h*0.08,l1:h*0.22,a:Math.PI/2,da:0.12,w0:0.06,w1:0.12,ops:[0.3,0.45]});
  B+=ell(x-w*0.35,y-h*0.3,w*0.3,h*0.3,soft('barkl','#f2dcb0',1),0.35);
  s+=g(B,{'clip-path':cp});
  if(cols)s+=exports.foliage(ccx,ccy,crx,cry,cols,{cl,seed:(o.seed||1)+3,dab:o.dab||1.1});
  return s;
};
// き の ね（あなの まわり）
exports.roots=function(x,y,w,o={}){
  L.seed(o.seed||304);let s='';
  const c=o.color||'#7a5a40';
  for(let i=0;i<5;i++){const sg=i%2?1:-1;const k=0.4+i*0.15;
    s+=path(brush(curve(x+sg*w*0.15*k,y-w*0.6,x+sg*w*(0.6+k*0.6),y+L.r(-w*0.05,w*0.2),sg*w*0.15,6),w*(0.22-i*0.025),{t0:1,t1:0.1}),c,1);
    s+=path(brush(curve(x+sg*w*0.15*k,y-w*0.62,x+sg*w*(0.6+k*0.6),y+L.r(-w*0.08,w*0.1),sg*w*0.15,6),w*(0.07),{t0:1,t1:0.1}),'#c9a27e',0.35);
  }
  return s;
};
// ちょうちん（なか 中心）
exports.lantern=function(x,y,s,o={}){
  L.seed(o.seed||Math.round(x+y));
  const lit=o.lit!==false;
  let S='';
  S+=path(brush([[0,-160],[0,-62]],4),'#3a2a20',0.8);
  S+=path(L.poly([[-24,-62],[24,-62],[19,-50],[-19,-50]],0.5),'#3a2a20',0.9);
  S+=path(blob(0,0,44,54,{w:0.05}),lit?rad('lant',[[0,'#fff3c4'],[0.5,'#ffb35c'],[1,'#e0663c']],0.45,0.4,0.6):'#a8584a',1);
  for(let i=-3;i<=3;i++)S+=path(brush(curve(-44*Math.sqrt(1-(i/4)**2),i*14,44*Math.sqrt(1-(i/4)**2),i*14,-3,5),2.4),'#b14a32',0.35);
  S+=path(L.poly([[-20,50],[20,50],[17,62],[-17,62]],0.5),'#3a2a20',0.9);
  S+=ell(-14,-18,10,16,'#fff',lit?0.45:0.15);
  return '<g transform="'+tr(x,y,s)+'">'+S+'</g>';
};
exports.lanternGlow=(x,y,s,op=0.6)=>ell(x,y,170*s,170*s,soft('lglow','#ffc46a',1),op);
// うす と もち
exports.usu=function(x,y,s,o={}){
  L.seed(77);let S='';
  S+=ell(0,6,120,18,'#2a1a10',0.25);
  S+=path(L.shape([[-100,-150],[100,-150],[90,-100],[80,-40],[96,0],[-96,0],[-80,-40],[-90,-100]],2),lin('usug',[[0,'#b98a5a'],[0.5,'#8a5f3a'],[1,'#6a4528']],0,0,1,0),1);
  for(let i=0;i<5;i++){const xx=L.r(-70,70);S+=path(brush(curve(xx,-140,xx*1.05,-10,L.r(-6,6),5),L.r(3,6)),'#4e321c',0.35);}
  S+=ell(0,-150,100,26,'#a87a4c')+ell(0,-148,80,18,'#5e3e24');
  S+=path(blob(0,-158,66,26,{w:0.08,squash:0.5}),ball('mochi','#ffffff','#fbf7ee','#e2dccd',0.4,0.3),1)+ell(-20,-168,20,7,'#fff',0.8);
  return '<g transform="'+tr(x,y,s)+'">'+S+'</g>';
};
exports.kine=function(len=200){
  let S=path(brush([[0,0],[0,len]],12,{t0:1,t1:1}),'#b98a5a',1);
  S+=path(L.poly([[-60,len-10],[60,len-10],[62,len+40],[-62,len+40]],1.5),lin('kineg',[[0,'#c99a68'],[1,'#7a5230']],0,0,0,1),1);
  S+=ell(-62,len+15,10,25,'#8a5f3a')+ell(62,len+15,10,25,'#a87a4c');
  return S;
};
// ゆげ
exports.steam=function(x,y,s,cls){
  let S='';
  for(let i=0;i<3;i++){S+='<g class="'+cls+'" style="animation-delay:-'+(i*1.3)+'s">'+path(brush(curve(x+(i-1)*26*s,y,x+(i-1)*26*s+10*s,y-100*s,(i%2?18:-18)*s,6),22*s,{t0:0.4,t1:0}),'#ffffff',0.5)+'</g>';}
  return g(S,{filter:L.fBlur('stm',5)});
};
// つき
exports.moon=(x,y,r)=>ell(x,y,r*3,r*3,soft('moong','#fff4c8',1),0.45)+circ(x,y,r,rad('moonb',[[0,'#fffbe8'],[0.7,'#fff0c0'],[1,'#f6dc98']],0.4,0.35,0.7))+circ(x+r*0.25,y+r*0.1,r*0.18,'#e8d29a',0.4)+circ(x-r*0.3,y+r*0.35,r*0.12,'#e8d29a',0.35);
// とり（とおくの）
exports.bird=(x,y,s,cls)=>'<g transform="'+tr(x,y,s)+'"><g class="'+cls+'">'+path('M-24 0Q-12 -12 0 2Q12 -12 24 0Q12 -6 0 8Q-12 -6 -24 0Z','#4a4050',0.75)+'</g></g>';
// ござ（しきもの）
exports.mat=function(x,y,w,h){
  L.seed(55);let s=path(L.poly([[x-w,y-h],[x+w,y-h*1.05],[x+w*1.06,y+h],[x-w*1.04,y+h*0.98]],2),'#d9c08a',0.97);
  const it=[];for(let i=-w;i<w;i+=9)it.push([L.dab(x+i*1.025,y,h*2,2,Math.PI/2+i/w*0.03),L.pick(['#b8995e','#efdcae']),0.45]);
  s+=L.batch(it)+path(brush([[x-w,y-h],[x+w,y-h*1.05]],7),'#8a6a3a',0.7)+path(brush([[x-w*1.04,y+h*0.98],[x+w*1.06,y+h]],8),'#8a6a3a',0.7);
  return s;
};

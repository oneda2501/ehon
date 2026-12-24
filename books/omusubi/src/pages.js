// 各ページ（text と え）
'use strict';
const L=require('./lib.js');
const C=require('./chars.js');
const S=require('./scene.js');
const {f,fi,blob,brush,curve,path,ell,circ,g,tr,lin,rad,soft}=L;
const K=C.K;

// みどり の パレット（こいかげ → つよい ひかり）
const GREEN=['#2f553d','#4a7a4a','#6f9c55','#a3c46c','#d6e39a'];

// ---- よく つかう ぶひん ----
function butterfly(x,y,s,c,cls){
  const w=ell(-9,-4,10,7,c,0.9,{transform:'rotate(-25 -9 -4)'})+ell(-7,5,6,5,c,0.8)+ell(9,-4,10,7,c,0.9,{transform:'rotate(25 9 -4)'})+ell(7,5,6,5,c,0.8);
  return '<g transform="'+tr(x,y,s)+'"><g class="'+cls+'">'+w+ell(0,0,2,8,'#5a4030')+'</g></g>';
}
// しばの たば（よこ むき）
function shiba(x,y,s,seed=901){
  L.seed(seed);const it=[];
  for(let i=0;i<30;i++){const a=L.r(-0.1,0.1);const ln=L.r(150,210);const yy=L.r(-26,26);const x0=L.r(-12,12);
    it.push([brush([[x0-ln/2,yy+a*-ln/2],[x0,yy],[x0+ln/2,yy+a*ln/2]],L.r(5,8),{t0:0.7,t1:0.3}),L.pick(['#7a5636','#a37a4c','#5e4430','#c49a62']),0.9]);}
  let S2=L.batch(it)+path(brush([[-30,-32],[-26,32]],10),'#c9a86a',0.95)+path(brush([[34,-32],[30,32]],10),'#c9a86a',0.95);
  return '<g transform="'+tr(x,y,s)+'">'+S2+'</g>';
}
// せおいこ（せなかの しば）。person の back に わたす
const backShiba=dy=>'<g transform="translate(46 '+(dy-330)+') rotate(-72)">'+shiba(0,0,1,903)+'</g>'+path(brush([[-60,dy-250],[-70,dy-470]],10),'#8a6440',1)+path(brush([[60,dy-250],[70,dy-470]],10),'#8a6440',1);
// あなの てまえの ふち（ねずみや おむすびの うえに かさねる）
function holeLip(x,y,w,c='#6e5034'){L.seed(7);return path(brush(curve(x-w*0.6,y+w*0.02,x+w*0.6,y+w*0.02,w*0.56,9),w*0.07,{t0:0.1,t1:0.1}),c,0.85)+S.grass(x-w*0.5,x+w*0.5,y+w*0.28,y+w*0.36,22,['#4a7a4a','#6f9c55','#86ad62'],{h:w*0.22,w:w*0.05,seed:x});}

// あなから のぞく（あなの そとがわ したは かくす）
function peek(x,y,w,inner){
  const d='M'+fi(x-w*0.55)+' '+fi(y-500)+'H'+fi(x+w*0.55)+'V'+fi(y)+'A'+fi(w*0.55)+' '+fi(w*0.26)+' 0 0 1 '+fi(x-w*0.55)+' '+fi(y)+'Z';
  return g(inner,{'clip-path':L.clip(d)});
}
// とおくの もり（やまの ふちに き の タッチ）
function forestBand(y,amp,cols,o={}){
  L.seed(o.seed||Math.round(y));
  // き の あたまが ならぶ シルエット
  const pts=[];let x=-60;
  while(x<1680){const w=L.r(30,70)*(o.k||1);const top=y-amp*(0.4+0.6*L.r(0,1))*(0.75+0.25*Math.sin(x/170));
    pts.push([x,top+w*0.32]);pts.push([x+w*0.2,top+w*0.05]);pts.push([x+w*0.5,top-w*0.04]);pts.push([x+w*0.8,top+w*0.08]);x+=w;}
  pts.push([1680,y+amp+40],[-60,y+amp+40]);
  let s=path(L.cr(pts,true),cols[1],1);
  const it=[];
  for(let i=0;i<(o.n||150);i++){
    const px=L.r(-20,1620);const py=y-amp*L.r(-0.2,0.9);
    const c=py<y-amp*0.4?L.pick([cols[2],cols[3]]):L.pick([cols[0],cols[1],cols[2]]);
    const h=L.r(14,30)*(o.k||1);
    it.push([L.dab(px,py,h,h*L.r(0.45,0.7),L.r(-0.6,0.6)),c,L.pick([0.5,0.7])]);
  }
  s+=L.batch(it);
  s+=ell(800,y+amp*0.6,1000,amp*0.9,soft('fmist',o.mist||'#eef0e4',1),0.5);
  return s;
}
// じめんの ぬり（よこの ふでの あと）
function groundStrokes(x0,y0,x1,y1,n,cols,o={}){const s=L.strokes(x0,y0,x1,y1,n,cols,Object.assign({l0:110,l1:280,w0:0.1,w1:0.2,da:0.1,ops:[0.12,0.2,0.28]},o));return o.clip?g(s,{'clip-path':L.clip(o.clip)}):s;}

// やまの けしき（そら〜おか）
function landscape(o){
  let s='';
  s+=S.sky(o.sky,{h:450,seed:o.seed||1,washA:o.washA,washB:o.washB});
  if(o.sun)s+=S.glow(o.sun[0],o.sun[1],o.sun[2],o.sun[3],o.sun[4]||0.9);
  s+=L.strokes(0,0,1600,o.horizon||480,32,o.skyStrokes||['#ffffff','#d8e8f4','#a9c9e6'],{l0:140,l1:360,w0:0.05,w1:0.1,da:0.1,ops:[0.15,0.25]});
  for(const c of o.clouds||[])s+=S.cloud(c[0],c[1],c[2],{seed:c[3]||c[0],color:o.cloudC,shade:o.cloudS});
  s+=S.ridge(o.y1||560,o.a1||150,o.far||'#a9bfd6',{seed:(o.seed||1)+2,peaks:o.peaks||[[420,300,120],[1180,380,70]],step:60});
  s+=ell(800,(o.y1||560)+10,1000,90,soft('mist',o.mist||'#f4f2ea',1),0.85);
  s+=S.ridge(o.y2||650,o.a2||100,o.far2||'#8fae9e',{seed:(o.seed||1)+5,peaks:o.peaks2||[[1350,350,80]]});
  s+=ell(800,(o.y2||650)+20,1000,70,soft('mist',o.mist||'#f4f2ea',1),0.6);
  return s;
}

// アニメの きほん
const CSS_BLINK=()=>L.kf('bk','0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}')+L.anim('blink','bk','4.6s','infinite')+L.anim('blink2','bk','5.3s','infinite -2s');
const CSS_BOB=()=>L.kf('bob','0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}')+L.anim('bob','bob','2.4s','infinite ease-in-out')+L.anim('bob2','bob','2.8s','infinite ease-in-out -1.2s')+L.anim('bob3','bob','2.1s','infinite ease-in-out -.6s');
const CSS_BREATH=()=>L.kf('br','0%,100%{transform:scale(1,1)}50%{transform:scale(1.012,.99)}')+L.anim('breath','br','3.6s','infinite ease-in-out','50% 100%');
const CSS_TWINKLE=()=>L.kf('tw','0%,100%{opacity:.2;transform:scale(.6)}50%{opacity:1;transform:scale(1)}')+L.anim('tw','tw','2.2s','infinite ease-in-out')+L.anim('tw2','tw','2.9s','infinite ease-in-out -1s')+L.anim('tw3','tw','1.8s','infinite ease-in-out -.5s');
const A=(...n)=>L.cls('a',...n);
// うごかす ための ラッパー（transform 属性を もたない）
const wrap=(inner,cls)=>'<g class="'+cls+'">'+inner+'</g>';
// 1かいだけ うごいて とまる / くりかえす
const once=(cls,name,dur,frames,delay='0s',origin='center')=>L.kf(name,frames)+'.'+L.P()+cls+'{animation:'+L.P()+name+' '+dur+' ease-in-out '+delay+' both;transform-box:fill-box;transform-origin:'+origin+'}';

// ----------------------------------------------------------
const pages=[];

// ==== p1 ひょうし ====
function coverArt(){
  let bg=landscape({sky:[[0,'#8cbde4'],[0.4,'#c4def0'],[0.7,'#f3efdc'],[1,'#f8e7c4']],sun:[1180,330,360,'#fff3cf'],
    clouds:[[330,150,300,3],[1350,120,260,4]],y1:600,a1:130,y2:690,a2:90,peaks:[[260,280,110],[1000,360,90]],peaks2:[[1450,300,60]]});
  bg+=forestBand(770,50,['#5d7f62','#7c9c78','#9bb88a','#c2d4a2'],{seed:7});
  // おか（ひだりうえ → みぎした の さかみち）
  bg+=path(L.shape([[-40,760],[300,740],[700,790],[1100,880],[1660,900],[1660,1220],[-40,1220]],0),lin('slope',[[0,'#b4d277'],[0.4,'#8fbb5c'],[1,'#5e8f45']]),1);
  bg+=groundStrokes(0,760,1600,1200,170,['#c8dc8a','#6f9c49','#e6d98e','#4f7d3d']);
  bg+=path(brush([[120,770],[420,800],[760,880],[1050,960],[1300,1040]],70,{t0:0.4,t1:1}),'#e3cf9a',0.55);
  bg+=S.grass(0,1600,790,1050,150,['#5d8a4f','#86ad62','#b9d27e','#4a7a4a'],{h:30,persp:true,seed:5});
  bg+=S.shadow(1150,1050,360,60,0.45,'#2c4a3a');
  bg+=S.tree(1290,1040,640,130,{seed:12,bend:-50,cols:GREEN,crx:330,cry:170,cdx:-10,dab:0.9});
  bg+=S.hole(1075,1055,190,{glow:true,seed:15});
  bg+=S.flowers([[300,1080,12,'#fff7ec'],[420,1150,10,'#f3c4d2'],[560,1060,9,'#fff6d8'],[980,1160,12,'#f3c4d2'],[700,1170,11,'#fff7ec']]);
  let body=g(bg,{filter:L.fPaint()});
  // ねずみ（あなから のぞく）
  body+=peek(1075,1055,190,wrap(C.mouse(1075,1110,1.05,{vest:'#d9534f',band:'#f6f1e6',expr:'happy',look:-6,armL:160,armR:150,tap:true,blink:A('blink')}),A('peek')));
  body+=holeLip(1075,1055,190);
  // おむすび
  body+=S.shadow(840,1000,150,22,0.4);
  body+=wrap(C.omusubi(840,885,1.8,{tap:true,cls:A('roll')}),A('hop'));
  body+=path(brush(curve(640,850,720,840,-8,5),12,{t0:0,t1:0.6}),'#ffffff',0.55)+path(brush(curve(650,910,720,910,-6,5),9,{t0:0,t1:0.6}),'#ffffff',0.45);
  // おじいさん
  body+=S.shadow(560,955,140,22,0.35);
  body+=C.oji(560,950,1.1,{lean:10,armL:-10,armR:85,frontR:true,legL:-22,legR:24,expr:'oh',look:7,blink:A('blink2'),clsArmR:A('reach')});
  let fx='';for(let i=0;i<7;i++){L.seed(200+i);fx+='<g class="'+A('leaf'+(i%3))+'" style="animation-delay:-'+(i*1.7)+'s">'+path(L.dab(L.r(300,1300),L.r(300,700),26,9,L.r(0,3)),L.pick(['#a3c46c','#f3c4d2','#d6e39a']),0.85)+'</g>';}
  body+=fx;
  const css=CSS_BLINK()+
    L.kf('rl','0%,100%{transform:rotate(-7deg)}50%{transform:rotate(9deg)}')+L.anim('roll','rl','1.6s','infinite ease-in-out')+
    L.kf('hp','0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}')+L.anim('hop','hp','0.8s','infinite ease-in-out')+
    L.kf('pk','0%,100%{transform:translateY(8px)}40%,70%{transform:translateY(-6px)}')+L.anim('peek','pk','3.4s','infinite ease-in-out')+
    L.kf('rc','0%,100%{transform:rotate(0)}50%{transform:rotate(-10deg)}')+L.anim('reach','rc','1.6s','infinite ease-in-out','50% 0%')+
    L.kf('lf','0%{transform:translate(0,0) rotate(0);opacity:0}15%{opacity:1}100%{transform:translate(-260px,320px) rotate(300deg);opacity:0}')+
    L.anim('leaf0','lf','9s','infinite linear')+L.anim('leaf1','lf','11s','infinite linear')+L.anim('leaf2','lf','13s','infinite linear');
  return {body,css};
}
pages[0]={text:'おむすびころりん',label:'さかみちを ころがる おむすびと おじいさん',build:coverArt};

// ==== p2 あさ、いえの まえ ====
pages[1]={
  text:'むかしむかし、やまの ふもとに\nやさしい おじいさんと おばあさんが いました。\n「はい、おべんとうの おむすびですよ」\n「ありがとう。いってきます」',
  label:'あさ、おばあさんから おべんとうを うけとる おじいさん',
  build(){
    let bg=landscape({sky:[[0,'#93bde3'],[0.35,'#c9d9ea'],[0.62,'#f8dcc0'],[0.8,'#fde6c4'],[1,'#fbefd6']],sun:[1240,470,380,'#ffe7b0',1],
      clouds:[[260,130,280,6],[860,90,220,7]],cloudC:'#fff4ea',cloudS:'#e9c9c4',far:'#b7b7d2',far2:'#9fb3a6',mist:'#fbe9d6',
      y1:600,a1:170,y2:700,a2:80,peaks:[[900,360,120],[1500,260,90]],skyStrokes:['#fff1e0','#f6d2b8','#c9d6ea']});
    bg+=S.glow(1240,470,90,'#fff8e0',1,'sunc');
    bg+=forestBand(770,46,['#5f7a66','#7f9a7c','#a8bb8c','#d9cf9c'],{seed:9});
    bg+=path(L.shape([[-40,770],[500,760],[1000,790],[1660,780],[1660,1220],[-40,1220]],0),lin('yard',[[0,'#b9cf7c'],[0.5,'#a3c06a'],[1,'#7da452']]),1);
    bg+=groundStrokes(0,770,1600,1200,150,['#d6dc96','#7da452','#efd9a4','#5d8a4f']);
    bg+=path(L.shape([[600,1220],[760,1000],[900,880],[1000,800],[1040,790],[1000,880],[1060,1000],[1250,1220]],0),'#e9d3a2',0.7);
    bg+=S.shadow(420,915,380,40,0.35);
    bg+=S.house(420,905,1.0,{seed:21});
    bg+=S.tree(1450,900,520,46,{seed:22,bend:-10,cols:GREEN,crx:200,cry:150});
    for(let i=0;i<9;i++){L.seed(60+i);bg+=circ(1300+L.r(0,260),380+L.r(0,160),11,'#ee8a3a',0.95)+circ(1297+L.r(0,2),377,3,'#fff',0);}
    bg+=S.grass(0,1600,1000,1200,140,['#5d8a4f','#86ad62','#b9d27e'],{h:40,persp:true,seed:24});
    bg+=S.flowers([[160,1120,12,'#fff7ec'],[300,1160,10,'#f6e08a'],[1350,1130,12,'#f3c4d2'],[1500,1170,11,'#fff7ec']]);
    let body=g(bg,{filter:L.fPaint()});
    body+=S.steam(330,440,1.1,A('steam'));
    body+=S.bird(980,240,1,A('bird'))+S.bird(1060,280,0.7,A('bird2'));
    body+=S.shadow(800,1060,140,22,0.35);
    body+=wrap(C.oba(800,1055,1.08,{armL:10,armR:62,frontR:true,expr:'smile',look:6,blink:A('blink'),handR:(x,y)=>C.bundle(x,y+18,0.8,false)}),A('breath'));
    body+=S.shadow(1120,1080,150,22,0.35);
    body+=C.oji(1120,1075,1.12,{armL:58,armR:150,frontL:true,expr:'joy',look:-6,blink:A('blink2'),clsArmR:A('wave'),tap:true});
    const css=CSS_BLINK()+CSS_BREATH()+
      L.kf('st','0%{transform:translateY(0) scale(.8);opacity:0}30%{opacity:.8}100%{transform:translateY(-120px) scale(1.4);opacity:0}')+L.anim('steam','st','4s','infinite ease-out')+
      L.kf('wv','0%,100%{transform:rotate(0)}50%{transform:rotate(16deg)}')+L.anim('wave','wv','1.4s','infinite ease-in-out','50% 0%')+
      L.kf('fl','0%,100%{transform:scaleY(1)}50%{transform:scaleY(-.6)}')+L.anim('bird','fl','.5s','infinite')+L.anim('bird2','fl','.6s','infinite -.2s');
    return {body,css};
  }
};

// ==== p3 やまで しばかり、おひる ====
pages[2]={
  text:'おじいさんは やまで しばかり。\nよいしょ、よいしょ、いっしょうけんめい。\n「さあ、おひるに しよう」',
  label:'やまで おべんとうを ひらく おじいさん',
  build(){
    let bg=landscape({sky:[[0,'#78acdc'],[0.45,'#b6d6ef'],[0.75,'#e8f1ee'],[1,'#f4f0dc']],sun:[1320,140,330,'#fff6d8'],
      clouds:[[420,170,340,3],[1000,100,240,4],[1500,300,280,5]]});
    bg+=forestBand(760,56,['#55785c','#7a9a78','#9bb88a','#c8d8a4'],{seed:11});
    bg+=path(L.shape([[-40,800],[600,780],[1100,820],[1660,800],[1660,1220],[-40,1220]],0),lin('hill3',[[0,'#b4d277'],[0.5,'#93bd5e'],[1,'#6f9c49']]),1);
    bg+=groundStrokes(0,790,1600,1200,170,['#c8dc8a','#6f9c49','#e6d98e','#4f7d3d']);
    bg+=ell(520,1010,560,120,soft('tshade','#2c4a3a',1),0.5);
    bg+=S.grass(0,1600,830,1020,150,['#6f9c49','#8dba5a','#b9d27e','#5d8a4f'],{h:34,seed:3,persp:true});
    bg+=S.tree(230,1010,880,130,{seed:4,bend:50,cols:GREEN,crx:420,cry:230,cdx:60});
    for(let i=0;i<9;i++){L.seed(70+i);bg+=ell(L.r(380,900),L.r(960,1080),L.r(20,46),L.r(6,12),'#f4f2b0',0.35);}
    bg+=S.flowers([[1000,960,8,'#f7f2f0'],[1150,990,9,'#f3c4d2'],[1420,1010,10,'#fff6d8'],[1300,920,7,'#f7f2f0'],[1230,1060,8,'#d9c6f0']]);
    let body=g(bg,{filter:L.fPaint()});
    body+=g(shiba(1000,1060,1.15),{filter:L.fChar()});
    body+=S.shadow(640,1070,230,34,0.45);
    body+=wrap(C.oji(640,1070,1.25,{pose:'sit',armL:-40,armR:-44,expr:'smile',look:4,tap:true,armsFront:true,blink:A('blink'),
      handR:(x,y)=>C.bundle(x-26,y+6,0.8,true)+C.omusubi(x-34,y-26,0.4,{nofilter:true})}),A('breath'));
    let fg=S.grass(0,1600,1130,1210,110,['#4f7d3d','#6f9c49','#3f6b45','#8dba5a'],{h:70,w:7,seed:21});
    fg+=S.flowers([[120,1150,13,'#fff7ec'],[260,1175,11,'#f3c4d2'],[1480,1150,13,'#fff7ec'],[1380,1180,11,'#f6e08a']]);
    body+=g(fg,{filter:L.fChar()});
    body+=butterfly(1200,620,1.4,'#f6d36b',A('fly1'))+butterfly(1380,760,1.1,'#f7f2f0',A('fly2'));
    const css=L.kf('fl','0%{transform:translate(0,0) scaleX(1)}25%{transform:translate(-60px,-40px) scaleX(.4)}50%{transform:translate(-120px,10px) scaleX(1)}75%{transform:translate(-50px,40px) scaleX(.4)}100%{transform:translate(0,0) scaleX(1)}')+
      L.anim('fly1','fl','7s','infinite ease-in-out')+L.anim('fly2','fl','9s','infinite ease-in-out -3s')+CSS_BLINK()+CSS_BREATH();
    return {body,css};
  }
};

// ==== p4 おむすびが ころん ====
pages[3]={
  text:'つつみを ひらいた そのとき、\nおむすびが ころん！\nころころ ころりん、さかみちを ころがります。',
  label:'さかみちを ころがる おむすび',
  build(){
    let bg=landscape({sky:[[0,'#7fb3df'],[0.5,'#bcd9ef'],[1,'#eef1e2']],sun:[300,120,300,'#fff6d8'],
      clouds:[[700,140,300,8],[1300,90,260,9]],y1:640,a1:160,y2:760,a2:110,peaks:[[900,400,90]],peaks2:[[1100,400,60]],far2:'#9ab8a4'});
    bg+=forestBand(860,60,['#55785c','#7a9a78','#9bb88a','#c8d8a4'],{seed:13});
    const slope4=L.shape([[-40,640],[300,650],[620,760],[1000,930],[1660,1060],[1660,1220],[-40,1220]],0);
    bg+=path(slope4,lin('slp',[[0,'#bad67c'],[0.5,'#93bd5e'],[1,'#5e8f45']],0,0,0.3,1),1);
    bg+=groundStrokes(0,640,1600,1200,190,['#c8dc8a','#6f9c49','#e6d98e','#4f7d3d'],{a:0.35,clip:slope4});
    bg+=path(brush([[60,700],[360,720],[700,830],[1000,960],[1300,1060],[1640,1120]],90,{t0:0.5,t1:1}),'#e6d4a0',0.6);
    bg+=path(brush([[60,700],[360,720],[700,830],[1000,960],[1300,1060],[1640,1120]],30,{t0:0.5,t1:1}),'#f8ecc8',0.45);
    bg+=S.grass(0,1600,680,1100,170,['#5d8a4f','#86ad62','#b9d27e','#4a7a4a'],{h:32,persp:true,seed:6});
    bg+=S.trunk(120,760,420,60,{seed:31});
    bg+=S.foliage(130,330,170,150,GREEN,{seed:32});
    bg+=S.stone(880,940,30,16)+S.stone(1180,1000,22,12);
    bg+=S.flowers([[480,860,9,'#fff7ec'],[1450,980,10,'#f3c4d2'],[560,1100,12,'#fff6d8'],[1100,1150,12,'#fff7ec']]);
    let body=g(bg,{filter:L.fPaint()});
    body+=S.shadow(380,770,140,22,0.4);
    body+=C.bundle(500,770,0.9,true);
    body+=C.oji(380,760,0.95,{lean:8,armL:20,armR:100,expr:'oh',look:7,blink:A('blink'),legR:18,legL:-12,clsArmR:A('reach'),tap:true});
    body+=path(brush(curve(620,780,880,880,-30,6),16,{t0:0,t1:0.5}),'#fffaf0',0.5)+path(brush(curve(650,830,900,920,-30,6),10,{t0:0,t1:0.5}),'#fffaf0',0.4);
    body+=wrap(wrap(C.omusubi(0,0,1.1,{tap:true}),A('spin')),A('go'));
    const css=CSS_BLINK()+
      L.kf('go','0%{transform:translate(960px,890px)}50%{transform:translate(1080px,950px)}100%{transform:translate(960px,890px)}')+'.'+L.P()+'go{animation:'+L.P()+'go 3s infinite ease-in-out}'+
      L.kf('sp','0%{transform:rotate(0)}100%{transform:rotate(360deg)}')+L.anim('spin','sp','1.2s','infinite linear')+
      L.kf('rc','0%,100%{transform:rotate(0)}50%{transform:rotate(-14deg)}')+L.anim('reach','rc','1.2s','infinite ease-in-out','50% 0%');
    return {body,css};
  }
};

// ==== p5 すっとん、あなへ ====
pages[4]={
  text:'「まてまて、おむすび！」\nころころ ころりん……すっとん！\nおむすびは、きの ねもとの あなに おちました。',
  label:'き の ねもとの あなに おちる おむすび',
  build(){
    let bg=S.sky([[0,'#9cc7e2'],[0.5,'#d3e6df'],[1,'#f2ecd2']],{h:400,seed:4});
    bg+=S.glow(200,100,420,'#fff6d0',0.9);
    bg+=S.ridge(620,120,'#a8c0c0',{seed:41,step:60});
    bg+=forestBand(700,80,['#4f735a','#6f9274','#93b086','#bfd2a0'],{seed:42});
    bg+=path(L.shape([[-40,780],[500,800],[1100,820],[1660,800],[1660,1220],[-40,1220]],0),lin('gr5',[[0,'#a9cc70'],[0.6,'#86b257'],[1,'#5e8f45']]),1);
    bg+=groundStrokes(0,790,1600,1200,170,['#c8dc8a','#6f9c49','#e6d98e','#4f7d3d']);
    bg+=S.rays(150,-50,52,1200,90,5,'#fff8d8',0.35);
    bg+=S.shadow(1080,1040,420,70,0.5,'#2c4a3a');
    bg+=S.tree(1190,1015,1150,165,{seed:43,bend:-30,cols:GREEN,crx:440,cry:240,cdx:40});
    bg+=S.hole(1000,1000,170,{seed:46});
    bg+=S.grass(0,1600,820,1050,150,['#5d8a4f','#86ad62','#b9d27e','#4a7a4a'],{h:34,persp:true,seed:47});
    bg+=S.flowers([[700,960,10,'#fff7ec'],[820,1110,12,'#f3c4d2'],[300,1120,12,'#fff6d8'],[1500,1100,12,'#fff7ec']]);
    let body=g(bg,{filter:L.fPaint()});
    body+=wrap(C.omusubi(0,0,0.72,{tap:true}),A('drop'));
    body+=holeLip(1000,1000,170);
    body+=S.shadow(470,1080,150,24,0.4);
    body+=C.oji(470,1070,1.15,{lean:14,armL:-10,armR:82,legL:-24,legR:26,expr:'oh',look:8,blink:A('blink'),tap:true,frontR:true});
    body+=path(brush(curve(220,900,300,880,0,4),8,{t0:0,t1:0.6}),'#fff',0.5)+path(brush(curve(200,960,290,950,0,4),7,{t0:0,t1:0.6}),'#fff',0.4);
    const css=CSS_BLINK()+
      L.kf('drop','0%{transform:translate(760px,900px) rotate(0)}35%{transform:translate(900px,930px) rotate(200deg)}55%{transform:translate(985px,960px) rotate(300deg);opacity:1}75%{transform:translate(1000px,1010px) rotate(340deg) scale(.6);opacity:0}100%{transform:translate(1000px,1010px) scale(.6);opacity:0}')+
      '.'+L.P()+'drop{animation:'+L.P()+'drop 3.6s infinite ease-in}';
    return {body,css};
  }
};


// ---- ちかの ねずみの くに ----
const VEST=['#d9534f','#4f9a94','#e0a63a','#5a6fb0','#e88aa0','#7fae5a'];
function caveBG(o={}){
  L.seed(o.seed||500);
  let s='';
  s+='<rect width="1600" height="1200" fill="'+lin('cave',[[0,'#3a2418'],[0.35,'#6e4428'],[0.7,'#8a5a34'],[1,'#a77a4c']])+'"/>';
  s+=ell(800,620,900,560,soft('cavec',o.dim?'#c08a5a':'#ffcf8a',1),o.dim?0.35:0.7);
  // つちの しま
  for(let k=0;k<6;k++){const yy=180+k*95;
    s+=L.strokes(-40,yy-30,1640,yy+30,26,['#5a3a24','#a0744a','#c49468','#4a2e1c'],{l0:140,l1:360,w0:0.1,w1:0.2,da:0.08,ops:[0.12,0.2,0.28]});}
  // こいし
  const it=[];for(let i=0;i<70;i++){const x=L.r(0,1600),y=L.r(120,760);const r=L.r(4,12);it.push([blob(x,y,r,r*0.7,{w:0.2}),L.pick(['#c9a27a','#7a5236','#e0c09a']),0.55]);}
  s+=L.batch(it);
  // ねずみの いえ（まるい いりぐち の あかり）
  for(const d of o.doors||[[240,560,1],[560,500,0.8],[1080,520,0.85],[1380,580,1]]){
    const [x,y,k]=d;
    s+=path(blob(x,y,80*k,92*k,{w:0.05,squash:0.4}),'#4a2e1c',0.85);
    s+=path(blob(x,y+6*k,62*k,74*k,{w:0.04,squash:0.3}),o.dim?'#6a5a5a':rad('door',[[0,'#fff0b8'],[0.6,'#ffbe62'],[1,'#d9823c']],0.5,0.55,0.6),1);
    s+=path(L.poly([[x-66*k,y+80*k],[x+66*k,y+80*k],[x+70*k,y+92*k],[x-70*k,y+92*k]],1),'#6a4428',0.9);
    if(!o.dim)s+=ell(x,y+30*k,120*k,90*k,soft('dglow','#ffc46a',1),0.45);
  }
  // ゆか
  const fy=o.floor||820;
  s+=path(L.shape([[-40,fy],[400,fy-20],[900,fy-5],[1660,fy-20],[1660,1220],[-40,1220]],0),lin('floor',[[0,'#b98a58'],[0.5,'#a07246'],[1,'#7a5232']]),1);
  s+=ell(800,fy+20,900,60,soft('fl',o.dim?'#6a5a6a':'#e8b878',1),0.5);
  s+=L.strokes(0,fy,1600,1200,90,['#c99a68','#8a5f3a','#e0b884','#6a4428'],{l0:140,l1:320,w0:0.1,w1:0.2,da:0.06,ops:[0.12,0.2,0.28]});
  // てんじょうの ね
  s+=path(L.shape([[-40,-40],[1640,-40],[1640,90],[1300,130],[900,100],[500,140],[-40,100]],0),'#2a1810',0.9);
  for(let i=0;i<14;i++){const x=L.r(0,1600);const l=L.r(60,200);s+=path(brush(curve(x,60,x+L.r(-40,40),60+l,L.r(-30,30),6),L.r(6,14),{t0:1,t1:0}),L.pick(['#5a3a24','#7a5236','#3a2418']),0.9);}
  return s;
}
// ちょうちんの ひも
function lanternRow(xs,y,sag,o={}){
  let s=path(brush(curve(-20,y-40,1620,y-40,-sag,12),5,{t0:1,t1:1}),'#3a2418',0.85);
  return s;
}

// ==== p6 うたごえ ====
pages[5]={
  text:'すると、あなの なかから\n「おむすび ころりん すっとんとん」\nかわいい うたごえが きこえてきます。\n「おや、たのしい うただねえ」',
  label:'あなの なかから きこえる うたごえに みみを すます おじいさん',
  build(){
    let bg=S.sky([[0,'#e9b98a'],[0.45,'#f6d9a8'],[1,'#f8e9c4']],{h:400,seed:6,washA:'#fff3d6',washB:'#f0c090'});
    bg+=S.glow(300,240,420,'#fff0c0',1);
    bg+=S.ridge(600,130,'#c9a8a0',{seed:61,step:60});
    bg+=forestBand(690,80,['#6a6a4a','#8a8a5a','#b0a46a','#d8c48a'],{seed:62,mist:'#f6e2b8'});
    bg+=path(L.shape([[-40,780],[500,790],[1100,800],[1660,790],[1660,1220],[-40,1220]],0),lin('gr6',[[0,'#b8c46a'],[0.6,'#94a850'],[1,'#6a8a3e']]),1);
    bg+=groundStrokes(0,790,1600,1200,170,['#d8d08a','#7a9a48','#f0d898','#5a7a3a']);
    bg+=S.rays(300,240,30,1300,80,5,'#fff2c8',0.3);
    bg+=S.shadow(1100,1040,420,70,0.5,'#4a3a2a');
    bg+=S.tree(1200,1010,1000,200,{seed:63,bend:-30,cols:['#3a4a2a','#5a6a38','#8a9450','#c4b868','#f2d890'],crx:380,cry:200,cdx:80});
    bg+=S.hole(1040,1010,180,{glow:true,seed:64});
    bg+=S.grass(0,1600,820,1050,150,['#7a9a48','#94a850','#c8c070','#5a7a3a'],{h:34,persp:true,seed:65});
    bg+=S.flowers([[300,1120,12,'#fff7ec'],[180,1000,9,'#f6e08a'],[700,1150,12,'#f3c4d2']]);
    let body=g(bg,{filter:L.fPaint()});
    body+=S.glow(1040,900,170,'#ffe6a0',0.6,'hglow');
    // うたの ひかり（あなから ふわふわ）
    let notes='';L.seed(66);
    for(let i=0;i<9;i++){const sx=L.r(960,1120),sy=L.r(980,1000);
      const shape=i%3===0?C.omusubi(0,0,0.22,{nofilter:true,seed:51}):S.sparkle(0,0,L.r(16,26),i%2?'#fff6c8':'#ffe08a');
      notes+='<g transform="translate('+fi(sx)+' '+fi(sy)+')"><g class="'+A('nt'+(i%3))+'" style="animation-delay:-'+f(i*0.9)+'s">'+shape+'</g></g>';}
    body+=notes;
    body+=holeLip(1040,1010,180);
    body+=S.shadow(700,1080,220,30,0.45);
    body+=wrap(C.oji(700,1075,1.2,{pose:'sit',lean:10,headTilt:14,armL:-30,armR:172,expr:'happy',look:8,blink:A('blink'),tap:true}),A('breath'));
    const css=CSS_BLINK()+CSS_BREATH()+
      L.kf('nt','0%{transform:translate(0,0) scale(.4);opacity:0}15%{opacity:1}100%{transform:translate(-260px,-520px) scale(1.1);opacity:0}')+
      L.kf('nt2','0%{transform:translate(0,0) scale(.4);opacity:0}15%{opacity:1}100%{transform:translate(120px,-560px) scale(1);opacity:0}')+
      L.kf('nt3','0%{transform:translate(0,0) scale(.4);opacity:0}15%{opacity:1}100%{transform:translate(-80px,-620px) scale(1.2);opacity:0}')+
      '.'+L.P()+'nt0{animation:'+L.P()+'nt 6s infinite ease-out}.'+L.P()+'nt1{animation:'+L.P()+'nt2 7s infinite ease-out}.'+L.P()+'nt2{animation:'+L.P()+'nt3 6.5s infinite ease-out}';
    body+=S.tint(lin('t6',[[0,'#ffd9a0',0.0],[1,'#f0a060',0.25]]),'multiply',1);
    return {body,css};
  }
};

// ==== p7 すってん ころりん ====
pages[6]={
  text:'もっと ききたくて のぞきこむと……\nすってん ころりん！\nおじいさんも あなの なかへ ころころ ころりん。',
  label:'あなの なかへ ころがりおちる おじいさん',
  build(){
    L.seed(700);
    let bg='<rect width="1600" height="1200" fill="'+lin('earth',[[0,'#4a2e1c'],[0.5,'#6e4428'],[1,'#8a5a34']],0,0,1,1)+'"/>';
    const eb=[];for(let i=0;i<46;i++){const x=L.r(-100,1700),y=L.r(-100,1300);eb.push([blob(x,y,L.r(80,220),L.r(50,120),{w:0.2,rot:L.r(-30,30)}),L.pick(['#3a2418','#8a5a34','#a87a4c','#5a3a24']),L.pick([0.2,0.3])]);}
    bg+=L.batch(eb);
    const it=[];for(let i=0;i<60;i++){const x=L.r(0,1600),y=L.r(0,1200);const r=L.r(5,14);it.push([blob(x,y,r,r*0.7,{w:0.2}),L.pick(['#c9a27a','#7a5236','#e0c09a']),0.5]);}
    bg+=L.batch(it);
    // すべりだいの みち（ひかる トンネル）
    const tun=[[120,40],[380,260],[620,520],[900,760],[1240,980],[1660,1150]];
    bg+=g(path(brush(tun,520,{t0:0.6,t1:1.2}),'#ffcf8a',0.5),{filter:L.fBlur('tunb',30,' x="-20%" y="-20%" width="140%" height="140%"')});
    bg+=path(brush(tun,430,{t0:0.6,t1:1.2}),lin('tun',[[0,'#e8c08a'],[0.6,'#c88a50'],[1,'#ffcf7a']],0,0,1,1),0.95);
    bg+=path(brush(tun,300,{t0:0.6,t1:1.2}),lin('tun2',[[0,'#f8deb0'],[1,'#ffe0a0']],0,0,1,1),0.6);
    bg+=g(L.strokes(200,100,1500,1100,50,['#a06a3a','#fff0c8','#d8a468'],{l0:80,l1:200,a:0.75,da:0.12,w0:0.12,w1:0.22,ops:[0.15,0.25]}),{'clip-path':L.clip(brush(tun,420,{t0:0.6,t1:1.2}))});
    for(let i=0;i<7;i++){const x=L.r(200,1600);bg+=path(brush(curve(x,0,x+L.r(-60,60),L.r(60,160),L.r(-30,30),6),L.r(6,12),{t0:1,t1:0}),'#6a4a30',0.6);}
    // うえの あな（ひるの ひかり）
    bg+=ell(160,30,260,140,soft('sky7','#fffbe8',1),1);
    bg+=S.rays(160,0,48,1100,110,4,'#fff8d8',0.3);
    // したの あかり（ねずみの くに）
    bg+=ell(1450,1120,420,260,soft('mglow','#ffd27a',1),0.9);
    let body=g(bg,{filter:L.fPaint({mfreq:'0.01 0.016'})});
    // きらきら
    let sp='';for(let i=0;i<12;i++){L.seed(710+i);sp+=S.sparkle(L.r(300,1400),L.r(200,1000),L.r(8,18),'#fff6c8',A('tw'+(i%3)));}
    body+=sp;
    body+=wrap(wrap(C.oji(0,0,1.0,{armL:150,armR:160,legL:-30,legR:40,expr:'oh',look:4,blink:A('blink'),tap:true}),A('tumble')),A('slide'));
    body+=C.omusubi(1300,1000,0.55,{nofilter:true,rot:30});
    const css=CSS_BLINK()+CSS_TWINKLE()+
      L.kf('sl','0%{transform:translate(700px,780px)}50%{transform:translate(760px,820px)}100%{transform:translate(700px,780px)}')+'.'+L.P()+'slide{animation:'+L.P()+'sl 3s infinite ease-in-out}'+
      L.kf('tb','0%,100%{transform:rotate(-62deg)}50%{transform:rotate(-18deg)}')+L.anim('tumble','tb','3s','infinite ease-in-out','50% 50%');
    return {body,css};
  }
};

// ==== p8 ねずみの くに ====
pages[7]={
  text:'そこは ねずみの くに。\n「おいしい おむすびを ありがとう！」\nねずみたちが にこにこ でむかえて くれました。',
  label:'ねずみの くにで ねずみたちに むかえられる おじいさん',
  build(){
    let bg=caveBG({seed:800,doors:[[180,600,1],[470,520,0.75],[1150,500,0.7],[1440,590,1]]});
    let body=g(bg,{filter:L.fPaint({light:0.05})});
    for(const [x,y,k] of [[300,300,0.9],[640,250,0.8],[980,260,0.8],[1310,300,0.9]])body+=S.lanternGlow(x,y,k,0.5)+wrap(S.lantern(x,y,k),A('sway'));
    body+=S.mat(820,1070,560,80);
    // おくの ねずみ
    body+=wrap(C.mouse(1130,985,0.75,{vest:VEST[5],expr:'happy',look:-5,armL:20,armR:150,clsArmR:A('wv')}),A('bob3'));
    body+=wrap(C.mouse(1330,995,0.75,{vest:VEST[3],band:'#f6f1e6',expr:'joy',look:-6,armL:150,armR:150}),A('bob2'));
    // おじいさん
    body+=S.shadow(480,1080,230,32,0.4);
    body+=wrap(C.oji(480,1075,1.25,{pose:'sit',armL:-30,armR:-30,expr:'happy',look:7,blink:A('blink'),tap:true}),A('breath'));
    // おかしら（おむすびを たかく）
    body+=S.shadow(880,1110,100,18,0.4);
    body+=wrap(C.mouse(880,1105,1.4,{vest:'#8a3a5a',elder:true,expr:'happy',look:-5,armL:-40,armR:-40,front:()=>C.omusubi(0,-58,0.5,{nofilter:true}),blink:A('blink2'),tap:true}),A('bob'));
    // てまえの ねずみ
    body+=wrap(C.mouse(1120,1170,1.15,{vest:VEST[1],band:'#f6f1e6',expr:'happy',look:-6,armL:20,armR:160,clsArmR:A('wv'),blink:A('blink')}),A('bob2'));
    body+=wrap(C.mouse(1350,1160,1.1,{vest:VEST[2],expr:'happy',look:-7,armL:150,armR:30,blink:A('blink2')}),A('bob3'));
    body+=wrap(C.mouse(160,1180,1.0,{vest:VEST[4],band:'#d9534f',expr:'joy',look:6,armL:30,armR:150}),A('bob'));
    body+=S.tint(rad('t8',[[0,'#ffffff',0],[0.55,'#ffffff',0],[1,'#2a1a30',0.5]],0.5,0.55,0.75),'multiply',1);
    const css=CSS_BLINK()+CSS_BOB()+CSS_BREATH()+
      L.kf('sw','0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}')+L.anim('sway','sw','3.4s','infinite ease-in-out','50% 0%')+
      L.kf('wv','0%,100%{transform:rotate(0)}50%{transform:rotate(-25deg)}')+L.anim('wv','wv','1s','infinite ease-in-out','50% 100%');
    return {body,css};
  }
};

// ==== p9 もちつき ====
pages[8]={
  text:'ぺったん、ぺったん、おもちつき。\nねずみたちは うたって おどって、\nおじいさんを おもてなし。',
  label:'ねずみたちの もちつきと おどり',
  build(){
    let bg=caveBG({seed:900,floor:720,doors:[[200,470,0.85],[1400,470,0.85]]});
    let body=g(bg,{filter:L.fPaint({light:0.05})});
    for(const [x,y,k] of [[330,230,0.8],[800,200,0.9],[1270,230,0.8]])body+=S.lanternGlow(x,y,k,0.5)+wrap(S.lantern(x,y,k),A('sway'));
    // おくで おどる ねずみ
    body+=wrap(C.mouse(1180,800,0.75,{vest:VEST[5],expr:'joy',look:-4,armL:160,armR:150}),A('dance2'));
    body+=wrap(C.mouse(420,790,0.7,{vest:VEST[3],band:'#f6f1e6',expr:'happy',look:4,armL:150,armR:160}),A('dance'));
    // うす
    body+=S.shadow(800,1010,170,26,0.45);
    body+=S.usu(800,1000,1.1);
    body+=S.steam(800,800,1.3,A('steam'));
    // つく ねずみ
    body+=S.shadow(560,1020,110,18,0.4)+S.shadow(1040,1020,110,18,0.4);
    body+=wrap(g(S.kine(77),{transform:'translate(680 842) rotate(-97) scale(1.3)'}),A('k1'));
    body+=wrap(C.mouse(560,1010,1.6,{vest:VEST[0],band:'#f6f1e6',expr:'happy',look:6,armL:150,armR:118,blink:A('blink')}),A('hopA'));
    body+=wrap(g(S.kine(77),{transform:'translate(920 842) rotate(97) scale(1.3)'}),A('k2'));
    body+=wrap(C.mouse(1040,1010,1.6,{vest:VEST[1],band:'#d9534f',expr:'happy',look:-6,armL:118,armR:150,blink:A('blink2')}),A('hopB'));
    // てまえで おどる ねずみ
    body+=S.shadow(1380,1170,90,16,0.4);
    body+=wrap(C.mouse(1380,1165,1.25,{vest:VEST[2],expr:'joy',look:-6,armL:160,armR:150,mouth:'open'}),A('dance'));
    // おじいさん（てを たたく）
    body+=S.shadow(260,1130,230,30,0.4);
    body+=wrap(C.oji(260,1125,1.3,{pose:'sit',armL:-50,armR:-50,expr:'joy',look:6,blink:A('blink'),tap:true,clsArmL:A('clapL'),clsArmR:A('clapR')}),A('breath'));
    body+=S.tint(rad('t9',[[0,'#ffffff',0],[0.55,'#ffffff',0],[1,'#2a1a30',0.5]],0.5,0.5,0.75),'multiply',1);
    const css=CSS_BLINK()+CSS_BREATH()+
      L.kf('sw','0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}')+L.anim('sway','sw','3.4s','infinite ease-in-out','50% 0%')+
      L.kf('k1','0%,100%{transform:rotate(0)}45%{transform:rotate(-60deg)}')+'.'+L.P()+'k1{animation:'+L.P()+'k1 1.6s infinite ease-in;transform-origin:680px 842px}'+
      L.kf('k2','0%,100%{transform:rotate(60deg)}50%{transform:rotate(0)}')+'.'+L.P()+'k2{animation:'+L.P()+'k2 1.6s infinite ease-in;transform-origin:920px 842px}'+
      L.kf('hp','0%,100%{transform:translateY(0)}45%{transform:translateY(-8px)}')+L.anim('hopA','hp','1.6s','infinite')+L.anim('hopB','hp','1.6s','infinite -.8s')+
      L.kf('dn','0%,100%{transform:translateY(0) rotate(-6deg)}50%{transform:translateY(-22px) rotate(6deg)}')+L.anim('dance','dn','1s','infinite ease-in-out','50% 100%')+L.anim('dance2','dn','1.2s','infinite ease-in-out -.4s','50% 100%')+
      L.kf('cl','0%,100%{transform:rotate(0)}50%{transform:rotate(12deg)}')+L.anim('clapL','cl','.5s','infinite','50% 0%')+
      L.kf('cr','0%,100%{transform:rotate(0)}50%{transform:rotate(-12deg)}')+L.anim('clapR','cr','.5s','infinite','50% 0%')+
      L.kf('st','0%{transform:translateY(0) scale(.8);opacity:0}30%{opacity:.8}100%{transform:translateY(-120px) scale(1.4);opacity:0}')+L.anim('steam','st','3.6s','infinite ease-out');
    return {body,css};
  }
};

// ==== p10 おみやげ ====
pages[9]={
  text:'「おみやげを どうぞ」\nおおきい つづらと、ちいさい つづら。\n「わたしは ちいさいので じゅうぶんですよ」',
  label:'おおきい つづらと ちいさい つづら',
  build(){
    let bg=caveBG({seed:1000,floor:720,doors:[[230,470,0.85],[1380,460,0.85]]});
    let body=g(bg,{filter:L.fPaint({light:0.05})});
    for(const [x,y,k] of [[420,220,0.8],[1180,220,0.8]])body+=S.lanternGlow(x,y,k,0.5)+wrap(S.lantern(x,y,k),A('sway'));
    body+=wrap(C.mouse(1060,850,0.75,{vest:VEST[5],expr:'happy',look:-4,armL:20,armR:20}),A('bob3'));
    body+=wrap(C.mouse(620,840,0.72,{vest:VEST[3],band:'#f6f1e6',expr:'happy',look:4,armL:20,armR:150}),A('bob2'));
    // おおきい つづら
    body+=S.shadow(1260,1080,230,30,0.45);
    body+=C.tsuzura(1260,1070,1.25,{w:150,h:140,seed:61});
    // ちいさい つづら（ひかる）
    body+=S.glow(760,1000,190,'#ffe7a0',0.75,'smg');
    body+=S.shadow(760,1110,120,20,0.45);
    body+=wrap(C.tsuzura(760,1100,1.05,{w:78,h:62,seed:62,tap:true}),A('glowbox'));
    let sp='';for(let i=0;i<6;i++){L.seed(1010+i);sp+=S.sparkle(L.r(660,860),L.r(930,1020),L.r(9,15),'#fff6c8',A('tw'+(i%3)));}
    body+=sp;
    // ねずみの おかしら
    body+=S.shadow(1010,1130,100,16,0.4);
    body+=wrap(C.mouse(1010,1125,1.4,{vest:'#8a3a5a',elder:true,expr:'happy',look:-6,armL:80,armR:60,blink:A('blink2'),tap:true}),A('bob'));
    // おじいさん
    body+=S.shadow(350,1120,230,32,0.4);
    body+=wrap(C.oji(350,1115,1.28,{pose:'sit',armL:-30,armR:72,expr:'happy',look:7,blink:A('blink'),tap:true}),A('breath'));
    body+=S.tint(rad('t10',[[0,'#ffffff',0],[0.55,'#ffffff',0],[1,'#2a1a30',0.5]],0.5,0.5,0.75),'multiply',1);
    const css=CSS_BLINK()+CSS_BOB()+CSS_BREATH()+CSS_TWINKLE()+
      L.kf('sw','0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}')+L.anim('sway','sw','3.4s','infinite ease-in-out','50% 0%')+
      L.kf('gb','0%,100%{transform:scale(1)}50%{transform:scale(1.04)}')+L.anim('glowbox','gb','2s','infinite ease-in-out','50% 100%');
    return {body,css};
  }
};

// ==== p11 いえで こばん ====
pages[10]={
  text:'いえに かえって ふたを あけると……\nきらきら きらきら、こばんが いっぱい！\nおばあさんも にっこり、おおよろこび。',
  label:'つづらの なかの こばんに よろこぶ おじいさんと おばあさん',
  build(){
    L.seed(1100);
    let bg='<rect width="1600" height="1200" fill="'+lin('wall11',[[0,'#5a3e2c'],[1,'#8a6444']])+'"/>';
    bg+=L.strokes(0,0,1600,820,130,['#4a3020','#9a7050','#6a4a32'],{l0:120,l1:300,a:Math.PI/2,da:0.03,w0:0.04,w1:0.08,ops:[0.3,0.45]});
    for(const x of [200,560,1040,1400])bg+=path(L.poly([[x-14,0],[x+14,0],[x+15,820],[x-15,820]],1),'#3e2a1c',0.85);
    bg+=path(L.poly([[-10,100],[1610,100],[1610,128],[-10,128]],1),'#3e2a1c',0.9);
    // まど（よるの そら と つき）
    bg+=path(L.poly([[1100,190],[1380,190],[1380,470],[1100,470]],1),lin('night',[[0,'#24305a'],[1,'#4a5a8a']]),1);
    bg+=S.moon(1290,290,46);
    for(let i=0;i<10;i++)bg+=circ(L.r(1110,1370),L.r(200,460),L.r(1.5,3),'#fff8e0',0.9);
    bg+=path(brush(curve(1100,440,1380,430,-20,6),40),'#2a3a3a',0.9);
    for(const [a,b] of [[[1100,190],[1380,190]],[[1100,470],[1380,470]],[[1100,190],[1100,470]],[[1380,190],[1380,470]],[[1240,190],[1240,470]],[[1100,330],[1380,330]]])bg+=path(brush([a,b],14,{t0:1,t1:1}),'#3e2a1c',0.95);
    // ゆか
    bg+=path(L.poly([[-10,820],[1610,820],[1610,1210],[-10,1210]],0),lin('fl11',[[0,'#a87a4c'],[1,'#7a5232']]),1);
    for(let i=0;i<7;i++)bg+=path(brush(curve(-10,840+i*55,1610,840+i*55,0,4),3),'#5a3a22',0.5);
    bg+=L.strokes(0,820,1600,1200,80,['#c99a68','#6a4428'],{l0:100,l1:240,w0:0.03,w1:0.06,da:0.03,ops:[0.2,0.3]});
    // いろり の あかり
    bg+=ell(160,1140,420,260,soft('fire',"#ffb050",1),0.7);
    bg+=path(L.poly([[-20,1080],[340,1080],[360,1210],[-20,1210]],1),'#3a2618',0.95)+path(blob(150,1130,120,40,{w:0.1}),'#2a1810',1);
    for(let i=0;i<5;i++){L.seed(1120+i);bg+=path(L.dab(110+i*22,1110,60,18,-Math.PI/2+L.r(-0.3,0.3)),L.pick(['#ffcf5a','#ff9a3a','#fff0a0']),0.8);}
    let body=g(bg,{filter:L.fPaint({mfreq:'0.01 0.016'})});
    // こばんの ひかり
    body+=S.glow(800,960,460,'#ffe08a',0.95,'kglow');
    body+=S.shadow(800,1090,200,28,0.4);
    body+=C.tsuzura(800,1085,1.15,{w:80,h:66,seed:62});
    body+=g(path(L.poly([[-96,-12],[96,-16],[98,14],[-98,14]],1),'#8a5a2e',1)+path(brush([[-86,-6],[86,-8]],6),'#d6a76a',0.5),{transform:'translate(1030 1110) rotate(10)'});
    let kb='';L.seed(1111);
    kb+=path(blob(800,1000,92,40,{w:0.12,squash:0.6}),lin('gpile',[[0,'#fff0a0'],[1,'#d09a2a']]),1);
    for(let i=0;i<12;i++)kb+=C.koban(800+L.r(-75,75),985+L.r(-30,20),0.62,L.r(-70,70));
    for(let i=0;i<6;i++)kb+=C.koban(800+L.r(-200,200),1125+L.r(-10,40),0.62,L.r(60,120)*(i%2?1:-1));
    body+=g(kb,{filter:L.fChar()});
    let sp='';for(let i=0;i<12;i++){L.seed(1130+i);sp+=S.sparkle(L.r(600,1000),L.r(760,1010),L.r(10,24),'#fff6c8',A('tw'+(i%3)));}
    body+=sp;
    body+=S.shadow(400,1100,230,30,0.4)+S.shadow(1220,1100,230,30,0.4);
    body+=wrap(C.oji(400,1100,1.22,{pose:'sit',armL:-30,armR:150,expr:'happy',look:7,blink:A('blink'),clsArmR:A('wave'),tap:true,handR:(x,y)=>C.koban(x,y-30,0.7,10)}),A('breath'));
    body+=wrap(C.oba(1210,1100,1.2,{pose:'sit',armL:150,armR:150,expr:'joy',look:-6,blink:A('blink2'),tap:true}),A('bob'));
    body+=S.tint(rad('t11',[[0,'#ffffff',0],[0.6,'#7a5a8a',0.15],[1,'#3a2a4a',0.45]],0.5,0.75,0.8),'multiply',1);
    const css=CSS_BLINK()+CSS_BREATH()+CSS_TWINKLE()+CSS_BOB()+
      L.kf('wv','0%,100%{transform:rotate(0)}50%{transform:rotate(16deg)}')+L.anim('wave','wv','1.4s','infinite ease-in-out','50% 0%');
    return {body,css};
  }
};

// ==== p12 にゃあお！ ====
pages[11]={
  text:'となりの よくばりじいさんも、\nまねを して あなへ ころりん。\n「にゃあお！」と ねこの まねを したら、\nねずみは びっくり。あかりが ふっと きえました。',
  label:'ねこの まねを する よくばりじいさんと びっくりする ねずみたち',
  build(){
    let bg=caveBG({seed:1200,dim:true,doors:[[240,560,0.9],[1380,560,0.9]]});
    let body=g(bg,{filter:L.fPaint({light:0.05})});
    body+=S.tint('#9aa4d0','multiply',0.45);
    body+=lanternRow([],200,60);
    for(const [x,y,k,i] of [[330,250,0.85,0],[800,290,1,1],[1270,250,0.85,2]])body+=wrap(S.lanternGlow(x,y,k,0.55),A('out'+i))+S.lantern(x,y,k)+wrap(S.lantern(x,y,k,{lit:false}),A('off'+i));
    // よくばりじいさん
    body+=S.shadow(560,1090,170,26,0.4);
    body+=wrap(C.yoku(540,1100,1.2,{armL:142,armR:142,armsFront:true,expr:'smile',mouth:'open',whiskers:true,look:6,tap:true}),A('meow'));
    // びっくり ねずみ
    body+=S.shadow(1040,1110,70,12,0.35)+S.shadow(1240,1120,70,12,0.35)+S.shadow(1420,1100,70,12,0.35);
    body+=wrap(C.mouse(1000,1120,1.3,{vest:VEST[0],expr:'oh',look:-6,armL:160,armR:160,sweat:true}),A('jump1'));
    body+=wrap(C.mouse(1230,1140,1.2,{vest:VEST[1],expr:'oh',look:-7,armL:150,armR:170}),A('jump2'));
    body+=wrap(C.mouse(1430,1110,1.1,{vest:VEST[2],expr:'smile',pose:'hide',armL:-20,armR:-20}),A('jump3'));
    // くらく なる
    body+='<g pointer-events="none" class="'+A('dark')+'"><rect width="1600" height="1200" fill="#1a1a3a" style="mix-blend-mode:multiply"/></g>';
    const css=CSS_BLINK()+
      once('out0','o0','1s','0%{opacity:1}100%{opacity:0}','1.2s')+once('out1','o1','1s','0%{opacity:1}100%{opacity:0}','1.5s')+once('out2','o2','1s','0%{opacity:1}100%{opacity:0}','1.8s')+
      once('off0','f0','1s','0%{opacity:0}100%{opacity:1}','1.2s')+once('off1','f1','1s','0%{opacity:0}100%{opacity:1}','1.5s')+once('off2','f2','1s','0%{opacity:0}100%{opacity:1}','1.8s')+
      once('dark','dk','1.4s','0%{opacity:0}100%{opacity:.42}','1.6s')+
      L.kf('mw','0%,100%{transform:rotate(0)}25%{transform:rotate(-4deg)}75%{transform:rotate(4deg)}')+L.anim('meow','mw','1.2s','infinite ease-in-out','50% 100%')+
      L.kf('jp','0%,100%{transform:translateY(0)}30%{transform:translateY(-40px)}60%{transform:translateY(0)}')+L.anim('jump1','jp','1.4s','infinite')+L.anim('jump2','jp','1.4s','infinite -.3s')+L.anim('jump3','jp','1.6s','infinite -.7s');
    return {body,css};
  }
};

// ==== p13 なかよし、おしまい ====
pages[12]={
  text:'「ごめんなさい」と よくばりじいさん。\nみんなで おむすびを わけあって、なかよしに。\nおむすび ころりん すっとんとん。おしまい。',
  label:'ゆうやけの なか、みんなで おむすびを たべる',
  build(){
    let bg=landscape({sky:[[0,'#8a8ac4'],[0.3,'#e8a4a8'],[0.55,'#f8c890'],[0.8,'#fde0a8'],[1,'#fbe8c4']],sun:[1060,600,420,'#ffe0a0',1],
      clouds:[[300,160,300,21],[1300,120,260,22]],cloudC:'#fde2cc',cloudS:'#c890a8',far:'#b48aa8',far2:'#9a7a90',mist:'#f8d0b0',
      y1:640,a1:150,y2:720,a2:90,peaks:[[400,320,110],[1400,300,90]],peaks2:[[700,400,40]],skyStrokes:['#ffe8c8','#f0b0a8','#b8a0d0']});
    bg+=S.glow(1060,600,80,'#fff4d0',1,'sun13');
    bg+=forestBand(790,46,['#5a4a50','#7a6060','#a08068','#d0a878'],{seed:131,mist:'#f6c8a0',n:80});
    bg+=path(L.shape([[-40,800],[600,790],[1100,810],[1660,800],[1660,1220],[-40,1220]],0),lin('gr13',[[0,'#c8b870'],[0.5,'#a09a58'],[1,'#7a7a44']]),1);
    bg+=groundStrokes(0,800,1600,1200,70,['#f0d090','#8a8a48','#e8b07a','#6a6a3a']);
    bg+=S.house(180,860,0.55,{seed:132,night:true});
    bg+=S.tree(1480,900,560,60,{seed:133,cols:GREEN_EVE,crx:200,cry:140,nb:3});
    bg+=S.grass(0,1600,820,1000,70,['#8a8a48','#a09a58','#c8b870'],{h:30,persp:true,seed:134});
    let body=g(bg,{filter:L.fPaint()});
    body+=S.mat(780,1090,600,70);
    // みんな
    body+=S.shadow(330,1090,180,26,0.35);
    body+=wrap(C.oba(330,1085,1.0,{pose:'sit',armL:-30,armR:-30,expr:'smile',look:5,blink:A('blink2')}),A('breath'));
    body+=S.shadow(600,1095,190,26,0.35);
    body+=wrap(C.oji(600,1090,1.05,{pose:'sit',armL:-20,armR:70,frontR:true,expr:'joy',look:6,blink:A('blink'),tap:true,handR:(x,y)=>C.omusubi(x,y-30,0.5,{nofilter:true})}),A('breath'));
    body+=wrap(C.mouse(850,1150,1.15,{vest:'#8a3a5a',elder:true,expr:'happy',look:5,armL:-35,armR:-35,front:()=>C.omusubi(0,-58,0.42,{nofilter:true})}),A('bob'));
    body+=wrap(C.mouse(1010,1170,1.05,{vest:VEST[0],band:'#f6f1e6',expr:'joy',look:4,armL:160,armR:30}),A('bob2'));
    body+=S.shadow(1210,1095,190,26,0.35);
    body+=wrap(C.yoku(1230,1090,1.05,{pose:'sit',armL:-45,armR:-45,expr:'sorry',headTilt:-10,look:-5,sweat:true,tap:true}),A('bow'));
    body+=wrap(C.mouse(1440,1160,1.05,{vest:VEST[1],expr:'happy',look:-7,armL:-35,armR:-35,front:()=>C.omusubi(0,-58,0.4,{nofilter:true})}),A('bob3'));
    // ほたる
    let ff='';for(let i=0;i<8;i++){L.seed(1300+i);ff+=S.sparkle(L.r(200,1500),L.r(500,900),L.r(6,10),'#fff6b0',A('tw'+(i%3)));}
    body+=ff;
    body+=S.tint(lin('t13',[[0,'#ffb070',0.05],[1,'#e08060',0.3]]),'multiply',1);
    const css=CSS_BLINK()+CSS_BOB()+CSS_BREATH()+CSS_TWINKLE()+
      L.kf('bw','0%,100%{transform:rotate(0)}50%{transform:rotate(-5deg)}')+L.anim('bow','bw','3s','infinite ease-in-out','50% 100%');
    return {body,css};
  }
};
const GREEN_EVE=['#3a3a3a','#5a5a3a','#8a7a44','#c8a35a','#f2cf84'];

module.exports=Array.from(pages,(p,i)=>p||{text:'',label:'',build:()=>({body:'',css:''})});
module.exports.cover={label:'さかみちを ころがる おむすびと おじいさん',build:coverArt};

// とうじょう じんぶつ（ぜんページで おなじ みため）
'use strict';
const L=require('./lib.js');
const {f,fi,blob,brush,curve,path,ell,circ,g,tr,wblob,ball,soft,lin,rad,clip}=L;

// ---- いろ ----
const K={
  skin:'#f7d3b4',skinL:'#fde8d6',skinD:'#e3a888',skinDD:'#c98068',cheek:'#f2878a',
  ink:'#3a2a24',inkS:'#5b3f33',mouth:'#b5524c',
  // やさしい おじいさん: あい色の きもの・わらいろの おび・しろい ひげ
  oji:'#5677a3',ojiL:'#86a3c6',ojiD:'#36537c',ojiObi:'#d8ae62',ojiObiD:'#b18440',
  white:'#fbf8f1',whiteS:'#d9d2c6',
  // おばあさん: えんじ色の きもの・からし色の おび
  oba:'#c4736f',obaL:'#e3a199',obaD:'#97504f',obaObi:'#e7c46a',obaHair:'#eeebe6',obaHairS:'#c8c1b7',
  // となりの じいさん: ちゃいろ の きもの
  yoku:'#a7793f',yokuL:'#cfa26a',yokuD:'#795228',yokuObi:'#5d6b4a',yokuHair:'#a29c94',yokuHairS:'#78726b',
  // ねずみ
  fur:'#b9a999',furL:'#e6dbcd',furD:'#8f7f72',furDD:'#6e6056',pink:'#f0ada8',pinkD:'#d9867f',
  straw:'#dcbd7e',strawD:'#a98648',
  rice:'#fffbf2',riceS:'#e4dccb',nori:'#2d3a30',noriL:'#4c6150',
  gold:'#f2c94c',goldL:'#fff0a8',goldD:'#c08a22',
};
exports.K=K;

function grads(){
  return {
    skin:ball('gskin',K.skinL,K.skin,K.skinD),
    oji:lin('goji',[[0,K.ojiL],[0.35,K.oji],[1,K.ojiD]],0,0,0.25,1),
    oba:lin('goba',[[0,K.obaL],[0.35,K.oba],[1,K.obaD]],0,0,0.25,1),
    yoku:lin('gyoku',[[0,K.yokuL],[0.35,K.yoku],[1,K.yokuD]],0,0,0.25,1),
    fur:ball('gfur',K.furL,K.fur,K.furD,0.4,0.3),
    white:ball('gwhite','#ffffff',K.white,K.whiteS,0.35,0.3),
    cheek:soft('gcheek',K.cheek,0.75),
    shade:soft('gshade','#2c2240',0.5),
    rim:soft('grim','#fff6dc',0.8),
  };
}

// ---- かお のパーツ ----
function eyes(x,y,sp,expr,look,sz=1,col=K.ink,blinkCls){
  let s='';
  const lx=look||0;
  for(const sg of [-1,1]){
    const ex=x+sg*sp+lx,ey=y;
    if(expr==='smile'||expr==='joy'||expr==='sorry'){
      // にっこり目（ふでの 弧）
      const up=expr==='sorry'?-1:1;
      s+=path(brush(curve(ex-11*sz,ey+2*sz*up,ex+11*sz,ey+2*sz*up,9*sz*up,6),5.5*sz,{t0:0.3,t1:0.3}),col,0.95);
    }else{
      const big=expr==='oh'?1.12:1;
      let e=ell(ex,ey,6.6*sz*big,8.4*sz*big,col)+circ(ex-2*sz,ey-3*sz,2.4*sz,'#fff',0.95)+circ(ex+2.2*sz,ey+2.6*sz,1.1*sz,'#fff',0.7);
      if(blinkCls)e=g(e,{class:blinkCls});
      s+=e;
    }
  }
  return s;
}
function cheeks(x,y,sp,r,gr){return ell(x-sp,y,r*1.25,r*0.8,gr.cheek)+ell(x+sp,y,r*1.25,r*0.8,gr.cheek);}

// 顔の ふさふさ（しろい け）: ちいさな ストロークを かさねる
function fluff(cx,cy,rx,ry,base,shade,n,dir=0){
  let s=path(blob(cx,cy,rx,ry,{n:9,w:0.18}),base,0.8);
  s+=path(blob(cx+rx*0.15,cy+ry*0.2,rx*0.75,ry*0.65,{n:8,w:0.15}),shade,0.35);
  for(let i=0;i<n;i++){
    const a=L.r(0,Math.PI*2),rr=L.r(0.3,0.95);
    const px=cx+Math.cos(a)*rx*rr,py=cy+Math.sin(a)*ry*rr;
    const ang=dir+L.r(-0.6,0.6);const ln=L.r(0.25,0.5)*Math.min(rx,ry);
    s+=path(brush(curve(px,py,px+Math.cos(ang)*ln,py+Math.sin(ang)*ln,L.r(-3,3),4),L.r(2.5,4.5),{t0:0.2,t1:0}),L.pick([base,'#fff',shade]),L.r(0.35,0.7));
  }
  return s;
}

// ---- 人の からだ ----
// o: kind 'oji'|'oba'|'yoku', pose 'stand'|'sit', armL/armR(度: 0=した, +=そと), legL/legR, expr, look, lean, flip, tap,
//    handL/handR: 手に もつ もの の 関数, back: せなかの もの, cls: {arm:...}, headTilt
function person(x,y,s,o={}){
  const gr=grads();L.seed(o.seed||(o.kind==='oba'?7:o.kind==='yoku'?11:3));
  const kind=o.kind||'oji';
  const col=kind==='oba'?{c:K.oba,l:K.obaL,d:K.obaD,obi:K.obaObi,obiD:'#bf9a43',gr:gr.oba}:
            kind==='yoku'?{c:K.yoku,l:K.yokuL,d:K.yokuD,obi:K.yokuObi,obiD:'#3f4a31',gr:gr.yoku}:
            {c:K.oji,l:K.ojiL,d:K.ojiD,obi:K.ojiObi,obiD:K.ojiObiD,gr:gr.oji};
  const sit=o.pose==='sit';
  const dy=sit?44:0; // すわると からだが さがる
  let back='',legs='',body='',arms=['',''],head='',front='';

  // あし
  if(!sit){
    for(const sg of [-1,1]){
      const a=(sg<0?o.legL:o.legR)||0;const hx=sg*26,hy=-70;
      const rad=a*Math.PI/180*sg;
      const fx=hx+Math.sin(rad)*64,fy=hy+Math.cos(rad)*64;
      legs+=path(brush([[hx,hy],[ (hx+fx)/2, (hy+fy)/2],[fx,fy]],27,{t0:0.9,t1:0.75}),K.skin,1);
      legs+=path(brush([[hx+sg*4,hy+8],[fx+sg*5,fy-4]],8,{t0:0.5,t1:0.5}),K.skinD,0.35);
      // ぞうり
      legs+=ell(fx+sg*4,fy+3,27,9,K.strawD,0.95)+ell(fx+sg*4,fy+1,24,6.5,K.straw,0.95)+ell(fx+sg*2,fy-3,14,9,K.skin,1);
      legs+=path(brush([[fx-8+sg*2,fy-6],[fx+sg*2,fy-12],[fx+8+sg*2,fy-6]],3.5),'#8a5a3a',0.8);
    }
  }
  // きもの の からだ
  const W=kind==='yoku'?92:100;
  const bodyPts=[[-34,-264],[-66,-254],[-W+8,-232],[-W+2,-196],[-W,-150],[-W-4,-104],[-W-8,-66],[-W+8,-54],[-30,-50],[30,-50],[W-8,-54],[W+8,-66],[W+4,-104],[W,-150],[W-2,-196],[W-8,-232],[66,-254],[34,-264],[0,-260]].map(p=>[p[0],p[1]+dy]);
  const bd=L.shape(bodyPts,1.5);
  const cp=clip(bd);
  let inner='';
  inner+=path(bd,col.gr,1);
  inner+=ell(W*0.75,-150+dy,W*0.75,150,gr.shade,0.55); // みぎの かげ
  inner+=ell(-W*0.65,-200+dy,W*0.5,90,gr.rim,0.35);   // ひだりの ひかり
  // しわ・かさね の ふで
  inner+=path(brush(curve(14,-212+dy,-26,-58+dy,-14,7),9,{t0:0.6,t1:0.2}),col.d,0.55);
  inner+=path(brush(curve(-W+18,-150+dy,-W+32,-70+dy,8,5),7),col.d,0.3);
  inner+=path(brush(curve(W-30,-160+dy,W-22,-70+dy,-6,5),8),col.d,0.35);
  if(kind==='oji'){ // つぎあて
    inner+=path(blob(-54,-110+dy,17,15,{w:0.15,rot:20}),col.l,0.55)+path(blob(-54,-110+dy,17,15,{w:0.2,rot:10}),col.d,0.15);
  }
  if(kind==='oba'){ // すこしの みずたま
    for(let i=0;i<10;i++){inner+=circ(L.r(-W+15,W-15),L.r(-240,-80)+dy,L.r(3,5),'#fbe2d4',0.55);}
  }
  if(kind==='yoku'){
    inner+=path(blob(46,-100+dy,15,13,{w:0.2}),col.l,0.5);
  }
  inner+=L.strokes(-W,-262+dy,W,-50+dy,18,[col.d,col.l,col.c],{a:Math.PI/2,da:0.3,l0:40,l1:120,w0:0.12,w1:0.26,ops:[0.14,0.22]});
  // おび
  const ob=L.shape([[-W-1,-205],[0,-200],[W+1,-205],[W+3,-172],[0,-168],[-W-3,-172]].map(p=>[p[0],p[1]+dy]),1);
  inner+=path(ob,col.obi,0.97)+path(brush(curve(-W,-178+dy,W,-178+dy,-3,6),6),col.obiD,0.5);
  if(kind==='oba'){inner+=path(blob(-W*0.5,-190+dy,14,11,{w:0.2}),col.obiD,0.6);}
  body+=g(inner,{'clip-path':cp});
  // えり（しろい V）
  body+=path(L.shape([[-36,-262+dy],[0,-205+dy],[36,-262+dy],[20,-262+dy],[0,-228+dy],[-20,-262+dy]],0.8),K.white,0.95);
  body+=path(brush([[-38,-262+dy],[-16,-232+dy],[2,-204+dy]],13,{t0:0.7,t1:0.4}),col.d,0.8);
  body+=path(brush([[38,-262+dy],[22,-238+dy],[6,-212+dy]],11,{t0:0.7,t1:0.4}),col.d,0.65);
  if(sit){ // ひざ（からだと おなじ きじ）
    const lapP=L.shape([[-154,-14],[-146,-58],[-104,-88],[-40,-96],[40,-96],[104,-88],[146,-58],[154,-14],[124,2],[0,6],[-124,2]],1.5);
    const lg=lin('glap'+kind,[[0,col.c],[0.6,col.d],[1,L.dark(col.d,0.2)]]);
    body+=path(lapP,lg,1);
    body+=ell(-74,-62,46,22,col.l,0.28)+ell(74,-62,46,22,col.l,0.22);
    body+=path(brush(curve(-130,-70,130,-70,-26,7),5,{t0:0.2,t1:0.2}),col.d,0.4);
    body+=path(brush(curve(0,-92,4,0,-4,5),6,{t0:0.6,t1:0.1}),L.dark(col.d,0.2),0.4);
  }
  // せなかの もの
  if(o.back)back+=o.back(dy);
  // うで
  const armLen=kind==='oba'?96:104;
  for(const [i,sg] of [[0,-1],[1,1]]){
    const a=(sg<0?o.armL:o.armR)||0;const sx=sg*(W-14),sy=-236+dy;
    let rot=-sg*a;
    const sl=L.shape([[-24,-12],[24,-14],[27,30],[25,armLen-14],[22,armLen-2],[0,armLen+3],[-22,armLen-2],[-25,armLen-14],[-27,30]],1);
    // たもと（たれさがる そで）: いつも した むき
    const pd=L.shape([[-26,-26],[26,-26],[30,10],[24,44],[0,54],[-24,44],[-30,10]],1.5);
    let A='';
    const pouch='<g transform="translate(0 '+fi(armLen*0.66)+') rotate('+fi(-rot)+')">'+path(pd,col.gr,1)+path(brush(curve(-24,40,24,40,10,5),8),col.d,0.45)+path(brush(curve(-sg*22,-14,-sg*20,36,0,4),6),col.l,0.35)+'</g>';
    A+=pouch+path(sl,col.gr,1)+path(brush(curve(sg*-14,8,sg*-16,armLen-12,0,4),8),col.d,0.3);
    A+=path(brush([[-22,armLen-4],[0,armLen+3],[22,armLen-4]],6),col.d,0.5);
    A+=path(blob(0,armLen+14,19,18,{w:0.08}),gr.skin,1)+path(brush(curve(-8,armLen+22,8,armLen+22,4,4),4),K.skinD,0.4);
    const hold=sg<0?o.handL:o.handR;
    if(hold)A+=hold(0,armLen+14);
    const ag='<g transform="'+tr(sx,sy,1,rot)+'">'+A+'</g>';
    const cls=sg<0?(o.clsArmL):(o.clsArmR);
    arms[i]=cls?g(ag,{class:cls}):ag;
  }
  // あたま
  const hy=-338+dy;const hr=kind==='yoku'?78:84;const hry=kind==='yoku'?84:80;
  let H='';
  // みみ
  H+=path(blob(-hr+2,8,18,22,{w:0.1}),gr.skin,1)+path(blob(hr-2,8,18,22,{w:0.1}),gr.skin,1)+ell(hr-3,10,7,10,K.skinD,0.5)+ell(-hr+3,10,7,10,K.skinD,0.5);
  if(kind==='oba'){ // うしろがみ
    H+=path(blob(0,-16,hr+10,hry+2,{n:12,w:0.05}),K.obaHairS,0.9);
  }
  const hd=blob(0,0,hr,hry,{n:12,w:0.035});
  H+=path(hd,gr.skin,1);
  H+=ell(hr*0.45,hry*0.35,hr*0.55,hry*0.55,gr.shade,0.18);
  // かみ
  if(kind==='oji'){
    H+=ell(-28,-46,34,20,soft('hl','#ffffff',1),0.55);
    H+=fluff(-hr+8,-2,15,26,K.white,K.whiteS,9,Math.PI*0.6)+fluff(hr-8,-2,15,26,K.white,K.whiteS,9,Math.PI*0.4);
    H+=fluff(0,-hry+4,16,10,K.white,K.whiteS,3,-Math.PI/2);
  }else if(kind==='yoku'){
    H+=ell(-22,-54,26,13,'#fff',0.35,{transform:'rotate(-18 -22 -54)'});
    H+=fluff(-hr+6,-4,18,30,K.yokuHair,K.yokuHairS,7,Math.PI*0.6)+fluff(hr-6,-4,18,30,K.yokuHair,K.yokuHairS,7,Math.PI*0.4);
    // ちいさな まげ
    H+=path(blob(0,-hry-12,13,16,{w:0.1}),K.yokuHairS,0.95)+path(brush([[-10,-hry+2],[0,-hry-4],[10,-hry+2]],6),K.yokuHairS,0.9);
  }else{
    H+=path(L.shape([[-hr-4,6],[-hr+2,-40],[-50,-hry+6],[0,-hry-6],[50,-hry+6],[hr-2,-40],[hr+4,6],[hr-14,-18],[40,-52],[0,-48],[-40,-52],[-hr+14,-18]],1),K.obaHair,0.97);
    H+=path(brush(curve(-4,-hry-2,-hr+6,-10,14,6),6),K.obaHairS,0.6)+path(brush(curve(4,-hry-2,hr-6,-10,-14,6),6),K.obaHairS,0.6);
    H+=path(blob(0,-hry-26,32,27,{w:0.06}),K.obaHair,0.97)+path(blob(8,-hry-20,20,16,{w:0.15}),K.obaHairS,0.5);
    H+=path(brush([[-34,-hry-30],[0,-hry-36],[36,-hry-30]],5),'#c0533e',0.9)+circ(38,-hry-30,5,'#e8524f');
  }
  // かお
  const ex=o.expr||'smile';const lk=o.look||0;
  H+=cheeks(lk,30,50,15,gr);
  if(kind!=='oba'){
    const bc=kind==='yoku'?K.yokuHair:K.white;
    for(const sg of [-1,1])H+=path(brush(curve(sg*16+lk,-22,sg*46+lk,-16+(kind==='yoku'?-6:4),-sg*6,5),kind==='yoku'?9:11,{t0:0.6,t1:0.2}),bc,0.95);
  }
  H+=eyes(lk*1.2,4,30,ex,0,1,K.ink,o.blink);
  H+=path(blob(lk*0.8,24,11,10,{w:0.1}),K.skinD,0.55)+circ(lk*0.8-3,20,3,'#fff',0.5);
  if(kind==='oji'){
    // まるい ひげ
    H+=fluff(lk*0.5,74,44,30,K.white,K.whiteS,9,Math.PI/2);
    H+=path(brush(curve(lk-2,40,lk-34,46,-6,5),10,{t0:0.5,t1:0.1}),K.white,0.97)+path(brush(curve(lk+2,40,lk+34,46,6,5),10,{t0:0.5,t1:0.1}),K.white,0.97);
  }else if(kind==='yoku'){
    H+=path(brush(curve(lk-2,40,lk-46,56,-10,6),7,{t0:0.6,t1:0}),K.yokuHair,0.95)+path(brush(curve(lk+2,40,lk+46,56,10,6),7,{t0:0.6,t1:0}),K.yokuHair,0.95);
    H+=path(brush(curve(lk,68,lk+2,104,3,5),12,{t0:0.9,t1:0}),K.yokuHair,0.95);
  }
  // くち
  const my=kind==='oji'?52:kind==='yoku'?56:46;
  if(o.mouth==='o'||ex==='oh')H+=ell(lk*0.8,my+2,7,8.5,K.mouth,0.95);
  else if(ex==='joy'||ex==='happy'||o.mouth==='open')H+=path('M'+f(lk-12)+' '+my+'Q'+f(lk)+' '+(my+22)+' '+f(lk+12)+' '+my+'Z',K.mouth,0.95);
  else if(ex==='sorry'||o.mouth==='flat')H+=path(brush(curve(lk-8,my+4,lk+8,my+4,-3,4),4),K.mouth,0.85);
  else H+=path(brush(curve(lk-10,my,lk+10,my,6,5),4.5,{t0:0.3,t1:0.3}),K.mouth,0.9);
  if(o.whiskers)for(const sg of [-1,1])for(let k=0;k<3;k++)H+=path(brush(curve(lk+sg*34,30+k*8,lk+sg*72,22+k*12,sg*3,4),3,{t0:0.6,t1:0.1}),K.ink,0.7);
  if(o.sweat)H+=path('M'+(hr-14)+' -40q8 14 0 20q-8-6 0-20z','#bfe2f5',0.9);
  head='<g transform="'+tr(0,hy,1,o.headTilt||0)+'">'+H+'</g>';
  if(o.clsHead)head=g(head,{class:o.clsHead});

  const af=o.armsFront||(sit&&!o.armsBack);const fl=af||o.frontL,fr=af||o.frontR;
  let fig=back+legs+(fl?'':arms[0])+(fr?'':arms[1])+body+head+(fl?arms[0]:'')+(fr?arms[1]:'');
  if(o.front)fig+=o.front(dy);
  const inner2='<g transform="'+tr(x,y,o.flip?[-s,s]:s,null)+'">'+(o.lean?'<g transform="rotate('+o.lean+' 0 -60)">'+fig+'</g>':fig)+'</g>';
  let out=g(inner2,{filter:o.nofilter?null:L.fChar()});
  if(o.cls)out=g(out,{class:o.cls});
  if(o.tap)out=g(out,{class:'tap'});
  return out;
}
exports.person=person;
exports.oji=(x,y,s,o={})=>person(x,y,s,Object.assign({kind:'oji'},o));
exports.oba=(x,y,s,o={})=>person(x,y,s,Object.assign({kind:'oba'},o));
exports.yoku=(x,y,s,o={})=>person(x,y,s,Object.assign({kind:'yoku'},o));

// ---- ねずみ ----
// o: vest 色, band はちまき色, armL/armR, expr, look, flip, pose 'stand'|'hide'|'bow', tail
function mouse(x,y,s,o={}){
  const gr=grads();L.seed(o.seed||31);
  let S='';
  const vest=o.vest,band=o.band;
  // しっぽ
  const tb=o.tail||1;
  S+=path(brush([[22,-26],[62,-14],[96,-34],[104,-70],[86,-88]].map(p=>[p[0],p[1]*tb]),9,{t0:0.9,t1:0.05}),K.pinkD,0.9);
  // あし
  S+=ell(-20,-5,19,8.5,K.pinkD,0.85)+ell(20,-5,19,8.5,K.pinkD,0.85)+ell(-20,-7,15,6,K.pink,0.95)+ell(20,-7,15,6,K.pink,0.95);
  // からだ
  const bd=blob(0,-52,44,52,{n:10,w:0.05,squash:0.92});
  const cpm=clip(bd);
  let B=path(bd,gr.fur,1)+ell(0,-42,27,34,K.furL,0.9)+g(L.strokes(-44,-104,44,0,14,[K.furD,K.furL,'#fff'],{a:Math.PI/2,da:0.5,l0:10,l1:22,w0:0.15,w1:0.3,ops:[0.25,0.35]}),{'clip-path':cpm});
  B+=ell(30,-46,22,40,gr.shade,0.35);
  if(vest){
    const cp=cpm;
    B+=g(path(L.shape([[-60,-110],[-12,-110],[-16,-74],[-22,-34],[-26,0],[-60,0]],1),vest,0.95)+path(L.shape([[60,-110],[12,-110],[16,-74],[22,-34],[26,0],[60,0]],1),vest,0.95)+
      path(brush([[-14,-104],[-20,-60],[-24,-20]],7),'#fff',0.55)+path(brush([[14,-104],[20,-60],[24,-20]],7),'#fff',0.55)+ell(30,-46,22,40,gr.shade,0.3),{'clip-path':cp});
  }
  S+=B;
  // うで（あげた うでは あたまの まえ）
  if(o.front)S+=o.front();
  let armsHi='';
  for(const sg of [-1,1]){
    const a=(sg<0?o.armL:o.armR)||10;const rad=a*Math.PI/180;
    const sx=sg*32,sy=-80;const ln=50;
    const ex=sx+sg*Math.sin(rad)*ln,ey=sy+Math.cos(rad)*ln;
    let A=path(brush([[sx,sy],[(sx+ex)/2,(sy+ey)/2],[ex,ey]],16,{t0:0.9,t1:0.7}),vest||K.fur,1)+circ(ex,ey,9.5,K.pink,1)+circ(ex-2,ey-3,3,'#fff',0.4);
    const cls=sg<0?o.clsArmL:o.clsArmR;
    if(cls)A=g(A,{class:cls});
    if(a>95)armsHi+=A;else S+=A;
  }
  // あたま
  let H='';
  for(const sg of [-1,1]){
    H+=path(blob(sg*40,-34,29,28,{w:0.06}),gr.fur,1)+path(blob(sg*40,-32,19,18,{w:0.08}),K.pink,0.9)+ell(sg*40,-28,10,9,K.pinkD,0.25);
  }
  H+=path(blob(0,0,47,42,{n:10,w:0.04}),gr.fur,1);
  H+=ell(0,16,28,19,K.furL,0.9);
  H+=ell(24,10,20,26,gr.shade,0.25);
  if(band){
    H+=path(brush(curve(-46,-16,46,-16,-8,7),11,{t0:0.85,t1:0.85}),band,0.95)+path(blob(-44,-12,8,7,{w:0.2}),band,1)+path(brush([[-48,-10],[-62,4]],7,{t0:0.8,t1:0.2}),band,0.95)+path(brush([[-48,-10],[-66,-6]],7,{t0:0.8,t1:0.2}),band,0.9);
  }
  const ex=o.expr||'open';const lk=o.look||0;
  H+=cheeks(lk,14,26,8,gr);
  H+=eyes(lk,-2,17,ex,0,0.78,'#2a1d18',o.blink);
  H+=ell(lk*1.2,10,6.5,5,K.pinkD,1)+circ(lk*1.2-1.8,8.6,1.6,'#fff',0.8);
  if(ex==='joy'||ex==='happy'||o.mouth==='open')H+=path('M'+f(lk-6)+' 18Q'+f(lk)+' 30 '+f(lk+6)+' 18Z',K.mouth,0.9);
  else if(ex==='oh')H+=ell(lk,22,4,5,K.mouth,0.9);
  else H+=path(brush([[lk-7,18],[lk-3,21],[lk,18],[lk+3,21],[lk+7,18]],2.6,{t0:0.5,t1:0.5}),K.inkS,0.75);
  for(const sg of [-1,1])for(let k=0;k<3;k++){
    H+=path(brush(curve(lk+sg*16,12+k*4,lk+sg*48,6+k*9,sg*2,4),1.8,{t0:0.6,t1:0}),'#fffaf2',0.75);
  }
  if(o.elder){for(const sg of [-1,1])H+=path(brush(curve(lk+sg*8,-14,lk+sg*28,-12,-sg*3,4),6,{t0:0.6,t1:0.2}),'#fbf8f1',0.95);H+=path(brush(curve(lk-4,26,lk-22,32,-3,4),4,{t0:0.6,t1:0}),'#fbf8f1',0.9)+path(brush(curve(lk+4,26,lk+22,32,3,4),4,{t0:0.6,t1:0}),'#fbf8f1',0.9);}
  if(o.sweat)H+=path('M40 -20q7 12 0 17q-7-5 0-17z','#bfe2f5',0.9);
  let head='<g transform="translate(0 -118)'+(o.headTilt?' rotate('+o.headTilt+')':'')+'">'+H+'</g>';
  if(o.clsHead)head=g(head,{class:o.clsHead});
  S+=head+armsHi+(o.above?o.above():'');
  if(o.pose==='hide'){ // りょうてで かおを かくす
    S+=circ(-16,-118,11,K.pink,1)+circ(16,-118,11,K.pink,1);
  }
  let out=g('<g transform="'+tr(x,y,o.flip?[-s,s]:s)+'">'+S+'</g>',{filter:o.nofilter?null:L.fChar()});
  if(o.cls)out=g(out,{class:o.cls});
  if(o.tap)out=g(out,{class:'tap'});
  return out;
}
exports.mouse=mouse;

// ---- おむすび（中心 0,0 / 高さ 約 120 × s）----
function omusubi(x,y,s,o={}){
  L.seed(o.seed||51);
  const rg=ball('grice','#ffffff',K.rice,K.riceS,0.4,0.3);
  const tri=L.shape([[0,-58],[22,-40],[46,-2],[60,30],[52,52],[0,58],[-52,52],[-60,30],[-46,-2],[-22,-40]],1.2);
  let S=ell(4,64,52,10,'#3a2a20',0.18);
  S+=path(tri,rg,1);
  const gr=[];for(let i=0;i<26;i++){const px=L.r(-40,40),py=L.r(-38,30);if(Math.abs(px)>45-(py+40)*0.1&&py<0)continue;
    gr.push([L.dab(px,py,L.r(7,9),L.r(1.8,2.6),L.r(0,3.14)),L.pick(['#ffffff','#efe8da']),L.pick([0.7,0.9])]);}
  S+=L.batch(gr);
  const cp=clip(tri);
  S+=g(path(L.shape([[-70,16],[-20,22],[20,22],[70,16],[70,80],[-70,80]],1),K.nori,0.97)+path(brush(curve(-50,30,40,30,-3,5),6),K.noriL,0.5)+ell(30,10,30,50,'#8a7a5c',0.12),{'clip-path':cp});
  S+=ell(-18,-22,14,9,'#fff',0.8);
  const fl=L.fChar();
  let out=g('<g transform="'+tr(x,y,s,o.rot||0)+'">'+S+'</g>',{filter:o.nofilter?null:fl});
  if(o.cls)out=g(out,{class:o.cls});
  if(o.tap)out=g(out,{class:'tap'});
  return out;
}
exports.omusubi=omusubi;

// こばん（中心, よこ はば 約 60 × s）
function koban(x,y,s,rot=0,op=1){
  const gg=lin('ggold',[[0,'#fff3b0'],[0.4,K.gold],[1,K.goldD]],0,0,0.6,1);
  return '<g transform="'+tr(x,y,s,rot)+'"'+(op<1?' opacity="'+f(op)+'"':'')+'>'+ell(2,3,34,46,'#8a5a10',0.35)+ell(0,0,34,46,gg)+ell(0,0,26,37,'none',1,{stroke:'#b07a18','stroke-width':3,'stroke-opacity':0.5})+
    path('M-14 -20H14M-16 -7H16M-16 6H16M-14 19H14',null,1,{stroke:'#a8741a','stroke-width':2.6,'stroke-opacity':0.45,'stroke-linecap':'round'})+ell(-12,-22,8,14,'#fffbe0',0.85)+'</g>';
}
exports.koban=koban;

// つづら（あしもと中心）
function tsuzura(x,y,s,o={}){
  L.seed(o.seed||61);
  const w=o.w||110,h=o.h||90;
  const base=o.color||'#a8743c';
  let S=ell(0,4,w*1.05,14,'#2a1a10',0.25);
  const box=L.poly([[-w,-h*0.82],[w,-h*0.82],[w*0.97,0],[-w*0.97,0]],1.5);
  const cp=clip(box);
  let I=path(box,lin('gtz',[[0,'#c99456'],[1,'#7e532a']]),1);
  for(let i=-w;i<w;i+=16){I+=path(brush([[i,-h],[i+18,4]],5),'#5e3c1c',0.28)+path(brush([[i+8,-h],[i-10,4]],4),'#f2d29a',0.22);}
  I+=ell(w*0.6,-h*0.4,w*0.6,h*0.6,lin('gtzs',[[0,'#2a1a10',0],[1,'#2a1a10',0.35]],0,0,1,0),1);
  S+=g(I,{'clip-path':cp});
  // ふた
  const lid=L.poly([[-w-8,-h*0.8-4],[w+8,-h*0.8-4],[w+6,-h-14],[-w-6,-h-14]],1.5);
  S+=path(lid,'#8a5a2e',1)+path(brush(curve(-w,-h-10,w,-h-10,-2,6),8),'#d6a76a',0.5);
  // ひも
  S+=path(brush([[-w*0.35,-h-14],[-w*0.33,0]],8),'#c0453e',0.9)+path(brush([[w*0.35,-h-14],[w*0.33,0]],8),'#c0453e',0.9)+path(brush(curve(-w*0.5,-h-24,-w*0.2,-h-24,-12,5),7),'#c0453e',0.9);
  let out=g('<g transform="'+tr(x,y,s)+'">'+S+'</g>',{filter:L.fChar()});
  if(o.cls)out=g(out,{class:o.cls});
  if(o.tap)out=g(out,{class:'tap'});
  return out;
}
exports.tsuzura=tsuzura;

// たけの かわの つつみ（おべんとう）
function bundle(x,y,s,open){
  const fill='#c9a86a';
  let S=ell(0,8,50,10,'#2a1a10',0.2)+path(blob(0,0,50,26,{w:0.08,squash:0.7}),fill,1)+path(brush(curve(-46,-4,46,-6,-12,6),6),'#efd9a4',0.6)+path(brush(curve(-40,6,40,8,6,6),5),'#9a7a40',0.5);
  if(!open)S+=path(brush([[-4,-22],[0,-32],[6,-22]],6),'#8a5a2e',0.9)+path(brush([[0,-26],[0,24]],5),'#8a5a2e',0.7);
  return '<g transform="'+tr(x,y,s)+'">'+S+'</g>';
}
exports.bundle=bundle;

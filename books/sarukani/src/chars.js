// とうじょう じんぶつ（すべての ページで おなじ みため）
// きじゅん点 = あしもと ちゅうおう。scale 1 の たかさ: かに 270 / さる 440 / うす 280 / はち 150 / くり 170 / ふん 120
//
// かに : あかだいだいの まるい こうら、クリームいろの おなか、ながい めだま、ほっぺ ピンク。けがの あとは ばんそうこう。
// さる : ちゃいろの け、もも色の かお、みどりがかった あおの ちゃんちゃんこ（はおり）、くるんと した しっぽ。
// うす : きの うす（あかるい ちゃいろ・もくめ）、まるい め、ちいさな て あし。
// はち : きいろと こげちゃの しましま、すきとおる はね。
// くり : つやつやの くりいろ、おしりは うすい ベージュ。
// ふん : やわらかい ちゃいろの うずまき、にこにこ。

var INK='#3a2418';
function eyeBall(c,x,y,rx,ry,look){
  look=look||[0,0];
  return '<g class="'+c.P+'bl">'+E(x,y,rx,ry,INK)+O(x-rx*.28+look[0],y-ry*.34+look[1],rx*.42,'#fff')+O(x+rx*.3+look[0],y+ry*.32+look[1],rx*.18,'#fff',op(.8))+'</g>';
}
function arcEye(x,y,w,up,sw){ // にっこり / かなしい
  return Pth('M'+n(x-w)+' '+n(y)+'Q'+n(x)+' '+n(y+(up?-w*1.1:w*1.0))+' '+n(x+w)+' '+n(y),'none',SK(INK,sw||5));
}
function cheek(c,x,y,r,a){return E(x,y,r,r*.68,c.rg('chk',[[0,'#ff7f86',.75],[.5,'#ff8f96',.35],[1,'#ff9aa0',0]]),a!=null?op(a):'');}
function tear(c,x,y,s){
  return '<g'+T(x,y,s||1)+'><g class="'+c.P+'tear">'+Pth('M0 -14Q9 0 7 8A7 7 0 0 1 -7 8Q-9 0 0 -14Z',c.rg('tr',[[0,'#e8f6ff'],[1,'#7cc2ee']],.4,.4,.7),op(.9))+'</g></g>';
}
function mouth(kind,x,y,w,col){
  col=col||'#7a2f22';
  if(kind==='smile')return Pth('M'+n(x-w)+' '+n(y)+'Q'+n(x)+' '+n(y+w*.8)+' '+n(x+w)+' '+n(y),'none',SK(col,w*.28));
  if(kind==='open')return Pth('M'+n(x-w)+' '+n(y)+'Q'+n(x)+' '+n(y+w*1.5)+' '+n(x+w)+' '+n(y)+'Q'+n(x)+' '+n(y+w*.3)+' '+n(x-w)+' '+n(y)+'Z','#8c3a2c')+Pth('M'+n(x-w*.45)+' '+n(y+w*.65)+'Q'+n(x)+' '+n(y+w*1.05)+' '+n(x+w*.45)+' '+n(y+w*.65)+'Z','#f08a8a');
  if(kind==='o')return E(x,y+w*.3,w*.45,w*.55,'#8c3a2c');
  if(kind==='sad')return Pth('M'+n(x-w)+' '+n(y+w*.5)+'Q'+n(x)+' '+n(y-w*.3)+' '+n(x+w)+' '+n(y+w*.5),'none',SK(col,w*.28));
  if(kind==='wave')return Pth('M'+n(x-w)+' '+n(y)+'q'+n(w*.5)+' '+n(-w*.4)+' '+n(w)+' 0t'+n(w)+' 0','none',SK(col,w*.25));
  if(kind==='chew')return Pth('M'+n(x-w)+' '+n(y)+'Q'+n(x-w*.5)+' '+n(y+w*.5)+' '+n(x)+' '+n(y)+'Q'+n(x+w*.5)+' '+n(y+w*.5)+' '+n(x+w)+' '+n(y),'none',SK(col,w*.25));
  return '';
}

// ---------------------------------------------------------------- かに
function kani(c,x,y,s,o){
  o=o||{};var r=rng(o.seed||31),ex=o.ex||'smile',fl=o.flip;
  var shell=c.rg('kb',[[0,'#ffb489'],[.35,'#f4774c'],[.8,'#d9472f'],[1,'#a8321f']],.42,.32,.72,.38,.25);
  var leg=c.lg('kl',[[0,'#e8603c'],[1,'#b83a26']]);
  var g='';
  g+=shadow(c,0,-4,190,26,.4);
  // あし 3ぼん×2
  var lg='';
  for(var sd=-1;sd<=1;sd+=2)for(var i=0;i<3;i++){
    var sx=sd*(60+i*30),sy=-78+i*6,kx=sd*(150+i*28),ky=-120+i*22,fx=sd*(175+i*22),fy=-8-i*3;
    lg+=Pth('M'+sx+' '+sy+'Q'+n(kx)+' '+n(ky-20)+' '+n(fx)+' '+n(fy),'none',SK(mix('#d14a30','#f08050',i*.3),17-i*2));
    lg+=O(kx*.88,ky-2,6,'#ffb08a',op(.5));
  }
  g+=G(lg,c.f('e'));
  // うで と はさみ
  var arms=o.arms||'down',cl=[];
  var P={down:[[-200,-175],[200,-175]],up:[[-215,-300],[215,-300]],hold:[[-62,-118],[62,-118]],eyes:[[-62,-232],[62,-232]],wave:[[-205,-180],[205,-300]],hurt:[[-190,-160],[190,-250]]}[arms];
  for(var a=0;a<2;a++){
    var sd2=a?1:-1,hx=P[a][0],hy=P[a][1],shx=sd2*120,shy=-150;
    var mx=(shx+hx)/2+sd2*40,my=(shy+hy)/2+30;
    var ag=Pth('M'+shx+' '+shy+'Q'+n(mx)+' '+n(my)+' '+n(hx)+' '+n(hy),'none',SK('#d9502f',20));
    // はさみ（まるい ミトン がた）
    var ang=Math.atan2(hy-my,hx-mx)*180/Math.PI+90;
    var claw='<g'+T(hx,hy,1,ang)+'>'+Pth('M-30 8C-38 -20 -22 -52 -4 -50C4 -48 4 -30 -2 -18C6 -36 22 -50 30 -40C40 -26 34 4 18 18C4 30 -24 30 -30 8Z',c.rg('kc',[[0,'#ffb890'],[.5,'#f06a45'],[1,'#b9382a']],.4,.35,.7))+Pth('M-2 -18Q4 -8 2 2','none',SK('#9c2e20',3,.5))+E(-12,-28,6,10,'#fff',op(.35))+'</g>';
    cl.push(G(ag+claw,c.f('e')));
  }
  var under=(arms==='hold'||arms==='eyes')?'':cl.join('');
  var over=(arms==='hold'||arms==='eyes')?cl.join(''):'';
  g+=under;
  // こうら
  var body=blob(r,0,-140,150,96,14,.025);
  var bg=Pth(body,shell);
  bg+=Pth(body,c.rg('kbs',[[0,'#7a1e18',0],[.7,'#7a1e18',0],[1,'#7a1e18',.35]],.4,.3,.75));
  bg+=E(0,-86,112,34,c.rg('kbel',[[0,'#ffe2c4',.95],[.7,'#ffd2aa',.6],[1,'#ffd2aa',0]]));
  bg+=E(-58,-188,54,26,c.rg('khl',[[0,'#fff3e0',.7],[1,'#fff3e0',0]]),' transform="rotate(-14 -58 -188)"');
  for(i=0;i<7;i++){bg+=E((r()-.5)*220,-150-r()*60,5+r()*7,4+r()*4,'#b23a24',op(n(.18+r()*.2)));}
  g+=G(bg,c.f('e'));
  // めだま
  var eg='';
  for(a=-1;a<=1;a+=2){
    eg+=Pth('M'+(a*38)+' -212Q'+(a*44)+' -238 '+(a*46)+' -258','none',SK('#d9502f',15));
    eg+=O(a*47,-272,31,c.rg('kew',[[0,'#ffffff'],[.7,'#fbf3ea'],[1,'#e2cfc0']],.4,.35,.65));
  }
  g+=G(eg,c.f('e'));
  var look=o.look||[0,0];
  if(ex==='cry'){g+=arcEye(-47,-270,15,false,6)+arcEye(47,-270,15,false,6)+tear(c,-62,-245,1)+tear(c,62,-240,1.1);}
  else if(ex==='happy'){g+=arcEye(-47,-268,15,true,6)+arcEye(47,-268,15,true,6);}
  else if(ex==='surprise'){g+=eyeBall(c,-47,-272,12,15,look)+eyeBall(c,47,-272,12,15,look);}
  else{g+=eyeBall(c,-47,-270,13,17,look)+eyeBall(c,47,-270,13,17,look);}
  if(ex==='worry'||ex==='cry'){g+=Pth('M-66 -312Q-50 -318 -36 -306','none',SK(INK,4))+Pth('M66 -312Q50 -318 36 -306','none',SK(INK,4));}
  // かお
  g+=cheek(c,-92,-132,30)+cheek(c,92,-132,30);
  var mk={smile:'smile',happy:'open',cry:'sad',surprise:'o',worry:'wave',eat:'chew'}[ex]||'smile';
  g+=mouth(mk,0,-142,mk==='open'?22:18);
  if(o.bandage){
    g+='<g transform="translate(-6 -200) rotate(-12)">'+Pth('M-50 -15h100a8 8 0 0 1 8 8v14a8 8 0 0 1 -8 8h-100a8 8 0 0 1 -8 -8v-14a8 8 0 0 1 8 -8Z','#fff3dc',op(.96))+'<rect x="-15" y="-12" width="30" height="24" rx="4" fill="#f7dcbc"/>'+O(-36,-4,2,'#e6c7a2')+O(-28,4,2,'#e6c7a2')+O(30,-4,2,'#e6c7a2')+O(38,4,2,'#e6c7a2')+'</g>';
  }
  g+=over;
  if(o.hold)g+=o.hold;
  return '<g'+T(x,y,s,o.rot||0,fl)+'>'+g+'</g>';
}

// ---------------------------------------------------------------- さる
function saru(c,x,y,s,o){
  o=o||{};var r=rng(o.seed||41),ex=o.ex||'smile';
  var fur=c.rg('sf',[[0,'#c08a5c'],[.5,'#9a6440'],[1,'#6b4026']],.4,.3,.75,.36,.26);
  var face=c.rg('sfc',[[0,'#ffe6cf'],[.6,'#f7cfac'],[1,'#e8ad88']],.45,.35,.7);
  var vest=c.lg('sv',[[0,'#62a8a0'],[1,'#2f6f74']],0,0,.3,1);
  var g='';
  g+=shadow(c,0,-4,130,22,.4);
  var hl=o.hl||[-115,-150],hr=o.hr||[115,-150],fL=o.fl||[-48,-12],fR=o.fr||[48,-12];
  // しっぽ
  g+=G(Pth(o.tail||'M45 -110C130 -100 170 -170 150 -230C135 -270 95 -260 105 -230','none',SK('#8a5534',15)),c.f('e'));
  // あし
  function limb(ax,ay,bx,by,bend,w){var mx=(ax+bx)/2+bend,my=(ay+by)/2;return Pth('M'+n(ax)+' '+n(ay)+'Q'+n(mx)+' '+n(my)+' '+n(bx)+' '+n(by),'none',SK('#8f5a38',w));}
  var lgs=limb(-32,-110,fL[0],fL[1],-14,30)+limb(32,-110,fR[0],fR[1],14,30)+E(fL[0]-8,fL[1]-2,26,13,face)+E(fR[0]+8,fR[1]-2,26,13,face);
  g+=G(lgs,c.f('e'));
  // からだ
  var bd=blob(r,0,-175,78,88,12,.03);
  var b=Pth(bd,fur)+E(0,-162,50,60,face,op(.95));
  // ちゃんちゃんこ
  b+=Pth('M-66 -232C-86 -200 -88 -140 -76 -104Q-52 -94 -30 -100C-36 -140 -36 -200 -28 -246Q-50 -246 -66 -232Z',vest);
  b+=Pth('M66 -232C86 -200 88 -140 76 -104Q52 -94 30 -100C36 -140 36 -200 28 -246Q50 -246 66 -232Z',vest);
  b+=strokes(c,-80,80,-230,-110,10,['#e9f4ee','#bfe0d6'],14,1.4,o.seed||5,3);
  b+=Pth('M-30 -100C-36 -140 -36 -200 -28 -246','none',SK('#f2e4b8',5,.85))+Pth('M30 -100C36 -140 36 -200 28 -246','none',SK('#f2e4b8',5,.85));
  g+=G(b,c.f('e'));
  // うで
  var arms=limb(-60,-225,hl[0],hl[1],-22,24)+limb(60,-225,hr[0],hr[1],22,24)+O(hl[0],hl[1],19,face)+O(hr[0],hr[1],19,face);
  var armG=G(arms,c.f('e'));
  if(!o.armsFront)g+=armG;
  // あたま
  var hx=o.hx||0,hy=-332,ht=o.htilt||0;
  var h='';
  h+=O(-100,hy+4,33,fur)+O(100,hy+4,33,fur)+O(-100,hy+6,19,face)+O(100,hy+6,19,face);
  h+=Pth(blob(r,0,hy,104,96,14,.03),fur);
  // け の タッチ
  h+=strokes(c,-90,90,hy-95,hy-40,14,['#6b4026','#c8956a'],16,-1.3,(o.seed||5)+2,3);
  h+=Pth('M-20 '+(hy-92)+'Q-6 '+(hy-118)+' 4 '+(hy-96)+'Q12 '+(hy-116)+' 22 '+(hy-90),'#8a5534');
  // かお（もも色）
  h+=Pth('M0 '+(hy-28)+'C-14 '+(hy-62)+' -76 '+(hy-74)+' -80 '+(hy-22)+'C-84 '+(hy+20)+' -66 '+(hy+70)+' 0 '+(hy+72)+'C66 '+(hy+70)+' 84 '+(hy+20)+' 80 '+(hy-22)+'C76 '+(hy-74)+' 14 '+(hy-62)+' 0 '+(hy-28)+'Z',face);
  var hg=G(h,c.f('e'));
  var f='';
  if(ex==='dizzy'){f+=Pth('M-50 '+(hy-14)+'a12 12 0 1 1 12 12a7 7 0 1 1 -7 -7','none',SK(INK,4.5))+Pth('M26 '+(hy-14)+'a12 12 0 1 1 12 12a7 7 0 1 1 -7 -7','none',SK(INK,4.5));}
  else if(ex==='happy'||ex==='eat'){f+=arcEye(-36,hy-10,14,true,6)+arcEye(36,hy-10,14,true,6);}
  else if(ex==='sorry'){f+=arcEye(-36,hy-6,13,false,5.5)+arcEye(36,hy-6,13,false,5.5)+Pth('M-54 '+(hy-34)+'Q-40 '+(hy-28)+' -22 '+(hy-38),'none',SK('#6b4026',5))+Pth('M54 '+(hy-34)+'Q40 '+(hy-28)+' 22 '+(hy-38),'none',SK('#6b4026',5));}
  else{f+=eyeBall(c,-36,hy-12,11,14,o.look)+eyeBall(c,36,hy-12,11,14,o.look);
    if(ex==='grin')f+=Pth('M-52 '+(hy-38)+'Q-38 '+(hy-46)+' -22 '+(hy-36),'none',SK('#6b4026',5))+Pth('M52 '+(hy-44)+'Q38 '+(hy-40)+' 22 '+(hy-34),'none',SK('#6b4026',5));
    if(ex==='surprise')f+=Pth('M-50 '+(hy-44)+'Q-36 '+(hy-52)+' -22 '+(hy-44),'none',SK('#6b4026',5))+Pth('M50 '+(hy-44)+'Q36 '+(hy-52)+' 22 '+(hy-44),'none',SK('#6b4026',5));}
  f+=E(-7,hy+18,3.5,3,'#7a4a30')+E(7,hy+18,3.5,3,'#7a4a30');
  f+=cheek(c,-56,hy+22,20,.8)+cheek(c,56,hy+22,20,.8);
  var mk={smile:'smile',grin:'smile',happy:'open',eat:'chew',sorry:'wave',dizzy:'o',surprise:'o'}[ex]||'smile';
  f+=mouth(mk,0,hy+38,mk==='open'?20:18,'#8a3a2a');
  if(ex==='eat'){f+=E(-50,hy+32,18,14,face)+E(50,hy+32,18,14,face);}
  g+='<g transform="translate('+hx+' 0) rotate('+ht+' 0 '+(hy+80)+')">'+hg+f+'</g>';
  if(o.armsFront)g+=armG;
  if(o.hold)g+=o.hold;
  return '<g'+T(x,y,s,o.rot||0,o.flip)+'>'+g+'</g>';
}

// ---------------------------------------------------------------- うす
function usu(c,x,y,s,o){
  o=o||{};var r=rng(o.seed||51),ex=o.ex||'smile';
  var wood=c.lg('uw',[[0,'#9a6438'],[.22,'#cf9660'],[.45,'#e6b47a'],[.75,'#c08450'],[1,'#86542e']],0,0,1,0);
  var g=shadow(c,0,-4,140,22,.4);
  var lm=Pth('M-52 -20L-58 -2M52 -20L58 -2','none',SK('#8a5a36',22))+Pth('M-100 -150Q-140 -136 '+(o.al||'-146 -96'),'none',SK('#a06c40',20))+Pth('M100 -150Q140 -136 '+(o.ar||'146 -96'),'none',SK('#a06c40',20));
  g+=G(lm,c.f('e'));
  var body='M-124 -250C-118 -206 -92 -176 -92 -140C-92 -100 -118 -66 -118 -30Q0 -8 118 -30C118 -66 92 -100 92 -140C92 -176 118 -206 124 -250Z';
  var b=Pth(body,wood)+Pth(body,c.lg('uws',[[0,'#3a2010',0],[.55,'#3a2010',0],[1,'#3a2010',.3]]));
  for(var i=0;i<7;i++){var xx=-70+i*24+(r()-.5)*8;b+=Pth('M'+n(xx*1.2)+' -236C'+n(xx*.8)+' -180 '+n(xx*.75)+' -110 '+n(xx*1.15)+' -40','none',SK(i%2?'#a06a3c':'#f2cf98',n(2+r()*2.5),n(.3+r()*.3)));}
  b+=Pth('M-112 -60Q0 -40 112 -60','none',SK('#7a4a26',6,.35))+Pth('M-120 -216Q0 -196 120 -216','none',SK('#7a4a26',6,.35));
  b+=E(0,-252,124,34,c.lg('ut',[[0,'#f2d4a2'],[1,'#c8945e']]))+E(0,-249,92,21,c.rg('uh',[[0,'#4a2a16'],[.75,'#6a4224'],[1,'#a2703e']],.5,.62,.6));
  b+=E(-40,-180,22,50,'#fff4dc',op(.25));
  g+=G(b,c.f('e'));
  var fy=-150;
  g+=(ex==='happy'?arcEye(-34,fy,13,true,6)+arcEye(34,fy,13,true,6):ex==='worry'?arcEye(-34,fy+4,12,false,5)+arcEye(34,fy+4,12,false,5):eyeBall(c,-34,fy,11,14)+eyeBall(c,34,fy,11,14));
  if(ex==='brave')g+=Pth('M-50 '+(fy-28)+'L-20 '+(fy-20),'none',SK(INK,5))+Pth('M50 '+(fy-28)+'L20 '+(fy-20),'none',SK(INK,5));
  g+=cheek(c,-60,fy+24,20)+cheek(c,60,fy+24,20);
  g+=mouth(ex==='happy'?'open':ex==='worry'?'wave':'smile',0,fy+30,16,'#6a3020');
  return '<g'+T(x,y,s,o.rot||0,o.flip)+'>'+g+'</g>';
}

// ---------------------------------------------------------------- はち
function hachi(c,x,y,s,o){
  o=o||{};var ex=o.ex||'smile';
  var g='';
  // はね（はばたき）
  var wg=c.rg('hw',[[0,'#ffffff',.85],[.7,'#dff1ff',.55],[1,'#b8dcf4',.3]],.4,.4,.7);
  var wings=E(-28,-112,34,48,wg,' transform="rotate(-28 -28 -112)"')+E(30,-112,34,48,wg,' transform="rotate(28 30 -112)"')+E(-46,-92,22,30,wg,' transform="rotate(-60 -46 -92)"')+E(48,-92,22,30,wg,' transform="rotate(60 48 -92)"');
  g+='<g class="'+c.P+'wing">'+wings+'</g>';
  var body=c.rg('hb',[[0,'#fff1a0'],[.5,'#ffcf3a'],[1,'#e09a1a']],.4,.35,.7);
  var b=E(0,-58,48,44,body);
  b+=Pth('M-40 -78Q0 -64 40 -78L44 -66Q0 -50 -44 -66Z','#6b4022',op(.85))+Pth('M-46 -44Q0 -30 46 -44L42 -30Q0 -18 -42 -30Z','#6b4022',op(.85));
  b+=Pth('M-6 -16L0 -4L6 -16Z','#6b4022');
  b+=O(0,-118,34,c.rg('hh',[[0,'#fff3b0'],[.6,'#ffd44a'],[1,'#e8a420']],.4,.35,.7));
  b+=Pth('M-12 -148Q-22 -172 -32 -176','none',SK('#6b4022',4))+O(-33,-177,6,'#6b4022')+Pth('M12 -148Q22 -172 32 -176','none',SK('#6b4022',4))+O(33,-177,6,'#6b4022');
  g+=G(b,c.f('e'));
  g+=(ex==='happy'?arcEye(-13,-120,8,true,4)+arcEye(13,-120,8,true,4):ex==='brave'?eyeBall(c,-13,-120,7,9)+eyeBall(c,13,-120,7,9)+Pth('M-24 -136L-8 -130M24 -136L8 -130','none',SK(INK,3.5)):eyeBall(c,-13,-120,7,9));
  if(ex!=='happy'&&ex!=='brave')g+=eyeBall(c,13,-120,7,9);
  g+=cheek(c,-24,-104,9)+cheek(c,24,-104,9)+mouth(ex==='happy'?'open':'smile',0,-104,8,'#7a3a20');
  return '<g'+T(x,y,s,o.rot||0,o.flip)+'><g class="'+c.P+'hov">'+g+'</g></g>';
}

// ---------------------------------------------------------------- くり
function kuri(c,x,y,s,o){
  o=o||{};var r=rng(o.seed||61),ex=o.ex||'smile';
  var g=shadow(c,0,-3,70,13,.38);
  g+=G(Pth('M-24 -14L-28 -2M24 -14L28 -2','none',SK('#6a3a1e',12))+Pth('M-58 -70Q-82 -60 -84 -40M58 -70Q82 -60 84 -40','none',SK('#7a4424',11)),c.f('e'));
  var shape='M0 -168C14 -150 70 -116 72 -64C74 -20 40 -10 0 -10C-40 -10 -74 -20 -72 -64C-70 -116 -14 -150 0 -168Z';
  var b=Pth(shape,c.rg('kr',[[0,'#c87a44'],[.45,'#8f4a22'],[1,'#5a2a12']],.38,.35,.7,.32,.3));
  b+=Pth('M-72 -60C-70 -20 -40 -10 0 -10C40 -10 74 -20 72 -60Q0 -36 -72 -60Z',c.lg('kbot',[[0,'#e8cba0'],[1,'#c9a678']]));
  for(var i=0;i<12;i++)b+=O((r()-.5)*110,-40+(r()-.5)*24,2,'#a8845a',op(.6));
  b+=Pth('M-30 -118Q-44 -96 -40 -76','none',SK('#fff2dc',10,.4));
  g+=G(b,c.f('e'));
  var fy=-90;
  g+=(ex==='happy'?arcEye(-22,fy,10,true,5)+arcEye(22,fy,10,true,5):eyeBall(c,-22,fy,9,11));
  if(ex!=='happy')g+=eyeBall(c,22,fy,9,11);
  if(ex==='brave')g+=Pth('M-36 '+(fy-22)+'L-12 '+(fy-16)+'M36 '+(fy-22)+'L12 '+(fy-16),'none',SK('#f6e0c0',4));
  g+=cheek(c,-40,fy+18,14)+cheek(c,40,fy+18,14)+mouth(ex==='happy'?'open':'smile',0,fy+22,12,'#f3d2b0');
  return '<g'+T(x,y,s,o.rot||0,o.flip)+'>'+g+'</g>';
}

// ---------------------------------------------------------------- うしの ふん
function fun(c,x,y,s,o){
  o=o||{};var ex=o.ex||'smile';
  var col=c.rg('fn',[[0,'#c9996a'],[.5,'#a0703f'],[1,'#704620']],.4,.3,.75);
  var g=shadow(c,0,-3,96,14,.35);
  var b=E(0,-34,92,34,col)+E(0,-72,66,28,col)+E(0,-104,40,22,col)+Pth('M-6 -122Q4 -146 22 -150Q10 -136 12 -118Z',col);
  b+=Pth('M-80 -46Q0 -24 80 -46','none',SK('#5e3a1c',5,.35))+Pth('M-56 -84Q0 -66 56 -84','none',SK('#5e3a1c',5,.35))+Pth('M-34 -112Q0 -100 34 -112','none',SK('#5e3a1c',4,.35));
  b+=E(-30,-86,22,9,'#f3dcc0',op(.35))+E(-46,-48,26,9,'#f3dcc0',op(.3));
  g+=G(b,c.f('e'));
  var fy=-64;
  g+=(ex==='happy'?arcEye(-22,fy,9,true,4.5)+arcEye(22,fy,9,true,4.5):eyeBall(c,-22,fy,8,10)+eyeBall(c,22,fy,8,10));
  g+=cheek(c,-40,fy+16,13)+cheek(c,40,fy+16,13)+mouth(ex==='happy'?'open':'smile',0,fy+18,11,'#5a2a14');
  return '<g'+T(x,y,s,o.rot||0,o.flip)+'>'+g+'</g>';
}

// ---------------------------------------------------------------- こもの
function onigiri(c,x,y,s,rot){
  var d='M0 -82C14 -82 74 4 72 30C70 52 50 56 0 56C-50 56 -70 52 -72 30C-74 4 -14 -82 0 -82Z';
  var g=shadow(c,0,58,72,12,.3)+Pth(d,c.rg('oni',[[0,'#ffffff'],[.6,'#f8f6f0'],[1,'#d6dbe6']],.4,.3,.7));
  var r=rng(9);for(var i=0;i<16;i++)g+=E((r()-.5)*90,-30+r()*60,4,2.6,'#e2e6ee',' transform="rotate('+n(r()*180)+' '+0+' 0)"');
  g+=Pth('M-34 8h68v46h-68z',c.lg('nori',[[0,'#3c5a42'],[1,'#1f3328']]),op(.95))+Pth('M-34 10h68','none',SK('#5a7a5a',3,.5));
  return '<g'+T(x,y,s,rot||0)+'>'+G(g,c.f('e'))+'</g>';
}
function seed(c,x,y,s,rot){
  return '<g'+T(x,y,s,rot||0)+'>'+G(Pth('M0 -30C14 -20 22 0 18 16C13 28 -13 28 -18 16C-22 0 -14 -20 0 -30Z',c.rg('sd',[[0,'#c8884a'],[.6,'#7a4220'],[1,'#4e2610']],.4,.35,.7))+Pth('M0 -22C8 -14 12 0 10 12','none',SK('#e8b880',3,.6))+E(-7,-4,4,9,'#fff2dc',op(.4)),c.f('e'))+'</g>';
}
function kaki(c,x,y,rad,o){
  o=o||{};var gr=o.green;
  var id=gr?'kg':'kk';
  if(!c.d['ks'+id]){
    var fill=gr?c.rg(id,[[0,'#e2f2a8'],[.5,'#9cc455'],[1,'#5a8f32']],.38,.32,.72,.34,.28):c.rg(id,[[0,'#ffe0a0'],[.38,'#ffa23a'],[.82,'#ec6a1c'],[1,'#c24a18']],.38,.32,.72,.34,.28);
    var g=Pth('M-1.04 -.3C-1.04 -.78 -.5 -.9 0 -.82C.5 -.9 1.04 -.78 1.04 -.3C1.06 .34 .62 .84 0 .84C-.62 .84 -1.06 .34 -1.04 -.3Z',fill)+E(-.4,-.38,.28,.16,'#fffbea',op(.6))+E(.3,.5,.5,.2,'#8a2a10',op(.15));
    var cal='';for(var i=0;i<4;i++)cal+=Pth('M0 0C.12 -.06 .3 -.1 .42 0C.3 .12 .12 .1 0 0Z','#6b6a2c',' transform="rotate('+(i*90+20)+')"');
    cal='<g transform="translate(0 -.8) scale(1 .55)">'+O(0,0,.16,'#5a5524')+cal+'</g>'+Pth('M0 -.84L.05 -1.04','none',SK('#4a3218',.09));
    c.def('ks'+id,'<g id="{id}">'+g+cal+'</g>');
  }
  return '<use href="#'+c.id('ks'+id)+'" transform="translate('+n(x)+' '+n(y)+') scale('+q1(rad)+')'+(o.rot?' rotate('+o.rot+')':'')+'"/>';
}

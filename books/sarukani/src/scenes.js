// はいけいの くみたて ぶひん

// かきの き。o.fruit: みの かず, o.green: あおい み, o.branch: さるが すわる えだ
function leafDabs(r,bk,cnt,cx,cy,RX,RY,dmin,dmax,sz,colFn,opBase){
  for(var i=0;i<cnt;i++){
    var a=r()*Math.PI*2,d=dmin+r()*(dmax-dmin),px=cx+Math.cos(a)*RX*d,py=cy+Math.sin(a)*RY*d;
    var ln=sz*(.7+r()*.6),wd=ln*(.5+r()*.15),an=(d>.7?a*57.3+90:r()*360)+(r()-.5)*50;
    var ca=Math.cos(an/57.3),sa=Math.sin(an/57.3);
    var R2=function(x,y){return n(px+x*ca-y*sa)+' '+n(py+x*sa+y*ca);};
    bk.add(colFn(px,py,i)+'|'+q1(opBase+Math.floor(r()*3)*.12),'M'+R2(0,-ln)+'Q'+R2(wd*1.1,-ln*.2)+' '+R2(0,ln)+'Q'+R2(-wd*1.1,-ln*.2)+' '+R2(0,-ln)+'Z');
  }
}
function kakiTree(c,x,y,s,o){
  o=o||{};var r=rng(o.seed||71),g='';
  var cx=0,cy=-560,RX=340,RY=230;
  var dark=o.dark||['#3f6e3a','#4f7f3e','#5d8a3c'],light=o.light||['#8cb850','#a6c95a','#7aa847','#c4d66a'];
  function shade(px,py){return Math.min(1,Math.max(0,(py-cy+RY)/(2*RY)*.75+(px-cx+RX)/(2*RX)*.35-.05));}
  function colFn(px,py,i){var t=Math.round(shade(px,py)*4)/4;return mix(light[i%light.length],dark[i%dark.length],t);}
  // おくの はっぱ（くらい）
  var back='';
  for(var i=0;i<16;i++){
    var a=r()*Math.PI*2,d=Math.sqrt(r())*.72,px=cx+Math.cos(a)*RX*d,py=cy+Math.sin(a)*RY*d,rr=60+r()*55;
    back+=Pth(blob(r,px,py,rr,rr*.75,9,.22),mix(dark[i%dark.length],light[i%light.length],(1-shade(px,py))*.6),op(n(.5+r()*.3)));
  }
  var bb=new Bk();leafDabs(r,bb,80,cx,cy,RX,RY,.6,1.08,26,function(px,py,i){return mix(dark[i%3],light[i%4],(1-shade(px,py))*.6);},.55);
  back+=bb.fills();
  back+=E(cx+60,cy+120,300,120,c.rg('lfs',[[0,'#1a3020',.4],[1,'#1a3020',0]]));
  g+=G(back,c.f('e'));
  // みき と えだ
  var tr='M-56 0C-44 -120 -36 -250 -42 -350C-80 -410 -150 -450 -230 -480L-214 -500C-140 -480 -80 -450 -32 -404C-34 -470 -56 -530 -84 -590L-60 -600C-24 -540 -6 -480 0 -424C18 -490 60 -540 120 -590L136 -572C86 -520 44 -460 32 -392C84 -440 160 -470 250 -470L252 -446C160 -440 84 -400 42 -336C38 -230 46 -110 62 0Z';
  var tg=Pth(tr,c.lg('trk',[[0,'#5a3a26'],[.4,'#8a6044'],[.7,'#6e4a32'],[1,'#3e2818']],0,0,1,0));
  tg+=G(strokes(c,-50,50,-380,-10,26,['#2e1c10','#a07a58','#4a2e1c'],60,-1.57,(o.seed||7)+1,4),c.f('dryv'));
  tg+=Pth('M-30 -20C-24 -140 -20 -260 -26 -360','none',SK('#c8a07a',6,.35));
  tg+=E(0,-380,90,70,c.rg('tsh',[[0,'#1a1008',.45],[1,'#1a1008',0]]));
  if(o.branch)tg+=Pth(o.branch,'none',SK('#6a4630',22));
  g=shadow(c,0,-6,280,36,.38)+g+G(tg,c.f('e'));
  // まえの はっぱ（ぜんたい）
  var mb=new Bk();leafDabs(r,mb,130,cx,cy,RX,RY,.1,1,24,colFn,.6);
  // み（はっぱの あいだ）
  var fr='',fr2='',fc=o.fruit==null?16:o.fruit,spots=[];
  for(i=0;i<fc;i++){
    var tries=0;do{a=r()*Math.PI*2;d=.2+r()*.75;px=cx+Math.cos(a)*RX*d*.92;py=cy+Math.sin(a)*RY*d*.88+20;tries++;}
    while(tries<30&&spots.some(function(p){return Math.hypot(p[0]-px,p[1]-py)<72;}));
    spots.push([px,py]);
    var cls=o.fruitCls?' class="'+c.P+o.fruitCls+'" style="animation-delay:'+n(-r()*4)+'s"':'';
    var k='<g'+cls+'>'+kaki(c,px,py,24+r()*12,{green:o.green&&(r()<.85)||o.allGreen,rot:n((r()-.5)*24)})+'</g>';
    if(i%3===0)fr+=k;else fr2+=k;
  }
  var fb=new Bk();leafDabs(r,fb,40,cx,cy,RX,RY,.15,.9,22,colFn,.65);
  var hb=new Bk();leafDabs(r,hb,34,cx-90,cy-90,RX*.55,RY*.5,0,1,18,function(px,py,i){return light[(i+1)%light.length];},.5);
  var lv=mb.fills()+G(fr,c.f('e'))+fb.fills()+hb.fills();
  lv+=E(cx-120,cy-130,210,110,c.rg('lfh',[[0,o.lightCol||'#fff6c8',.4],[1,o.lightCol||'#fff6c8',0]]));
  g+=G(lv,c.f('e'))+G(fr2,c.f('e'));
  return '<g'+T(x,y,s)+'>'+g+'</g>';
}

// じめんの いちまい（なだらかな おか）
function hill(c,y0,amp,cols,seed,o){
  o=o||{};var r=rng(seed),pts=[],k=o.k||6;
  for(var i=0;i<=k;i++)pts.push([-100+i*(1800/k),y0+(r()-.5)*amp]);
  var d=smooth(pts,false).replace(/^M/,'M-100 1300L')+'L1700 1300Z';
  var id='hl'+seed;
  c.lg(id,[[0,cols[0]],[.35,cols[1]],[1,cols[2]]],0,0,0,1);
  var g=Pth(d,c.u(id));
  // ぬりむら（あかるい・くらい）
  var wid='hw'+seed;
  c.rg(wid+'a',[[0,cols[3]||'#fff8d0',.4],[1,cols[3]||'#fff8d0',0]]);
  c.rg(wid+'b',[[0,cols[4]||'#2e5a2e',.25],[1,cols[4]||'#2e5a2e',0]]);
  for(i=0;i<(o.m||6);i++){g+=E(r()*1600,y0+40+r()*(o.mh||200),160+r()*260,30+r()*50,c.u(wid+(i%2?'a':'b')));}
  c.def('hc'+seed,'<clipPath id="{id}"><path d="'+d+'"/></clipPath>');
  var st=strokes(c,-50,1650,y0-20,y0+(o.mh||260),o.ns||60,[cols[1],cols[2],mix(cols[2],'#2e4a20',.3),mix(cols[0],'#ffffff',.2)],o.sl||90,0,seed+3,o.sw||4);
  // とおくの しげみ
  var bu='';
  for(i=0;i<(o.bush||0);i++){var bx=r()*1600,by=y0+(r()-.3)*amp*.6,br=7+r()*12;
    bu+=Pth(blob(r,bx,by-br*.6,br*1.3,br,8,.15),mix(cols[2],cols[4]||'#2e5a2e',.3+r()*.3),op(n(.6+r()*.3)))+E(bx-br*.3,by-br,br*.6,br*.4,cols[3]||'#fff8d0',op(.25));}
  g+=G(st,' clip-path="'+c.u('hc'+seed)+'"')+bu;
  return G(g,c.f(o.f||'w'));
}

// みち
function road(c,d,col){
  return G(Pth(d,c.lg('road',[[0,col||'#ead2a4'],[1,mix(col||'#ead2a4','#c9a06a',.4)]]),op(.9))+G(strokes(c,200,1400,900,1200,40,['#c8a272','#fff3d6'],40,0,12,3),' clip-path="none"'),c.f('w'));
}

// わらぶきの いえ（そと）
function house(c,x,y,s,o){
  o=o||{};var r=rng(o.seed||81),g='';
  g+=shadow(c,0,-4,330,30,.35);
  var wall=c.lg('hwall',[[0,'#e8d4ae'],[1,'#c8ab7e']]);
  var wd=c.lg('hwood',[[0,'#7a5236'],[1,'#4e3220']]);
  var w=Pth('M-250 -260h500v260h-500z',wall)+Pth('M-250 -260h500v18h-500zM-250 -18h500v18h-500zM-250 -260h20v260h-20zM230 -260h20v260h-20zM-20 -260h16v260h-16z',wd,op(.9));
  // しょうじ / とぐち
  w+=Pth('M30 -230h170v230h-170z','#3a2616',op(.9))+Pth('M40 -220h150v220h-150z',c.lg('hdoor',[[0,'#6a4a30'],[1,'#3a2414']]));
  w+=Pth('M-210 -210h150v110h-150z','#f6ecd4')+Pth('M-160 -210v110M-110 -210v110M-210 -155h150','none',SK('#8a6040',5));
  w+=G(strokes(c,-250,250,-250,-10,30,['#a88a5e','#f6e8c8'],50,0,(o.seed||3)+5,3),c.f('dry'));
  if(o.glow){w+=Pth('M-210 -210h150v110h-150z',c.rg('hgl',[[0,'#ffd27a',.95],[1,'#ff9a3a',.6]]));}
  g+=G(w,c.f('e'));
  // やね
  var roof='M-330 -240C-250 -330 -150 -470 -40 -560Q0 -580 40 -560C150 -470 250 -330 330 -240Q0 -200 -330 -240Z';
  var rf=Pth(roof,c.lg('hroof',[[0,o.roofTop||'#d9b46a'],[.6,'#b48a44'],[1,'#7a5a2c']]));
  rf+=strokes(c,-300,300,-540,-250,110,['#f2d48a','#8a6a34','#c9a058','#5e4420'],60,1.2,(o.seed||3)+9,3);
  rf+=Pth('M-330 -240Q0 -200 330 -240','none',SK('#5e4420',8,.6));
  rf+=Pth('M-60 -560Q0 -590 60 -560L50 -540Q0 -560 -50 -540Z','#5e4420');
  g+=G(G(rf,' clip-path="url(#'+c.id('roofclip')+')"'),c.f('e'));
  c.def('roofclip','<clipPath id="{id}"><path d="'+roof+'"/></clipPath>');
  return '<g'+T(x,y,s,0,o.flip)+'>'+g+'</g>';
}

// とおくの き の ならび
function treeline(c,y0,cnt,cols,seed,sc,x0,x1){
  var r=rng(seed),bk=new Bk(),bs=new Bk();sc=sc||1;x0=x0==null?-20:x0;x1=x1==null?1620:x1;
  for(var i=0;i<cnt;i++){var x=x0+r()*(x1-x0),y=y0+(r()-.5)*16,h=(26+r()*30)*sc,w=h*(.55+r()*.3);
    var col=cols[Math.floor(r()*cols.length)];
    bs.add(mix(col,'#3a2a1a',.4)+'|.6|'+q1(3*sc),'M'+n(x)+' '+n(y)+'v'+n(-h*.3));
    bk.add(col+'|'+q1(.6+Math.floor(r()*3)*.15),blob(r,x,y-h*.62,w*.5,h*.45,6,.12));
    bk.add('#fffbe0|.25',circ(x-w*.15,y-h*.78,w*.22));}
  return G(bs.lines()+bk.fills(),c.f('e'));
}

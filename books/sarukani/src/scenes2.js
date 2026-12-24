// ばめんごとの はいけい

// のはらの みち（p2〜p4）
function fieldScene(c,o){
  o=o||{};var g='';
  var sk=o.sky||['#f6c9a8','#fbe3c4','#fdf0d8'];
  g+=sky(c,sk[0],sk[1],sk[2],{washes:o.washes||['#ffffff','#f9d2b0','#c9dced'],k:12,h:560});
  if(o.sun)g+=sun(c,o.sun[0],o.sun[1],o.sun[2],o.sun[3]||'#fff0b0',o.sun[4]);
  var cp=o.cl||[330,190,1240,140];g+='<g class="'+c.P+'cl">'+cloud(c,cp[0],cp[1],.7,{sh:o.clsh})+'</g><g class="'+c.P+'cl2">'+cloud(c,cp[2],cp[3],.5,{sh:o.clsh})+'</g>';
  g+=ridge(c,610,130,o.mtn||'#a7b3d2',13,{bot:o.mtnB||'#eedfd0',mist:'#fff4e6'});
  g+=ridge(c,690,70,o.mtn2||'#9cb08e',15,{bot:'#d9d8aa',k:14});
  g+=treeline(c,700,36,['#7f9a5a','#8fa866','#6e8a52','#a2b070'],o.seed||4,.65);
  g+=hill(c,780,50,['#bfcd79','#a8bd62','#86a24a','#fff2b8','#4e6a2c'],17);
  // みち
  var road='M560 780C600 800 640 830 620 880C590 960 380 1040 300 1200L1100 1200C1000 1060 860 960 840 880C820 820 760 790 700 780Z';
  g+=G(Pth(road,c.lg('rd',[[0,'#efdcb6'],[1,'#dcbc88']]))+G(strokes(c,280,1100,800,1200,46,['#c8a272','#fff3d6','#b88e5a'],50,.1,23,3),' clip-path="'+c.def('rdc','<clipPath id="{id}"><path d="'+road+'"/></clipPath>')+'"'),c.f('w'));
  g+=blades(c,0,560,880,1200,40,['#6e9a3e','#87b04a','#5f8a34','#a6c45a','#b8c86a'],52,31);
  g+=blades(c,1060,1600,880,1200,40,['#6e9a3e','#87b04a','#5f8a34','#a6c45a','#b8c86a'],52,37);
  g+=flowers(c,0,1600,920,1190,22,['#fff6e8','#ffd2dc','#f7e27a','#d8c8f2'],41,.9);
  return g;
}

// かにさんの はたけ（かわの そば）p5〜p8, p13
function gardenScene(c,o){
  o=o||{};var g='';
  var sk=o.sky||['#7fb8e0','#d4e8f0','#f8ecd2'];
  g+=sky(c,sk[0],sk[1],sk[2],{washes:o.washes||['#ffffff','#a6cde8','#fff1d8'],k:12,h:560});
  if(o.sun)g+=sun(c,o.sun[0],o.sun[1],o.sun[2],o.sun[3]||'#fff0b0',o.sun[4]);
  var cp=o.cl||[280,170,1330,230];if(o.clouds!==false)g+='<g class="'+c.P+'cl">'+cloud(c,cp[0],cp[1],.75,{sh:o.clsh,col:o.clcol})+'</g><g class="'+c.P+'cl2">'+cloud(c,cp[2],cp[3],.55,{sh:o.clsh,col:o.clcol})+'</g>';
  g+=ridge(c,620,150,o.mtn||'#9fb0d0',21,{bot:o.mtnB||'#e6e2d6',mist:o.mist||'#ffffff'});
  g+=ridge(c,700,80,o.mtn2||'#93ab8a',23,{bot:o.mtn2B||'#d6d6a8',k:14});
  g+=treeline(c,712,30,o.tl||['#7f9a5a','#8fa866','#6e8a52','#a2b070'],9,.6);
  g+=hill(c,790,40,o.hill||['#b6c874','#9fb85e','#7e9c46','#fff2b8','#4e6a2c'],25);
  // かわ（みぎおく → ひだり てまえ）
  var rv='M1600 800C1400 810 1240 840 1180 880C1100 930 1250 980 1200 1030C1150 1080 900 1110 700 1200L1600 1200Z';
  var wc=o.water||['#cfe8f2','#8cc2df','#5f9fc8'];
  g+=G(Pth(rv,c.lg('rv',[[0,wc[0]],[.5,wc[1]],[1,wc[2]]]))+G(strokes(c,900,1600,820,1200,40,['#ffffff','#e6f6ff',wc[2]],60,0,51,3),' clip-path="'+c.def('rvc','<clipPath id="{id}"><path d="'+rv+'"/></clipPath>')+'"'),c.f('w'));
  g+='<g class="'+c.P+'wv">'+strokes(c,1000,1580,900,1180,14,['#ffffff'],40,0,53,4)+'</g>';
  // いし と あし（よし）
  var r=rng(57),st='';
  for(var i=0;i<9;i++){var x=1080+r()*360,y=860+i*36+r()*20;st+=Pth(blob(r,x,y,26+r()*30,14+r()*12,8,.15),mix('#a89c8a','#6e6252',r()),op(.9))+E(x-8,y-6,12,5,'#fff',op(.3));}
  g+=G(st,c.f('e'));
  // はたけの つち（かきの きの したまわり）
  g+=G(Pth(blob(r,o.soilX||560,o.soilY||1000,330,70,12,.08),c.rg('soil',[[0,'#c49a6a',.75],[.6,'#b08a5a',.5],[1,'#b08a5a',0]])),c.f('w'));
  g+=blades(c,0,1600,1060,1200,46,o.grass||['#6e9a3e','#87b04a','#5f8a34','#a6c45a','#b8c86a'],54,61);
  g+=blades(c,1440,1600,830,960,10,['#9aae5a','#b0b866','#7e9a4a'],80,63);
  return g;
}

// さるさんの いえ（そと・ゆうがた）
function houseScene(c){
  var g=sky(c,'#5e6fa8','#e8a48a','#f8d0a0',{washes:['#ffd8b0','#b08ab8','#ffffff'],k:12,h:620});
  g+=sun(c,1300,640,64,'#ffc070','#ffd8a0');
  g+='<g class="'+c.P+'cl">'+cloud(c,300,190,.8,{col:'#ffe0d0',sh:'#9c7aa8'})+cloud(c,1100,120,.5,{col:'#ffe4d4',sh:'#9c7aa8'})+'</g>';
  g+=ridge(c,650,150,'#7f6f9c',71,{bot:'#e6b098',mist:'#ffd8c0'});
  g+=ridge(c,720,80,'#6f7a72',73,{bot:'#c8a080',k:14});
  g+=hill(c,800,40,['#8a8a5e','#72784c','#525e3a','#ffc890','#2e3420'],75);
  return g;
}

// へやの なか（よる・いろり）
function roomScene(c,o){
  o=o||{};var r=rng(91),g='';
  // かべ（いた）
  g+='<rect width="1600" height="1200" fill="'+c.lg('wall',[[0,'#3e2a20'],[.6,'#6a4a32'],[1,'#7a5638']])+'"/>';
  var pl='';for(var i=0;i<14;i++){var x=i*118+r()*20;pl+=Pth('M'+n(x)+' 0L'+n(x+r()*6)+' 760','none',SK('#2a1a10',n(4+r()*3),n(.4+r()*.3)));}
  pl+=strokes(c,0,1600,0,760,40,['#8a6446','#2e1e14','#a07a58'],90,1.57,93,4);
  g+=G(pl,c.f('dryv'));
  // はり（よこの き）
  g+=G(Pth('M-20 90h1640v46h-1640z',c.lg('beam',[[0,'#5a3a26'],[1,'#2e1c10']]))+Pth('M-20 700h1640v40h-1640z','#3a2416'),c.f('e'));
  // とぐち（ひだり）よるの そと
  g+=G(Pth('M70 180h300v580h-300z','#2a1a10')+Pth('M90 200h260v560h-260z',c.lg('night',[[0,'#1c2850'],[.7,'#3c4f84'],[1,'#5d6f9a']]))+O(250,320,34,c.rg('moonD',[[0,'#fffbe8'],[.7,'#fff0b8'],[1,'#fff0b8',0]]))+O(250,320,90,c.rg('moonG',[[0,'#fff4c8',.5],[1,'#fff4c8',0]]))+Pth('M90 640C150 610 240 620 350 600V760H90Z','#26304a'),c.f('e'));
  for(i=0;i<5;i++)g+=sparkle(c,120+r()*200,230+r()*200,.4,'#fff8d8',i*.5);
  // ゆか（いたの め が おくへ すぼまる）
  var fl=Pth('M-20 740h1640v480h-1640z',c.lg('floor',[[0,'#7a5232'],[.45,'#6a4428'],[1,'#3e2816']]));
  var fb=new Bk();for(i=-8;i<=8;i++){var xb=800+i*190;fb.add('#2e1c10|.45|4','M'+n(800+i*60)+' 744L'+n(xb)+' 1200');}
  fl+=fb.lines()+G(strokes(c,0,1600,760,1200,40,['#a87a52','#3a2414','#c89a6a'],160,0,95,4),c.f('dry'));
  // つきあかり（とぐちから）
  fl+=Pth('M90 760H350L620 1200H-20V900Z',c.lg('moonF',[[0,'#9fb4e0',.2],[1,'#9fb4e0',0]]));
  g+=fl;
  g+=Pth('M-20 740h1640v14h-1640z','#2e1c10',op(.6));
  // かめ（みず）みぎ
  if(o.jar!==false)g+=G(Pth('M1330 760C1280 760 1250 700 1270 640C1280 600 1300 580 1300 560h120c0 20 20 40 30 80c20 60 -10 120 -60 120Z',c.rg('jar',[[0,'#c89a70'],[.6,'#8a5a3a'],[1,'#4e3020']],.4,.4,.7))+E(1360,560,66,14,'#3a2416')+E(1330,620,14,40,'#fff2dc',op(.25)),c.f('e'));
  // いろり（まんなか）
  var ix=o.irX||800,iy=o.irY||900;
  var frame='M'+(ix-310)+' '+(iy+10)+'L'+(ix-230)+' '+(iy-86)+'H'+(ix+230)+'L'+(ix+310)+' '+(iy+10)+'Z';
  var ash='M'+(ix-250)+' '+(iy-10)+'L'+(ix-196)+' '+(iy-70)+'H'+(ix+196)+'L'+(ix+250)+' '+(iy-10)+'Z';
  var ir=Pth(frame,c.lg('irf',[[0,'#6a4428'],[1,'#3a2414']]))+Pth(ash,c.lg('ash',[[0,'#5e5650'],[1,'#8a7c70']]));
  ir+=E(ix,iy-40,190,34,c.rg('emb',[[0,'#ff9a40',.9],[.5,'#e8602a',.5],[1,'#c04020',0]]));
  var eb=rng(5);for(i=0;i<14;i++)ir+=O(ix+(eb()-.5)*300,iy-40+(eb()-.5)*40,3+eb()*4,eb()<.5?'#ffd27a':'#ff7a3a',op(.8));
  g+=G(ir,c.f('e'));
  // じざいかぎ と なべ
  g+=Pth('M'+ix+' 136V'+(iy-250),'none',SK('#2a1a10',8));
  g+=G(Pth('M'+(ix-80)+' '+(iy-250)+'h160c0 70 -30 110 -80 110s-80 -40 -80 -110Z',c.rg('pot',[[0,'#6a6a6a'],[.6,'#2e2e2e'],[1,'#1a1a1a']],.4,.3,.7))+E(ix,iy-250,84,14,'#3a3a3a')+E(ix-40,iy-210,12,30,'#fff',op(.18)),c.f('e'));
  // ゆげ
  g+='<g class="'+c.P+'stm">'+Pth('M'+(ix-20)+' '+(iy-270)+'c-20 -30 20 -50 0 -80s20 -50 0 -80','none',SK('#fff',8,.25))+Pth('M'+(ix+24)+' '+(iy-270)+'c20 -30 -20 -50 0 -80','none',SK('#fff',7,.2))+'</g>';
  // ひ（まき と ほのお）
  g+=Pth('M'+(ix-90)+' '+(iy-40)+'L'+(ix+70)+' '+(iy-60)+'M'+(ix-70)+' '+(iy-62)+'L'+(ix+90)+' '+(iy-38),'none',SK('#5a3420',16));
  g+=E(ix,iy-110,260,200,c.rg('fglow',[[0,'#ffc860',.55],[.5,'#ff9a40',.18],[1,'#ff9a40',0]]));
  var flame=function(dx,h,w){return 'M'+(ix+dx-w)+' '+(iy-48)+'C'+(ix+dx-w*1.2)+' '+(iy-48-h*.5)+' '+(ix+dx-w*.2)+' '+(iy-48-h*.6)+' '+(ix+dx)+' '+(iy-48-h)+'C'+(ix+dx+w*.4)+' '+(iy-48-h*.6)+' '+(ix+dx+w*1.2)+' '+(iy-48-h*.5)+' '+(ix+dx+w)+' '+(iy-48)+'Z';};
  var flg=c.rg('fl',[[0,'#fff8d0'],[.35,'#ffd060'],[.8,'#ff8a2a',.9],[1,'#e8501a',.6]],.5,.75,.75);
  g+='<g class="'+c.P+'fire">'+Pth(flame(-34,90,26),flg,op(.85))+Pth(flame(30,80,24),flg,op(.85))+Pth(flame(0,130,36),flg)+'</g>';
  return g;
}
// へやの あかり（いちばん うえに かさねる）
function roomLight(c,x,y){
  return E(x,y,760,560,c.rg('rl',[[0,'#ffd88a',.42],[.35,'#ffb060',.18],[1,'#ffb060',0]]))+
    '<rect width="1600" height="1200" fill="'+c.rg('rdk',[[0,'#000',0],[.5,'#0a0610',0],[1,'#0a0610',.6]],.5,.65,.75)+'"/>';
}

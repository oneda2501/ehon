// ページ（ぶんしょう と え）
function pg(id,label,seed,fn){return function(){var c=new Ctx(id,label,seed);baseAnims(c);return c.svg(fn(c));};}
var WING='.@Pwing{animation:@Pwing .16s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 90%}@keyframes @Pwing{to{transform:scaleY(.65)}}.@Phov{animation:@Phov 2.2s ease-in-out infinite}@keyframes @Phov{50%{transform:translateY(-14px)}}';
var GRASS=['#6e9a3e','#87b04a','#5f8a34','#a6c45a','#b8c86a'];

var P2=pg('p2','かにさんが みちで おにぎりを みつける',202,function(c){
  c.anim('.@Pwalk{animation:@Pwalk 2.4s ease-out both}@keyframes @Pwalk{from{transform:translateX(-160px)}}'+
    '.@Pon{animation:@Pon 2.6s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}@keyframes @Pon{50%{transform:translateY(-6px)}}');
  var g=fieldScene(c,{sky:['#a9c6e2','#f6d6c0','#fdf0dc'],washes:['#ffffff','#f7cdb4','#fbe7b8','#c4d8ec'],sun:[260,420,58,'#fff0b8','#ffe6b8'],mtn:'#b0a8cc',clsh:'#d9a8b0'});
  g+=O(960,1000,120,c.rg('ong',[[0,'#fffbe0',.7],[1,'#fffbe0',0]]));
  g+=c.tap(c.A('on',onigiri(c,960,1000,1.05,-6)));
  for(var i=0;i<4;i++)g+=sparkle(c,[880,1050,1010,900][i],[900,920,860,1040][i],.7,'#fffbe0',i*.6);
  g+=c.tap(c.A('walk',c.A('br',kani(c,560,1100,.9,{ex:'surprise',arms:'down',look:[4,0]}))));
  g+=blades(c,0,1600,1150,1210,24,GRASS,70,77);
  return g;
});

var P3=pg('p3','さるさんが かきの たねを みせる',303,function(c){
  c.anim('.@Pin{animation:@Pin 2.2s ease-out both}@keyframes @Pin{from{transform:translateX(220px)}}'+
    '.@Psd{animation:@Psd 2s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 50%}@keyframes @Psd{50%{transform:translateY(-8px) rotate(8deg)}}');
  var g=fieldScene(c,{sky:['#8cc0e2','#d8eaf0','#fbefd8'],washes:['#ffffff','#a9d0ea','#fff1d8'],sun:[1450,260,52,'#fff3c0'],mtn:'#9fb0d0',seed:6});
  g+=c.tap(c.A('br2',kani(c,520,1100,.88,{ex:'smile',arms:'hold',look:[5,0],hold:onigiri(c,0,-130,.75)})));
  var sd='<g class="'+c.P+'sd">'+seed(c,-150,-260,1.3,20)+'</g>'+O(-150,-260,60,c.rg('sdg',[[0,'#fff6c8',.6],[1,'#fff6c8',0]]));
  g+=c.tap(c.A('in',c.A('br',saru(c,1090,1090,.85,{ex:'grin',hl:[-150,-245],hr:[110,-150],look:[-5,0],hold:sd}))));
  g+=sparkle(c,890,800,.8,'#fff6c8',0)+sparkle(c,980,740,.6,'#fff6c8',.8);
  g+=blades(c,0,1600,1150,1210,24,GRASS,70,79);
  return g;
});

var P4=pg('p4','さるさんは おにぎりを たべ、かにさんは たねを もって かえる',404,function(c){
  c.anim('.@Pchew{animation:@Pchew .6s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}@keyframes @Pchew{to{transform:scale(1.02,.98)}}'+
    '.@Pgo{animation:@Pgo 3s ease-in-out both}@keyframes @Pgo{from{transform:translateX(60px)}}');
  var g=fieldScene(c,{sky:['#7fb6de','#d2e6ef','#f9efd8'],washes:['#ffffff','#a3cbe6','#fff1d8'],sun:[960,160,50,'#fff6c8'],seed:8});
  // さるは みちばたで すわって たべる
  var oni=onigiri(c,-92,-292,.46,-18);
  g+=c.tap(c.A('chew',saru(c,1180,1040,.78,{ex:'eat',hl:[-96,-262],hr:[-70,-250],fl:[-80,-20],fr:[80,-20],armsFront:true,hold:oni})));
  g+=E(1240,840,30,8,'#fff',op(0));
  // かには たねを だいじに かかえて ひだりへ
  g+=c.tap(c.A('go',c.A('br',kani(c,560,1110,.88,{ex:'happy',arms:'wave',hold:O(205,-345,60,c.rg('sdg',[[0,'#fff6c8',.7],[1,'#fff6c8',0]]))+seed(c,205,-345,1.4,10)}))));
  g+=strokes(c,1060,1300,700,780,6,['#ffffff'],30,-1.2,81,5);
  g+=blades(c,0,1600,1150,1210,24,GRASS,70,83);
  return g;
});

var P5=pg('p5','かにさんが たねを うえて みずを やると めが でる',505,function(c){
  c.anim('.@Psp{animation:@Psp 2.4s cubic-bezier(.3,1.6,.5,1) 1s both;transform-box:fill-box;transform-origin:50% 100%}@keyframes @Psp{from{transform:scale(0)}}'+
    '.@Pdrop{animation:@Pdrop 1.2s ease-in infinite}@keyframes @Pdrop{from{transform:translateY(-30px);opacity:0}30%{opacity:1}to{transform:translateY(60px);opacity:0}}'+
    '.@Pd2{animation-delay:-.4s}.@Pd3{animation-delay:-.8s}.@Pwv{animation:@Pcl 9s ease-in-out infinite}');
  var g=gardenScene(c,{sky:['#9cc8e6','#e2eef0','#fbf0dc'],sun:[1050,150,54,'#fff4c8'],soilX:880,soilY:1010});
  // め
  var sp=Pth('M0 0C2 -30 0 -50 2 -70','none',SK('#5e8a34',9))+Pth('M2 -66C-30 -90 -66 -80 -76 -60C-50 -44 -20 -46 2 -66Z',c.lg('spl',[[0,'#bde07a'],[1,'#6ea03e']]))+Pth('M2 -70C26 -104 66 -104 80 -84C60 -62 26 -58 2 -70Z',c.lg('spl2',[[0,'#c8e682'],[1,'#74a640']]));
  g+=O(930,960,90,c.rg('spg',[[0,'#fffbe0',.6],[1,'#fffbe0',0]]));
  g+=Pth(blob(rng(3),930,968,64,13,8,.1),'#9a7048',op(.7));
  g+=c.tap('<g transform="translate(930 968) scale(1.3)"><g class="'+c.P+'sp">'+G(sp,c.f('e'))+'</g></g>');
  // かには ひしゃくで みずを
  g+=c.tap(c.A('br',kani(c,560,1100,.85,{ex:'happy',arms:'wave',seed:31})));
  var lad=Pth('M736 842L868 800','none',SK('#b88a52',9))+'<g transform="translate(892 800) rotate(40)">'+Pth('M-28 -6h56v22a28 14 0 0 1 -56 0Z',c.lg('hs',[[0,'#dcb078'],[1,'#94643a']]))+E(0,-6,28,7,'#6a4a2a')+'</g>';
  var drops='';for(var i=0;i<3;i++)drops+='<g class="'+c.P+'drop '+c.P+'d'+(i+1)+'">'+tear(c,912+i*10,850,1)+'</g>';
  g+=G(lad,c.f('e'))+drops;
  g+=sparkle(c,900,850,.7,'#fff6c8',0)+sparkle(c,780,880,.5,'#fff6c8',.9);
  g+=blades(c,0,1600,1150,1210,20,GRASS,70,85);
  return g;
});

var P6=pg('p6','かきの きが おおきく なって あかい みが たくさん なる',606,function(c){
  c.anim('.@Pkk{animation:@Pkk 3.4s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 0%}@keyframes @Pkk{50%{transform:rotate(6deg)}}'+
    '.@Pgrow{animation:@Pgrow 2.6s cubic-bezier(.3,1.3,.5,1) both;transform-box:fill-box;transform-origin:50% 100%}@keyframes @Pgrow{from{transform:scale(.6)}}');
  var g=gardenScene(c,{sky:['#6fa6d8','#cfe2ee','#fbe6c4'],washes:['#ffffff','#9cc4e4','#ffe2b8'],sun:[1380,130,50,'#fff0b0'],cl:[250,170,1430,330],soilX:800,soilY:1000,tl:['#b8904a','#a2a050','#c47a3a','#8a9a4a'],hill:['#c8c070','#b0ae58','#8c9442','#fff0b0','#5a5a2a']});
  // あきの はっぱ（ちる）
  g+=c.tap(c.A('grow',kakiTree(c,800,990,1.05,{fruit:22,seed:75,fruitCls:'kk',light:['#a8c45a','#c4cf66','#d8b85a','#e0a04a'],dark:['#4a6e34','#5e7a36','#6a7a30']})));
  var lv='';var r=rng(66);for(var i=0;i<8;i++){var x=200+r()*1200,y=200+r()*500;lv+='<g class="'+c.P+'fall" style="animation-delay:'+n(-r()*8)+'s"><g transform="translate('+n(x)+' '+n(y)+') rotate('+n(r()*360)+')">'+Pth('M0 -14Q10 0 0 14Q-10 0 0 -14Z',['#e0a04a','#c86a2a','#d8b85a'][i%3])+'</g></g>';}
  c.anim('.@Pfall{animation:@Pfall 8s linear infinite}@keyframes @Pfall{from{transform:translate(0,-80px);opacity:0}15%{opacity:1}85%{opacity:1}to{transform:translate(-120px,420px);opacity:0}}');
  g+=lv;
  g+=c.tap(c.A('br',kani(c,370,1120,.8,{ex:'happy',arms:'up',look:[3,-4]})));
  for(i=0;i<5;i++)g+=sparkle(c,[560,1060,700,980,840][i],[380,420,560,600,300][i],.7,'#fff6c8',i*.5);
  g+=blades(c,0,1600,1150,1210,20,GRASS,70,87);
  return g;
});

var P7=pg('p7','さるさんが きに のぼって かきを ひとりで たべる',707,function(c){
  c.anim('.@Pchew{animation:@Pchew .5s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}@keyframes @Pchew{to{transform:scale(1.03,.97)}}'+
    '.@Pkk{animation:@Pkk 3.4s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 0%}@keyframes @Pkk{50%{transform:rotate(6deg)}}');
  var g=gardenScene(c,{sky:['#76acd8','#d4e4ee','#fbe8c8'],washes:['#ffffff','#9cc4e4','#ffe2b8'],sun:[1400,130,46,'#fff0b0'],cl:[250,170,1430,330],soilX:800,soilY:1000,tl:['#b8904a','#a2a050','#c47a3a','#8a9a4a'],hill:['#c8c070','#b0ae58','#8c9442','#fff0b0','#5a5a2a']});
  g+=kakiTree(c,800,990,1.05,{fruit:16,seed:77,fruitCls:'kk',branch:'M40 -400C90 -436 160 -458 250 -462',light:['#a8c45a','#c4cf66','#d8b85a','#e0a04a'],dark:['#4a6e34','#5e7a36','#6a7a30']});
  // えだに すわる さる
  var k=kaki(c,-70,-300,28,{rot:-10});
  g+=c.tap(c.A('chew',saru(c,950,610,.7,{ex:'eat',fl:[-60,20],fr:[50,30],hl:[-62,-282],hr:[70,-200],armsFront:true,hold:k,tail:'M40 -110C100 -80 120 0 90 60C70 90 40 80 50 60'})));
  // たべた かきの かわ
  g+=E(860,1010,16,8,'#f08a30',op(.8))+E(700,1030,14,7,'#e87a28',op(.7));
  g+=c.tap(c.A('br',kani(c,420,1120,.82,{ex:'worry',arms:'up',look:[6,-6]})));
  g+=blades(c,0,1600,1150,1210,20,GRASS,70,89);
  return g;
});

var P8=pg('p8','さるさんが あおい かきを なげる',808,function(c){
  c.anim('.@Pthrow{animation:@Pthrow 1.6s cubic-bezier(.5,0,.8,.6) .6s both}@keyframes @Pthrow{from{transform:translate(380px,-500px) rotate(-200deg);opacity:0}10%{opacity:1}}'+
    '.@Pbump{animation:@Pbump .5s ease-out 2.2s both;transform-box:fill-box;transform-origin:50% 50%}@keyframes @Pbump{from{transform:scale(0);opacity:0}}'+
    '.@Pspin{animation:@Pspin 3s linear 2.2s infinite;transform-box:fill-box;transform-origin:50% 50%}@keyframes @Pspin{to{transform:rotate(360deg)}}'+
    '.@Pshk{animation:@Pshk .4s ease-in-out 2.2s 3 both;transform-box:fill-box;transform-origin:50% 100%}@keyframes @Pshk{30%{transform:rotate(-5deg)}70%{transform:rotate(5deg)}}');
  var g=gardenScene(c,{sky:['#8a96b0','#c8c8cc','#e8dcc8'],washes:['#ffffff','#a8acc4','#e0d2c0'],soilX:800,soilY:1000,clsh:'#8a8aa8',clcol:'#f0eef0',mtn:'#9aa0b8',tl:['#a08a4a','#8a8a48','#a86a3a'],hill:['#b8b070','#a0a058','#808442','#f0e8c0','#4a4a2a']});
  g+=kakiTree(c,800,990,1.05,{fruit:12,seed:79,green:true,branch:'M40 -400C90 -436 160 -458 250 -462',light:['#a0b85a','#b4c066','#c8b05a','#d09a4a'],dark:['#46603a','#566a3a','#5e6a34']});
  // かぜ
  g+=strokes(c,100,1500,250,700,7,['#f4f4f8'],120,.05,99,3);
  // さる（なげる）
  g+=c.tap(saru(c,950,610,.7,{ex:'grin',fl:[-60,20],fr:[50,30],hl:[-170,-190],hr:[110,-370],look:[-6,4],tail:'M40 -110C100 -80 120 0 90 60C70 90 40 80 50 60'}));
  // とぶ あおい かき と すじ
  g+='<g transform="translate(450 860)"><g class="'+c.P+'throw">'+Pth('M40 -40L160 -170M10 -50L110 -190M50 -10L180 -130','none',SK('#ffffff',6,.7))+G(kaki(c,0,0,34,{green:true}),c.f('e'))+'</g></g>';
  // ごつん（ほし）
  var st='';for(var i=0;i<3;i++){var a=-1.2+i*.9;st+='<g transform="translate('+n(Math.cos(a)*80)+' '+n(Math.sin(a)*55)+') scale(1.4)">'+Pth('M0 -18L5 -6L18 -5L8 3L11 16L0 9L-11 16L-8 3L-18 -5L-5 -6Z','#ffe066')+'</g>';}
  g+='<g transform="translate(450 830)"><g class="'+c.P+'bump"><g class="'+c.P+'spin">'+st+'</g></g></g>';
  g+=c.tap(c.A('shk',kani(c,420,1120,.82,{ex:'surprise',arms:'hurt',look:[4,-4]})));
  g+=blades(c,0,1600,1150,1210,20,GRASS,70,91);
  return g;
});

var P9=pg('p9','けがを した かにさんの ところへ なかまが くる',909,function(c){
  c.anim(WING+'.@Pcome{animation:@Pcome 2.4s ease-out both}@keyframes @Pcome{from{transform:translateX(260px);opacity:0}}'+
    '.@Ptear{animation:@Ptear 1.6s ease-in infinite}@keyframes @Ptear{from{transform:translateY(0);opacity:1}to{transform:translateY(40px);opacity:0}}');
  var g=gardenScene(c,{sky:['#7d7fb8','#f0b8a0','#fbe0b8'],washes:['#ffd8c0','#b09ac8','#ffffff'],sun:[1250,560,60,'#ffc878','#ffd8a8'],mtn:'#8c7fa8',mtnB:'#e8b8a0',mist:'#ffd8c8',mtn2:'#7a8a70',mtn2B:'#c8a888',tl:['#7a7a4a','#8a6a3a','#6a7040'],hill:['#a8a060','#909050','#6e7a3e','#ffd8a0','#3e4a22'],soilX:500,soilY:1010,water:['#f0d0c0','#b0a8c8','#7a80b0'],clcol:'#ffe8dc',clsh:'#b08ab0'});
  g+=c.tap(kani(c,430,1100,.85,{ex:'cry',arms:'eyes',bandage:true}));
  var fr='';
  fr+=c.tap(c.A('br2',usu(c,830,1060,.6,{ex:'worry'})));
  fr+=c.tap((hachi(c,980,780,.8,{ex:'smile',flip:true})));
  fr+=c.tap(c.A('br',kuri(c,1090,1080,.75,{ex:'smile'})));
  fr+=c.tap(c.A('br2',fun(c,1250,1120,.7,{ex:'smile'})));
  g+=c.A('come',fr);
  g+=blades(c,0,1600,1150,1210,20,['#6a7a3e','#7a8a4a','#5a6a34','#96a05a'],70,93);
  return g;
});

var P10=pg('p10','みんなが さるさんの いえで かくれて まつ',1010,function(c){
  c.anim(WING+'.@Ppeek{animation:@Ppeek 3s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}@keyframes @Ppeek{0%,60%,100%{transform:translateY(0)}75%{transform:translateY(-10px)}}');
  var g=houseScene(c);
  g+=house(c,900,1000,1.0,{seed:5});
  // やねの うえに うす
  g+=c.tap(c.A('peek',usu(c,1070,600,.42,{ex:'brave',rot:14})));
  // まどから くり
  g+=c.tap(c.A('peek',kuri(c,765,902,.4,{ex:'brave'})));
  // とぐちの まえに ふん
  g+=c.tap(c.A('peek',fun(c,1010,1040,.5,{ex:'smile'})));
  // のきしたに はち
  g+=c.tap(hachi(c,1210,780,.55,{ex:'brave',flip:true}));
  // かに は しげみの かげ
  var bb=new Bk(),rb=rng(12);
  leafDabs(rb,bb,70,330,1010,170,90,0,1,26,function(px,py,i){return ['#4e6234','#5e7240','#3e5030','#6e7a46'][i%4];},.7);
  g+=G(bb.fills(),c.f('e'));
  g+=c.tap(kani(c,340,1060,.6,{ex:'smile',arms:'down',bandage:true,look:[6,0]}));
  var bf=new Bk();leafDabs(rb,bf,50,300,1110,200,60,0,1,24,function(px,py,i){return ['#56693a','#667a44','#46583a'][i%3];},.75);
  g+=G(bf.fills(),c.f('e'));
  g+=blades(c,0,1600,1090,1210,40,['#5a6a34','#6e7a3e','#8a8a4a'],70,95);
  for(var i=0;i<4;i++)g+=sparkle(c,[300,600,1200,1450][i],[200,120,260,140][i],.5,'#fff2d0',i*.6);
  return g;
});

var P11=pg('p11','くりが ぱちん はちが ちくっ',1111,function(c){
  c.anim(WING+'.@Pfire{animation:@Pfire .8s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}@keyframes @Pfire{to{transform:scale(.9,1.08)}}'+
    '.@Pstm{animation:@Pstm 4s ease-in-out infinite}@keyframes @Pstm{50%{transform:translateY(-12px);opacity:.5}}'+
    '.@Ppop{animation:@Ppop 1.2s cubic-bezier(.3,1.5,.5,1) .5s both}@keyframes @Ppop{from{transform:translate(-200px,120px) scale(.4)}}'+
    '.@Pjump{animation:@Pjump .5s ease-out 1.2s 2 alternate both}@keyframes @Pjump{to{transform:translateY(-30px)}}');
  var g=roomScene(c,{irX:760,irY:930});
  // さる（びっくり）
  g+=c.tap(c.A('jump',saru(c,1110,1080,.92,{ex:'surprise',hl:[-150,-330],hr:[150,-330],fl:[-70,-10],fr:[60,-20],rot:-4})));
  // ぱちん（くり が とびだす）
  var burst='';for(var i=0;i<8;i++){var a=i/8*Math.PI*2;burst+=Pth('M'+n(Math.cos(a)*50)+' '+n(Math.sin(a)*50)+'L'+n(Math.cos(a)*85)+' '+n(Math.sin(a)*85),'none',SK('#ffe08a',7,.9));}
  g+='<g transform="translate(930 700)"><g class="'+c.P+'pop">'+burst+c.tap(kuri(c,0,70,.6,{ex:'brave'}))+'</g></g>';
  // はち
  g+=c.tap((hachi(c,1240,620,.75,{ex:'brave',flip:true})));
  g+=roomLight(c,760,820);
  return g;
});

var P12=pg('p12','さるさんが ふんで すべり うすが のって あやまる',1212,function(c){
  c.anim('.@Pfire{animation:@Pfire .8s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}@keyframes @Pfire{to{transform:scale(.9,1.08)}}'+
    '.@Pstm{animation:@Pstm 4s ease-in-out infinite}@keyframes @Pstm{50%{transform:translateY(-12px);opacity:.5}}'+
    '.@Pdrop{animation:@Pdrop 1s cubic-bezier(.6,0,.9,.5) both}@keyframes @Pdrop{from{transform:translateY(-500px)}}'+
    '.@Ppuff{animation:@Ppuff 1.4s ease-out .9s both}@keyframes @Ppuff{from{opacity:.9;transform:scale(.3)}to{opacity:0;transform:scale(1.4)}}'+
    '.@Pbow{animation:@Pbow 3s ease-in-out 1.6s infinite;transform-box:fill-box;transform-origin:50% 100%}@keyframes @Pbow{0%,100%{transform:rotate(0)}40%,60%{transform:rotate(-8deg)}}');
  var g=roomScene(c,{irX:1220,irY:900,jar:false});
  // ふん（すべった あと）
  g+=c.tap(fun(c,520,1110,.6,{ex:'happy'}));
  g+=Pth('M380 1120q60 -20 120 0','none',SK('#fff',5,.5));
  // さる（すわって あやまる）
  g+=c.tap(c.A('bow',saru(c,780,1150,.8,{ex:'sorry',fl:[-120,-92],fr:[120,-92],hl:[-22,-225],hr:[22,-225],armsFront:true,htilt:-6,tail:'M50 -110C140 -100 200 -100 230 -130C250 -150 240 -170 225 -160'})));
  // うす（しっぽの うえに どすん）
  var puff='';for(var i=0;i<6;i++){var a=Math.PI+i/5*Math.PI;puff+=O(Math.cos(a)*120,Math.sin(a)*30,26,'#e8dccb',op(.7));}
  g+='<g transform="translate(1000 1110)"><g class="'+c.P+'puff">'+puff+'</g></g>';
  g+=c.tap(c.A('drop',usu(c,1000,1110,.6,{ex:'smile'})));
  // かにさん と はち・くり（みまもる）
  g+=c.tap(kani(c,240,1000,.62,{ex:'smile',arms:'down',bandage:true,look:[6,2]}));
  g+=c.tap((hachi(c,420,640,.6,{ex:'smile'})));
  g+=c.tap(kuri(c,1340,1000,.5,{ex:'smile',flip:true}));
  c.anim(WING);
  g+=roomLight(c,900,860);
  return g;
});

var P13=pg('p13','みんなで かきを わけあって なかよし',1313,function(c){
  c.anim(WING+'.@Pkk{animation:@Pkk 3.4s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 0%}@keyframes @Pkk{50%{transform:rotate(6deg)}}'+
    '.@Pgive{animation:@Pgive 2.6s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 50%}@keyframes @Pgive{50%{transform:translateY(-12px)}}');
  var g=gardenScene(c,{sky:['#b6a0c8','#f6c4a0','#fde8c8'],washes:['#ffe8c0','#f4b090','#ffffff','#c8b0d8'],sun:[1300,560,70,'#ffd070','#ffe0a8'],mtn:'#b08aa8',mtnB:'#f0c8a8',mist:'#ffe0c8',mtn2:'#9a9a70',mtn2B:'#e0c090',tl:['#a08a4a','#b07a3a','#8a8a48'],hill:['#d0b868','#c0a456','#a08842','#fff0b0','#5a4a22'],soilX:800,soilY:1000,water:['#fbe0c0','#e8b098','#b08aa0'],clcol:'#fff0e0',clsh:'#d89a9a'});
  g+=kakiTree(c,800,980,1.05,{fruit:14,seed:81,fruitCls:'kk',branch:'M40 -400C90 -436 160 -458 250 -462',lightCol:'#ffe0a0',light:['#b8c45a','#d0c866','#e0b85a','#e8a04a'],dark:['#4a6234','#5e6a36','#6a6a30']});
  // さるは きの うえから かきを わたす
  g+=c.tap(saru(c,950,600,.7,{ex:'happy',fl:[-60,20],fr:[50,30],hl:[-120,-150],hr:[130,-120],hold:kaki(c,-120,-130,30),tail:'M40 -110C100 -80 120 0 90 60C70 90 40 80 50 60'}));
  g+='<g class="'+c.P+'give">'+kaki(c,700,820,26)+'</g>';
  // みんな かきを もって
  g+=c.tap(c.A('br2',usu(c,300,1060,.55,{ex:'happy'})));
  g+=c.tap(c.A('br',kani(c,560,1120,.8,{ex:'happy',arms:'hold',bandage:true,hold:kaki(c,0,-96,40)})));
  g+=c.tap((hachi(c,1180,760,.65,{ex:'happy',flip:true})));
  g+=c.tap(c.A('br2',kuri(c,1060,1090,.62,{ex:'happy'})));
  g+=kaki(c,1120,1078,22);
  g+=c.tap(c.A('br',fun(c,1260,1120,.6,{ex:'happy'})));
  for(var i=0;i<7;i++)g+=sparkle(c,[200,420,680,940,1150,1400,820][i],[520,400,300,360,480,420,180][i],.7,'#fff2c8',i*.45);
  g+=blades(c,0,1600,1150,1210,20,['#8a9a4a','#a0a456','#6e7a3e','#c0b060'],70,97);
  return g;
});

window.PAGES=[
  {text:'さるかにがっせん',svg:function(){return drawCover('p1');}},
  {text:'むかしむかし、かにさんが のみちを あるいていると、\nおいしそうな おにぎりを みつけました。',svg:P2},
  {text:'そこへ さるさんが やってきて いいました。\n「かきの たねと、おにぎりを とりかえっこ しよう。\nたねを うえれば、かきが たくさん なるよ」',svg:P3},
  {text:'さるさんは おにぎりを ぱくぱく。\nかにさんは かきの たねを だいじに もって、\nおうちへ かえりました。',svg:P4},
  {text:'かにさんは たねを うえて、\nまいにち みずを やりました。\n「はやく めを だせ、かきの たね」\nすると、ぴょこんと めが でました。',svg:P5},
  {text:'「はやく みが なれ、かきの き」\nかきの きは ぐんぐん おおきく なって、\nあかい みが たくさん なりました。',svg:P6},
  {text:'でも、かにさんは きに のぼれません。\nそこへ さるさんが きて、するする のぼると、\nあまい かきを ひとりで むしゃむしゃ。',svg:P7},
  {text:'「わたしにも ちょうだい」と かにさんが いうと、\nさるさんは あおくて かたい かきを\nえいっと なげつけました。',svg:P8},
  {text:'ごつん！ かにさんは けがを して、\nえんえん なきました。\nそこへ うすさん、はちさん、くりさん、\nうしのふんさんが かけつけました。',svg:P9},
  {text:'「いじわるは だめだって、\nさるさんに わかって もらおう」\nみんなは さるさんの おうちで、そっと かくれました。',svg:P10},
  {text:'さるさんが かえってきて、いろりに あたると、\nくりが ぱちん！ はちが ちくっ！\n「あちち、いたた！」',svg:P11},
  {text:'にげようと したら、ふんで つるん！\nうすが どすん！\n「ごめんなさい。いじわるして わるかった」\nさるさんは かにさんに あやまりました。',svg:P12},
  {text:'それから さるさんは きに のぼって、\nかきを みんなに わけて くれました。\nみんな なかよし。あまくて おいしいね。\nおしまい。',svg:P13}
];

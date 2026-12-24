// ひょうし（ほんだな と p1 で つかう）
function drawCover(id){
  var c=new Ctx(id,'さるかにがっせん ひょうし',101);baseAnims(c);
  c.anim('.@Pwing{animation:@Pwing .18s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 90%}@keyframes @Pwing{to{transform:scaleY(.7)}}'+
    '.@Phov{animation:@Phov 2.2s ease-in-out infinite}@keyframes @Phov{50%{transform:translateY(-14px)}}'+
    '.@Pkk{animation:@Pkk 3.4s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 0%}@keyframes @Pkk{50%{transform:rotate(5deg)}}');
  var g=sky(c,'#86bce0','#dcebf0','#fbe4bf',{washes:['#ffffff','#a9d0ea','#ffe9c8'],k:12,h:560});
  g+=sun(c,1260,250,60,'#ffe7a0','#fff0c8');
  g+='<g class="'+c.P+'cl">'+cloud(c,300,200,.8)+cloud(c,1350,130,.55)+'</g>';
  g+=ridge(c,640,120,'#a9b9cf',3,{bot:'#e8dccb',k:7});
  g+=ridge(c,720,90,'#9fb491',5,{bot:'#d8d6a8',k:8});
  g+=treeline(c,735,30,['#7f9a5a','#8fa866','#6e8a52','#a2b070'],4,.8);
  g+=hill(c,820,60,['#b9c873','#a3b85e','#7c9a44','#fff2b8','#4e6a2c'],7);
  g+=kakiTree(c,800,930,.86,{fruit:16,seed:73,fruitCls:'kk'});
  g+=hill(c,930,50,['#a9be62','#93ad50','#6e8e3a','#fff4c0','#3e5a22'],9,{m:8});
  g+=blades(c,0,1600,1060,1200,48,['#6e9a3e','#87b04a','#5f8a34','#a6c45a','#b8c86a'],60,5);
  g+=flowers(c,0,1600,1100,1190,14,['#fff6e8','#ffd2dc','#f7e27a'],6,.9);
  // なかま
  g+=c.tap(c.A('br2',usu(c,470,1010,.5,{ex:'happy'})));
  g+=c.tap(c.A('br',fun(c,1215,1140,.55,{ex:'happy'})));
  g+=c.tap(kuri(c,1125,1110,.6,{ex:'happy'}));
  g+=c.tap(hachi(c,560,640,.8,{ex:'happy'}));
  // しゅやく
  g+=c.tap(c.A('br',saru(c,980,1080,.8,{ex:'happy',hl:[-150,-235],hr:[118,-255],hold:kaki(c,118,-300,30)})));
  g+=c.tap(c.A('br2',kani(c,640,1110,.95,{ex:'happy',arms:'up',seed:31})));
  for(var i=0;i<6;i++)g+=sparkle(c,[380,620,900,1180,520,1060][i],[560,470,520,600,820,780][i],.8,'#fff6c8',i*.4);
  return c.svg(g);
}

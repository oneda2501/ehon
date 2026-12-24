// さるかにがっせん（id: sarukani）— 自動生成ファイル。src/ を へんしゅうして node books/sarukani/src/build.js
(function(){
"use strict";
// さるかにがっせん — 水彩・ガッシュ調 SVG の きほん ぶひん
// ここは book.js / cover.js の IIFE の なかに そのまま はいる（グローバルは よごさない）。
// すべて じっこう時に SVG もじれつを つくる（window.EHON_LITE を みて かるく する）。

function n(v){return (v>=20||v<=-20)?Math.round(v):Math.round(v*10)/10;}
// おなじ いろの パスを ひとつに まとめる（かるく する）
function Bk(){this.m={};this.o=[];}
Bk.prototype.add=function(k,d){if(!(k in this.m)){this.m[k]='';this.o.push(k);}this.m[k]+=d;};
Bk.prototype.fills=function(){var s='',m=this.m;this.o.forEach(function(k){var a=k.split('|');s+='<path d="'+m[k]+'" fill="'+a[0]+'"'+(a[1]<1?' opacity="'+a[1]+'"':'')+'/>';});return s;};
Bk.prototype.lines=function(){var s='',m=this.m;this.o.forEach(function(k){var a=k.split('|');s+='<path d="'+m[k]+'" fill="none"'+SK(a[0],a[2],a[1])+'/>';});return s;};
function q1(v){return Math.round(v*10)/10;}
function rng(seed){var a=seed>>>0;return function(){a=(a+0x6D2B79F5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};}

// 閉じた なめらかな かたち（Catmull-Rom → 3次ベジェ）
function smooth(pts,closed){
  var L=pts.length,d='M'+n(pts[0][0])+' '+n(pts[0][1]);
  var cnt=closed?L:L-1;
  for(var i=0;i<cnt;i++){
    var p0=pts[(i-1+L)%L],p1=pts[i],p2=pts[(i+1)%L],p3=pts[(i+2)%L];
    if(!closed){if(i===0)p0=p1;if(i+2>=L)p3=p2;}
    d+='C'+n(p1[0]+(p2[0]-p0[0])/6)+' '+n(p1[1]+(p2[1]-p0[1])/6)+' '+n(p2[0]-(p3[0]-p1[0])/6)+' '+n(p2[1]-(p3[1]-p1[1])/6)+' '+n(p2[0])+' '+n(p2[1]);
  }
  return d+(closed?'Z':'');
}
// ゆがんだ だえん
function blob(r,cx,cy,rx,ry,k,jit,rot){
  k=k||10;jit=jit==null?0.08:jit;rot=rot||0;var pts=[];
  for(var i=0;i<k;i++){var a=i/k*Math.PI*2+rot,j=1+(r()*2-1)*jit;pts.push([cx+Math.cos(a)*rx*j,cy+Math.sin(a)*ry*j]);}
  return smooth(pts,true);
}
function E(x,y,rx,ry,f,ex){return '<ellipse cx="'+n(x)+'" cy="'+n(y)+'" rx="'+n(rx)+'" ry="'+n(ry)+'" fill="'+f+'"'+(ex||'')+'/>';}
function O(x,y,r,f,ex){return '<circle cx="'+n(x)+'" cy="'+n(y)+'" r="'+n(r)+'" fill="'+f+'"'+(ex||'')+'/>';}
function Pth(d,f,ex){return '<path d="'+d+'" fill="'+(f||'none')+'"'+(ex||'')+'/>';}
function SK(c,w,op){return ' stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"'+(op!=null?' stroke-opacity="'+op+'"':'');}
function op(v){return ' opacity="'+v+'"';}
function G(inner,ex){return '<g'+(ex||'')+'>'+inner+'</g>';}
function T(x,y,s,rot,flip){return ' transform="translate('+n(x)+' '+n(y)+')'+(rot?' rotate('+n(rot)+')':'')+(s!==1||flip?' scale('+(flip?-s:s)+' '+s+')':'')+'"';}
// 色を まぜる
function hex(c){c=c.replace('#','');if(c.length===3)c=c[0]+c[0]+c[1]+c[1]+c[2]+c[2];return[parseInt(c.slice(0,2),16),parseInt(c.slice(2,4),16),parseInt(c.slice(4,6),16)];}
function mix(a,b,t){var A=hex(a),B=hex(b);return '#'+[0,1,2].map(function(i){var v=Math.round(A[i]+(B[i]-A[i])*t);return(v<16?'0':'')+v.toString(16);}).join('');}

// ---------------------------------------------------------------- ページの コンテキスト
function Ctx(id,label,seed){
  this.P='sarukani-'+id+'-';this.label=label;this.d={};this.dl=[];this.css='';
  this.lite=window.EHON_LITE===true;this.r=rng(seed||7);
}
Ctx.prototype.id=function(k){return this.P+k;};
Ctx.prototype.u=function(k){return 'url(#'+this.P+k+')';};
Ctx.prototype.def=function(k,s){if(!this.d[k]){this.d[k]=1;this.dl.push(s.replace(/\{id\}/g,this.P+k));}return this.u(k);};
Ctx.prototype.cls=function(k){return this.P+k;};
function stops(st){return st.map(function(s){return '<stop offset="'+s[0]+'" stop-color="'+s[1]+'"'+(s[2]!=null?' stop-opacity="'+s[2]+'"':'')+'/>';}).join('');}
Ctx.prototype.rg=function(k,st,cx,cy,r,fx,fy,us){
  return this.def(k,'<radialGradient id="{id}" cx="'+(cx==null?.5:cx)+'" cy="'+(cy==null?.5:cy)+'" r="'+(r==null?.5:r)+'"'+(fx!=null?' fx="'+fx+'" fy="'+fy+'"':'')+(us?' gradientUnits="userSpaceOnUse"':'')+'>'+stops(st)+'</radialGradient>');
};
Ctx.prototype.lg=function(k,st,x1,y1,x2,y2,us){
  return this.def(k,'<linearGradient id="{id}" x1="'+(x1||0)+'" y1="'+(y1||0)+'" x2="'+(x2||0)+'" y2="'+(y2==null?1:y2)+'"'+(us?' gradientUnits="userSpaceOnUse"':'')+'>'+stops(st)+'</linearGradient>');
};
// フィルター: e=ふちの にじみ＋えのぐだまり, w=おおきな めんの ゆらぎ, dry=かすれ(よこ), dryv=かすれ(たて), b=ぼかし, glow=ひかり
var FILT={
  e:function(){return '<filter id="{id}" x="-6%" y="-6%" width="112%" height="112%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="5"/><feDisplacementMap in="SourceGraphic" scale="9" xChannelSelector="R" yChannelSelector="G" result="d"/><feTurbulence type="fractalNoise" baseFrequency="0.018 0.026" numOctaves="3" seed="13" result="t"/><feColorMatrix in="t" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1.6 0 0 0 -.82" result="wm"/><feColorMatrix in="d" type="matrix" values="1.1 0 0 0 .1 0 1.1 0 0 .1 0 0 1.1 0 .1 0 0 0 1 0" result="dl"/><feComposite in="dl" in2="wm" operator="in" result="wl"/><feColorMatrix in="t" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -1.8 0 0 0 .78" result="dm"/><feColorMatrix in="d" type="matrix" values=".78 0 0 0 0 0 .74 0 0 0 0 0 .78 0 0 0 0 0 1 0" result="dd"/><feComposite in="dd" in2="dm" operator="in" result="dk"/><feComposite in="wl" in2="d" operator="in" result="wl2"/><feMerge result="d2"><feMergeNode in="d"/><feMergeNode in="dk"/><feMergeNode in="wl2"/></feMerge><feGaussianBlur in="d" stdDeviation="4.5" result="b"/><feComposite in="d2" in2="b" operator="out" result="r"/><feColorMatrix in="r" type="matrix" values=".45 0 0 0 0 0 .4 0 0 0 0 0 .45 0 0 0 0 0 1 0"/><feGaussianBlur stdDeviation=".8" result="rd"/><feMerge><feMergeNode in="d2"/><feMergeNode in="rd"/></feMerge></filter>';},
  w:function(){return '<filter id="{id}" x="-3%" y="-6%" width="106%" height="112%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="3" seed="11"/><feDisplacementMap in="SourceGraphic" scale="22" xChannelSelector="R" yChannelSelector="G" result="d"/><feGaussianBlur in="d" stdDeviation="7" result="b"/><feComposite in="d" in2="b" operator="out" result="r"/><feColorMatrix in="r" type="matrix" values=".72 0 0 0 0 0 .7 0 0 0 0 0 .74 0 0 0 0 0 .55 0" result="rd"/><feMerge><feMergeNode in="d"/><feMergeNode in="rd"/></feMerge></filter>';},
  dry:function(){return '<filter id="{id}" x="-2%" y="-4%" width="104%" height="108%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.008 0.16" numOctaves="2" seed="4" result="t"/><feColorMatrix in="t" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 3.2 0 0 0 -1.05" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter>';},
  dryv:function(){return '<filter id="{id}" x="-4%" y="-2%" width="108%" height="104%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.16 0.01" numOctaves="2" seed="8" result="t"/><feColorMatrix in="t" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 3.2 0 0 0 -1.05" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter>';},
  b:function(){return '<filter id="{id}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter>';},
  b2:function(){return '<filter id="{id}" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="16"/></filter>';}
};
var HEAVY={e:1,w:1,dry:1,dryv:1};
// filter="..." を かえす（LITE のときは おもい ものは つけない）
Ctx.prototype.f=function(k){
  if(this.lite&&HEAVY[k])return '';
  this.def('f'+k,FILT[k]());return ' filter="'+this.u('f'+k)+'"';
};
Ctx.prototype.anim=function(css){this.css+=css.replace(/@P/g,this.P);};
Ctx.prototype.svg=function(body){
  var P=this.P,d='';
  // かみの しつかん（うごかない レイヤー。app.js が べつの svg に うつす）
  var paper='';
  var vg=this.rg('vg',[[0,'#fff8e8',0],[.62,'#fff8e8',0],[1,'#6b4a2a',.22]],.5,.5,.75);
  if(!this.lite){
    this.def('paper','<filter id="{id}" x="0" y="0" width="1" height="1" filterUnits="objectBoundingBox" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.9 0.75" numOctaves="2" seed="17" result="f"/><feColorMatrix in="f" type="matrix" values="0 0 0 0 .42 0 0 0 0 .32 0 0 0 0 .22 -1.6 0 0 0 .82" result="fa"/><feTurbulence type="fractalNoise" baseFrequency="0.006 0.009" numOctaves="3" seed="3" result="m"/><feColorMatrix in="m" type="matrix" values="0 0 0 0 .5 0 0 0 0 .36 0 0 0 0 .22 .7 0 0 0 -.32" result="ma"/><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="21" result="w"/><feColorMatrix in="w" type="matrix" values="0 0 0 0 1 0 0 0 0 .99 0 0 0 0 .95 -.3 0 0 0 .14" result="wa"/><feMerge><feMergeNode in="wa"/><feMergeNode in="ma"/><feMergeNode in="fa"/></feMerge></filter>');
    paper='<rect width="1600" height="1200" filter="'+this.u('paper')+'" opacity=".42" pointer-events="none"/>';
  }
  paper+='<rect width="1600" height="1200" fill="'+vg+'" pointer-events="none"/>';
  var css=this.css?'<style>'+this.css+'@media (prefers-reduced-motion: reduce){[class^="'+P+'"],[class*=" '+P+'"]{animation:none!important}}</style>':'';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1200" role="img" aria-label="'+this.label+'">'+css+'<defs>'+this.dl.join('')+'</defs>'+body+paper+'</svg>';
};
// アニメの ラッパー（transform 属性を もたない g）
Ctx.prototype.A=function(k,inner,extra){return '<g class="'+this.P+k+(extra?' '+extra:'')+'">'+inner+'</g>';};
// タップできる もの
Ctx.prototype.tap=function(inner){return '<g class="tap">'+inner+'</g>';};

// よく つかう アニメ（ページごとに 名前を かえて しょとつを さける）
function baseAnims(c){
  c.anim('.@Pbr{animation:@Pbr 3.6s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}@keyframes @Pbr{50%{transform:scale(1.015,.985)}}'+
    '.@Pbr2{animation:@Pbr 4.2s ease-in-out -1.3s infinite;transform-box:fill-box;transform-origin:50% 100%}'+
    '.@Pbl{animation:@Pbl 5s infinite;transform-box:fill-box;transform-origin:50% 50%}@keyframes @Pbl{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.1)}}'+
    '.@Pcl{animation:@Pcl 60s linear infinite}@keyframes @Pcl{from{transform:translateX(-60px)}50%{transform:translateX(60px)}to{transform:translateX(-60px)}}'+
    '.@Pcl2{animation:@Pcl 80s linear -30s infinite}'+
    '.@Psw{animation:@Psw 4s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}@keyframes @Psw{50%{transform:rotate(3deg)}}'+
    '.@Psw2{animation:@Psw 5s ease-in-out -2s infinite;transform-box:fill-box;transform-origin:50% 100%}'+
    '.@Ptw{animation:@Ptw 2.4s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 50%}@keyframes @Ptw{0%,100%{opacity:.2;transform:scale(.6)}50%{opacity:1;transform:scale(1)}}'+
    '.@Pfl{animation:@Pfl 3s ease-in-out infinite}@keyframes @Pfl{50%{transform:translateY(-10px)}}'+
    '.@Pgl{animation:@Pgl 4s ease-in-out infinite}@keyframes @Pgl{50%{opacity:.6}}');
}

// ---------------------------------------------------------------- はいけい
// そら: いろの まだら（水彩の あらい ぬり）
function sky(c,top,mid,bot,o){
  o=o||{};var r=c.r;
  var g='<rect width="1600" height="1200" fill="'+c.lg('sky',[[0,top],[.55,mid],[1,bot]])+'"/>';
  var washes=o.washes||[mid,top,'#ffffff'];
  for(var i=0;i<(o.k||9);i++){
    var col=washes[i%washes.length],x=r()*1600,y=r()*(o.h||600),rx=180+r()*360,ry=70+r()*130;
    var id='sw'+(i%washes.length);
    c.rg(id,[[0,col,.55],[.6,col,.22],[1,col,0]]);
    g+=E(x,y,rx,ry,c.u(id));
  }
  return g;
}
function sun(c,x,y,rad,col,glow){
  var g=O(x,y,rad*4.2,c.rg('sunG',[[0,glow||'#fff3c4',.85],[.25,glow||'#fff3c4',.4],[1,glow||'#fff3c4',0]]));
  g+=O(x,y,rad,c.rg('sunD',[[0,'#fffdf0'],[.55,col],[.88,mix(col,'#f6a04a',.3)],[1,mix(col,'#f6a04a',.3),0]],.42,.42,.55));
  return g;
}
function cloud(c,x,y,s,o){
  o=o||{};var r=c.r,g='',col=o.col||'#ffffff',sh=o.sh||'#c9cde6';
  c.rg('cl',[[0,col,.95],[.55,col,.7],[1,col,0]]);
  c.rg('cls',[[0,sh,.55],[.6,sh,.25],[1,sh,0]]);
  var k=5+Math.floor(r()*3);
  for(var i=0;i<k;i++){var dx=(i/(k-1)-.5)*260,dy=-Math.sin(i/(k-1)*Math.PI)*60*(.6+r()*.6);
    g+=E(dx+10,dy+30,90+r()*40,46+r()*20,c.u('cls'));}
  for(i=0;i<k;i++){dx=(i/(k-1)-.5)*250+(r()-.5)*30;dy=-Math.sin(i/(k-1)*Math.PI)*70*(.6+r()*.6);
    g+=E(dx,dy,80+r()*45,55+r()*25,c.u('cl'));}
  return G(g,T(x,y,s));
}
// やまなみ（ゆるい ぎざぎざ。とおいほど あわく）
function ridge(c,y0,amp,col,seed,o){
  o=o||{};var r=rng(seed),pts=[],k=o.k||22,ph=r()*6,ph2=r()*6;
  for(var i=0;i<=k;i++){var x=-80+i*(1760/k);pts.push([x,y0-amp*(.55+.3*Math.sin(x*.004+ph)+.18*Math.sin(x*.011+ph2)+(r()-.5)*.12)]);}
  var d=smooth(pts,false).replace(/^M/,'M-80 1250L')+'L1680 1250Z';
  var id='rd'+seed;
  c.lg(id,[[0,col],[.3,mix(col,o.bot||col,.5)],[1,o.bot||col,o.botA==null?1:o.botA]],0,0,0,1);
  var g=Pth(d,c.u(id));
  // てっぺんの こい いろ（えのぐだまり）と ひかりの にじみ
  g+=Pth(smooth(pts,false),'none',SK(mix(col,'#2a3050',.25),6,.35));
  for(i=0;i<5;i++){g+=E(r()*1600,y0-amp*.3+r()*amp*.6,120+r()*200,20+r()*30,c.rg(id+'m',[[0,o.mist||'#ffffff',.35],[1,o.mist||'#ffffff',0]]));}
  return G(g,(o.f===false?'':c.f(o.f||'w')));
}
// くさの は（ほそく とがった、いろ・むき・おおきさ ばらばら）
function blades(c,x0,x1,y0,y1,cnt,cols,h,seed,o){
  o=o||{};var r=rng(seed),bk=new Bk();
  for(var i=0;i<cnt;i++){
    var x=x0+r()*(x1-x0),y=y0+r()*(y1-y0),k=3+Math.floor(r()*3),col=cols[Math.floor(r()*cols.length)];
    for(var j=0;j<k;j++){
      var hh=h*(.45+r()*.75),lean=(j-(k-1)/2)*hh*.22+(r()-.5)*hh*.3,w=1.6+r()*2.6*(h/60),xx=x+(j-(k-1)/2)*w*1.6;
      var d='M'+n(xx-w)+' '+n(y)+'q'+n(w*.8+lean*.35)+' '+n(-hh*.6)+' '+n(w+lean)+' '+n(-hh)+'q'+n(w*.3-lean*.65)+' '+n(hh*.45)+' '+n(w-lean)+' '+n(hh)+'z';
      bk.add((j%2?mix(col,'#fffbe0',.18):col)+'|'+q1(.5+Math.floor(r()*3)*.2),d);
    }
  }
  return G(bk.fills(),o.f===false?'':c.f(o.f||'e'));
}
// ちいさな はな（ぽつぽつ）
function circ(x,y,r){r=q1(r);return 'M'+n(x-r)+' '+n(y)+'a'+r+' '+r+' 0 1 0 '+q1(2*r)+' 0a'+r+' '+r+' 0 1 0 '+q1(-2*r)+' 0';}
function flowers(c,x0,x1,y0,y1,cnt,cols,seed,sz){
  var r=rng(seed),bk=new Bk();sz=sz||1;
  for(var i=0;i<cnt;i++){var x=x0+r()*(x1-x0),y=y0+r()*(y1-y0),s=(5+r()*6)*sz,col=cols[Math.floor(r()*cols.length)];
    for(var k=0;k<5;k++){var a=k/5*Math.PI*2+r();bk.add(col+'|.8',circ(x+Math.cos(a)*s*.8,y+Math.sin(a)*s*.6,s*.62));}
    bk.add('#ffe08a|1',circ(x,y,s*.38));}
  return G(bk.fills(),c.f('e'));
}
// やわらかい かげ
function shadow(c,x,y,rx,ry,a,col){
  return E(x,y,rx,ry,c.rg('shd'+(col?col.slice(1):''),[[0,col||'#5a3a20',a==null?.35:a],[.6,col||'#5a3a20',(a==null?.35:a)*.45],[1,col||'#5a3a20',0]]));
}
// ひかりの つぶ
function sparkle(c,x,y,s,col,delay){
  var d='M0 -20Q2 -2 20 0Q2 2 0 20Q-2 2 -20 0Q-2 -2 0 -20Z';
  return '<g'+T(x,y,s)+'><g class="'+c.P+'tw" style="animation-delay:'+(delay||0)+'s">'+O(0,0,16,c.rg('spk',[[0,col||'#fff6c8',.9],[1,col||'#fff6c8',0]]))+Pth(d,col||'#fffbe6')+'</g></g>';
}
// ふでの タッチ（はけめ）: ほそい はんとうめいの ストローク
function strokes(c,x0,x1,y0,y1,cnt,cols,len,ang,seed,w){
  var r=rng(seed),bk=new Bk();w=w||3;
  for(var i=0;i<cnt;i++){var x=x0+r()*(x1-x0),y=y0+r()*(y1-y0),a=(ang+(r()-.5)*.5),l=len*(.5+r());
    var d='M'+n(x)+' '+n(y)+'q'+n(Math.cos(a)*l*.5)+' '+n(Math.sin(a)*l*.5+(r()-.5)*6)+' '+n(Math.cos(a)*l)+' '+n(Math.sin(a)*l);
    bk.add(cols[Math.floor(r()*cols.length)]+'|'+q1(.25+r()*.4)+'|'+Math.max(1,Math.round(w*(.6+r()*.8))),d);}
  return bk.lines();
}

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

})();

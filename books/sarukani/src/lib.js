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

(function(){
  let i=0;
  const art=document.getElementById('art'),text=document.getElementById('text'),
    prev=document.getElementById('prev'),next=document.getElementById('next'),
    read=document.getElementById('read'),modeBtn=document.getElementById('mode'),no=document.getElementById('pageNo');
  const params=new URLSearchParams(location.search);

  // ---------------------------------------------------------------- よみあげ と じどうで つぎのページへ
  // 「🔊 さいせい」を おすと、このページの ごうせい おんせい(MP3)を さいせいし、
  // おわったら じどうで つぎの ページへ すすむ。
  // さいごの ページを よみおわると とまる。「⏸ とめる」で いつでも とまる。
  const GAP_MS=1600;          // よみおわってから つぎへ いくまでの ま
  const MIN_PAGE_MS=4500;     // どんなに みじかくても これだけは ページを みせる
  let auto=false;             // じどう さいせい中か
  let token=0;                // ページごとの ばんごう（ふるい コールバックを むしする）
  let timers=[];
  let shownAt=0;
  // ひとつの Audio ようそを つかいまわす（モバイルの じどうさいせい せいげんを かいひするため）
  const audio=new Audio();
  audio.preload='auto';
  const preloader=new Audio();
  preloader.preload='auto';
  function audioSrc(n){
    if(PAGES[n]&&PAGES[n].audio)return PAGES[n].audio;
    const dir=(window.BOOK&&window.BOOK.audioDir)||'books/momotaro/audio/';
    return dir+'page'+String(n+1).padStart(2,'0')+'.mp3';
  }
  function preloadNext(n){
    if(n+1<PAGES.length){
      const nextSrc=audioSrc(n+1);
      if(preloader.getAttribute('data-src')!==nextSrc){
        preloader.setAttribute('data-src',nextSrc);
        preloader.src=nextSrc;
      }
    }
  }
  function clearTimers(){timers.forEach(clearTimeout);timers=[];}
  function later(fn,ms){const t=setTimeout(fn,ms);timers.push(t);return t;}
  function stopSpeech(){
    token++;
    clearTimers();
    audio.onended=null;
    audio.onerror=null;
    audio.pause();
    try{audio.currentTime=0;}catch(e){}
  }
  function setReadLabel(){
    read.textContent=auto?'⏸ とめる':'🔊 さいせい';
    read.setAttribute('aria-pressed',auto?'true':'false');
    read.setAttribute('aria-label',auto?'よみあげを とめる':'さいせい（じどうで つぎへ）');
  }
  function stopAuto(){auto=false;stopSpeech();setReadLabel();}
  // おんせいが さいせい できない ときの かわりの じかん
  function estimateMs(t){return Math.max(MIN_PAGE_MS,t.replace(/\s/g,'').length*260+1500);}
  function goNextAfterRead(my){
    if(my!==token||!auto)return;
    const wait=Math.max(GAP_MS,MIN_PAGE_MS-(Date.now()-shownAt));
    later(()=>{
      if(my!==token||!auto)return;
      if(i>=PAGES.length-1){stopAuto();return;}   // おしまい
      show(i+1,1);
    },wait);
  }
  function speakPage(){
    stopSpeech();
    const my=token;
    const est=estimateMs(PAGES[i].text);
    const src=audioSrc(i);
    let done=false;
    const finish=()=>{if(done||my!==token)return;done=true;goNextAfterRead(my);};
    const fallback=()=>{if(done||my!==token)return;done=true;later(()=>goNextAfterRead(my),est);};
    audio.onended=finish;
    audio.onerror=fallback;
    audio.src=src;
    try{audio.currentTime=0;}catch(e){}
    const p=audio.play();
    if(p&&typeof p.catch==='function'){
      p.catch(()=>{
        if(my!==token)return;
        fallback();
      });
    }
    // ended が とどかない たんまつ への そなえ（さいせい中は まつ）
    const guard=(n)=>later(()=>{
      if(done||my!==token)return;
      if(!audio.paused&&!audio.ended&&n<8)guard(n+1);else finish();
    },est*1.8+4000);
    guard(0);
  }
  read.onclick=()=>{
    if(auto){stopAuto();return;}
    auto=true;setReadLabel();
    speakPage();
  };
  // えを タップ → さいせい を はじめる（さいせい中の タップでは とめない。とめるのは「とめる」ボタンだけ）
  art.addEventListener('click',()=>{
    if(auto)return;
    auto=true;setReadLabel();
    speakPage();
  });
  // がめんが みえなく なったら とめる
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&auto)stopAuto();});

  // ---------------------------------------------------------------- えの ひょうじ
  // えの モード: 'svg'(SVGイラスト) / 'image'(images/pageNN.png)。?mode= か、まえに えらんだ ものを つかう
  const q=params.get('mode');
  let mode=(q==='svg'||q==='image')?q:(localStorage.getItem('ehon-mode')||'svg');
  // おもい たんまつ向け：?lite=1 で かるく（フィルターなし・かざりの うごきを へらす）。じどう はんてい もある
  const ql=params.get('lite');
  let lite=ql==='1'?true:ql==='0'?false:localStorage.getItem('ehon-lite')==='1';
  function applyLite(){
    window.EHON_LITE=lite;
    if(window.Anim)Anim.low=lite;
  }
  applyLite();
  function svgFor(n){
    const v=PAGES[n].svg;
    return typeof v==='function'?v():v;
  }
  const NS='http://www.w3.org/2000/svg';
  // SVG を ならべる。「かみの ざらざら」(フィルター) は うごかない うわがけ(別レイヤー)に して、
  // アニメーションの たびに さいかきこみ しないように する
  function mountSvg(n){
    art.innerHTML='<div class="stage">'+svgFor(n)+'</div>';
    const stage=art.firstChild,svg=stage.querySelector('svg');
    if(svg&&svg.querySelector(':scope > rect[filter]')){
      const ov=document.createElementNS(NS,'svg');
      ov.setAttribute('viewBox','0 0 1600 1200');ov.setAttribute('class','paper');ov.setAttribute('aria-hidden','true');
      Array.prototype.slice.call(svg.querySelectorAll(':scope > rect')).forEach(r=>{
        if(r.getAttribute('pointer-events')==='none')ov.appendChild(r);
      });
      stage.appendChild(ov);
    }
    bindTap();
    // 塗った絵(WebP)の ページは、よみこみが おわってから 見せて うごかす（おそくても 5びょうで はじめる）
    const imgs=PAGES[n].images;
    if(!imgs){if(window.Anim)Anim.play(n+1,svg);return;}
    stage.classList.add('loading');
    const start=()=>{
      if(!stage.isConnected||!stage.classList.contains('loading'))return;   // もう ほかの ページ
      stage.classList.remove('loading');
      if(window.Anim)Anim.play(n+1,svg);
    };
    loadImages(n).then(start);
    setTimeout(start,5000);
  }
  // ページの 絵を さきに よみこむ（つぎの ページも めくる まえに）
  const loaded={};
  function loadImages(n){
    if(!PAGES[n]||!PAGES[n].images)return Promise.resolve();
    return loaded[n]||(loaded[n]=Promise.all(PAGES[n].images.map(src=>{
      const im=new Image();im.src=src;
      return im.decode().catch(()=>{delete loaded[n];});
    })));
  }
  function drawArt(n){
    if(window.Anim)Anim.stop();
    if(mode==='image'){
      const im=new Image();
      im.alt='';
      im.onerror=()=>{if(i===n&&mode==='image'){mountSvg(n);}};
      im.onload=()=>{if(i===n&&window.Anim)Anim.kenburns(im);};
      im.src=(window.BOOK&&window.BOOK.imgDir||'images/')+'page'+String(n+1).padStart(2,'0')+'.png';
      art.innerHTML='<div class="imgwrap"></div>';art.firstChild.appendChild(im);
    }else{
      mountSvg(n);
    }
    modeBtn.textContent=mode==='image'?'🖼 え':'🎨 SVG';
  }
  function bindTap(){
    art.querySelectorAll('.tap').forEach(el=>el.addEventListener('click',()=>{
      el.classList.remove('pop');void el.getBoundingClientRect();el.classList.add('pop');
    }));
  }
  function show(n,dir){
    const keepAuto=auto;
    stopSpeech();
    const prevI=i;
    i=Math.max(0,Math.min(PAGES.length-1,n));
    shownAt=Date.now();
    drawArt(i);
    text.textContent=PAGES[i].text;
    prev.disabled=i===0;
    next.textContent=i===PAGES.length-1?'もういちど ↻':'つぎ ▶';
    no.textContent=(i+1)+' / '+PAGES.length;
    // ページを めくる ような ふわっと した うごき
    const d=dir||(i>=prevI?1:-1);
    if(art.animate&&i!==prevI){
      art.animate([{opacity:0,transform:'translateX('+(d*6)+'%)'},{opacity:1,transform:'none'}],{duration:380,easing:'ease-out'});
    }
    preloadNext(i);
    if(mode==='svg')loadImages(i).then(()=>loadImages(i+1));
    if(keepAuto&&auto)speakPage();
  }
  prev.onclick=()=>show(i-1,-1);
  next.onclick=()=>show(i===PAGES.length-1?0:i+1,1);
  modeBtn.onclick=()=>{mode=mode==='svg'?'image':'svg';localStorage.setItem('ehon-mode',mode);drawArt(i);};
  document.addEventListener('keydown',e=>{
    if(e.key==='ArrowRight')next.click();
    if(e.key==='ArrowLeft')prev.click();
  });
  let sx=null;
  art.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});
  art.addEventListener('touchend',e=>{
    if(sx===null)return;
    const d=e.changedTouches[0].clientX-sx;sx=null;
    if(d<-60)next.click();else if(d>60)prev.click();
  });

  // ---------------------------------------------------------------- うごきが カクカク する たんまつ への そなえ
  // はじめの すうびょうの なめらかさ(fps)を はかり、おもければ じどうで 「かるい」モードに する
  function watchFps(){
    if(lite||ql!==null||!window.requestAnimationFrame)return;
    let n=0,t0=0,start=performance.now();
    function f(t){
      if(document.hidden||mode!=='svg'){t0=0;n=0;requestAnimationFrame(f);return;}
      if(performance.now()-start<1500){requestAnimationFrame(f);return;}   // さいしょの 1.5びょうは ならし
      if(!t0){t0=t;n=0;requestAnimationFrame(f);return;}
      n++;
      if(t-t0>3000){
        const fps=n*1000/(t-t0);
        if(fps<20){lite=true;localStorage.setItem('ehon-lite','1');applyLite();drawArt(i);}
        return;
      }
      requestAnimationFrame(f);
    }
    requestAnimationFrame(f);
  }
  show(0,1);
  setReadLabel();
  watchFps();
})();

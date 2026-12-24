(function(){
  let i=0;
  const art=document.getElementById('art'),text=document.getElementById('text'),
    prev=document.getElementById('prev'),next=document.getElementById('next'),
    read=document.getElementById('read'),modeBtn=document.getElementById('mode'),no=document.getElementById('pageNo');
  const synth=window.speechSynthesis;
  const params=new URLSearchParams(location.search);
  let voice=null;
  function pickVoice(){
    if(!synth)return;
    const vs=synth.getVoices();
    voice=vs.find(v=>/^ja/i.test(v.lang))||null;
  }
  if(synth){pickVoice();synth.onvoiceschanged=pickVoice;}

  // ---------------------------------------------------------------- よみあげ と じどうで つぎのページへ
  // 「🔊 さいせい」を おすと、このページを よみあげ、よみおわったら じどうで つぎの ページへ すすむ。
  // さいごの ページを よみおわると とまる。「⏸ とめる」で いつでも とまる。
  const RATE=0.8;             // よむ はやさ（ゆっくり）
  const GAP_MS=1600;          // よみおわってから つぎへ いくまでの ま
  const MIN_PAGE_MS=4500;     // どんなに みじかくても これだけは ページを みせる
  let auto=false;             // じどう よみあげ中か
  let token=0;                // ページごとの ばんごう（ふるい コールバックを むしする）
  let timers=[];
  let shownAt=0;
  function clearTimers(){timers.forEach(clearTimeout);timers=[];}
  function later(fn,ms){const t=setTimeout(fn,ms);timers.push(t);return t;}
  function stopSpeech(){token++;clearTimers();if(synth)synth.cancel();}
  function setReadLabel(){
    read.textContent=auto?'⏸ とめる':'🔊 さいせい';
    read.setAttribute('aria-pressed',auto?'true':'false');
    read.setAttribute('aria-label',auto?'よみあげを とめる':'さいせい（じどうで つぎへ）');
  }
  function stopAuto(){auto=false;stopSpeech();setReadLabel();}
  // よみおわり、または よみあげが できない ときの かわりの じかん
  function estimateMs(t){return Math.max(MIN_PAGE_MS,t.replace(/\s/g,'').length*260/RATE*0.8+1500);}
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
    const txt=PAGES[i].text.replace(/\n/g,'、');
    const est=estimateMs(PAGES[i].text);
    if(!synth){later(()=>goNextAfterRead(my),est);return;}
    // cancel の すぐあとに speak すると とりこぼす たんまつが あるので すこし まつ
    later(()=>{
      if(my!==token)return;
      let done=false,started=false;
      const finish=()=>{if(done||my!==token)return;done=true;goNextAfterRead(my);};
      const u=new SpeechSynthesisUtterance(txt);
      u.lang='ja-JP';if(voice)u.voice=voice;
      u.rate=RATE;u.pitch=1.1;
      u.onstart=()=>{started=true;};
      u.onend=finish;
      u.onerror=e=>{if(e&&(e.error==='interrupted'||e.error==='canceled'))return;if(done||my!==token)return;done=true;later(()=>goNextAfterRead(my),est);};  // こえが ださない ときは じかんで すすむ
      synth.speak(u);
      // こえが ださない（おとが でない／ブロックされた）ときは じかんで すすむ
      later(()=>{if(!started&&!done){synth.cancel();done=true;later(()=>goNextAfterRead(my),Math.max(0,est-3500));}},3500);
      // onend が とどかない たんまつ へのそなえ（よんでいる あいだは まつ）
      const guard=(n)=>later(()=>{
        if(done||my!==token)return;
        if(synth.speaking&&n<8)guard(n+1);else finish();
      },est*1.8+2000);
      guard(0);
    },260);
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
  if(!synth)read.title='こえは でませんが、じどうで ページが すすみます';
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
    if(window.SVGKit)SVGKit.lite=lite;
    if(window.Anim)Anim.low=lite;
  }
  applyLite();
  function svgFor(n){
    const f=window.SVG_PAGES&&window.SVG_PAGES[n+1];
    if(f)return f();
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
    if(window.Anim)Anim.play(n+1,svg);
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

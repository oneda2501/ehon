(function(){
  let i=0;
  const art=document.getElementById('art'),text=document.getElementById('text'),
    prev=document.getElementById('prev'),next=document.getElementById('next'),
    read=document.getElementById('read'),modeBtn=document.getElementById('mode'),no=document.getElementById('pageNo');
  const synth=window.speechSynthesis;
  let voice=null;
  function pickVoice(){
    if(!synth)return;
    const vs=synth.getVoices();
    voice=vs.find(v=>/^ja/i.test(v.lang))||null;
  }
  if(synth){pickVoice();synth.onvoiceschanged=pickVoice;}
  function speak(){
    if(!synth){return;}
    synth.cancel();
    const u=new SpeechSynthesisUtterance(PAGES[i].text.replace(/\n/g,'、'));
    u.lang='ja-JP';if(voice)u.voice=voice;
    u.rate=0.8;u.pitch=1.1;
    synth.speak(u);
  }
  // えの モード: 'svg'(SVGイラスト) / 'image'(images/pageNN.png)。?mode= か、まえに えらんだ ものを つかう
  const q=new URLSearchParams(location.search).get('mode');
  let mode=(q==='svg'||q==='image')?q:(localStorage.getItem('ehon-mode')||'svg');
  function svgFor(n){
    const f=window.SVG_PAGES&&window.SVG_PAGES[n+1];
    return f?f():PAGES[n].svg;
  }
  function drawArt(n){
    if(mode==='image'){
      const im=new Image();
      im.alt='';
      im.onerror=()=>{if(i===n){art.innerHTML=svgFor(n);bindTap();}};
      im.src='images/page'+String(n+1).padStart(2,'0')+'.png';
      art.innerHTML='';art.appendChild(im);
    }else{
      art.innerHTML=svgFor(n);bindTap();
    }
    modeBtn.textContent=mode==='image'?'🖼 え':'🎨 SVG';
  }
  function bindTap(){
    art.querySelectorAll('.tap').forEach(el=>el.addEventListener('click',()=>{
      el.classList.remove('pop');void el.getBoundingClientRect();el.classList.add('pop');
    }));
  }
  function show(n){
    if(synth)synth.cancel();
    i=Math.max(0,Math.min(PAGES.length-1,n));
    drawArt(i);
    text.textContent=PAGES[i].text;
    prev.disabled=i===0;
    next.textContent=i===PAGES.length-1?'もういちど ↻':'つぎ ▶';
    no.textContent=(i+1)+' / '+PAGES.length;
  }
  prev.onclick=()=>show(i-1);
  next.onclick=()=>show(i===PAGES.length-1?0:i+1);
  read.onclick=speak;
  modeBtn.onclick=()=>{mode=mode==='svg'?'image':'svg';localStorage.setItem('ehon-mode',mode);drawArt(i);};
  if(!synth)read.hidden=true;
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
  show(0);
})();

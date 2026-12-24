(function(){
  const shelf=document.getElementById('shelf');
  window.EHON_LITE=localStorage.getItem('ehon-lite')==='1';
  const loaded={};
  function load(src){
    return loaded[src]||(loaded[src]=new Promise((res,rej)=>{
      const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>rej(new Error(src));
      document.body.appendChild(s);
    }));
  }
  // ひょうしの SVG を せまい わくに あわせて 中央を きりとって ひょうじする
  function fit(svg){
    return svg.replace(/<svg\b([^>]*)>/,(m,a)=>{
      a=a.replace(/\s(width|height|preserveAspectRatio)="[^"]*"/g,'');
      return '<svg'+a+' preserveAspectRatio="xMidYMid slice" aria-hidden="true">';
    });
  }
  function card(b){
    const a=document.createElement('a');
    a.className='book';a.href='book.html?b='+encodeURIComponent(b.id);
    a.style.setProperty('--c',b.color||'#ddd');
    a.setAttribute('aria-label',b.title);
    a.innerHTML='<div class="art"></div><div class="title">'+b.title+'</div>';
    // ひょうしの スクリプトは すこしずつ（ならべて）よむ。まにあわなくても いろだけの ひょうしに なる
    const art=a.firstChild;
    (async()=>{
      try{
        // common.js が さきに ひつようなので じゅんばんに よむ
        for(const s of b.coverScripts)await load(s);
        const f=window.COVERS&&window.COVERS[b.id];
        if(f)art.innerHTML=fit(f());
      }catch(e){}
    })();
    return a;
  }
  const PER=window.matchMedia('(orientation:landscape) and (max-height:520px)').matches?5:3;
  let row;
  window.BOOKS.forEach((b,i)=>{
    if(i%PER===0){row=document.createElement('div');row.className='row';shelf.appendChild(row);}
    row.appendChild(card(b));
  });
  // あまった だんの すきまを うめる（ほんが すくない ときも いたを ひとしく みせる）
  if(row)while(row.children.length<PER){const d=document.createElement('div');row.appendChild(d);}
})();

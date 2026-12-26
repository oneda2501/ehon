(function(){
  const shelf=document.getElementById('shelf');
  // ひょうしは JPG の せいしが（tools/make-covers.js で つくる）。
  // ほんだなでは SVG も アニメーションも つかわないので、タブレットでも かるい。
  function card(b){
    const a=document.createElement('a');
    a.className='book';a.href='book.html?b='+encodeURIComponent(b.id);
    a.style.setProperty('--c',b.color||'#ddd');
    const im=document.createElement('img');
    // がぞうが まにあわない・よめない ときは、いろだけの ひょうしに だいめい(alt)が でる
    im.alt=b.title;im.width=660;im.height=880;im.decoding='async';im.draggable=false;
    im.src=b.coverImage;
    a.appendChild(im);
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

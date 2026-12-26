// ほんだなに ならぶ えほんの いちらん。
// coverImage  : ほんだなに ならべる ひょうしの がぞう（JPG。tools/make-covers.js で つくる）
// bookScripts : ほんを ひらいた ときに よむ スクリプト（ぜんぶ）
// coverScripts: ひょうしの もとの えを つくる スクリプト。JPG を つくる ときだけ つかう（アプリは よまない）。
//               window.COVERS[id]() が SVG もじれつを かえす。
window.BOOKS=[
{id:'momotaro',title:'ももたろう',color:'#f4849b',
 coverScripts:['svg/common.js','svg/page01.js','books/momotaro/cover.js'],
 bookScripts:['story.js','svg/common.js','svg/page01.js','svg/page02.js','svg/page03.js','svg/page04.js','svg/page05.js','svg/page06.js','svg/page07.js','svg/page08.js','svg/page09.js','svg/page10.js','svg/page11.js','svg/page12.js','svg/page13.js','anim.js'],
 imgDir:'images/'},
{id:'urashima',title:'うらしまたろう',color:'#5fb2e0'},
{id:'kaguya',title:'かぐやひめ',color:'#c9a6e8'},
{id:'tsuru',title:'つるの おんがえし',color:'#9cc6e8'},
{id:'kasajizo',title:'かさじぞう',color:'#e8e3d6'},
{id:'hanasaka',title:'はなさかじいさん',color:'#f6b6c8'},
{id:'sarukani',title:'さるかにがっせん',color:'#e8a07a'},
{id:'kintaro',title:'きんたろう',color:'#e8524f'},
{id:'omusubi',title:'おむすびころりん',color:'#e9c67f'},
].map(b=>{
  if(!b.coverScripts){b.coverScripts=['books/'+b.id+'/cover.js'];b.bookScripts=['books/'+b.id+'/book.js'];b.imgDir='books/'+b.id+'/images/';}
  if(!b.coverImage){b.coverImage='books/'+b.id+'/cover.jpg';}
  if(!b.audioDir){b.audioDir='books/'+b.id+'/audio/';}
  return b;
});
window.COVERS=window.COVERS||{};

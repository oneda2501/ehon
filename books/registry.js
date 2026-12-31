// ほんだなに ならぶ えほんの いちらん。
// coverImage  : ほんだなに ならべる ひょうしの がぞう（JPG。tools/make-covers.js で つくる）
// bookScripts : ほんを ひらいた ときに よむ スクリプト（ぜんぶ）
// coverScripts: ひょうしの もとの えを つくる スクリプト。JPG を つくる ときだけ つかう（アプリは よまない）。
//               window.COVERS[id]() が SVG もじれつを かえす。
// assets      : ページの なかで つかう がぞう（オフライン用に sw.js が ほぞんする）
// painted     : 筆で塗った絵（art/ の WebP）の本。anim.js で うごかす（つくりかたは docs/svg-design.md）
window.BOOKS=[
{id:'momotaro',title:'ももたろう',color:'#f4849b',
 // ももたろうは 筆で塗った絵（art/ の WebP）を SVG に ならべて、anim.js で うごかす
 coverScripts:['books/momotaro/cover.js'],
 bookScripts:['books/momotaro/book.js','anim.js'],
 assets:Array.from({length:13},(_,i)=>'books/momotaro/art/p'+String(i+1).padStart(2,'0')).flatMap(p=>[p+'-bg.webp',p+'-parts.webp']),
 imgDir:'images/'},
{id:'urashima',title:'うらしまたろう',color:'#5fb2e0',painted:true},
{id:'kaguya',title:'かぐやひめ',color:'#c9a6e8',painted:true},
{id:'tsuru',title:'つるの おんがえし',color:'#9cc6e8',painted:true},
{id:'kasajizo',title:'かさじぞう',color:'#e8e3d6',painted:true},
{id:'hanasaka',title:'はなさかじいさん',color:'#f6b6c8',painted:true},
{id:'sarukani',title:'さるかにがっせん',color:'#e8a07a',painted:true},
{id:'kintaro',title:'きんたろう',color:'#e8524f',painted:true},
{id:'omusubi',title:'おむすびころりん',color:'#e9c67f',painted:true},
{id:'issun',title:'いっすんぼうし',color:'#5bb5c4',painted:true},
{id:'kachikachi',title:'かちかちやま',color:'#e58a4a',painted:true},
{id:'shitakiri',title:'したきりすずめ',color:'#a9c47c',painted:true},
{id:'warashibe',title:'わらしべちょうじゃ',color:'#e8c65a',painted:true},
{id:'kobutori',title:'こぶとりじいさん',color:'#5c6aa8',painted:true},
{id:'bunbuku',title:'ぶんぶくちゃがま',color:'#d8605a',painted:true},
{id:'ikkyu',title:'いっきゅうさん',color:'#efa04c',painted:true},
{id:'yomeiri',title:'ねずみの よめいり',color:'#f3b0bf',painted:true},
{id:'yukionna',title:'ゆきおんな',color:'#8fa8dc',painted:true},
].map(b=>{
  if(!b.coverScripts){b.coverScripts=['books/'+b.id+'/cover.js'];b.bookScripts=['books/'+b.id+'/book.js'];b.imgDir='books/'+b.id+'/images/';}
  if(b.painted){
    b.bookScripts=b.bookScripts.concat('anim.js');
    b.assets=Array.from({length:13},(_,i)=>'books/'+b.id+'/art/p'+String(i+1).padStart(2,'0')).flatMap(p=>[p+'-bg.webp',p+'-parts.webp']);
  }
  if(!b.coverImage){b.coverImage='books/'+b.id+'/cover.jpg';}
  if(!b.audioDir){b.audioDir='books/'+b.id+'/audio/';}
  return b;
});
window.COVERS=window.COVERS||{};

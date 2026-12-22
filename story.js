// ぺーじのデータ。text=ひらがなのぶんしょう、svg=さしえ。
// さしえは同じ名前の画像(images/pageN.png など)に差し替えられます。
const S=(inner,bg='#bfe6ff')=>`<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img">
<rect width="400" height="300" fill="${bg}"/>${inner}</svg>`;
const hill='<path d="M0 220 Q100 150 200 210 T400 190 V300 H0Z" fill="#8fd18a"/>';
const sun='<circle cx="340" cy="50" r="28" fill="#ffd54a"/>';
const cloud='<g fill="#fff"><ellipse cx="70" cy="50" rx="40" ry="16"/><ellipse cx="100" cy="42" rx="26" ry="16"/></g>';
const face=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x-r/3}" cy="${y-r/8}" r="${r/9}" fill="#333"/><circle cx="${x+r/3}" cy="${y-r/8}" r="${r/9}" fill="#333"/><path d="M${x-r/3} ${y+r/3} Q${x} ${y+r*.65} ${x+r/3} ${y+r/3}" stroke="#a33" stroke-width="3" fill="none"/>`;
const person=(x,hair,col)=>`<g><path d="M${x-30} 270 Q${x} 170 ${x+30} 270Z" fill="${col}"/>${face(x,175,24,'#ffe0bd')}<path d="M${x-25} 170 Q${x} 140 ${x+25} 170 Q${x} 155 ${x-25} 170Z" fill="${hair}"/></g>`;
const peach=(x,y,r)=>`<g class="tap"><path d="M${x} ${y-r} C${x+r*1.3} ${y-r} ${x+r*1.2} ${y+r} ${x} ${y+r} C${x-r*1.2} ${y+r} ${x-r*1.3} ${y-r} ${x} ${y-r}Z" fill="#ffb3c1"/><path d="M${x} ${y-r} q${r*.6} -${r*.5} ${r*.9} -${r*.2} q-${r*.5} ${r*.6} -${r*.9} ${r*.2}Z" fill="#5cb85c"/></g>`;
const momo=(x,y,s)=>`<g>${face(x,y,s,'#ffe0bd')}<path d="M${x-s} ${y-s*.1} Q${x} ${y-s*1.6} ${x+s} ${y-s*.1} Q${x} ${y-s*.7} ${x-s} ${y-s*.1}Z" fill="#222"/><rect x="${x-s}" y="${y-s*.55}" width="${2*s}" height="${s*.2}" fill="#fff"/><path d="M${x-s*1.2} ${y+s} h${s*2.4} v${s*1.6} h-${s*2.4}Z" fill="#fff"/><rect x="${x-s*1.2}" y="${y+s*1.4}" width="${s*2.4}" height="${s*.3}" fill="#e33"/></g>`;
const dog=(x,y)=>`<g class="tap"><ellipse cx="${x}" cy="${y+22}" rx="30" ry="18" fill="#f4e2c0"/>${face(x,y,22,'#f4e2c0')}<ellipse cx="${x-20}" cy="${y-8}" rx="8" ry="16" fill="#b98a55"/><ellipse cx="${x+20}" cy="${y-8}" rx="8" ry="16" fill="#b98a55"/></g>`;
const monkey=(x,y)=>`<g class="tap"><ellipse cx="${x}" cy="${y+24}" rx="26" ry="20" fill="#c8864e"/><circle cx="${x-24}" cy="${y}" r="9" fill="#c8864e"/><circle cx="${x+24}" cy="${y}" r="9" fill="#c8864e"/>${face(x,y,22,'#c8864e')}<ellipse cx="${x}" cy="${y+6}" rx="12" ry="9" fill="#f6d2a8"/></g>`;
const bird=(x,y)=>`<g class="tap"><ellipse cx="${x}" cy="${y}" rx="30" ry="20" fill="#5fb878"/><circle cx="${x+26}" cy="${y-14}" r="13" fill="#3f9a5c"/><circle cx="${x+30}" cy="${y-17}" r="3" fill="#222"/><path d="M${x+38} ${y-12} l12 4 l-12 4Z" fill="#f4b400"/><path d="M${x-30} ${y} l-24 -14 l6 18Z" fill="#3f9a5c"/><path d="M${x-8} ${y-5} q10 -28 28 -10 q-10 14 -28 10Z" fill="#8bd6a0"/></g>`;
const oni=(x,y,c)=>`<g class="tap"><path d="M${x-34} ${y+80} Q${x} ${y+10} ${x+34} ${y+80}Z" fill="${c}"/>${face(x,y,30,c)}<path d="M${x-14} ${y-26} l-4 -22 l14 16Z M${x+14} ${y-26} l4 -22 l-14 16Z" fill="#fffbe0"/><path d="M${x-30} ${y+60} h60 v14 h-60Z" fill="#f4b400"/></g>`;
const dango=(x,y)=>`<g><circle cx="${x}" cy="${y}" r="9" fill="#ffd9a0"/><circle cx="${x+16}" cy="${y+4}" r="9" fill="#ffd9a0"/><circle cx="${x+8}" cy="${y-14}" r="9" fill="#ffd9a0"/></g>`;
const sea='<rect y="190" width="400" height="110" fill="#4a90d9"/><path d="M0 200 q25 -12 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" stroke="#fff" stroke-width="3" fill="none"/>';
const island='<path d="M200 200 Q290 120 400 200Z" fill="#7a6a5a"/><path d="M300 150 v-40 h40 v40Z" fill="#a33"/><path d="M290 110 h60 l-30 -24Z" fill="#522"/>';

const PAGES=[
{text:'ももたろう',svg:S(sun+cloud+hill+peach(200,150,50)+'<text x="200" y="270" text-anchor="middle" font-size="40" font-weight="bold" fill="#d9708a">ももたろう</text>')},
{text:'むかしむかし、\nあるところに、\nおじいさんと おばあさんが いました。',svg:S(sun+cloud+hill+'<path d="M60 240 h110 v-50 l-55 -40 l-55 40Z" fill="#e8c27a"/>'+person(260,'#ccc','#6a8')+person(330,'#eee','#d88'))},
{text:'おばあさんが かわで せんたくを していると、\nおおきな ももが\nどんぶらこ どんぶらこと ながれて きました。',svg:S(sun+'<rect y="170" width="400" height="130" fill="#6bb5f0"/><path d="M0 200 q25 -10 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" stroke="#fff" stroke-width="3" fill="none"/>'+person(70,'#eee','#d88')+peach(240,195,45),'#bfe6ff')},
{text:'おばあさんが ももを うちに もって かえって、\nおじいさんと きろうと すると…',svg:S(hill+'<rect x="40" y="170" width="320" height="110" fill="#e8c27a"/>'+peach(200,215,50)+person(90,'#ccc','#6a8')+person(320,'#eee','#d88'),'#fde9c8')},
{text:'ももが ぱかーんと われて、\nなかから げんきな おとこのこが うまれました。',svg:S('<g class="tap">'+momo(200,170,34)+'</g><path d="M130 250 Q160 200 200 230 Q240 200 270 250Z" fill="#ffb3c1"/>'+'<g stroke="#ffd54a" stroke-width="4"><path d="M200 70v-30M130 100l-20-20M270 100l20-20"/></g>','#fff3c4')},
{text:'ももたろうは すくすく おおきくなりました。\nそして いいました。\n「おにがしまの おにを やっつけに いくよ！」',svg:S(sun+cloud+hill+momo(200,180,32)+'<path d="M232 190 l50 -40" stroke="#8a5a2a" stroke-width="6"/>')},
{text:'おばあさんは きびだんごを つくって くれました。\nももたろうは いえを でて、\nたびに でかけます。',svg:S(sun+cloud+hill+momo(150,185,30)+dango(270,230)+dango(310,235)+'<rect x="240" y="215" width="100" height="10" fill="#c9a36a"/>')},
{text:'さいしょに いぬに あいました。\n「きびだんご ひとつ ちょうだい」\n「いいよ、いっしょに いこう！」',svg:S(sun+cloud+hill+momo(130,180,30)+dog(270,200)+dango(190,230))},
{text:'つぎに さるに あいました。\n「ぼくも きびだんごが ほしいな」\n「どうぞ。いっしょに いこう！」',svg:S(sun+cloud+hill+momo(100,185,28)+dog(190,210)+monkey(300,190))},
{text:'さいごに きじに あいました。\n「わたしも なかまに いれて！」\nこうして みんなで おにがしまへ むかいます。',svg:S(sun+cloud+hill+momo(80,190,26)+dog(160,215)+monkey(240,200)+bird(330,120))},
{text:'おにがしまに ついたよ。\nおにたちが こわい かおで でてきました。\nでも ももたろうたちは にげません。',svg:S(sea+island+oni(80,120,'#e8625a')+oni(170,110,'#5a8de8')+'<g>'+momo(300,250,16)+'</g>','#cde8ff')},
{text:'おにたちは「ごめんなさい」と あやまりました。\nももたろうたちは にっこり。\n「いっしょに あそぼう！」\nみんな なかよく なりました。',svg:S(sun+hill+oni(90,150,'#e8625a')+momo(200,190,28)+oni(310,150,'#5a8de8')+dog(150,250)+monkey(250,250)+bird(200,100))},
{text:'ももたろうは むらに かえりました。\nおじいさんと おばあさんは おおよろこび。\nめでたし めでたし。',svg:S(sun+cloud+hill+'<path d="M60 240 h110 v-50 l-55 -40 l-55 40Z" fill="#e8c27a"/>'+person(250,'#ccc','#6a8')+person(310,'#eee','#d88')+momo(200,230,18))},
];

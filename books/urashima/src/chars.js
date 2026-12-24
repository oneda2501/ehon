// うらしまたろう — とうじょう じんぶつ・もの
// どれも げんてん(0,0) が あしもと（かめは こうらの した まんなか）。よびだしがわで translate する。
//
// 【せってい（ぜんページ きょうつう）】
//  たろう : くろい かみ・あたまの うえに ちいさな まげ（しろい ひも）、あい色の みじかい きもの（しろい かすり もよう）、
//           だいだい色の おび、はだし。 まるい かお・やさしい め。
//  かめ   : みどり（オリーブ）の こうら に きみどりの こうらもよう、うみみどりの はだ、クリーム色の おなか、やさしい め。
//  おとひめ: ながい くろかみ に きんの かんざし・ちいさな かんむり、ももいろの きもの（きんと しろの はな もよう）、
//           きんいろの おび、うすむらさきの はごろも。
//  たまてばこ: あかい うるし の はこ・きんの もよう・むらさきの ひも。
'use strict';
const L = require('./lib');
const { P, E, C, G, T, f, rr, blob, closed, open, brush, mix, shade, soft, lg, rg } = L;

const SKIN = '#f6cdb0', SKIN_D = '#e9a98a', SKIN_L = '#fde7d6';
const INK = '#2a1b16';

// ------------------------------------------------------------ アニメ（ページごとに 1かい）
function stdCss() {
  const p = L.ctx.p;
  L.css(
    `@keyframes ${p}blink{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.12)}}` +
    `.${p}blink{animation:${p}blink 4.8s infinite;transform-box:fill-box;transform-origin:50% 55%}` +
    `@keyframes ${p}br{0%,100%{transform:scale(1,1)}50%{transform:scale(1.014,.986)}}` +
    `.${p}br{animation:${p}br 3.6s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}` +
    `@keyframes ${p}bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}` +
    `.${p}bob{animation:${p}bob 3.8s ease-in-out infinite}` +
    `@keyframes ${p}sw{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}` +
    `.${p}sw{animation:${p}sw 5s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}` +
    `@keyframes ${p}tw{0%,100%{opacity:.15;transform:scale(.5)}50%{opacity:1;transform:scale(1)}}` +
    `.${p}tw{animation:${p}tw 2.6s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 50%}` +
    `@keyframes ${p}dr{from{transform:translateX(-26px)}to{transform:translateX(26px)}}` +
    `.${p}dr{animation:${p}dr 16s ease-in-out infinite alternate}` +
    `@keyframes ${p}rise{0%{transform:translateY(0);opacity:0}15%{opacity:.85}100%{transform:translateY(-300px);opacity:0}}` +
    `.${p}rise{animation:${p}rise 7s linear infinite}` +
    `@keyframes ${p}pad{0%,100%{transform:rotate(6deg)}50%{transform:rotate(-16deg)}}` +
    `.${p}pad{animation:${p}pad 2.4s ease-in-out infinite;transform-box:fill-box;transform-origin:8% 15%}` +
    `@keyframes ${p}wv{0%,100%{transform:translateX(0)}50%{transform:translateX(-22px)}}` +
    `.${p}wv{animation:${p}wv 6s ease-in-out infinite}` +
    `@keyframes ${p}gl{0%,100%{opacity:.5}50%{opacity:1}}` +
    `.${p}gl{animation:${p}gl 4s ease-in-out infinite}` +
    `@keyframes ${p}wave{0%,100%{transform:rotate(0)}50%{transform:rotate(-22deg)}}` +
    `.${p}wave{animation:${p}wave 1.4s ease-in-out infinite;transform-box:view-box;transform-origin:0 0}` +
    `@keyframes ${p}sh{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-8px) rotate(2deg)}}` +
    `.${p}sh{animation:${p}sh 3s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}`
  );
}
const cl = n => L.ctx.p + n;           // class なまえ
const D = s => ' style="animation-delay:' + s + 's"';

// ------------------------------------------------------------ かお
// o: {eye:'open'|'smile'|'closed'|'wide', mouth:'smile'|'open'|'oh'|'grin'|'small'|'flat', brow:'up'|'worry'|null, lash:bool, lips:col, look:[dx,dy], cheek:a}
function face(o) {
  o = o || {};
  const ex = 24, ey = -2, lk = o.look || [0, 0];
  let s = '';
  // ほお
  s += E(-38, 20, 19, 14, soft('#ff8d96', o.cheek == null ? .75 : o.cheek)) + E(38, 20, 19, 14, soft('#ff8d96', o.cheek == null ? .75 : o.cheek));
  // まゆ
  const by = o.brow === 'up' ? -34 : -27;
  const bw = o.brow === 'worry' ? [[-34, by + 1], [-24, by - 4], [-14, by - 7]] : [[-34, by + 2], [-24, by - 3], [-13, by]];
  s += P(brush(bw, 4.4, { t0: .3, t1: .4, wob: .05 }), '#4a2f25', { opacity: .7 }) +
    P(brush(bw.map(p => [-p[0], p[1]]).reverse(), 4.4, { t0: .4, t1: .3, wob: .05 }), '#4a2f25', { opacity: .7 });
  // め
  let eyes = '';
  for (const sx of [-1, 1]) {
    const x = sx * ex + lk[0], y = ey + lk[1];
    if (o.eye === 'smile' || o.eye === 'closed') {
      const k = o.eye === 'smile' ? -1 : 1;
      eyes += P(brush([[x - 9, y + 1], [x, y + 7 * k * -1 - (k < 0 ? 0 : 0)], [x + 9, y + 1]].map((p, i) => i === 1 ? [x, y + (k < 0 ? -7 : 5)] : p), 4.6, { t0: .3, t1: .3, wob: .04 }), INK);
    } else {
      const ry = o.eye === 'wide' ? 12 : 10.5, rx = o.eye === 'wide' ? 8.5 : 7.8;
      eyes += E(x, y, rx, ry, INK) + E(x, y + ry * .35, rx * .62, ry * .45, '#5a3a30', { opacity: .55 }) +
        C(x + 2.6, y - 3.8, 2.9, '#fff') + C(x - 2.4, y + 4, 1.3, '#fff', { opacity: .7 });
      if (o.lash) eyes += P(brush([[x - sx * -9, y - 8], [x + sx * 9, y - 9], [x + sx * 14, y - 14]], 3, { t0: .1, t1: .5 }), INK);
    }
  }
  s += o.blink === false || o.eye === 'smile' || o.eye === 'closed' ? eyes : G(eyes, { class: cl('blink') });
  // はな
  s += P(brush([[-3, 12], [0, 15], [3, 12]], 3, { t0: .5, t1: .5 }), SKIN_D, { opacity: .8 });
  // くち
  const lc = o.lips || '#a54a3c';
  switch (o.mouth) {
    case 'open': s += P('M-11 26C-8 40 8 40 11 26C4 29-4 29-11 26Z', '#9c3b35') + P('M-6 35C-2 31 3 31 6 35C3 38-3 38-6 35Z', '#f08a8a'); break;
    case 'oh': s += E(0, 31, 6.5, 8, '#9c3b35') + E(0, 34, 3.6, 3, '#e98585'); break;
    case 'grin': s += P('M-15 25C-9 38 9 38 15 25C6 28-6 28-15 25Z', '#9c3b35') + P('M-12 26C-6 28 6 28 12 26L10 29C4 30-4 30-10 29Z', '#fff', { opacity: .9 }); break;
    case 'small': s += P(brush([[-6, 28], [0, 31], [6, 28]], 3.6, { t0: .4, t1: .4 }), lc); break;
    case 'flat': s += P(brush([[-8, 30], [0, 29], [8, 31]], 3.4, { t0: .4, t1: .4 }), lc); break;
    default: s += P(brush([[-11, 25], [0, 33], [11, 25]], 3.8, { t0: .35, t1: .35, wob: .05 }), lc);
  }
  return s;
}

// ------------------------------------------------------------ ひと（たろう・こども）
// o: {kim, kimD, obi, sleeve, hair:'taro'|'bowl'|'tails', hairC, la, ra (うでの あげ角), legs:'stand'|'sit'|'walk',
//     face:{...}, tilt, pat(かすり), hand:{l:svg,r:svg}(てに もつもの), back:bool}
function person(o) {
  o = Object.assign({ kim: '#4a6aa6', kimD: '#24396a', obi: '#e58a3f', hair: 'taro', hairC: '#2b201c', la: 8, ra: 8, legs: 'stand', pat: true, tilt: 0 }, o || {});
  const kim = lg(null, 0, 0, 0, 1, [[0, shade(o.kim, .1)], [.55, o.kim], [1, o.kimD]]);
  const kimS = lg(null, 0, 0, 1, 1, [[0, shade(o.kim, .18)], [1, shade(o.kimD, -.05)]]);
  const skin = rg(null, .4, .35, .75, [[0, SKIN_L], [.6, SKIN], [1, SKIN_D]]);
  const hairG = lg(null, .2, 0, .8, 1, [[0, shade(o.hairC, .22)], [.5, o.hairC], [1, shade(o.hairC, -.2)]]);
  let s = '';
  // あしもとの かげ
  if (o.legs !== 'sit') s += E(0, 4, 92, 16, soft('#3a2a40', .35));
  // あし
  if (o.legs === 'stand' || o.legs === 'walk') {
    const lx = o.legs === 'walk' ? [[-30, -6], [26, 0]] : [[-24, 0], [24, 0]];
    for (const [x, dy] of lx) {
      s += P(closed([[x - 15, -78], [x + 15, -78], [x + 13, -24], [x + 11, -8 + dy], [x - 11, -8 + dy], [x - 13, -24]]), skin);
      s += E(x + (x < 0 ? -5 : 5), -4 + dy, 22, 10, SKIN) + E(x + (x < 0 ? -6 : 6), 0 + dy, 24, 7, '#a77a4c', { opacity: .9 });
    }
  } else if (o.legs === 'ride') {
    // かめに またがる: ちかい ほうの あし だけ みえる
    s += P(closed([[-70, -100], [0, -106], [70, -100], [84, -60], [60, -40], [0, -36], [-60, -40], [-84, -60]]), kim);
    s += P(closed([[22, -60], [62, -66], [76, -30], [66, 20], [46, 22], [36, -20]]), kim);
    s += P(closed([[44, 10], [66, 8], [70, 44], [62, 62], [46, 60], [44, 40]]), skin);
    s += E(62, 64, 20, 9, SKIN, { transform: 'rotate(-12 62 64)' });
  } else if (o.legs === 'seiza') {
    // すわる: ひざの ふくらみ
    s += E(-30, -2, 30, 9, SKIN, { opacity: .9 }) + E(34, 0, 28, 8, SKIN_D, { opacity: .8 });
    s += P(closed([[-82, -102], [0, -108], [82, -102], [100, -56], [94, -16], [54, -4], [0, -10], [-54, -4], [-94, -16], [-100, -56]]), kim);
    s += P(brush([[-84, -64], [-50, -50], [-16, -44]], 22, { t0: .3, t1: .5 }), shade(o.kim, .35), { opacity: .3 }) + P(brush([[16, -46], [50, -52], [84, -62]], 20, { t0: .3, t1: .5 }), shade(o.kim, .25), { opacity: .25 });
    s += P(brush([[0, -60], [2, -34], [0, -12]], 7, { t0: .3, t1: .3 }), shade(o.kimD, -.25), { opacity: .45 });
    s += P(brush([[-90, -14], [-50, -6], [-10, -12]], 8, { t0: .3, t1: .3 }), shade(o.kimD, -.2), { opacity: .4 }) + P(brush([[10, -12], [50, -6], [90, -14]], 8, { t0: .3, t1: .3 }), shade(o.kimD, -.2), { opacity: .4 });
  }
  // うしろの そで（とおい ほう）なし。 からだ（きもの）
  const body = closed([[-40, -246], [-62, -222], [-72, -160], [-82, -84], [-74, -68], [0, -62], [74, -68], [82, -84], [72, -160], [62, -222], [40, -246], [0, -238]]);
  s += P(body, kim);
  // からだの かげ（みぎがわ）と ひかり（ひだり）
  s += P(closed([[30, -240], [62, -222], [72, -160], [82, -84], [74, -68], [40, -66], [52, -150]]), shade(o.kimD, -.1), { opacity: .35 });
  s += P(brush([[-50, -220], [-60, -160], [-66, -96]], 22, { t0: .3, t1: .5 }), shade(o.kim, .35), { opacity: .28 });
  // かすり もよう
  if (o.pat) {
    let k = '';
    for (let i = 0; i < 16; i++) {
      const x = rr(-68, 68), y = rr(-225, -80);
      if (Math.abs(x) > 50 + (y + 240) * .25) continue;
      if (y > -165 && y < -112) continue;
      k += P(brush([[x - 6, y + rr(-2, 2)], [x + 6, y + rr(-2, 2)]], 5, { t0: .45, t1: .45 }), '#e8eef7', { opacity: f(rr(.45, .8)) });
      k += P(brush([[x + rr(-1, 1), y - 6], [x + rr(-1, 1), y + 6]], 5, { t0: .45, t1: .45 }), '#e8eef7', { opacity: f(rr(.35, .7)) });
    }
    s += k;
  }
  // すそ の ふち
  s += P(brush([[-80, -78], [-30, -70], [30, -70], [80, -78]], 9, { t0: .1, t1: .1 }), shade(o.kimD, -.15), { opacity: .5 });
  // えり
  s += P(closed([[-36, -248], [-22, -250], [4, -178], [-6, -170]]), '#f2f0ea') + P(closed([[36, -248], [22, -250], [-4, -178], [6, -170]]), '#e7ecf3');
  s += P(closed([[-22, -250], [22, -250], [0, -196]]), skin);
  // おび
  s += P(closed([[-74, -162], [0, -156], [74, -162], [76, -130], [0, -124], [-76, -130]]), lg(null, 0, 0, 0, 1, [[0, shade(o.obi, .2)], [1, shade(o.obi, -.15)]]));
  s += P(brush([[-70, -146], [0, -140], [70, -146]], 3, { t0: .2, t1: .2 }), shade(o.obi, -.3), { opacity: .4 });
  // うで（そで＋て）
  const arm = (sx, lift, item) => {
    const sh = [sx * 56, -224];
    const rot = sx < 0 ? lift : -lift;
    let a = '';
    a += P(closed([[-20, -4], [18, -6], [32, 44], [30, 86], [12, 100], [-16, 100], [-32, 86], [-32, 44]]), shade(o.kimD, -.2), { opacity: .25, transform: 'translate(3 6)' });
    a += P(closed([[-19, -8], [17, -10], [30, 40], [28, 82], [12, 96], [-16, 96], [-30, 82], [-30, 40]]), kimS);
    a += P(brush([[-20, 10], [-24, 50], [-14, 84]], 10, { t0: .3, t1: .4 }), shade(o.kim, .3), { opacity: .3 });
    a += P(brush([[-22, 88], [0, 95], [22, 88]], 6, { t0: .2, t1: .2 }), shade(o.kimD, -.2), { opacity: .45 });
    a += E(0, 108, 17, 18, skin) + E(-4, 103, 6, 5, SKIN_L, { opacity: .6 });
    if (item) a += G(item, { transform: 'translate(0 108) rotate(' + (-rot) + ')' });
    return G(G(a, { transform: 'rotate(' + rot + ')' + (o.wave === sx ? '' : '') }), { transform: 'translate(' + sh[0] + ' ' + sh[1] + ')' });
  };
  const armL = arm(-1, o.la, o.hand && o.hand.l), armR = arm(1, o.ra, o.hand && o.hand.r);
  const wrap = (a, sx) => o.wave === sx ? a.replace(/^<g transform="translate\(([^)]*)\)">/, '<g transform="translate($1)"><g class="' + cl('wave') + '">') + '</g>' : a;
  // くび
  let head = '';
  head += P(closed([[-16, -256], [16, -256], [18, -236], [-18, -236]]), SKIN_D);
  // かみ（うしろ）
  if (o.hair === 'tails') {
    head += P(blob(-66, -300, 22, 34, { j: .1 }), hairG) + P(blob(66, -300, 22, 34, { j: .1 }), hairG);
  }
  head += P(blob(0, -322, 74, 70, { j: .03, n: 14 }), hairG);
  // みみ
  head += E(-63, -302, 11, 15, SKIN) + E(63, -302, 11, 15, SKIN) + E(-63, -302, 5, 8, SKIN_D, { opacity: .5 }) + E(63, -302, 5, 8, SKIN_D, { opacity: .5 });
  // かお
  head += P(closed([[-62, -312], [-58, -340], [-32, -362], [0, -366], [32, -362], [58, -340], [62, -312], [56, -276], [34, -250], [0, -242], [-34, -250], [-56, -276]]), skin);
  head += G(face(o.face), { transform: 'translate(0 -298)' });
  // まえがみ
  if (o.hair === 'taro') {
    head += P(closed([[-72, -300], [-74, -340], [-48, -380], [0, -392], [48, -380], [74, -340], [70, -300], [60, -318], [46, -334], [36, -318], [22, -340], [8, -322], [-6, -344], [-22, -324], [-36, -342], [-50, -322], [-62, -322]]), hairG);
    head += P(brush([[-40, -372], [-10, -384], [24, -378]], 10, { t0: .3, t1: .5 }), shade(o.hairC, .35), { opacity: .5 });
    // まげ
    head += P(blob(0, -398, 22, 17, { j: .06 }), hairG) + P(closed([[-10, -390], [10, -390], [9, -381], [-9, -381]]), '#f4efe6');
    head += P(brush([[0, -410], [8, -426], [4, -440]], 9, { t0: .2, t1: .6 }), hairG);
  } else if (o.hair === 'bowl' || o.hair === 'tails') {
    head += P(closed([[-72, -298], [-72, -342], [-46, -378], [0, -388], [46, -378], [72, -342], [72, -298], [62, -300], [58, -326], [40, -330], [20, -326], [0, -330], [-20, -326], [-40, -330], [-58, -326], [-62, -300]]), hairG);
    head += P(brush([[-40, -368], [-6, -380], [26, -374]], 10, { t0: .3, t1: .5 }), shade(o.hairC, .35), { opacity: .45 });
    if (o.hair === 'tails') head += E(-66, -334, 10, 8, o.ribbon || '#f06a7a') + E(66, -334, 10, 8, o.ribbon || '#f06a7a');
  }
  const headG = o.tilt ? G(head, { transform: 'rotate(' + o.tilt + ' 0 -250)' }) : head;
  // てまえ の もの（ほか）
  const bk = o.la > 100 ? wrap(armL, -1) : '', bk2 = o.ra > 100 ? wrap(armR, 1) : '';
  s = s + bk + bk2 + headG + (o.la > 100 ? '' : wrap(armL, -1)) + (o.ra > 100 ? '' : wrap(armR, 1));
  return G(G(s, { class: cl('br') }), { filter: L.url('wcs') });
}

// ------------------------------------------------------------ おとひめさま
function otohime(o) {
  o = Object.assign({ la: 10, ra: 10, face: { lash: true, lips: '#d2505a', mouth: 'small' } }, o || {});
  const kim = lg(null, 0, 0, 0, 1, [[0, '#f8b8c2'], [.5, '#f095a8'], [1, '#d66c88']]);
  const slv = lg(null, 0, 0, .6, 1, [[0, '#fbc9d0'], [1, '#e9849b']]);
  const skin = rg(null, .4, .35, .75, [[0, SKIN_L], [.6, SKIN], [1, SKIN_D]]);
  const hairG = lg(null, .3, 0, .7, 1, [[0, '#3a3040'], [.5, '#211a24'], [1, '#2c2433']]);
  const veil = lg(null, 0, 0, 1, 0, [[0, '#d9c8f4', .2], [.4, '#e8dcff', .7], [1, '#cdb8f0', .2]]);
  let s = '';
  s += E(0, 4, 150, 20, soft('#3a2a40', .3));
  // はごろも（うしろ）
  s += G(P(brush([[-150, -140], [-120, -230], [-40, -262], [40, -262], [120, -230], [160, -150], [190, -60]], 30, { t0: .15, t1: .3, wob: .25 }), veil), { class: cl('sw') });
  // うしろ かみ
  s += P(closed([[-70, -330], [-80, -260], [-86, -170], [-70, -128], [0, -140], [70, -128], [86, -170], [80, -260], [70, -330]]), hairG);
  // すそ（ひろがる）
  s += P(closed([[-44, -246], [-66, -220], [-80, -150], [-112, -40], [-150, -6], [-40, 6], [60, 6], [150, -4], [112, -40], [80, -150], [66, -220], [44, -246], [0, -238]]), kim);
  s += P(closed([[30, -240], [66, -220], [80, -150], [112, -40], [150, -4], [80, 0], [74, -150]]), '#b7506e', { opacity: .3 });
  // はな もよう
  for (let i = 0; i < 14; i++) {
    const y = rr(-210, -20), w = 60 + (y + 240) * .32, x = rr(-w, w);
    if (y > -170 && y < -118) continue;
    const r = rr(6, 11), c = i % 3 ? '#fff4e6' : '#f6d27a';
    for (let k = 0; k < 5; k++) { const a = k / 5 * 6.283; s += C(x + Math.cos(a) * r * .7, y + Math.sin(a) * r * .7, r * .55, c, { opacity: .75 }); }
    s += C(x, y, r * .35, '#e9a23f', { opacity: .9 });
  }
  // かさねえり
  s += P(closed([[-36, -248], [-20, -250], [2, -170], [-10, -160]]), '#fffaf2') + P(closed([[-28, -248], [-16, -250], [2, -180], [-6, -174]]), '#e04f5a');
  s += P(closed([[36, -248], [20, -250], [-2, -170], [10, -160]]), '#fffaf2') + P(closed([[28, -248], [16, -250], [-2, -180], [6, -174]]), '#7cc7a4');
  s += P(closed([[-20, -250], [20, -250], [0, -204]]), skin);
  // おび
  s += P(closed([[-76, -168], [0, -160], [76, -168], [80, -124], [0, -116], [-80, -124]]), lg(null, 0, 0, 0, 1, [[0, '#ffe6a2'], [.5, '#f2c25e'], [1, '#d79a3a']]));
  s += P(brush([[-74, -142], [0, -136], [74, -142]], 6, { t0: .1, t1: .1 }), '#e05a5a', { opacity: .7 });
  // そで（ながい ふりそで）
  const arm = (sx, lift, item) => {
    const rot = sx < 0 ? lift : -lift;
    let a = P(closed([[-30, -4], [26, -8], [40, 60], [46, 150], [10, 168], [-30, 156], [-38, 60]]), shade('#e07b93', -.1), { opacity: .25, transform: 'translate(4 6)' });
    a += P(closed([[-30, -4], [26, -8], [40, 60], [44, 146], [10, 164], [-30, 152], [-38, 60]]), slv);
    for (let i = 0; i < 3; i++) { const x = rr(-24, 30), y = rr(40, 140); for (let k = 0; k < 5; k++) { const t = k / 5 * 6.283; a += C(x + Math.cos(t) * 6, y + Math.sin(t) * 6, 4.6, '#fff4e6', { opacity: .7 }); } a += C(x, y, 3, '#e9a23f'); }
    a += E(0, 104, 15, 16, skin);
    if (item) a += G(item, { transform: 'translate(0 104) rotate(' + (-rot) + ')' });
    return G(G(a, { transform: 'rotate(' + rot + ')' }), { transform: 'translate(' + sx * 58 + ' -226)' });
  };
  let head = P(closed([[-15, -258], [15, -258], [17, -236], [-17, -236]]), SKIN_D);
  head += P(blob(0, -324, 76, 72, { j: .03, n: 14 }), hairG);
  head += P(closed([[-62, -312], [-58, -340], [-32, -362], [0, -366], [32, -362], [58, -340], [62, -312], [56, -276], [34, -250], [0, -242], [-34, -250], [-56, -276]]), skin);
  head += G(face(o.face), { transform: 'translate(0 -298)' });
  // まえがみ（まんなかわけ）＋ よこの かみ
  head += P(closed([[-74, -280], [-76, -340], [-48, -382], [0, -394], [48, -382], [76, -340], [74, -280], [64, -290], [60, -326], [36, -350], [6, -362], [0, -350], [-6, -362], [-36, -350], [-60, -326], [-64, -290]]), hairG);
  head += P(brush([[-66, -320], [-72, -260], [-62, -200]], 22, { t0: .2, t1: .6 }), hairG) + P(brush([[66, -320], [72, -260], [62, -200]], 22, { t0: .2, t1: .6 }), hairG);
  head += P(brush([[-44, -372], [-14, -386], [20, -382]], 10, { t0: .3, t1: .5 }), '#5a5070', { opacity: .55 });
  // まげ と かざり
  head += P(blob(0, -404, 40, 24, { j: .05 }), hairG);
  head += P(closed([[-34, -392], [-24, -422], [-12, -404], [0, -432], [12, -404], [24, -422], [34, -392]].map((p, i) => [p[0], p[1], 1])), lg(null, 0, 0, 0, 1, [[0, '#fff0b8'], [1, '#e0a93e']]));
  head += C(0, -412, 6, '#e0505a') + C(-24, -418, 3.6, '#fff') + C(24, -418, 3.6, '#fff');
  for (const sx of [-1, 1]) {
    head += P(brush([[sx * 34, -396], [sx * 70, -414]], 4, { t0: .1, t1: .1 }), '#e7b24c');
    head += C(sx * 72, -415, 6, '#f2c860') + C(sx * 74, -400, 3.6, '#f2c860', { opacity: .9 }) + C(sx * 76, -388, 3, '#f2c860', { opacity: .8 });
  }
  s += head + arm(-1, o.la, o.hand && o.hand.l) + arm(1, o.ra, o.hand && o.hand.r);
  // はごろも（まえ）
  s += G(P(brush([[-100, -170], [-60, -110], [0, -96], [60, -110], [118, -170]], 18, { t0: .3, t1: .3, wob: .25 }), veil, { opacity: .8 }), { class: cl('sw'), style: 'animation-delay:-2s' });
  return G(G(s, { class: cl('br') }), { filter: L.url('wcs') });
}

// ------------------------------------------------------------ かめ（みぎむき）
// o: {face:'smile'|'open', pad:true(ひれを うごかす), rider:svg(こうらの うえ)}
function turtle(o) {
  o = Object.assign({ pad: true }, o || {});
  const skinG = rg(null, .4, .35, .8, [[0, '#bfe0b6'], [.6, '#8fc09a'], [1, '#5f9478']]);
  const shellG = rg(null, .38, .25, .85, [[0, '#9fbf62'], [.5, '#6e9748'], [1, '#43683a']]);
  const plate = '#b7cf78';
  let s = '', far = '', near = '';
  // とおい ひれ
  far += P(closed([[96, -30], [150, -44], [222, -34], [240, -20], [190, -8], [120, 0]]), '#6f9f84', { opacity: .9 });
  far += P(blob(-150, -10, 52, 18, { rot: -22, j: .08 }), '#6f9f84');
  s += o.pad ? G(far, { class: cl('pad'), style: 'animation-delay:-1.2s' }) : far;
  // しっぽ・うしろひれ
  s += P(closed([[-160, 4], [-200, 0], [-214, 10], [-196, 18], [-160, 18]]), skinG);
  s += P(blob(-140, 22, 56, 20, { rot: 18, j: .08 }), skinG);
  // くび・あたま
  s += P(closed([[120, -36], [170, -60], [214, -64], [226, -30], [190, -6], [130, 8]]), skinG);
  let hd = P(blob(240, -66, 54, 44, { j: .04, rot: -8 }), skinG);
  hd += E(226, -92, 18, 12, '#d8eccd', { opacity: .55 });
  hd += C(212, -46, 6, '#6c9a7c', { opacity: .5 }) + C(228, -36, 4, '#6c9a7c', { opacity: .4 }) + C(196, -58, 4, '#6c9a7c', { opacity: .4 });
  hd += E(268, -52, 14, 9, soft('#ff8d96', .7));
  const fo = o.face || 'smile';
  hd += G(E(252, -78, 8.5, 10.5, INK) + C(255, -82, 3, '#fff') + C(250, -73, 1.3, '#fff', { opacity: .7 }), { class: cl('blink') });
  hd += P(brush(fo === 'sad' ? [[242, -92], [252, -99], [262, -103]] : [[242, -96], [252, -100], [262, -97]], 3.6, { t0: .4, t1: .4 }), '#3f5f48', { opacity: .6 });
  if (fo === 'sad') hd += P(brush([[264, -42], [276, -46], [288, -44]], 3.6, { t0: .3, t1: .3 }), '#4c6a50'); else
  hd += fo === 'open' ? P('M262 -44C270 -32 286 -34 290 -48C282 -44 270 -43 262 -44Z', '#9c3b35') : P(brush([[262, -46], [276, -40], [290, -50]], 3.8, { t0: .3, t1: .3 }), '#4c6a50');
  s += hd;
  // おなか（こうらの した）
  s += P(closed([[-170, 4], [-100, 20], [0, 26], [110, 18], [168, -2], [150, 12], [0, 38], [-150, 18]]), '#efdcaa');
  // こうら
  const sp = [[-178, 6], [-160, -60], [-96, -128], [0, -150], [92, -128], [150, -66], [174, 2], [120, 20], [0, 26], [-120, 20]];
  s += P(closed(sp), shellG);
  // ふちの こうら（したの へり）
  s += P(brush([[-172, -4], [-90, 14], [0, 18], [90, 12], [168, -6]], 18, { t0: .1, t1: .1, wob: .1 }), '#8aa858', { opacity: .7 });
  let pl = '';
  const plates = [[0, -100, 44, 34], [-82, -80, 38, 30], [82, -80, 38, 30], [-136, -34, 24, 24], [136, -34, 24, 24], [-44, -36, 36, 22], [44, -36, 36, 22], [0, -40, 30, 20]];
  for (const [x, y, rx, ry] of plates) pl += P(blob(x, y, rx, ry, { j: .12, n: 6 }), plate, { opacity: f(rr(.5, .7)) }) + P(blob(x - rx * .15, y - ry * .2, rx * .55, ry * .5, { j: .15, n: 6 }), '#d6e39a', { opacity: .45 });
  for (let i = -150; i <= 150; i += 34) pl += P(blob(i, 6 - Math.abs(i) * .05, 14, 7, { j: .1, n: 6 }), '#c9d98c', { opacity: .55 });
  s += pl;
  s += E(-40, -108, 70, 30, soft('#ffffe8', .55), { transform: 'rotate(-14 -40 -108)' });
  const main = s; s = '';
  // ちかい ひれ
  near += P(closed([[80, -6], [130, -10], [190, 20], [212, 46], [196, 54], [130, 34], [84, 20]]), skinG);
  near += P(brush([[110, 0], [160, 18], [196, 44]], 6, { t0: .3, t1: .4 }), '#d8eccd', { opacity: .5 });
  near += P(blob(-120, 30, 46, 16, { rot: 30, j: .08 }), skinG);
  s += o.pad ? G(near, { class: cl('pad') }) : near;
  if (o.rider) return G(main, { filter: L.url('wcs') }) + o.rider + G(s, { filter: L.url('wcs') });
  return G(main + s, { filter: L.url('wcs') });
}
// つりざお（て から みぎうえへ）
function rod(len, ang) {
  const a = (ang == null ? -55 : ang) * Math.PI / 180, x = Math.cos(a) * len, y = Math.sin(a) * len;
  return P(brush([[-Math.cos(a) * 30, -Math.sin(a) * 30], [x * .5, y * .5 + 4], [x, y]], 9, { t0: .02, t1: .8, min: .25 }), '#9a6a3a') +
    P(open([[x, y], [x + 18, y + len * .3], [x + 10, y + len * .55]]), 'none', { stroke: '#f6f0e0', 'stroke-width': 1.6, opacity: .7 });
}
// びく（かご）
function basket() {
  let s = P(blob(0, 30, 30, 34, { j: .06 }), lg(null, 0, 0, 1, 1, [[0, '#d6b072'], [1, '#9a743e']]));
  for (let i = 0; i < 4; i++) s += P(brush([[-26, 14 + i * 14], [0, 18 + i * 14], [26, 14 + i * 14]], 3, { t0: .1, t1: .1 }), '#86602f', { opacity: .6 });
  return P(brush([[-16, 0], [0, -20], [16, 0]], 4, { t0: .1, t1: .1 }), '#86602f') + s;
}

// ------------------------------------------------------------ たまてばこ（まんなか した が 0,0）
function tamatebako(o) {
  o = Object.assign({ w: 110, open: false }, o || {});
  const w = o.w, h = w * .62, d = w * .32;
  const red = lg(null, 0, 0, 0, 1, [[0, '#e95a50'], [1, '#a8282f']]);
  const side = lg(null, 0, 0, 1, 0, [[0, '#a8282f'], [1, '#7c1c27']]);
  let s = E(w * .1, 4, w * .75, w * .1, soft('#2a1a20', .4));
  // まえ
  s += P(closed([[-w / 2, -h, 1], [w / 2, -h, 1], [w / 2, 0, 1], [-w / 2, 0, 1]]), red);
  // よこ
  s += P(closed([[w / 2, -h, 1], [w / 2 + d, -h - d * .6, 1], [w / 2 + d, -d * .6, 1], [w / 2, 0, 1]]), side);
  // きんの もよう
  s += P(brush([[-w * .4, -h * .25], [-w * .2, -h * .45], [0, -h * .3], [w * .2, -h * .5], [w * .4, -h * .3]], 4, { t0: .2, t1: .2 }), '#f4cf6a', { opacity: .85 });
  s += C(-w * .3, -h * .7, 4, '#f4cf6a') + C(w * .3, -h * .72, 3.4, '#f4cf6a') + C(0, -h * .12, 3, '#f4cf6a', { opacity: .8 });
  // ふた
  let lid = P(closed([[-w / 2 - 4, -h - 6, 1], [w / 2 + 4, -h - 6, 1], [w / 2 + d + 4, -h - d * .6 - 6, 1], [w / 2 + d - 2, -h - d * .6 - 12, 1], [-w / 2 + d * .9, -h - d * .6 - 12, 1], [-w / 2 - 4, -h - 18, 1]]), '#c83a3d');
  lid += P(closed([[-w / 2 - 4, -h - 18, 1], [-w / 2 + d * .9, -h - d * .6 - 12, 1], [w / 2 + d - 2, -h - d * .6 - 12, 1], [w / 2 + 4, -h - 18, 1]]), '#f07468');
  lid += P(closed([[-w / 2 - 4, -h - 18, 1], [w / 2 + 4, -h - 18, 1], [w / 2 + 4, -h - 4, 1], [-w / 2 - 4, -h - 4, 1]]), '#d9463f');
  // ひも
  if (!o.open) {
    s += P(closed([[-6, -h], [6, -h], [6, 0], [-6, 0]]), '#8a5bb8');
    lid += P(closed([[-6, -h - 18], [6, -h - 18], [6, -h - 4], [-6, -h - 4]]), '#9a6cc8');
    lid += P(closed([[-6, -h - 18], [6, -h - 18], [6 + d * .9, -h - d * .55 - 12], [-6 + d * .9, -h - d * .55 - 12]]), '#b48ade');
    lid += P(blob(-14, -h - 26, 15, 9, { j: .1, rot: -20 }), '#a77ad6') + P(blob(16, -h - 26, 15, 9, { j: .1, rot: 20 }), '#a77ad6') + C(0, -h - 24, 7, '#8a5bb8');
    lid += P(brush([[-4, -h - 20], [-12, -h + 10], [-8, -h + 30]], 5, { t0: .1, t1: .4 }), '#8a5bb8') + P(brush([[4, -h - 20], [14, -h + 12], [12, -h + 30]], 5, { t0: .1, t1: .4 }), '#8a5bb8');
  }
  s += o.open ? G(lid, { transform: 'rotate(-28 ' + f(-w / 2) + ' ' + f(-h - 6) + ') translate(-20 -26)' }) : lid;
  return G(s, { filter: L.url('wcs') });
}

// ------------------------------------------------------------ おさかな
function tai(o) { // みぎむき、 まんなか 0,0、 ながさ ~220
  o = o || {};
  const body = lg(null, 0, 0, 0, 1, [[0, '#ff7f7a'], [.6, '#f2646c'], [1, '#ffd3c8']]);
  let s = '';
  s += P(closed([[-96, 0], [-140, -40], [-150, -30], [-128, 0], [-150, 32], [-140, 42]]), '#f0707a');
  s += P(closed([[-60, -40], [-30, -72], [10, -80], [40, -70], [20, -50]]), '#f78585', { opacity: .9 });
  s += P(closed([[-100, 0], [-70, -42], [-10, -58], [60, -44], [104, -10], [110, 6], [70, 36], [0, 46], [-70, 30]]), body);
  for (let i = 0; i < 14; i++) s += C(rr(-70, 60), rr(-36, 10), rr(4, 7), '#ffd7cf', { opacity: .4 });
  s += P(brush([[54, -34], [62, 0], [52, 30]], 5, { t0: .3, t1: .3 }), '#d94c5c', { opacity: .45 });
  s += P(closed([[10, 20], [40, 36], [10, 48]]), '#f78585', { opacity: .8 });
  s += G(C(76, -14, 9, INK) + C(79, -17, 3, '#fff'), { class: cl('blink') });
  s += E(86, 6, 9, 6, soft('#ff9aa2', .8));
  s += P(brush([[98, 6], [104, 10], [110, 6]], 3, {}), '#a33c48');
  return G(s, { filter: L.url('wcs') });
}
function hirame() { // ひらめ: よこむき ひらたい
  const body = rg(null, .45, .35, .8, [[0, '#e8d1a8'], [.7, '#c9a77a'], [1, '#a98458']]);
  let s = P(closed([[-120, 0], [-160, -34], [-150, 0], [-160, 34]]), '#c9a070');
  let fr = '';
  for (let i = 0; i < 18; i++) { const a = -2.6 + i / 17 * 5.2, x = Math.cos(a) * 112, y = Math.sin(a) * 54; if (x < -100) continue; fr += E(x * 1.04, y * 1.12, 14, 9, '#e6c89a', { opacity: .8, transform: 'rotate(' + f(a * 57.3 + 90) + ' ' + f(x * 1.04) + ' ' + f(y * 1.12) + ')' }); }
  s += fr;
  s += P(blob(0, 0, 120, 50, { j: .04, n: 14 }), '#d7b98c', { opacity: .7 }) + P(blob(0, 0, 108, 42, { j: .04, n: 14 }), body);
  for (let i = 0; i < 10; i++) s += C(rr(-80, 70), rr(-26, 26), rr(4, 9), '#8f6c45', { opacity: .3 });
  s += G(C(58, -18, 8, INK) + C(60, -20, 2.6, '#fff') + C(80, -8, 8, INK) + C(82, -10, 2.6, '#fff'), { class: cl('blink') });
  s += P(brush([[84, 14], [94, 18], [102, 12]], 3.4, {}), '#6f4d33');
  return G(s, { filter: L.url('wcs') });
}
function fishS(c, c2) { // ちいさな さかな みぎむき
  let s = P(closed([[-26, 0], [-42, -14], [-40, 14]]), c2 || shade(c, -.15));
  s += P(blob(0, 0, 32, 16, { j: .04 }), lg(null, 0, 0, 0, 1, [[0, shade(c, .25)], [1, shade(c, -.1)]]));
  s += P(brush([[-8, -12], [-4, 0], [-8, 12]], 4, {}), shade(c, .5), { opacity: .6 });
  s += C(18, -3, 4, INK) + C(19.5, -4.5, 1.4, '#fff');
  return s;
}
function jelly(c) {
  let s = P('M-34 0C-34-44 34-44 34 0C22 6 12 -2 0 4C-12 -2-22 6-34 0Z', c || '#f3c8ef', { opacity: .75 });
  s += E(-8, -22, 14, 8, '#fff', { opacity: .45 });
  for (let i = -2; i <= 2; i++) s += P(brush([[i * 12, 2], [i * 12 + rr(-6, 6), 30], [i * 12 + rr(-8, 8), 58]], 4, { t0: .1, t1: .5 }), c || '#f3c8ef', { opacity: .55 });
  s += C(-10, -12, 2.6, INK) + C(10, -12, 2.6, INK) + E(0, -6, 5, 3, '#d96d9a', { opacity: .5 });
  return s;
}

module.exports = { rod, basket, stdCss, cl, D, face, person, otohime, turtle, tamatebako, tai, hirame, fishS, jelly, SKIN, INK };

// うらしまたろう — ページ（ぶんしょう と え）
'use strict';
const L = require('./lib');
const K = require('./chars');
const S = require('./scene');
const { P, E, C, G, T, f, rr, blob, closed, brush, shade, soft, lg, rg } = L;
const cl = K.cl;

// ------------------------------------------------------------ きょうつう
const TARO = o => K.person(Object.assign({}, o));
const KID1 = o => K.person(Object.assign({ kim: '#e9b949', kimD: '#b5822a', obi: '#5c9e6a', hair: 'bowl', hairC: '#3a2a22', pat: false }, o));
const KID2 = o => K.person(Object.assign({ kim: '#d9655a', kimD: '#9c3a3a', obi: '#f2d27a', hair: 'bowl', hairC: '#2e231e', pat: false }, o));
const KID3 = o => K.person(Object.assign({ kim: '#7fb07a', kimD: '#4d7f52', obi: '#e98aa0', hair: 'tails', hairC: '#2e231e', pat: false }, o));
// うごかす ための いれこ: そと=いち、 なか=アニメ
const at = (x, y, s, inner, anim, extra) => G(G(inner, Object.assign(anim ? { class: anim } : {}, extra || {})), { transform: T(x, y, s) });
const atr = (x, y, s, r, inner, anim, extra) => G(G(inner, Object.assign(anim ? { class: anim } : {}, extra || {})), { transform: T(x, y, s, r) });
const tap = inner => G(inner, { class: 'tap' });
function bird(x, y, s) {
  return G(P(brush([[-20, 4], [-10, -4], [0, 2]], 4, { t0: .2, t1: .3 }), '#5a5a6a', { opacity: .7 }) + P(brush([[0, 2], [10, -5], [22, 2]], 4, { t0: .3, t1: .2 }), '#5a5a6a', { opacity: .7 }), { transform: T(x, y, s) });
}
function headland(x0, x1, y, h, c) {
  const pts = [[x0, y, 1], [x0 + (x1 - x0) * .15, y - h * .5], [x0 + (x1 - x0) * .4, y - h], [x0 + (x1 - x0) * .7, y - h * .85], [x1, y - h * .6], [x1 + 40, y, 1]];
  return G(P(closed(pts, .8), c) + P(closed(pts.map((p, i) => i === 0 || i === 5 ? p : [p[0] + rr(-10, 10), p[1] + h * .25])), shade(c, -.1), { opacity: .4 }), { filter: L.url('wc') });
}
// みずの なかに しずむ ところ（てまえの みず）
function waterOver(y, c, o) {
  o = o || {};
  const top = [];
  const x0 = o.x0 == null ? -40 : o.x0, x1 = o.x1 || 1640, nn = Math.max(3, Math.round((x1 - x0) / 70));
  for (let i = 0; i <= nn; i++) { const x = x0 + (x1 - x0) * i / nn; top.push([x, y + Math.sin(x / 50) * 8 + rr(-3, 3)]); }
  const d = o.d || 300;
  const g = lg(null, 0, 0, 0, 1, [[0, c, o.op || .8], [1, c, (o.op || .8) * .5]]);
  let s = P(closed([[x0, y + d]].concat(top).concat([[x1, y + d]]), .9), g);
  s += P(brush(top.map(p => [p[0], p[1] + 2]), 12, { t0: .08, t1: .08, wob: .5 }), '#ffffff', { opacity: .75 });
  for (let i = 0; i < 5; i++) { const xx = rr(x0 + 40, x1 - 80), yy = y + rr(16, d * .6); s += P(brush([[xx, yy], [xx + 40, yy - 3], [xx + 80, yy]], 4, { t0: .4, t1: .4, per: 3 }), '#ffffff', { opacity: .5 }); }
  return G(G(s, { filter: L.url('wo') }), { class: cl('wv'), style: 'animation-duration:4s' });
}
const stick = (x2, y2) => P(brush([[0, 0], [x2 * .5, y2 * .5 + 3], [x2, y2]], 7, { t0: .05, t1: .4 }), '#8a5a36');
function bowl(x, y, r, c, food) {
  return E(x, y + 2, r * 1.2, r * .3, soft('#3a2020', .4)) + P('M' + f(x - r) + ' ' + f(y - r * .5) + 'C' + f(x - r) + ' ' + f(y + r * .5) + ' ' + f(x + r) + ' ' + f(y + r * .5) + ' ' + f(x + r) + ' ' + f(y - r * .5) + 'Z', c) +
    E(x, y - r * .5, r, r * .28, food || '#fffaf0') + E(x - r * .3, y - r * .6, r * .3, r * .1, '#fff', { opacity: .7 });
}

// ------------------------------------------------------------ ひょうし（cover.js と p1）
function coverArt(prefix, o) {
  o = o || {};
  L.begin(prefix, 101); K.stdCss();
  let s = S.underwater({ st: [[0, '#c9f0ee'], [.25, '#8fd6e0'], [.6, '#3f9cc8'], [1, '#215c96']] });
  // みなもの ひかり
  s += G(P('M0 0H1600V150H0Z', lg(null, 0, 0, 0, 1, [[0, '#f4fff6', .9], [1, '#e8fbff', 0]])) +
    P(brush([[0, 70], [400, 50], [800, 80], [1200, 54], [1600, 76]], 26, { t0: .02, t1: .02, wob: .5 }), '#ffffff', { opacity: .4 }), { filter: L.url('dry') });
  s += S.rays(700, { n: 7, h: 1100 });
  // とおくの りゅうぐうじょう（ほのか）
  s += G(S.palace(800, 1180, .5), { opacity: .38 });
  s += S.seabed(1080, { st: [[0, '#9fc6c0'], [1, '#6f9aa0']] });
  s += S.motes(o.lite ? 40 : 60, { y0: 200 });
  s += S.seaweed(150, 1200, 360) + S.seaweed(1460, 1200, 300) + S.seaweed(1300, 1200, 220, { c: ['#6fae5a', '#4f9a62'] });
  s += S.coral(260, 1190, 1, '#f08a7a') + S.coral(1360, 1200, .8, '#f6a65e');
  // さかなの むれ
  let fish = '';
  const cs = ['#ffd166', '#6fc3ee', '#ff9f80', '#b3e07a'];
  for (let i = 0; i < 9; i++) fish += at(rr(980, 1300), rr(440, 640), rr(.7, 1.1), K.fishS(cs[i % 4]), cl('bob'), { style: 'animation-delay:-' + f(rr(0, 3)) + 's' });
  s += G(fish, { filter: L.url('wcs') });
  s += at(420, 880, .75, K.tai(), cl('bob'), { style: 'animation-delay:-1s' });
  // しゅやく: かめ に のる たろう
  const rider = at(-10, -70, .82, TARO({ legs: 'ride', la: 160, ra: 20, wave: -1, face: { eye: 'smile', mouth: 'open' } }));
  s += atr(780, 860, 1.15, -6, tap(K.turtle({ rider: rider })), cl('bob'));
  s += S.bubbles(1150, 640, 8, { w: 30, h: 60 }) + S.bubbles(520, 760, 6, { w: 30 });
  s += S.sparkles([[560, 420, 14], [1120, 380, 12], [900, 330, 10], [1240, 760, 12]]);
  return L.end(s, 'かめの せなかに のって うみを およぐ うらしまたろう');
}

// ------------------------------------------------------------ ページ
const list = [
  { text: 'うらしまたろう', svg: p => coverArt(p) },

  { text: 'むかしむかし、うみの そばの むらに\nうらしまたろうという\nやさしい わかものが いました。',
    svg: p => {
      L.begin(p, 2); K.stdCss();
      let s = S.sky([[0, '#8fc3e8'], [.55, '#f4d6c2'], [1, '#ffe6c2']], { h: 540, blots: ['#fbe0c8', '#b9d6ee', '#f7c9b8'] });
      s += S.sun(330, 470, 58, '#fff0c2', '#ffe2a8');
      s += S.cloud(1150, 170, 380, { top: '#fff7ee', bot: '#e8c4c6' }) + S.cloud(560, 120, 240, { top: '#fff7ee', bot: '#ecc9c4' });
      s += bird(1000, 300, 1) + bird(1060, 270, .8) + bird(940, 330, .7);
      s += headland(1180, 1600, 506, 90, '#a7b4d2');
      s += S.sea(500, 760, { glint: [330], st: [[0, '#f3d8c6'], [.12, '#a9cde0'], [.6, '#5fa2cc'], [1, '#6cc0c6']], ext: 260 });
      s += S.beach(770, { slope: .1 });
      s += S.pine(90, 920, .95, { lean: 1 });
      s += S.hut(300, 860, .62) + S.hut(560, 820, .44, { roof: '#d2ab66' });
      s += S.boat(470, 1060, .75, { r: -2 });
      s += S.pine(1540, 900, .75, { lean: -1 });
      // たろう
      s += at(1060, 1140, 1.4, tap(TARO({ ra: -28, la: 12, hand: { r: K.rod(300, -62), l: K.basket() }, face: { mouth: 'smile' } })));
      s += S.grass(80, 1200, 14, { w: 90 }) + S.grass(1500, 1200, 12, { w: 90 });
      return L.end(s, 'あさの うみべの むらと つりざおを もった うらしまたろう');
    } },

  { text: 'ある ひ、はまべで こどもたちが\nいっぴきの かめを つついて いました。\n「かめさんが かわいそう…」',
    svg: p => {
      L.begin(p, 3); K.stdCss();
      let s = S.sky([[0, '#7cbce6'], [.6, '#bfe2f2'], [1, '#e9f6f4']], { h: 560, blots: ['#d6ecf6', '#9ccbea', '#ffffff'] });
      s += S.cloud(330, 160, 320) + S.cloud(1250, 230, 260);
      s += headland(-40, 420, 530, 70, '#a9bed6');
      s += S.sea(520, 740, { ext: 260 });
      s += S.beach(750, { slope: -.03 });
      s += S.pine(1500, 860, .8, { lean: -1 });
      // たろう（とおくから しんぱい）
      s += at(220, 1010, 1, tap(TARO({ legs: 'walk', la: 40, ra: -10, face: { brow: 'worry', mouth: 'oh' } })));
      // こども と かめ
      s += at(960, 860, .6, tap(KID3({ la: -30, ra: -30, face: { mouth: 'small', brow: 'worry' } })));
      s += at(820, 990, .95, tap(K.turtle({ face: 'sad', pad: false })));
      s += at(540, 1060, .74, tap(KID1({ ra: 60, la: 20, hand: { r: stick(140, 0) }, face: { mouth: 'grin' } })));
      s += at(1150, 1090, .76, tap(KID2({ la: 66, ra: 10, hand: { l: stick(-100, -50) }, face: { mouth: 'grin' } })));
      s += S.grass(80, 1200, 10, { w: 80 }) + S.grass(1520, 1200, 12, { w: 80 });
      return L.end(s, 'はまべで こどもたちが かめを つついている');
    } },

  { text: '「かめさんを はなして あげようね」\nたろうが やさしく いうと、\nこどもたちは「ごめんね」。\nかめは うみへ かえって いきました。',
    svg: p => {
      L.begin(p, 4); K.stdCss();
      let s = S.sky([[0, '#86c4ea'], [.6, '#c6e6f2'], [1, '#f1f7ee']], { h: 560, blots: ['#d6ecf6', '#a6d0ec', '#fff6e8'] });
      s += S.cloud(1100, 150, 360) + S.cloud(420, 220, 220);
      s += S.sea(500, 700, { ext: 400, glint: [1100], glintC: '#ffffff' });
      s += S.beach(780, { slope: .16 });
      s += S.pine(80, 860, .8, { lean: 1 });
      // かめ: うみへ
      s += at(1300, 890, .7, tap(K.turtle({ face: 'smile' })));
      s += G(P(brush([[1150, 884], [1290, 896], [1440, 880]], 14, { t0: .2, t1: .2, wob: .5 }), '#ffffff', { opacity: .8 }), { filter: L.url('wo'), class: cl('wv') });
      s += S.bubbles(1400, 830, 4, { w: 30, h: 30, r: 10 });
      // こどもたち（てを ふる）
      s += at(210, 960, .56, tap(KID3({ la: 140, ra: -10, wave: -1, face: { eye: 'smile', mouth: 'open' } })));
      s += at(330, 1020, .6, tap(KID1({ la: 10, ra: 140, wave: 1, face: { mouth: 'small', eye: 'smile' } })));
      s += at(480, 1060, .62, tap(KID2({ la: 140, ra: 20, wave: -1, face: { mouth: 'open' } })));
      // たろう
      s += at(820, 1110, 1.2, tap(TARO({ ra: 78, la: 10, face: { mouth: 'smile', look: [3, 0] } })));
      s += S.sparkles([[1180, 700, 12], [1420, 720, 10]]);
      s += S.grass(1560, 1200, 10, { w: 60 });
      return L.end(s, 'たろうが こどもたちに やさしく いい、かめが うみへ かえっていく');
    } },

  { text: 'つぎの ひ、うみから あの かめが\nかおを だしました。\n「たすけて くれて ありがとう。\nりゅうぐうじょうへ ごあんない します」',
    svg: p => {
      L.begin(p, 5); K.stdCss();
      let s = S.sky([[0, '#6fb5e6'], [.6, '#b7def4'], [1, '#e4f4f6']], { h: 480, blots: ['#d6ecf6', '#8fc6ea', '#ffffff'] });
      s += S.cloud(380, 140, 420) + S.cloud(1300, 110, 260);
      s += S.sea(440, 860, { ext: 400, st: [[0, '#a8d6ea'], [.4, '#5aa6d0'], [1, '#4fb0c4']], n: 90 });
      s += S.beach(930, { slope: -.12 });
      // かめ（なみの あいだから）
      s += at(1080, 760, 1.05, tap(K.turtle({ face: 'open' })));
      s += waterOver(746, '#4fa8c8', { x0: 760, op: .72, d: 220 });
      s += S.sparkles([[1340, 560, 16], [1420, 640, 10], [1260, 500, 10]]);
      // たろう
      s += at(420, 1160, 1.3, tap(TARO({ la: 20, ra: 50, hand: { l: K.basket() }, face: { eye: 'wide', mouth: 'open', brow: 'up' } })));
      s += S.grass(60, 1200, 12, { w: 70 });
      return L.end(s, 'なみの あいだから かめが かおを だして はなしかける');
    } },

  { text: 'たろうは かめの せなかに のって、\nうみの なかへ すいすい すい。\nおさかなたちも いっしょに およぎます。',
    svg: p => {
      L.begin(p, 6); K.stdCss();
      let s = S.underwater({ st: [[0, '#d2f4ef'], [.2, '#8fd8e2'], [.6, '#3f9fca'], [1, '#2a6aa6']] });
      s += G(P('M0 0H1600V130H0Z', lg(null, 0, 0, 0, 1, [[0, '#ffffff', .85], [1, '#e8fbff', 0]])) +
        P(brush([[0, 60], [500, 40], [1000, 70], [1600, 46]], 24, { t0: .02, t1: .02, wob: .5 }), '#ffffff', { opacity: .5 }), { filter: L.url('dry') });
      s += S.rays(500, { n: 7, h: 1200 });
      s += S.motes(60);
      s += S.seabed(1110, { st: [[0, '#a9cfc4'], [1, '#7fa8a8']] });
      s += S.rock(1500, 1170, 260, 120, '#4f7a8f') + S.rock(140, 1180, 200, 90, '#5a7f96');
      s += S.seaweed(1380, 1200, 360) + S.seaweed(1240, 1200, 240, { c: ['#7cbf6a', '#5aa86a'] }) + S.seaweed(80, 1200, 340) + S.coral(330, 1200, 1, '#f39a86') + S.coral(1100, 1200, .7, '#f6b05e');
      // さかな
      let fish = '';
      const cs = ['#ffd166', '#6fc3ee', '#ff9f80', '#b3e07a', '#f6a6c8'];
      for (let i = 0; i < 12; i++) fish += at(rr(1060, 1460), rr(320, 620), rr(.7, 1.1), K.fishS(cs[i % 5]), cl('bob'), { style: 'animation-delay:-' + f(rr(0, 3)) + 's' });
      for (let i = 0; i < 6; i++) fish += at(rr(180, 520), rr(300, 520), rr(.6, .9), K.fishS(cs[(i + 2) % 5]), cl('bob'), { style: 'animation-delay:-' + f(rr(0, 3)) + 's' });
      s += G(fish, {});
      s += at(1180, 900, .8, K.tai(), cl('bob'));
      const rider = at(-10, -70, .82, TARO({ legs: 'ride', la: 160, ra: 30, wave: -1, face: { eye: 'smile', mouth: 'open' } }));
      s += atr(720, 700, 1.5, 8, tap(K.turtle({ rider: rider })), cl('bob'));
      s += S.bubbles(560, 620, 10, { w: 40, h: 80 });
      return L.end(s, 'かめの せなかに のって うみの なかを およぐ たろうと さかなたち');
    } },

  { text: 'うみの そこに、きらきら ひかる\nりゅうぐうじょうが みえて きました。\n「わあ、きれい！」',
    svg: p => {
      L.begin(p, 7); K.stdCss();
      let s = S.underwater({ st: [[0, '#6fc2da'], [.4, '#2f82b8'], [.8, '#1f5690'], [1, '#2a4f84']], blots: ['#3f8fc0', '#1f4f88', '#5aa8c8'] });
      s += S.rays(900, { n: 5, h: 900 });
      s += S.motes(70, { c: '#fff6d8' });
      s += E(1000, 640, 700, 420, soft('#ffe9a8', .45));
      s += S.seabed(900, { st: [[0, '#b9d2c8'], [1, '#7fa0a8']] });
      s += S.palace(1000, 980, .95) + S.coral(560, 990, .8, '#f39a86') + S.coral(1450, 990, .7, '#f6b05e') + S.seaweed(640, 990, 180) + S.seaweed(1370, 990, 200) + S.rock(470, 1000, 110, 50, '#6a86a0') + S.rock(1530, 1000, 120, 50, '#6a86a0');
      s += S.lantern(560, 880, 18) + S.lantern(1440, 880, 18);
      s += S.sparkles([[1000, 280, 20], [720, 480, 12], [1280, 470, 12], [860, 640, 10], [1150, 610, 10], [1420, 380, 10], [560, 640, 8]]);
      s += at(1360, 240, .9, K.jelly('#f3c8ef'), cl('bob')) + at(1500, 330, .6, K.jelly('#d7c8f6'), cl('bob'), { style: 'animation-delay:-1.5s' });
      s += S.coral(120, 1200, 1.2, '#f58c7a') + S.coral(1520, 1200, 1.1, '#f6b05e') + S.seaweed(1420, 1200, 300) + S.seaweed(260, 1200, 260) + S.rock(1600, 1190, 220, 90, '#3f5f80');
      const rider = at(-10, -70, .82, TARO({ legs: 'ride', la: 10, ra: 70, face: { mouth: 'open', eye: 'wide', brow: 'up' } }));
      s += atr(330, 520, 1.05, -4, tap(K.turtle({ rider: rider })), cl('bob'));
      s += S.bubbles(560, 360, 6, { w: 30, h: 60 });
      return L.end(s, 'うみの そこに ひかる りゅうぐうじょう', { vig: '#10284a', vigA: .35 });
    } },

  { text: 'おとひめさまが にっこり でむかえて くれました。\n「かめを たすけて くれて ありがとう」',
    svg: p => {
      L.begin(p, 8); K.stdCss();
      let s = S.underwater({ st: [[0, '#9fdcea'], [.5, '#5aa8d4'], [1, '#3f84bc']] });
      s += S.rays(800, { n: 5, h: 900 });
      s += E(800, 420, 760, 420, soft('#fff0b8', .5));
      s += G(S.palace(800, 820, 1.05), { opacity: .92 });
      s += S.motes(50, { c: '#fff6d8' });
      // ゆか（さんごいろの いしだたみ）
      let fl = P('M-20 800C400 790 1200 790 1620 800V1220H-20Z', lg(null, 0, 0, 0, 1, [[0, '#f8e2d6'], [1, '#e2bca8']]));
      for (let i = -6; i <= 6; i++) fl += P(brush([[800 + i * 70, 806], [800 + i * 230, 1210]], 4, { t0: .05, t1: .05 }), '#c99a88', { opacity: .35 });
      for (const y of [860, 940, 1050]) fl += P(brush([[-20, y], [1620, y]], 3, { t0: .02, t1: .02 }), '#c99a88', { opacity: .3 });
      s += G(fl, { filter: L.url('wc') });
      s += S.coral(90, 1000, .9, '#f58c7a') + S.seaweed(60, 1010, 260) + S.coral(1530, 1000, .8, '#f6b05e') + S.seaweed(1560, 1010, 240);
      s += S.lantern(170, 520, 24) + S.lantern(1430, 520, 24);
      s += at(1400, 640, .75, G(K.tai(), { transform: 'scale(-1 1)' }), cl('bob')) + at(220, 700, .6, K.tai(), cl('bob'), { style: 'animation-delay:-1.2s' });
      s += at(280, 1150, .74, tap(K.turtle({ face: 'smile', pad: false })));
      s += at(620, 1150, 1.25, tap(TARO({ la: -24, ra: -24, tilt: 5, face: { eye: 'smile', mouth: 'smile' } })));
      s += at(1060, 1150, 1.4, tap(K.otohime({ la: 44, ra: 44 })));
      s += S.sparkles([[1060, 470, 14], [860, 560, 10], [1260, 560, 10], [1300, 380, 8]]);
      s += S.bubbles(1300, 800, 5) + S.bubbles(420, 760, 4);
      return L.end(s, 'りゅうぐうじょうで おとひめさまが たろうを でむかえる');
    } },

  { text: 'ごちそうを たべたり、\nたいや ひらめの おどりを みたり。\nたのしくて じかんを わすれて しまいました。',
    svg: p => {
      L.begin(p, 9); K.stdCss();
      // おへや
      let s = P('M0 0H1600V1200H0Z', lg(null, 0, 0, 0, 1, [[0, '#f6dcae'], [.7, '#f2cf96'], [1, '#e9bd80']]));
      let w = '';
      for (let i = 0; i < 8; i++) w += P(blob(rr(0, 1600), rr(0, 800), rr(160, 300), rr(80, 160), { j: .3 }), L.pick(['#fbe8c4', '#e9b878', '#f8d9a0']), { opacity: .35 });
      // まるい まど（うみが みえる）
      for (const x of [400, 1200]) {
        w += C(x, 330, 150, '#c8903e') + C(x, 330, 132, rg(null, .5, .4, .7, [[0, '#a9e4ee'], [1, '#2f7fb4']]));
      }
      // きんの びょうぶ（なみの え）
      let by = '';
      for (let i = 0; i < 6; i++) { const x = 520 + i * 100; by += P(closed([[x, 470, 1], [x + 100, 470, 1], [x + 100, 790, 1], [x, 790, 1]]), i % 2 ? '#f2cf78' : '#f6da8c'); by += P(brush([[x + 4, 470], [x + 4, 790]], 3, { t0: .02, t1: .02 }), '#c99a3e', { opacity: .7 }); }
      for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const cx = 560 + i * 100 + (r % 2) * 50, cy = 640 + r * 50; by += P('M' + (cx - 46) + ' ' + cy + 'A46 46 0 0 1 ' + (cx + 46) + ' ' + cy, 'none', { stroke: '#5aa8c8', 'stroke-width': 8, opacity: .55 }) + P('M' + (cx - 28) + ' ' + cy + 'A28 28 0 0 1 ' + (cx + 28) + ' ' + cy, 'none', { stroke: '#5aa8c8', 'stroke-width': 6, opacity: .45 }); }
      w += by;
      s += G(w, { filter: L.url('wc') });
      for (const x of [400, 1200]) s += at(x - 40, 300, .7, K.fishS('#ffd166'), cl('dr')) + at(x + 50, 380, .5, K.fishS('#6fe3c3'), cl('dr'), { style: 'animation-delay:-5s' });
      // はしら
      let pl = '';
      for (const x of [60, 800, 1540]) pl += P(closed([[x - 34, 0, 1], [x + 34, 0, 1], [x + 34, 800, 1], [x - 34, 800, 1]]), lg(null, 0, 0, 1, 0, [[0, '#f0735a'], [.5, '#d9473f'], [1, '#a8303a']]));
      pl += P('M0 0H1600V60H0Z', '#c83a3d') + P(brush([[0, 64], [800, 70], [1600, 64]], 10, { t0: .01, t1: .01 }), '#f4cf6a');
      s += G(pl, { filter: L.url('wc') });
      // まく（むらさきの たれまく）
      let cu = '';
      for (let i = 0; i < 7; i++) { const x0 = i * 240 - 40; cu += P('M' + x0 + ' 50C' + (x0 + 60) + ' 200 ' + (x0 + 180) + ' 200 ' + (x0 + 240) + ' 50Z', lg(null, 0, 0, 0, 1, [[0, '#8a5bb8'], [1, '#b48ade']])) + P(brush([[x0, 54], [x0 + 120, 172], [x0 + 240, 54]], 8, { t0: .05, t1: .05 }), '#f4cf6a', { opacity: .9 }) + C(x0 + 240, 56, 14, '#f4cf6a'); }
      s += G(cu, { filter: L.url('wc') });
      s += S.lantern(260, 260, 30) + S.lantern(1340, 260, 30) + S.lantern(800, 250, 24);
      // たたみ
      s += G(P('M-20 790H1620V1220H-20Z', lg(null, 0, 0, 0, 1, [[0, '#dcd39a'], [1, '#c2b77a']])) + P(brush([[-20, 792], [1620, 792]], 14, { t0: .01, t1: .01 }), '#8a7a4a', { opacity: .5 }) +
        P(brush([[-20, 1010], [1620, 1000]], 6, { t0: .01, t1: .01 }), '#8a7a4a', { opacity: .3 }) + P(brush([[-20, 880], [1620, 876]], 10, { t0: .01, t1: .01 }), '#5f6a3a', { opacity: .35 }) + P(brush([[300, 800], [160, 1210]], 6, { t0: .01, t1: .01 }), '#8a7a4a', { opacity: .3 }) + P(brush([[1300, 800], [1440, 1210]], 6, { t0: .01, t1: .01 }), '#8a7a4a', { opacity: .3 }), { filter: L.url('wc') });
      // おどり
      s += atr(780, 560, 1.15, -12, tap(K.tai()), cl('sh'));
      s += atr(1070, 720, 1.05, 10, tap(K.hirame()), cl('sh'), { style: 'animation-delay:-1.5s' });
      s += at(620, 700, .8, K.fishS('#f6a6c8'), cl('bob')) + at(1250, 520, .8, K.fishS('#b3e07a'), cl('bob'), { style: 'animation-delay:-2s' });
      s += S.sparkles([[700, 470, 14], [960, 520, 12], [1180, 600, 10], [900, 760, 10], [1300, 760, 12]]);
      // たろう と ごちそう
      s += at(300, 1120, 1.2, tap(TARO({ legs: 'seiza', la: -20, ra: -14, face: { eye: 'smile', mouth: 'open' } })));
      let tb = E(560, 1120, 170, 22, soft('#3a2020', .4)) + P(closed([[400, 1020, 1], [720, 1020, 1], [740, 1060, 1], [380, 1060, 1]]), '#c83a3d') + P(closed([[392, 1060, 1], [728, 1060, 1], [710, 1110, 1], [410, 1110, 1]]), '#8f2a30');
      tb += P(closed([[420, 990, 1], [700, 990, 1], [720, 1020, 1], [400, 1020, 1]]), '#e05a52');
      tb += bowl(470, 1000, 32, '#c83a3d') + bowl(650, 1002, 28, '#2a2a3a', '#ffcf9a');
      tb += E(560, 1006, 56, 14, '#f3f0e6') + G(K.fishS('#ff8a80'), { transform: T(560, 996, .9) });
      tb += C(600, 1010, 8, '#f6d45a') + C(616, 1004, 8, '#f08ab0') + C(520, 1010, 8, '#9fd67a');
      s += G(G(tb, { filter: L.url('wcs') }), { transform: 'translate(-30 -90) scale(1.12)' });
      s += at(1390, 1130, 1.15, tap(K.otohime({ la: -22, ra: -22, face: { lash: true, lips: '#d2505a', mouth: 'smile', eye: 'smile' } })));
      return L.end(s, 'ごちそうを たべ たいや ひらめの おどりを みる たろう');
    } },

  { text: 'やがて たろうは むらが こいしく なりました。\n「おみやげに たまてばこを どうぞ。\nでも、けっして あけては いけませんよ」',
    svg: p => {
      L.begin(p, 10); K.stdCss();
      let s = S.underwater({ st: [[0, '#b9c8ec'], [.5, '#7f9ad0'], [1, '#5a6fae']], blots: ['#c8b8e8', '#8fa6d8', '#a7c0e6'] });
      s += S.rays(700, { n: 4, h: 900 });
      s += G(S.palace(800, 920, 1.05), { opacity: .85 });
      s += S.motes(50, { c: '#fff6e8' });
      let fl = P('M-20 900C400 884 1200 884 1620 900V1220H-20Z', lg(null, 0, 0, 0, 1, [[0, '#efd8e0'], [1, '#c8aec4']]));
      for (let i = -6; i <= 6; i++) fl += P(brush([[800 + i * 70, 904], [800 + i * 200, 1210]], 4, { t0: .05, t1: .05 }), '#a88aa8', { opacity: .3 });
      s += G(fl, { filter: L.url('wc') }) + S.seaweed(60, 940, 240, { c: ['#5a8a8a', '#6a9aa0'] }) + S.coral(1540, 940, .8, '#e88aa8');
      s += at(1330, 1130, .66, tap(K.turtle({ face: 'smile' })));
      s += at(520, 1120, 1.08, tap(TARO({ ra: 62, la: 10, face: { mouth: 'small', look: [3, 0] } })));
      s += at(910, 1110, 1.1, tap(K.otohime({ la: 62, ra: 10, face: { lash: true, lips: '#d2505a', mouth: 'small', look: [-3, 0] } })));
      s += at(703, 906, .85, tap(K.tamatebako()));
      s += S.sparkles([[700, 760, 16], [620, 820, 8], [790, 800, 10]], { glow: '#ffe9f2' });
      s += S.bubbles(200, 900, 5) + S.bubbles(1460, 820, 4);
      return L.end(s, 'おとひめさまが たろうに たまてばこを わたす', { vig: '#2a2a5a' });
    } },

  { text: 'かめに おくって もらって はまに もどると…\nむらの ようすが すっかり かわって いました。\n「あれれ？ しってる ひとが いないよ」',
    svg: p => {
      L.begin(p, 11); K.stdCss();
      let s = S.sky([[0, '#e9b98c'], [.55, '#ffd9a8'], [1, '#fff0cc']], { h: 540, blots: ['#ffe3b8', '#f2b890', '#fff4dc'] });
      s += S.sun(1260, 360, 54, '#fff2c8', '#ffd59a');
      s += S.cloud(420, 160, 360, { top: '#fff2dc', bot: '#e8a88e' }) + S.cloud(1000, 120, 220, { top: '#fff2dc', bot: '#e8a88e' });
      s += S.sea(500, 760, { glint: [1260], st: [[0, '#f6d4ae'], [.15, '#b8c6d0'], [.6, '#6f9ec0'], [1, '#7fbcc0']], ext: 260 });
      s += at(1380, 600, .3, K.turtle({ face: 'smile' }), cl('bob'));
      s += waterOver(606, '#7fa8c0', { x0: 1280, x1: 1480, d: 40, op: .75 });
      s += S.beach(770, { slope: .1, sand: [[0, '#f2d6a8'], [1, '#dcae78']] });
      // かわった むら
      s += S.pine(70, 940, 1.1, { lean: 1 }) + S.pine(560, 820, .7, { lean: -1 });
      s += S.house2(740, 800, .3, { roof: '#6a6a80' }) + S.house2(520, 830, .44, { roof: '#7a6a7a' }) + S.house2(250, 890, .64);
      s += at(1110, 820, .3, K.person({ kim: '#8a7a6a', kimD: '#5a4a3a', obi: '#c9b48a', hair: 'bowl', pat: false, face: { mouth: 'small' } }));
      s += at(1190, 830, .28, K.person({ kim: '#7a8aa0', kimD: '#4a5a70', obi: '#e0c070', hair: 'tails', pat: false, face: { mouth: 'small' } }));
      s += S.boat(1300, 960, .5, { r: 3 });
      // たろう
      s += at(840, 1130, 1.15, tap(TARO({ la: -26, ra: -26, tilt: -8, face: { brow: 'worry', mouth: 'oh', look: [-3, 0] } })));
      s += at(834, 992, .9, tap(K.tamatebako()));
      s += S.grass(1520, 1200, 12, { w: 80, c: ['#9a9a4f', '#b8a85a', '#7f7f45'] });
      return L.end(s, 'はまに もどると むらの ようすが かわっていて ふしぎそうな たろう', { vig: '#8a4a2a' });
    } },

  { text: 'たろうが そっと はこを あけると、\nしろい けむりが もくもく もくもく。\nけむりは きらきら ひかって、\nそらへ きえて いきました。',
    svg: p => {
      L.begin(p, 12); K.stdCss();
      let s = S.sky([[0, '#b28ac0'], [.45, '#f3a6a0'], [.8, '#ffc98e'], [1, '#ffe2b0']], { h: 560, blots: ['#f6b7b0', '#c89ac8', '#ffd6a8'] });
      s += S.sun(1200, 500, 70, '#ffe6b0', '#ffb98a');
      s += S.sea(520, 790, { glint: [1200], glintC: '#ffe2b8', st: [[0, '#f6c6a8'], [.2, '#c896b4'], [.7, '#7a7ab4'], [1, '#9a8ab8']], lt: '#ffe8d8', dk: '#5a5a9a', ext: 260 });
      s += S.beach(800, { slope: .04, sand: [[0, '#f0c8a8'], [1, '#d6a088']], wet: '#b8909a' });
      // けむり（ふわふわ と ひろがる ふしぎな くも）
      let sm = '';
      const pc = ['#ffffff', '#fbefff', '#efe6ff', '#fff4e6', '#ffe8f0'];
      for (let i = 0; i < 9; i++) { const t = i / 8; sm += P(blob(900 + Math.sin(t * 5) * 30 * t, 1000 - t * 420, 40 + t * 90, 34 + t * 70, { j: .15 }), L.pick(pc), { opacity: f(.75 - t * .2) }); }
      for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; sm += P(blob(900 + Math.cos(a) * rr(150, 320), 420 + Math.sin(a) * rr(100, 190), rr(90, 150), rr(70, 110), { j: .15 }), L.pick(pc), { opacity: f(rr(.6, .85)) }); }
      sm += E(900, 420, 300, 200, '#fffaff', { opacity: .45 });
      sm += P(brush([[640, 520], [760, 300], [1000, 240], [1160, 360], [1060, 520], [880, 500], [840, 400], [940, 360]], 22, { t0: .1, t1: .5, wob: .3 }), '#ffe6a8', { opacity: .55 });
      s += E(900, 420, 520, 380, soft('#fff2d8', .6));
      let mem = G(K.turtle({ face: 'smile', pad: false }), { transform: T(760, 470, .42), opacity: .5 }) + G(K.tai(), { transform: T(1080, 400, .5), opacity: .5 }) + G(K.fishS('#f6a6c8'), { transform: T(950, 300, 1.4), opacity: .55 });
      s += G(G(sm, { filter: L.url('wo') }) + mem, { class: cl('up') });
      L.css('@keyframes ' + cl('up') + '{0%{transform:translateY(240px) scale(.3);opacity:0}35%{opacity:1}100%{transform:translateY(0) scale(1);opacity:1}}.' + cl('up') + '{animation:' + cl('up') + ' 3.2s ease-out both;transform-box:fill-box;transform-origin:50% 100%}');
      s += S.sparkles([[700, 400, 18], [1000, 260, 16], [860, 180, 12], [1120, 520, 14], [760, 640, 12], [960, 720, 10], [620, 560, 10], [1180, 340, 10]]);
      // たろう
      s += at(560, 1110, 1.15, tap(TARO({ legs: 'seiza', la: 70, ra: 40, face: { eye: 'wide', mouth: 'oh', brow: 'up' } })));
      s += at(900, 1110, 1.1, tap(K.tamatebako({ open: true })));
      return L.end(s, 'たまてばこを あけると きらきら ひかる しろい けむりが でてくる', { vig: '#5a2a4a' });
    } },

  { text: 'おつきさまの でた うみに、あの かめが きました。\n「たろうさん、また あおうね」\n「うん、ずっと ともだちだよ」\nおしまい。',
    svg: p => {
      L.begin(p, 13); K.stdCss();
      let s = S.sky([[0, '#3a4a86'], [.45, '#8a7ab4'], [.8, '#f2a8a0'], [1, '#ffd6a8']], { h: 560, blots: ['#6a6aa8', '#b08ac0', '#f6b8a8'] });
      // ほし
      s += S.sparkles([[200, 120, 8], [420, 80, 6], [640, 160, 7], [900, 70, 6], [1380, 110, 8], [1520, 220, 6], [300, 260, 5], [1100, 200, 5]], { glow: '#e8e8ff' });
      s += S.sun(1180, 330, 46, '#fff6dc', '#ffe6c0');
      s += S.sea(520, 780, { glint: [1180], glintC: '#fff6dc', st: [[0, '#f4c0a8'], [.2, '#9a8ab8'], [.7, '#4f5a96'], [1, '#6a78a8']], lt: '#ffe8e0', dk: '#3a3a7a', ext: 260 });
      s += S.beach(800, { slope: .06, sand: [[0, '#d8b8b0'], [1, '#b8909a']], wet: '#9a8aa0', blots: ['#e6c8c0', '#a8889a'] });
      s += S.pine(80, 900, 1, { lean: 1, leaf: '#2f4a5a', leaf2: '#4a6a7a', trunk: '#4a3a4a' });
      // かめ（ひだりむき）
      s += at(1100, 900, .8, tap(G(K.turtle({ face: 'smile' }), { transform: 'scale(-1 1)' })));
      s += waterOver(902, '#7a7ab0', { x0: 900, d: 80, op: .45 });
      // たろう
      s += at(620, 1110, 1.15, tap(TARO({ legs: 'seiza', la: 10, ra: 140, wave: 1, face: { eye: 'smile', mouth: 'open' } })));
      s += S.grass(1540, 1200, 10, { w: 60, c: ['#5a6a7a', '#6a7a8a', '#4a5a6a'] });
      return L.end(s, 'ゆうやけの うみべで かめと たろうが なかよく ならぶ', { vig: '#2a2a5a', vigA: .32 });
    } },
];

module.exports = { list, cover: p => coverArt(p, { lite: true }) };

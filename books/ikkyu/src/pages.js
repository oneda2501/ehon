// 一休さん — 13ページの 場面・文章・うごき
'use strict';
const B = require('../../../tools/paint/base'), L = require('../../../tools/paint/land'), F = require('../../../tools/paint/folk'), C = require('../../../tools/paint/cast'), W = require('../../../tools/paint/town'), A = require('./art');
const { P, LN, ell, box, taper, soft, op, bl, at, pv, rg, lg, solid, ground, clip, S, T, e, rng } = B;
const { ikkyu, ikkyuT, naka, osho, tono, kerai } = A, { land, clouds, corners, tree, both, held } = C, { sparkles } = T;
// おてらの へや
const tatami = { floor: ['#8f8a54', '#bcb474', '#a49c5c'], tatami: true };
const zashiki = (seed, o = {}) => L.room({ wall: ['#a88860', '#e8d0a0', '#ceb07c'], ...tatami, wood: '#6a4a38', seed, ...o });
// おしろの ひろま（きんの ふすま）
function hiroma(seed, o = {}) {
  let g = L.room({ wall: ['#8a5a34', '#d8a858', '#c08c44'], floor: ['#8a8a50', '#c4bc78', '#a8a060'], tatami: true, wood: '#4a2c28', seed, posts: [60, 1490], fy: 760, glow: [800, 640, 560] });
  for (let i = 0; i < 4; i++) { const x = 122 + i * 342; g += solid(box(x, 150, 326, 596), '#ecca74', { s: 14, lo: '#a87c34', hi: '#fff4c0', in: Array.from({ length: 40 }, (_, j) => { const R = rng(j + i * 50 + 3); return P(box(x + R() * 326, 150 + R() * 596, R.in(20, 70), R.in(20, 70)), R.pick(['#f8e4a4', '#dcb45c', '#e8cc80']), op(0.35)); }).join('') + (o.plain ? '' : solid(taper([[x + (i % 2 ? 300 : 20), 740], [x + 150, 560], [x + (i % 2 ? 60 : 270), 380]], 34, { a: 1, b: 0.4 }), '#6a4a38', { s: 9 }) + T.foliage([[x + (i % 2 ? 60 : 270), 360, 56], [x + 150, 330, 60], [x + (i % 2 ? 230 : 90), 450, 48]], T.LEAF.pine, i + 4, { size: 9 })) }) + LN(box(x, 150, 326, 596), '#4a2c28', 11) + solid(ell(x + (i % 2 ? 26 : 300), 470, 13), '#5a3a30', { s: 5 }); }
  return g + L.gloom(800, 720, '#2a1010', 0.42);
}
const byobuTora = (x, y, w, h, flip) => W.byobu(x, y, w, h, A.toraE(w, h, flip), { k: 4 });

module.exports = { title: 'いっきゅうさん', grain: 0.16, pages: [
  { label: 'とんちを ひらめく いっきゅうさん', text: 'いっきゅうさん', draw() { // 1
    let g = land('autumn', 3, { ridge: 'twin', sun: [1290, 180, 54] }) + W.tera(800, 850, 1.0) + tree(1480, 880, 1.9, 6, 'ginkgo') + tree(110, 880, 1.8, 11, 'fallred') + S.pathway([[700, 860], [650, 940], [540, 1060], [420, 1220]], [[900, 860], [950, 940], [1060, 1060], [1180, 1220]], { c: '#dcd0b4', pal: 'autumn' }) + W.doro(400, 980, 1.0) + W.doro(1210, 980, 1.0) + S.vignette('#4a3420', 0.34);
    g += clouds('day', [[480, 150, 0.8, 4], [1050, 170, 0.6, 9]]);
    g += A.hirameki(800, 330, 1.2);
    g += ikkyuT(800, 1150, 2.1, { expr: 'happy', tap: true });
    return g + corners('autumn', 60, 1550, { c1: '#f0a04a', c2: '#e8685c' }) + C.leafFall(4, 12, 80, 120, 1440, 700, ['#f0cc58', '#e6a040', '#cf5a34']) + sparkles([[600, 420, 24], [1000, 420, 24], [660, 250, 18], [940, 250, 18]]);
  }, story: [['nod', 'ikkyu', { deg: 7, ms: 600, n: 3 }], ['pop', '.x-glow', { at: 1800 }], ['hop', 'ikkyu', { at: 2600, n: 3, h: 34 }], ['nod', 'ikkyu', { n: 0, deg: 5, ms: 1500 }]] },

  { label: 'おてらの にわを そうじする いっきゅうさん', text: 'むかし、ある おてらに\nいっきゅうさんという こぞうさんが いました。\nとっても かしこくて、\nとんちが だいとくいです。', draw() { // 2
    let g = land('autumn', 6, { ridge: 'left', sun: [1330, 200, 54] }) + W.pagoda(1240, 770, 0.8) + W.tera(420, 850, 1.06) + tree(1500, 900, 1.9, 6, 'fallred') + tree(1010, 780, 0.7, 5, 'ginkgo') + S.pathway([[340, 860], [420, 940], [560, 1060], [640, 1220]], [[520, 860], [700, 940], [980, 1060], [1240, 1220]], { c: '#dcd0b4', pal: 'autumn' }) + S.vignette('#4a3420', 0.34);
    g += clouds('day', [[760, 150, 0.9, 4], [1010, 270, 0.55, 9]]);
    g += osho(250, 1090, 1.16, { arms: [12, -40], expr: 'gentle', tap: true });
    g += naka(0, 1330, 1090, 1.16, { arms: [20, -40], heldR: held(-40, A.houki(), 14, 0, 20), tap: true });
    g += ikkyu(820, 1150, 1.8, { arms: [40, -54], expr: 'happy', heldR: held(-54, A.houki(), -20, 0, 20), tap: true });
    g += `<g>${Array.from({ length: 22 }, (_, i) => { const R = rng(i + 4), a = R.pm(110), b = -R() * (54 - Math.abs(a) * 0.4); return `<g transform="translate(${1110 + a} ${1160 + b}) rotate(${Math.round(R() * 180)})">${solid('M0 20C-17 10 -17 -8 0 -22C17 -8 17 10 0 20Z', R.pick(['#e0813c', '#cf5a34', '#f0cc58', '#eab04a']), { s: 5 })}</g>`; }).join('')}</g>`;
    return g + corners('autumn', 60, 1550, { c1: '#f0a04a', c2: '#e8685c' }) + C.leafFall(6, 12, 80, 160, 1440, 700);
  }, story: [['wave', 'ikkyu', { deg: 14, ms: 480 }], ['rock', 'ikkyu', { r: 3, x: 8, ms: 480 }], ['wave', 'naka', { deg: 12, ms: 560 }], ['rock', 'naka', { r: 3, ms: 560 }], ['nod', 'osho', { n: 0, deg: 5, ms: 1700 }]] },

  { label: 'つぼを かくす おしょうさん', text: 'あるひ、おしょうさんが\nつぼを かくして いいました。\n「これは こどもには どくじゃ。なめては いかんぞ」\nでも なかみは、あまい あまい みずあめでした。', draw() { // 3
    let g = zashiki(9, { glow: [980, 760, 440] }) + L.shoji(260, 170, 420, 540, { lit: true }) + W.byobu(900, 230, 420, 440, solid(taper([[60, 430], [170, 260], [330, 90]], 24, { a: 1, b: 0.4 }), '#6a4a44', { s: 7 }) + [[90, 330], [150, 230], [230, 200], [270, 120], [340, 70], [210, 300], [320, 180]].map((q, i) => T.flowerHead(q[0], q[1], 19, ['#e8788a', '#fbe6e2', '#d8506a'][i % 3])).join(''), { k: 3 }) + L.gloom(860, 800, '#3a2010', 0.4);
    g += osho(1030, 1140, 1.66, { sit: true, front: true, arms: [-30, -104], expr: 'surprised', look: -4, tap: true, propUnder: true, frontProp: '' }) + `<g>${''}</g>` + A.mizuame(1290, 1150, 1.4, { lid: true });
    g += ikkyu(430, 1150, 1.6, { sit: true, expr: 'surprised', look: 5, tilt: 6, tap: true });
    return g + naka(1, 160, 1130, 1.2, { sit: true, expr: 'surprised', look: 5, tap: true }) + sparkles([[1200, 900, 18], [1390, 920, 18]]);
  }, story: [['wave', 'osho', { deg: 8, ms: 420 }], ['nod', 'osho', { n: 0, deg: -7, ms: 1200 }], ['rock', 'ikkyu', { r: 2, x: 6, ms: 1500 }], ['nod', 'ikkyu', { n: 0, deg: 7, ms: 1600 }], ['nod', 'naka', { n: 0, deg: 7, ms: 1800 }]] },

  { label: 'みんなで みずあめを なめる', text: 'おしょうさんの いない まに、ぺろり。\n「うわあ、あまーい！ みんなも おいで」\nぺろぺろ、ぺろぺろ。\nつぼは すっかり からっぽです。', draw() { // 4
    let g = zashiki(12, { glow: [800, 780, 480] }) + L.shoji(210, 170, 460, 540, { lit: true }) + L.windowBox(930, 210, 440, 330, land('autumn', 5, { sun: [500, 200, 60] }) + tree(1100, 900, 1.9, 5, 'fallred'), { wood: '#6a4a38', bars: 1 }) + L.gloom(800, 820, '#3a2010', 0.38);
    const m = t => held(-120, A.amebo(), t), a = [30, -120];
    g += naka(0, 340, 1080, 1.4, { sit: true, arms: a, heldR: m(-10), tap: true }) + naka(2, 1290, 1080, 1.4, { sit: true, arms: [120, -30], heldL: held(120, A.amebo(), 10), tap: true });
    g += ikkyu(660, 1150, 1.7, { sit: true, arms: a, expr: 'happy', heldR: m(-8), tap: true }) + naka(1, 1120, 1170, 1.4, { sit: true, arms: a, heldR: m(-6), tap: true });
    return g + A.mizuame(900, 1160, 1.1) + [[500, 700, '#e8788a'], [1010, 680, '#f0a83c'], [1220, 640, '#5fb0a4']].map(q => C.onpu(q[0], q[1], 0.8, q[2])).join('') + sparkles([[820, 820, 20], [980, 860, 20], [660, 640, 18]]);
  }, story: [['wave', 'ikkyu', { deg: 9, ms: 420 }], ['nod', 'ikkyu', { n: 0, deg: 7, ms: 840 }], ['wave', 'naka', { deg: 9, ms: 460 }], ['nod', 'naka', { n: 0, deg: 7, ms: 920 }], ['wave', 'naka#1', { part: '.p-armL', deg: 9, ms: 440 }], ['nod', 'naka#1', { n: 0, deg: -7, ms: 880 }], ['wave', 'naka#2', { deg: 9, ms: 400 }], ['nod', 'naka#2', { n: 0, deg: 7, ms: 800 }], ['hop', 'ikkyu', { at: 2000, n: 2, h: 18 }]] },

  { label: 'おしょうさんに いいわけを する いっきゅうさん', text: '「だいじな おちゃわんを わったので、\nどくを なめて おわびを しようと……。\nでも、いくら なめても へいきなんです」\nおしょうさんは 「やられた！」と おおわらい。', draw() { // 5
    let g = zashiki(15, { glow: [860, 760, 460] }) + L.shoji(250, 170, 420, 540, { lit: true }) + L.shoji(930, 170, 420, 540, { lit: true }) + L.gloom(800, 820, '#3a2010', 0.38);
    g += osho(1130, 1140, 1.7, { arms: [44, -140], expr: 'happy', tilt: 4, tap: true });
    g += ikkyu(500, 1150, 1.66, { sit: true, front: true, pose: 'cry', arms: [-60, 60], expr: 'sorry', tilt: 5, tap: true }) + naka(0, 200, 1080, 1.2, { sit: true, expr: 'sorry', pose: 'hold', tap: true });
    g += `<g>${[[760, 1150, -20], [838, 1164, 24]].map((q, i) => at(q[0], q[1], 1.1, `<g transform="rotate(${q[2]})">${solid(i ? 'M-6 -46L36 -44C34 -14 20 0 8 2L-6 -14L4 -28Z' : 'M-38 -44L0 -46L10 -28L-2 -14L0 2C-18 0 -36 -14 -38 -44Z', '#7a9ab4', { s: 8, hi: '#e4f0f8', in: P(box(-50, -36, 100, 6), '#fbf6ea') })}</g>`)).join('')}</g>`;
    return g + A.mizuame(1390, 1160, 1.0) + C.pikkuri(1130, 420, 1.0) + sparkles([[960, 640, 20], [1310, 620, 20]]);
  }, story: [['bow', 'ikkyu', { at: 300, n: 2, deg: 8 }], ['shake', 'ikkyu', { deg: 1, at: 300, n: 20 }], ['bow', 'naka', { at: 600, n: 2, deg: 8 }], ['hop', 'osho', { at: 2400, n: 0, h: 20, ms: 480 }], ['wave', 'osho', { deg: 9, ms: 240, at: 2400 }], ['nod', 'osho', { at: 2400, n: 0, deg: 8, ms: 960 }]] },

  { label: 'たてふだの ある はしの まえ', text: 'とんちの うわさを きいた とのさまが、\nいっきゅうさんを おしろに よびました。\nところが、はしの まえに たてふだが。\n「この はし わたるべからず」', draw() { // 6
    const h = W.hashi(1050, 1010, 0.94, { w: 480, c: '#c08a5c', rail: '#c8503c' });
    let g = land('day', 18, { ridge: 'low', sun: [1310, 170, 54], nearPts: null, flowers: 0, mid: require('../../hanasaka/src/art').castle(1130, 760, 1.06) + tree(860, 770, 0.6, 5) + tree(1400, 780, 0.9, 7) }) + S.water('M0 780H1600V1220H0Z', 780, 1220, { seed: 5, k: 900 }) + S.meadow([[1290, 1230], [1370, 1080], [1440, 920], [1520, 820], [1660, 790]], { seed: 6, k: 1500, shade: false }) + `<g>${h.back}</g>`;
    g += S.meadow([[-60, 800], [200, 812], [430, 900], [600, 1030], [760, 1140], [860, 1230]], { seed: 9, k: 1800, pal: 'day' }) + S.vignette();
    g += clouds('day', [[480, 150, 0.95, 4], [800, 260, 0.6, 9]]) + S.glints(8, 860, 1560, 1080, 1190, 4) + `<g>${h.front}</g>`;
    g += `<g>${A.fuda(690, 1160, 1.24)}</g>`;
    g += ikkyu(400, 1160, 1.76, { arms: [30, -118], expr: 'surprised', look: 4, tilt: 6, tap: true }) + osho(150, 1110, 1.2, { arms: [12, -40], expr: 'surprised', look: 4, tap: true });
    return g + corners('day', 50, 1590, { flower: false }) + C.pikkuri(400, 480, 1.0);
  }, story: [['nod', 'ikkyu', { n: 0, deg: 8, ms: 1600 }], ['rock', 'ikkyu', { r: 2, ms: 1600 }], ['wave', 'ikkyu', { deg: 5, ms: 800 }], ['nod', 'osho', { n: 0, deg: 7, ms: 1800 }]] },

  { label: 'はしの まんなかを あるく いっきゅうさん', text: 'いっきゅうさんは にっこり。\nはしの まんなかを どうどうと わたります。\n「はしっこは わたっていません。\nまんなかを わたってきました！」', draw() { // 7
    let g = land('day', 21, { ridge: 'soft', sun: [290, 170, 54], nearPts: null, flowers: 0, mid: require('../../hanasaka/src/art').castle(800, 760, 1.2) + tree(420, 780, 1.0, 5) + tree(1190, 780, 1.0, 7) }) + S.water('M0 790H1600V1220H0Z', 790, 1220, { seed: 9, k: 1100 });
    // まっすぐ こちらへ のびる はし
    const R = rng(5), c = '#c08a5c', deck = 'M660 800L940 800L1240 1220L360 1220Z';
    g += soft('M640 810L960 810L1290 1230L310 1230Z', '#1f4a66', 0.4, 12) + solid(deck, c, { s: 16, in: Array.from({ length: 22 }, (_, i) => { const v = Math.pow(i / 21, 1.5), y = 800 + v * 420; return P(taper([[340, y], [800, y + 2], [1260, y]], 3 + v * 6, { a: 1, b: 1 }), B.dark(c, 0.55), op(0.65)); }).join('') + Array.from({ length: 160 }, () => { const v = R(), y = 800 + v * 420, x = 800 + R.pm(140 + v * 300), l = R.in(20, 50 + v * 70); return P(taper([[x, y], [x + l / 2, y + 1], [x + l, y]], 3 + v * 3), R.pick([B.light(c, 0.45), B.dark(c, 0.3)]), op(0.45)); }).join('') });
    const rail = k => { let r = ''; for (let i = 0; i < 6; i++) { const v = Math.pow(i / 5, 1.5), x = 800 + k * (146 + v * 306), y = 806 + v * 400, s = 0.42 + v * 0.95; r += at(x, y, s, W.wood(-14, -170, 28, 176, '#c8503c', i) + solid(ell(0, -180, 21, 19), '#4a4a56', { s: 7, hi: '#c0c4d0' }) + solid(taper([[-13, -196], [0, -214], [13, -196]], 12), '#4a4a56', { s: 3 })); } const l = (h0, h1, w) => solid(`M${800 + k * 146} ${806 - h0 * 0.42}L${800 + k * 452} ${1206 - h0 * 1.37}V${1206 - h1 * 1.37}L${800 + k * 146} ${806 - h1 * 0.42}Z`, '#d8604c', { s: w }); return l(150, 124, 8) + l(84, 64, 6) + r; };
    g += rail(-1) + rail(1) + S.vignette();
    g += clouds('day', [[560, 150, 0.8, 4], [1130, 190, 0.8, 9]]) + S.glints(8, 40, 300, 860, 1190, 4) + S.glints(8, 1300, 1560, 860, 1190, 7);
    g += ikkyu(800, 1160, 1.86, { arms: [44, -138], expr: 'happy', tap: true });
    return g + sparkles([[610, 640, 24], [1010, 620, 26], [800, 500, 20]]) + S.birds([[1130, 400, 1], [1200, 370, 0.8]]);
  }, story: [['path', 'ikkyu', { ms: 3400, pts: [[0, 0, -330, 0, 0.36], [1, 0, 0, 0, 1]] }], ['walk', 'ikkyu', { ms: 380 }], ['wave', 'ikkyu', { deg: 11, ms: 380, at: 1200 }], ['hop', 'ikkyu', { at: 3600, n: 2, h: 34 }]] },

  { label: 'とのさまと びょうぶの とら', text: 'かんしんした とのさまは、\nもうひとつ なんだいを だしました。\n「びょうぶの とらが よなかに あばれる。\nしばって つかまえてくれ」', draw() { // 8
    let g = hiroma(24, { plain: false }) + `<g>${byobuTora(760, 250, 760, 560)}</g>`;
    g += tono(330, 1080, 1.5, { arms: [16, -84], expr: 'smile', look: 4, heldR: held(-84, `<g transform="scale(0.5)">${require('../../hanasaka/src/art').sensu()}</g>`, 0), tap: true });
    g += ikkyu(880, 1160, 1.5, { sit: true, arms: [16, -34], expr: 'surprised', look: 3, tap: true }) + kerai(0, 1330, 1130, 1.16, { sit: true, tap: true });
    return g + sparkles([[1140, 330, 18]]);
  }, story: [['wave', 'tono', { deg: 7, ms: 520 }], ['nod', 'tono', { n: 0, deg: 6, ms: 1300 }], ['nod', 'ikkyu', { n: 0, deg: -8, ms: 1700 }], ['nod', 'kerai', { n: 0, deg: -5, ms: 1900 }]] },

  { label: 'なわを もって かまえる いっきゅうさん', text: '「はい、おまかせください！」\nいっきゅうさんは はちまきを きゅっ。\nなわを もって、びょうぶの まえに たちました。\n「さあ、とのさま。とらを そとへ だしてください！」', draw() { // 9
    let g = hiroma(27) + `<g>${byobuTora(50, 250, 700, 560, true)}</g>`;
    g += tono(1270, 1070, 1.44, { arms: [40, -70], expr: 'surprised', look: -4, tap: true }) + kerai(1, 1500, 1090, 1.16, { expr: 'surprised', look: -4, tap: true });
    g += ikkyu(780, 1160, 1.9, { arms: [70, -134], expr: 'brave', headband: '#fbf6ec', heldR: held(-134, A.nawaW(), 0), heldL: held(70, A.nawaW(), 0), tap: true });
    return g + C.pikkuri(1270, 210, 1.0) + sparkles([[600, 900, 20], [1040, 560, 24]]);
  }, story: [['hop', 'ikkyu', { at: 300, n: 3, h: 40 }], ['wave', 'ikkyu', { deg: 10, ms: 340 }], ['shake', 'tono', { deg: 1.4, at: 1400, n: 12 }], ['nod', 'tono', { n: 0, deg: -7, ms: 1300 }], ['shake', 'kerai', { deg: 1.2, at: 1700, n: 12 }]] },

  { label: 'おおわらいする とのさま', text: '「えに かいた とらは、だせないなあ」\n「では、しばることも できません」\nわっはっは！\n「まいった、まいった。みごとな とんちじゃ！」', draw() { // 10
    let g = hiroma(30) + `<g>${byobuTora(450, 230, 700, 500)}</g>`;
    g += kerai(0, 130, 1070, 1.1, { expr: 'happy', pose: 'cheer', tap: true }) + kerai(1, 1490, 1070, 1.1, { expr: 'happy', pose: 'cheer', tap: true });
    g += tono(1210, 1140, 1.5, { arms: [16, -146], expr: 'happy', tilt: 4, tap: true, heldR: held(-146, `<g transform="scale(0.5)">${require('../../hanasaka/src/art').sensu()}</g>`, 0) });
    g += ikkyu(430, 1160, 1.7, { headband: '#fbf6ec', arms: [44, -44], expr: 'happy', tap: true });
    return g + sparkles([[800, 860, 24], [640, 960, 18], [960, 960, 18]]) + T.petals(5, 12, 80, 100, 1440, 700);
  }, story: [['hop', 'tono', { n: 0, h: 22, ms: 420 }], ['nod', 'tono', { n: 0, deg: -9, ms: 840 }], ['wave', 'tono', { deg: 10, ms: 320 }], ['hop', 'kerai,kerai#1', { n: 0, h: 24, ms: 560, gap: 160 }], ...both('kerai', { deg: 9, ms: 280 }), ...both('kerai#1', { deg: 9, ms: 280 }), ['bow', 'ikkyu', { at: 1400, n: 2, deg: 7 }], ['hop', 'ikkyu', { at: 6000, n: 2, h: 28 }]] },

  { label: 'ごちそうと ごほうび', text: 'とのさまは ごほうびに、\nおいしい ごちそうを だしてくれました。\n「おてらの みんなにも、\nおみやげを もっていきなさい」', draw() { // 11
    const HN = require('../../hanasaka/src/art');
    let g = hiroma(33) + [[330, 150], [800, 130], [1270, 150]].map(q => L.chochin(q[0], q[1], 1.2)).join('');
    g += tono(1090, 1090, 1.44, { sit: true, arms: [70, -30], expr: 'happy', tap: true });
    g += ikkyu(430, 1090, 1.6, { sit: true, arms: [100, -100], expr: 'happy', tap: true });
    g += `<g>${C.ozen(430, 1176, 1.24, C.owan(-66, -70, 0.9) + C.owan(66, -70, 0.9, '#3f3438', '#e8c878') + at(0, -82, 0.46, C.tai(0, 0, 1)))}${C.ozen(790, 1180, 1.24, HN.sanshoku(0, -66, 0.8))}${C.ozen(1140, 1176, 1.24, C.owan(-60, -70, 0.9) + L.mochi(48, -66, 0.6))}</g>`;
    g += e('miyage', 1410, 1130, 1.3, { tap: true }, ground(110, 14) + solid(box(-92, -110, 184, 110), '#5f9a7c', { s: 15, in: F.pattern('plum', '#eaf6e0', -86, 90, -100, 0, 4, 48) }) + [-1, 1].map(k => solid(`M0 -106C${k * 20} -154 ${k * 70} -156 ${k * 72} -126C${k * 64} -106 ${k * 26} -102 0 -106Z`, '#5f9a7c', { s: 9 })).join('') + solid(ell(0, -108, 17, 14), '#5f9a7c', { s: 6 }));
    return g + sparkles([[430, 620, 20], [800, 940, 20], [1410, 900, 22], [1300, 960, 16]]);
  }, story: [['hop', 'ikkyu', { n: 0, h: 22, ms: 680 }], ...both('ikkyu', { deg: 11, ms: 340 }), ['nod', 'tono', { n: 0, deg: -6, ms: 1300 }], ['wave', 'tono', { part: '.p-armL', deg: 6, ms: 800 }], ['pop', 'miyage', { at: 1200 }]] },

  { label: 'おてらに かえって みんなで おみやげを ひらく', text: '「ただいま！」\n「おかえり、いっきゅうさん！」\nおてらの みんなは おおよろこび。\nみんなで なかよく わけあいました。', draw() { // 12
    let g = land('eve', 36, { ridge: 'left', sun: [1240, 440, 58] }) + W.tera(620, 850, 1.1, { lit: true }) + tree(1420, 850, 1.6, 6, 'fallred') + tree(70, 900, 1.7, 11, 'fall') + S.pathway([[520, 870], [540, 950], [560, 1060], [540, 1220]], [[720, 870], [820, 950], [980, 1060], [1120, 1220]], { c: '#e0c8a0', pal: 'eve' }) + W.doro(1090, 990, 1.0, true) + S.vignette('#4a2430', 0.36);
    g += clouds('eve', [[500, 170, 0.85, 5], [1020, 160, 0.7, 8]]) + S.birds([[1000, 330, 1], [1070, 300, 0.8], [1120, 350, 0.7]], '#6a4a6a');
    g += osho(280, 1110, 1.36, { arms: [40, -74], expr: 'happy', tap: true }) + naka(0, 560, 1130, 1.3, { pose: 'cheer', tap: true }) + naka(1, 770, 1100, 1.2, { pose: 'cheer', tap: true });
    g += ikkyu(1160, 1160, 1.7, { arms: [96, -30], expr: 'happy', heldL: held(96, at(0, 76, 0.86, solid('M-74 -76C-86 -20 -50 0 0 0C50 0 86 -20 74 -76Z', '#5f9a7c', { s: 13, in: F.pattern('plum', '#eaf6e0', -76, 80, -70, 0, 4, 44) }) + [-1, 1].map(k => solid(`M0 -80C${k * 20} -122 ${k * 62} -120 ${k * 60} -96C${k * 54} -78 ${k * 24} -76 0 -80Z`, '#5f9a7c', { s: 8 })).join('') + solid(ell(0, -80, 14, 12), '#5f9a7c', { s: 5 })), 0), tap: true }) + naka(2, 1430, 1140, 1.2, { pose: 'wave', tap: true });
    return g + corners('eve') + C.leafFall(8, 10, 80, 160, 1440, 700) + sparkles([[960, 820, 22], [1000, 940, 16]]);
  }, story: [['from', 'ikkyu', { x: 420, ms: 2200 }], ['walk', 'ikkyu', { ms: 420 }], ['hop', 'naka,naka#1,naka#2', { n: 0, h: 34, ms: 600, gap: 150 }], ...both('naka', { deg: 13, ms: 300 }), ...both('naka#1', { deg: 13, ms: 300 }), ['wave', 'naka#2', { deg: 13, ms: 300 }], ['nod', 'osho', { n: 0, deg: 6, ms: 1400 }]] },

  { label: 'おつきさまを みあげる いっきゅうさん', text: 'こまった ときは、おちついて\nあたまを くるくる。\nすると、ほら……ぽく、ぽく、ぽく、ちーん！\nいい かんがえが うかびますよ。おしまい。', draw() { // 13
    const KG = require('../../kaguya/src/art');
    let g = land('night', 39, { ridge: 'twin', moon: [800, 330, 170], stars: 120, nearPts: null, flowers: 0 }) + W.pagoda(1240, 760, 0.7).replace(/#b84a3a/g, '#6a4a6a').replace(/#f3e4cc/g, '#8a90b8') + S.meadow([[-60, 780], [800, 766], [1660, 780]], { pal: 'night', k: 1600, seed: 4 }) + KG.engawa(950) + L.beam(-20, -20, 1640, 80, '#3a2a30', 7) + L.beam(40, -20, 54, 1000, '#3a2a30', 9) + L.beam(1506, -20, 54, 1000, '#3a2a30', 11) + soft(ell(800, 1040, 560, 90), '#fff0b8', 0.3, 34) + S.vignette('#0c1030', 0.44);
    g += KG.susukiN(250, 950, 1.1, 4) + KG.susukiN(1400, 950, 1.1, 7);
    g += L.tone(ikkyuT(800, 1150, 1.9, { expr: 'calm', tap: true }), '#c8c8f8', 0.2) + L.tone(A.neko(1140, 1150, 1.3, { tap: true }), '#c8c8f8', 0.2);
    return g + `<g>${KG.dango(440, 1150, 0.94)}</g>` + sparkles([[610, 560, 20], [1000, 560, 20], [560, 300, 16], [1060, 260, 16]]) + [[330, 760], [560, 840], [1120, 800], [1290, 720]].map(q => pv('x-fly', q[0], q[1], `<g data-paint="raw">${soft(ell(q[0], q[1], 17), '#e8f6a0', 0.7, 8)}${P(ell(q[0], q[1], 5), '#fbffd8')}</g>`)).join('');
  }, story: [['rock', 'ikkyu', { r: 1.4, ms: 1600 }], ['nod', 'ikkyu', { n: 0, deg: 4, ms: 2400 }], ['rock', 'neko', { y: 3, ms: 1700 }]] },
] };

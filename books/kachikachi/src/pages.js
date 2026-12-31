// かちかち山 — 13ページの 場面・文章・うごき
'use strict';
const B = require('../../../tools/paint/base'), L = require('../../../tools/paint/land'), F = require('../../../tools/paint/folk'), C = require('../../../tools/paint/cast'), W = require('../../../tools/paint/town'), A = require('./art');
const { P, LN, ell, box, taper, soft, op, bl, at, pv, rg, lg, solid, ground, clip, dark, light, S, T, e, rng } = B;
const { jii, baa, usagi } = A, { land, clouds, corners, tree, both, held, tanuki } = C, { sparkles } = T;
const FR = ['#e8743c', '#f7b04c'];
const yama = (seed, o = {}) => land('autumn', seed, { ridge: 'right', sun: [260, 180, 54], ...o });
const heya = (seed, o = {}) => L.room({ wall: ['#8a6848', '#c49a6a', '#ae8456'], wood: '#5f4232', seed, ...o });
const imos = l => l.map(q => q[4] ? A.kabu(q[0], q[1], q[2], q[3]) : A.imo(q[0], q[1], q[2], q[3])).join('');

module.exports = { title: 'かちかちやま', grain: 0.16, pages: [
  { label: 'しばを せおう たぬきと ひうちいしを もつ うさぎ', text: 'かちかちやま', draw() { // 1
    let g = yama(3, { ridge: 'left', sun: [1240, 200, 56] }) + tree(1090, 780, 0.9, 5, 'fallred') + tree(1290, 800, 1.2, 7, 'fall') + tree(420, 770, 0.7, 9, 'ginkgo') + S.pathway([[640, 800], [560, 900], [460, 1040], [330, 1220]], [[760, 800], [840, 900], [1010, 1040], [1200, 1220]], { pal: 'autumn' }) + tree(1540, 960, 2.0, 6, 'fallred') + tree(60, 940, 1.9, 11, 'fall') + S.vignette('#4a2c20', 0.36);
    g += clouds('day', [[640, 150, 0.9, 3], [980, 240, 0.6, 8]]);
    g += tanuki(1010, 1140, 1.72, { behind: A.shiba(), arms: [44, -44], expr: 'smile', look: -2, tap: true });
    const a = [-52, 52];
    g += usagi(460, 1150, 1.9, { arms: [-62, 62], expr: 'happy', tap: true, front2: at(-22, -66, 0.8, A.ishi()) + at(26, -70, 0.8, A.ishi('#a87c6a')) });
    return g + corners('autumn', 60, 1550, { c1: '#f0a04a', c2: '#e8685c' }) + C.leafFall(4, 12, 100, 120, 1400, 640) + sparkles([[460, 960, 26], [400, 1000, 16], [530, 990, 18]]);
  }, story: [['rock', 'tanuki', { r: 3, y: 5, ms: 700 }], ['nod', 'tanuki', { n: 0, deg: 5, ms: 1400 }], ['wave', 'usagi', { deg: 9, ms: 260 }], ['wave', 'usagi', { part: '.p-armL', deg: -9, ms: 260 }], ['hop', 'usagi', { n: 0, h: 20, ms: 780 }]] },

  { label: 'はたけを たがやす おじいさんと おばあさん', text: 'むかしむかし、おじいさんと おばあさんが\nいました。\nまいにち せっせと はたけを たがやして、\nおいしい やさいを そだてていました。', draw() { // 2
    let g = land('day', 6, { ridge: 'right', sun: [330, 180, 54], nearPts: null, flowers: 0 }) + tree(1480, 830, 1.5, 6) + at(1080, 790, 0.8, T.houseArt()) + tree(180, 770, 0.8, 4) + A.hatake(800, { seed: 4 }) + S.vignette();
    g += clouds('day', [[620, 150, 0.95, 4], [1400, 210, 0.6, 9]]) + T.smoke(1170, 410, 0.7) + C.butterfly(760, 620, '#f6d678') + C.butterfly(860, 560, '#ffffff');
    const a = [16, -116];
    g += jii(480, 1130, 1.44, { arms: a, expr: 'happy', heldR: held(a[1], A.kuwa(), 20), tap: true });
    g += baa(1040, 1140, 1.38, { pose: 'hold', expr: 'happy', frontProp: at(0, -150, 1, require('../../kaguya/src/art').kago(0, 76, 0.86) + imos([[-34, -4, 0.5, -20], [28, -2, 0.5, 14], [0, -16, 0.6, 4, 1]])), tap: true });
    return g + imos([[240, 1160, 0.8, 10, 1], [300, 1180, 0.8, -8], [1330, 1160, 0.8, 0, 1], [1410, 1170, 0.9, 16]]) + sparkles([[960, 860, 18], [1140, 860, 20]]);
  }, story: [['wave', 'jii', { deg: 22, ms: 700 }], ['rock', 'jii', { r: 2.4, ms: 700 }], ['nod', 'baa', { n: 0, deg: 6, ms: 1500 }], ['hop', 'baa', { at: 1800, n: 2, h: 20 }]] },

  { label: 'はたけを あらす いたずらだぬき', text: 'ところが、いたずらだぬきが やってきて、\nおいもを ぽいぽい、だいこんを ぽいぽい。\nはたけを めちゃめちゃに してしまいます。\n「へへーん、おもしろいなあ！」', draw() { // 3
    let g = land('dusk', 9, { ridge: 'soft', nearPts: null, flowers: 0, moon: [1310, 230, 70], stars: 30 }) + at(260, 780, 0.6, T.houseArt({ evening: true })) + tree(1440, 810, 1.3, 6, 'duskfar') + L.dusk(A.hatake(800, { seed: 7, crop: false }), 0.4);
    g += [[430, 1000], [1130, 960], [800, 930], [1310, 1100]].map(q => L.dusk(require('../../hanasaka/src/art').ana(q[0], q[1], 0.6), 0.3)).join('') + S.vignette('#2a2040', 0.4);
    g += tanuki(800, 1140, 1.76, { pose: 'cheer', expr: 'happy', tap: true });
    g += e('poiA', 430, 700, 1, {}, imos([[0, 0, 1.2, -30], [-120, 90, 1, 40]])) + e('poiB', 1190, 690, 1, {}, imos([[0, 0, 1.1, 20, 1], [110, 110, 1, -40]])) + e('poiC', 640, 480, 1, {}, imos([[0, 0, 0.9, 60]])) + e('poiD', 980, 470, 1, {}, imos([[0, 0, 0.9, -20, 1]]));
    return g + `<g>${imos([[230, 1150, 1, 10], [330, 1180, 0.9, 30, 1], [1240, 1180, 1.1, -10], [1480, 1160, 1, 14, 1], [560, 1190, 0.9, 6]])}</g>`;
  }, story: [['hop', 'tanuki', { n: 0, h: 40, ms: 620 }], ...both('tanuki', { deg: 18, ms: 310 }), ['path', 'poiA', { n: 0, ms: 1700, pts: [[0, 330, 230, 60, 0.6, 0], [0.12, 260, 120, 40, 0.8, 1], [0.5, 0, -80, 0, 1, 1], [0.9, -160, 300, -90, 1, 1], [1, -170, 320, -100, 1, 0]] }], ['path', 'poiB', { n: 0, ms: 1900, at: 300, pts: [[0, -330, 230, -60, 0.6, 0], [0.12, -260, 120, -40, 0.8, 1], [0.5, 0, -80, 0, 1, 1], [0.9, 160, 300, 90, 1, 1], [1, 170, 320, 100, 1, 0]] }], ['path', 'poiC', { n: 0, ms: 1500, at: 200, pts: [[0, 140, 300, 60, 0.6, 0], [0.15, 110, 150, 40, 0.8, 1], [0.5, 0, -60, 0, 1, 1], [0.95, -190, 420, -120, 1, 1], [1, -190, 430, -120, 1, 0]] }], ['path', 'poiD', { n: 0, ms: 1600, at: 600, pts: [[0, -140, 300, -60, 0.6, 0], [0.15, -110, 150, -40, 0.8, 1], [0.5, 0, -60, 0, 1, 1], [0.95, 190, 420, 120, 1, 1], [1, 190, 430, 120, 1, 0]] }]] },

  { label: 'なわで つかまった たぬき', text: '「こらっ、もう ゆるさんぞ！」\nおじいさんは たぬきを つかまえて、\nなわで ぐるぐる しばりました。\nたぬきは しょんぼり。', draw() { // 4
    let g = land('morning', 12, { ridge: 'twin', sun: [1300, 260, 54], nearPts: null, flowers: 0 }) + tree(1500, 820, 1.3, 6) + A.hatake(800, { seed: 9 }) + S.vignette();
    g += clouds('morning', [[560, 150, 0.9, 3], [980, 220, 0.6, 7]]);
    g += jii(500, 1130, 1.56, { arms: [44, -84], expr: 'grumpy', look: 3, tap: true });
    g += solid(taper([[728, 850], [830, 900], [950, 916]], 13, { a: 0.9, b: 0.9 }), '#d3b06a', { s: 4 });
    g += tanuki(1070, 1140, 1.66, { arms: [4, -4], expr: 'cry', torso: A.nawa(), tilt: 4, tap: true });
    return g + `<g>${imos([[240, 1170, 0.9, 10, 1], [1370, 1170, 1, -10]])}</g>` + C.pikkuri(500, 620, 1.1);
  }, story: [['wave', 'jii', { deg: 7, ms: 260, at: 300 }], ['shake', 'jii', { deg: 1, at: 300, n: 20 }], ['nod', 'jii', { n: 4, deg: 8, ms: 800 }], ['shake', 'tanuki', { deg: 1.6, n: 0, ms: 160 }], ['nod', 'tanuki', { n: 0, deg: 5, ms: 1900 }]] },

  { label: 'おばあさんを つきとばして にげる たぬき', text: '「おばあさん、もちつきを てつだうよ。\nだから なわを ほどいて」\nやさしい おばあさんが ほどいた とたん、\nどーん！ たぬきは にげてしまいました。', draw() { // 5
    let g = heya(15, { glow: [500, 560, 420], posts: [120, 1000] }) + at(1330, 700, 1, clip(box(-210, -520, 420, 600), at(-1330 + 0, -700, 1, land('day', 4, { ridge: 'soft', sun: [1300, 200, 40], k: 1400 }) + S.pathway([[1280, 720], [1240, 760], [1180, 800]], [[1370, 720], [1420, 760], [1490, 800]])))) + L.beam(1100, 160, 26, 640, '#5f4232', 4) + L.beam(1534, 160, 26, 640, '#5f4232', 6) + L.gloom(760, 780, '#2a1810', 0.4) + `<g>${A.usu(330, 1130, 1.24, { in: solid('M-76 -172C-60 -204 -20 -196 0 -206C28 -210 64 -194 76 -172Q0 -146 -76 -172Z', '#fdfaf0', { s: 9, lo: '#b4b0c4' }) })}</g>`;
    g += T.smoke(330, 880, 0.7);
    g += baa(700, 1140, 1.5, { sit: true, arms: [76, -76], expr: 'surprised', tilt: -9, tap: true });
    g += e('kine', 520, 1170, 1, {}, `<g transform="rotate(76) translate(0 60)">${A.kine()}</g>`);
    g += tanuki(1210, 1110, 1.4, { arms: [100, -120], expr: 'happy', tilt: 6, tap: true });
    return g + e('kaze', 1000, 960, 1, {}, [[-60, -60, 110], [-90, 10, 140], [-50, 80, 100]].map(q => P(taper([[q[0], q[1]], [q[0] + q[2] / 2, q[1] - 5], [q[0] + q[2], q[1]]], 12), '#fffaf0', op(0.8))).join('')) + C.pikkuri(700, 580, 1.1) + sparkles([[860, 880, 20]]);
  }, story: [['from', 'tanuki', { x: -300, ms: 900 }], ['to', 'tanuki', { x: 190, y: -60, s: 0.8, ms: 3000, at: 1800 }], ['hop', 'tanuki', { n: 0, h: 34, ms: 420 }], ...both('tanuki', { deg: 14, ms: 220 }), ['from', 'baa', { x: 60, r: 12, ms: 700, at: 500 }], ['shake', 'baa', { deg: 2, at: 800, n: 8 }], ['rock', 'kaze', { x: 16, ms: 240 }]] },

  { label: 'けがを した おばあさんを みまう うさぎ', text: 'おばあさんは こしを いためて ねこんでしまいました。\nそこへ、なかよしの うさぎが きました。\n「わたしが たぬきを こらしめてあげる！」', draw() { // 6
    const f = A.futon(560, 1130, 780, '#8a9ad0');
    let g = heya(18, { glow: [980, 760, 420], fy: 740, tatami: true, floor: ['#8f8a54', '#b8b070', '#a09858'] }) + L.windowBox(1010, 200, 320, 270, land('autumn', 5, { sun: [600, 200, 60] }) + tree(1000, 900, 1.8, 5, 'fall'), { wood: '#5f4232', bars: 2 }) + L.gloom(800, 820, '#2a1810', 0.42) + `<g>${f.shiki}${solid('M250 1020C246 996 280 986 330 988C380 986 404 1000 400 1024C402 1050 370 1056 326 1054C276 1056 246 1046 250 1020Z', '#d8707a', { s: 12 })}</g>`;
    g += e('baa c-live', 330, 1030, 1, { tap: true }, `<g transform="rotate(-78) scale(1.34)">${pv('p-head', 0, 74, F.head({ hair: 'bun', pin: '#e06a5a', expr: 'sad' }, 'old'))}</g>`) + `<g>${f.kake}</g>`;
    g += jii(780, 950, 1.2, { sit: true, expr: 'sorry', pose: 'hold', tap: true });
    g += usagi(1210, 1140, 2.0, { arms: [40, -132], expr: 'open', tap: true });
    return g + `<g>${at(1010, 1140, 1, C.ozen(0, 0, 0.8, C.owan(-44, -70, 0.9) + C.ochawan(40, -66, 1)))}</g>` + sparkles([[1380, 780, 22], [1060, 800, 16]]);
  }, story: [['from', 'usagi', { x: 420, ms: 1300 }], ['hop', 'usagi', { at: 0, n: 3, h: 50, ms: 440 }], ['wave', 'usagi', { deg: 12, ms: 380, at: 1400 }], ['hop', 'usagi', { at: 2400, n: 3, h: 34 }], ['nod', 'jii', { n: 0, deg: 5, ms: 1700 }]] },

  { label: 'しばの うしろで かちかち ひうちいしを うつ うさぎ', text: 'うさぎと たぬきは しばかりへ。\nたぬきの うしろで かち、かち。\n「なんの おと？」\n「かちかちやまの かちかちどりさ」', draw() { // 7
    let g = yama(21, { ridge: 'twin', sun: [360, 190, 54] }) + tree(700, 770, 0.7, 9, 'ginkgo') + tree(860, 780, 0.9, 5, 'fallred') + C.yokomichi(950, 1160, { pal: 'autumn' }) + tree(100, 900, 1.9, 11, 'fall') + tree(1520, 900, 1.9, 6, 'fallred') + S.vignette('#4a2c20', 0.36);
    g += clouds('day', [[1060, 160, 0.9, 3]]);
    g += tanuki(1060, 1130, 1.6, { behind: A.shiba(), arms: [44, -44], expr: 'open', look: -6, tilt: -6, tap: true });
    g += usagi(560, 1140, 1.66, { arms: [-62, 76], expr: 'smile', tap: true, front2: at(6, -72, 0.8, A.ishi()) + at(52, -78, 0.8, A.ishi('#a87c6a')) });
    g += `<g class="x-glow" style="transform-origin:640px 1000px">${[-1.1, -0.5, 0.1, 0.7, 1.3].map(a => P(taper([[650 + Math.sin(a) * 26, 1000 - Math.cos(a) * 26], [650 + Math.sin(a) * 50, 1000 - Math.cos(a) * 50], [650 + Math.sin(a) * 74, 1000 - Math.cos(a) * 74]], 11), a > 0.3 ? '#ffd860' : '#fff6c8')).join('')}</g>`;
    return g + corners('autumn', 60, 1550, { c1: '#f0a04a', c2: '#e8685c' }) + C.leafFall(9, 12, 100, 120, 1400, 640) + sparkles([[700, 930, 24], [620, 910, 18]]);
  }, story: [['wave', 'usagi', { deg: 11, ms: 240 }], ['wave', 'usagi', { part: '.p-armL', deg: -7, ms: 240 }], ['walk', 'tanuki', { ms: 520 }], ['hop', 'usagi', { n: 0, h: 14, ms: 520 }], ['nod', 'tanuki', { n: 0, deg: -7, ms: 1600 }]] },

  { label: 'せなかの しばが もえて かけまわる たぬき', text: 'ぼう、ぼう、ぼう！\nせなかの しばが もえだしました。\n「あちちち！ あち、あちちち！」\nたぬきは おおあわて。', draw() { // 8
    let g = land('eve', 24, { ridge: 'right', sun: [240, 420, 54] }) + tree(420, 780, 0.8, 5, 'fallred') + tree(1500, 900, 1.8, 6, 'fallred') + tree(80, 920, 1.8, 11, 'fall') + C.yokomichi(950, 1160, { pal: 'eve', c: '#d8b088' }) + S.vignette('#4a1c20', 0.42);
    const fire = A.honoo(-86, -270, 1) + A.honoo(84, -270, 1.02) + A.honoo(0, -300, 1.4) + A.honoo(-130, -190, 0.6) + A.honoo(128, -190, 0.6);
    g += pv('p-glow', 900, 620, `<g data-paint="raw">${P(ell(900, 620, 480), rg([[0, '#ffc860', 0.7], [0.5, '#ff9c40', 0.28], [1, '#ff9c40', 0]]))}</g>`);
    g += tanuki(900, 1130, 1.6, { behind: A.shiba() + fire, arms: [122, -122], expr: 'surprised', tap: true });
    g += usagi(330, 1140, 1.3, { arms: [16, -130], expr: 'open', tap: true });
    g += e('kemuri', 1140, 900, 1, { paint: 'wash' }, [[0, 160, 50], [80, 170, 40], [150, 186, 28]].map(q => soft(ell(q[0], q[1], q[2], q[2] * 0.7), '#f0dcc8', 0.85, 5)).join(''));
    return g + T.smoke(870, 420, 1.3) + T.smoke(960, 400, 1.1) + corners('eve') + [[640, 760], [1170, 740]].map(q => C.pikkuri(q[0], q[1], 1.1)).join('');
  }, story: [['path', 'tanuki', { n: 0, ms: 2600, pts: [[0, -120, 0, -5, 1], [0.12, -60, -60, 5, 1], [0.25, 0, 0, -5, 1], [0.38, 60, -60, 5, 1], [0.5, 130, 0, -5, 1], [0.62, 60, -60, 5, 1], [0.75, 0, 0, -5, 1], [0.88, -60, -60, 5, 1], [1, -120, 0, -5, 1]] }], ...both('tanuki', { deg: 18, ms: 190 }), ['walk', 'tanuki', { ms: 200 }], ['wave', 'usagi', { deg: 10, ms: 440 }], ['fade', 'kemuri', { a: 1, b: 0.3, ms: 2400 }]] },

  { label: 'とうがらしの くすりが しみて なく たぬき', text: 'つぎの ひ、うさぎは くすりを もってきました。\n「やけどに よく きくよ。ぬってあげる」\nでも それは、からーい とうがらしみそ。\n「ひいー！ ひりひり しみるよう！」', draw() { // 9
    let g = yama(27, { ridge: 'soft', sun: [1330, 180, 54] }) + tree(860, 770, 0.7, 5, 'fallred') + tree(1500, 900, 1.8, 7, 'ginkgo') + S.vignette('#4a2c20', 0.36);
    // たぬきの すあな
    g += at(330, 940, 1, soft(ell(0, 10, 420, 40), '#33302c', 0.4, 12) + solid('M-420 10C-400 -240 -220 -380 0 -380C230 -380 400 -240 420 10Z', '#8a9a50', { s: 34, in: Array.from({ length: 300 }, (_, i) => { const R = rng(i + 5), a = R() * 3.14, q = Math.sqrt(R()), x = Math.cos(a) * 410 * q, y = -Math.sin(a) * 370 * q; return P(taper([[x, y], [x + 4, y - 16], [x + R.pm(16), y - 34]], 8, { a: 0.8, b: 0 }), R.pick(['#6f7f3c', '#a8b45c', '#c8c878', '#8a8a44'])); }).join('') }) + solid('M-150 10C-156 -130 -90 -210 0 -210C90 -210 156 -130 150 10Z', '#4a3024', { s: 24, lo: '#1c100c', hi: '#a87c54' }));
    g += clouds('day', [[760, 140, 0.85, 3], [1080, 230, 0.55, 8]]);
    g += tanuki(740, 1140, 1.7, { sit: true, arms: [112, -112], expr: 'cry', tap: true, crown: solid('M-30 -84L30 -84L30 -68L-30 -68Z', '#fbf6ec', { s: 4 }) + solid('M-8 -98L8 -98L8 -54L-8 -54Z', '#fbf6ec', { s: 4 }) });
    g += usagi(1150, 1140, 1.72, { arms: [84, -30], expr: 'smile', tap: true }) + A.tsubo(1370, 1150, 1.5);
    g += [[560, 900], [920, 900], [620, 700], [860, 700]].map(q => C.pikkuri(q[0], q[1], 0.9, '#ffb49a')).join('');
    return g + corners('autumn', 60, 1550, { c1: '#f0a04a', c2: '#e8685c' });
  }, story: [['shake', 'tanuki', { deg: 2, n: 0, ms: 120 }], ['hop', 'tanuki', { n: 0, h: 40, ms: 520 }], ...both('tanuki', { deg: 14, ms: 200 }), ['wave', 'usagi', { part: '.p-armL', deg: 14, ms: 420 }], ['hop', 'tsubo', { at: 1200, n: 2, h: 16 }], ['nod', 'usagi', { n: 0, deg: 5, ms: 1300 }]] },

  { label: 'きの ふねと どろの ふねを つくる', text: '「こんどは さかなつりに いこう」\nうさぎは きの ふねを つくりました。\nよくばりな たぬきは、\nおおきな どろの ふねを つくりました。', draw() { // 10
    let g = land('day', 30, { ridge: 'left', sun: [1120, 180, 54], nearPts: null, flowers: 0, woods: T.LEAF.fallfar, mid: tree(1420, 770, 0.8, 5, 'fallred') + tree(1290, 760, 0.6, 7, 'fall') + tree(180, 770, 0.8, 9, 'ginkgo') }) + A.mizuumi(780, 6) + S.meadow([[-60, 960], [300, 930], [800, 950], [1200, 925], [1660, 960]], { pal: 'autumn', seed: 5, k: 2000 }) + S.vignette('#4a3a2a', 0.32);
    g += clouds('day', [[560, 150, 0.95, 4], [860, 260, 0.55, 9]]) + S.glints(9, 60, 1540, 810, 910, 4);
    g += `<g>${at(430, 1100, 1, ground(250, 24) + T.boatArt())}</g>` + usagi(330, 1160, 1.56, { arms: [30, -124], expr: 'happy', tap: true });
    g += `<g>${S.rock(700, 1150, 40, 26, 4)}</g>`;
    g += A.dorobune(1130, 1100, 1.3, '', { dry: true }) + tanuki(1360, 1170, 1.5, { arms: [100, -34], expr: 'happy', tap: true });
    return g + e('doro', 850, 1150, 1, {}, [[0, 0, 40], [54, 16, 26], [-44, 18, 24]].map(q => solid(ell(q[0], q[1], q[2], q[2] * 0.6), '#7a5a48', { s: 10, hi: '#c8a68c' })).join('')) + corners('autumn', 50, 1560, { flower: false }) + sparkles([[430, 960, 20], [560, 980, 18]]);
  }, story: [['wave', 'usagi', { deg: 16, ms: 340 }], ['hop', 'usagi', { n: 0, h: 14, ms: 680 }], ['wave', 'tanuki', { part: '.p-armL', deg: 14, ms: 380 }], ['hop', 'tanuki', { n: 0, h: 22, ms: 760 }], ['pop', 'dorobune', { at: 400, ms: 900 }]] },

  { label: 'みずうみの うえで どろの ふねが とけはじめる', text: 'ふたつの ふねは すーい すい。\nところが、どろの ふねは とろ、とろ、とろ……。\n「わわっ、ふねが とけていくよ！」', draw() { // 11
    let g = land('day', 33, { ridge: 'twin', sun: [300, 170, 54], nearPts: null, flowers: 0, woods: T.LEAF.fallfar, mid: tree(700, 760, 0.6, 5, 'fallred') + tree(850, 764, 0.7, 7, 'fall') + tree(1440, 770, 0.8, 9, 'ginkgo') }) + A.mizuumi(770, 9) + S.vignette('#2a3a4a', 0.34);
    g += clouds('day', [[680, 150, 0.9, 3], [1200, 190, 0.75, 8]]) + S.glints(18, 40, 1560, 820, 1190, 5);
    const a = [28, -46];
    g += A.kibune(430, 1040, 1.1, usagi(-20, -30, 1.3, { arms: a, expr: 'smile', look: 3, shadow: false, heldR: held(a[1], A.kai(), -14, 0, 50), tap: true }));
    g += A.dorobune(1110, 1100, 1.36, tanuki(0, -20, 1.06, { arms: [130, -130], expr: 'surprised', shadow: false, tail: false, tap: true }), { melt: 1 });
    g += e('nami', 1110, 1120, 1, {}, [-1, 1].map(k => P(taper([[k * 200, 24], [k * 330, 14], [k * 420, -10]], 15), '#f6fdfa', op(0.85))).join('') + soft(ell(0, 30, 380, 20), '#8a7868', 0.5, 8));
    return g + [[1110, 560], [860, 800], [1370, 800]].map(q => C.pikkuri(q[0], q[1], 1)).join('');
  }, story: [['from', 'kibune', { x: -420, ms: 3200 }], ['from', 'dorobune', { x: 420, ms: 3200 }], ['from', 'nami', { x: 420, ms: 3200 }], ['rock', 'kibune', { y: 8, r: 2, ms: 1200 }], ['to', 'dorobune', { y: 46, ms: 5000, at: 3000 }], ['rock', 'dorobune', { y: 5, r: 4, ms: 420 }], ...both('tanuki', { deg: 16, ms: 210 }), ['wave', 'usagi', { deg: 8, ms: 700 }]] },

  { label: 'おぼれる たぬきを たすける うさぎ', text: 'ぶくぶく、ぶくぶく……。\n「たすけて！ もう わるい ことは しません。\nごめんなさい！」\nうさぎは かいを のばして たすけました。', draw() { // 12
    let g = land('eve', 36, { ridge: 'soft', sun: [860, 440, 58], nearPts: null, flowers: 0 }) + A.mizuumi(770, 12, { c: ['#5a6a9c', '#8088b0', '#c4a4b8', '#f3c8b0', '#fff0d4'], far: '#f0c4ac' }) + soft(ell(860, 860, 120, 60), '#fff0c0', 0.6, 20) + S.vignette('#3a2440', 0.4);
    g += clouds('eve', [[420, 170, 0.95, 5], [1250, 180, 0.8, 8]]) + S.glints(18, 40, 1560, 820, 1190, 7);
    const a = [30, -78];
    g += A.kibune(440, 1080, 1.26, usagi(20, -30, 1.36, { arms: a, expr: 'open', look: 3, shadow: false, tap: true }), { mizu: '#8088b0' });
    g += e('kai', 760, 900, 1, {}, `<g transform="rotate(-66)">${at(0, 0, 1.5, A.kai(250))}</g>`);
    g += e('oboreru', 1150, 1130, 1, {}, clip('M-400 -700H400V-84Q0 -40 -400 -84Z', tanuki(0, 170, 1.6, { arms: [134, -124], expr: 'cry', shadow: false, tail: false, tap: true })) + P(taper([[-250, -86], [0, -46], [250, -86]], 34, { a: 0.3, b: 0.3 }), '#8a90b4', op(0.95)) + P(taper([[-210, -90], [0, -56], [210, -90]], 12), '#fff6e4', op(0.9)) + P(taper([[-300, -50], [0, -14], [300, -50]], 11), '#fff6e4', op(0.7)));
    return g + [[930, 1090], [1370, 1100], [1010, 1160]].map((q, i) => B.spot('x-bub', q[0], q[1], [[0, 0, 15], [26, 24, 8], [-18, 30, 10]].map(b => P(ell(b[0], b[1], b[2]), '#e4f4f6', op(0.5)) + LN(ell(b[0], b[1], b[2]), '#ffffff', 2.4, op(0.9))).join(''), 1, 'raw')).join('') + sparkles([[960, 860, 20]]);
  }, story: [['rock', 'kibune', { y: 8, r: 2, ms: 1200 }], ['rock', 'oboreru', { y: 16, r: 3, ms: 700 }], ['from', 'kai', { x: -170, y: -40, ms: 1800, at: 900 }], ['to', 'oboreru', { x: -110, ms: 2600, at: 3400 }], ['nod', 'usagi', { at: 1200, n: 4 }]] },

  { label: 'みんなで なかよく はたけしごと', text: 'たぬきは こころを いれかえました。\nおばあさんに あやまって、はたけの おてつだい。\nおばあさんも げんきに なって、にっこり。\nみんな なかよく くらしました。おしまい。', draw() { // 13
    let g = land('day', 39, { ridge: 'right', sun: [240, 180, 54], nearPts: null, flowers: 0 }) + tree(1500, 830, 1.4, 6) + at(1120, 780, 0.74, T.houseArt()) + tree(620, 760, 0.6, 5, 'fall') + A.hatake(800, { seed: 12 }) + S.rainbow(620, 800, 520).replace('class="e e-rainbow"', '') + S.vignette();
    g += clouds('day', [[540, 150, 0.9, 4], [1010, 210, 0.7, 9]]) + T.smoke(1200, 420, 0.66);
    const a = [18, -118];
    g += jii(230, 1130, 1.2, { pose: 'wave', expr: 'happy', tap: true }) + baa(520, 1140, 1.2, { arms: [14, -62], expr: 'happy', tap: true });
    g += tanuki(860, 1150, 1.42, { arms: [30, -30], front: true, expr: 'happy', frontProp: at(0, -92, 1, require('../../kaguya/src/art').kago(0, 60, 0.94) + imos([[-36, -26, 0.5, -20], [30, -24, 0.5, 14], [0, -40, 0.62, 4, 1]])), tap: true });
    g += usagi(1230, 1150, 1.5, { arms: a, expr: 'happy', heldR: held(a[1], A.kuwa(), 20), tap: true });
    return g + `<g>${imos([[1060, 1180, 0.8, 10, 1], [1420, 1170, 0.9, -10], [1500, 1150, 0.8, 10, 1]])}</g>` + sparkles([[730, 800, 22], [1000, 780, 18], [1330, 700, 18]]);
  }, story: [['bow', 'tanuki', { at: 600, n: 1, deg: 9 }], ['hop', 'tanuki', { at: 3200, n: 0, h: 24, ms: 760 }], ['wave', 'usagi', { deg: 18, ms: 560 }], ['rock', 'usagi', { r: 2.4, ms: 560 }], ['nod', 'baa', { n: 0, deg: 6, ms: 1500 }], ['wave', 'jii', { deg: 13, ms: 400 }], ['hop', 'jii,baa', { at: 3600, n: 3, h: 24, gap: 150 }]] },
] };

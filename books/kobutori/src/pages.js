// こぶとりじいさん — 13ページの 場面・文章・うごき
'use strict';
const B = require('../../../tools/paint/base'), L = require('../../../tools/paint/land'), F = require('../../../tools/paint/folk'), C = require('../../../tools/paint/cast'), W = require('../../../tools/paint/town'), A = require('./art');
const { P, LN, ell, box, taper, soft, op, bl, at, pv, rg, lg, solid, ground, clip, S, T, e, rng } = B;
const { jii, baa, tonari } = A, { land, clouds, corners, tree, both, held, oni } = C, { sparkles } = T;
const hi = (x, y, r) => soft(ell(x, y, r, r * 0.3), '#ffb860', 0.5, 34) + soft(ell(x, y - 60, r * 1.2, r * 0.8), '#ffb04c', 0.28, 60);
// たきびの あかりに てらされた ひと
const lit = s => L.tone(s, '#d0a8d0', 0.3);

module.exports = { title: 'こぶとりじいさん', grain: 0.16, pages: [
  { label: 'おにたちと おどる こぶの ある おじいさん', text: 'こぶとりじいさん', draw() { // 1
    let g = A.mori('night', 3, { moon: [900, 180, 92] }) + hi(800, 1040, 560) + S.vignette('#0c1030', 0.46);
    g += clouds('night', [[640, 150, 0.7, 4]]);
    g += lit(oni('red', 330, 1080, 1.2, { pose: 'cheer', expr: 'happy', tap: true }) + oni('blue', 1290, 1080, 1.2, { pose: 'cheer', expr: 'happy', tap: true }));
    g += lit(jii(800, 1150, 1.8, { arms: [118, -146], expr: 'happy', tilt: -5, tap: true }));
    return g + corners('night') + C.onpu(560, 600, 1.0, '#ffd860') + C.onpu(1060, 560, 1.0, '#f8a0b0') + sparkles([[620, 420, 22], [1000, 400, 22], [500, 800, 18], [1110, 800, 18]]);
  }, story: [['rock', 'jii', { r: 8, x: 20, ms: 620 }], ['hop', 'jii', { n: 0, h: 34, ms: 620 }], ...both('jii', { deg: 14, ms: 310 }), ['hop', 'oni,oni#1', { n: 0, h: 40, ms: 620, gap: 310 }], ['rock', 'oni,oni#1', { r: 6, ms: 620 }], ...both('oni', { deg: 10, ms: 310 }), ...both('oni#1', { deg: 10, ms: 310 })] },

  { label: 'やまへ しばかりに いく おじいさん', text: 'むかしむかし、ほっぺに おおきな こぶの ある\nおじいさんが いました。\nでも、いつも にこにこ。\nおどりが だいすきな おじいさんです。', draw() { // 2
    let g = land('morning', 6, { ridge: 'left', sun: [1290, 220, 54] }) + tree(1290, 790, 0.9, 5) + at(360, 870, 1.0, T.houseArt()) + S.pathway([[470, 880], [560, 960], [640, 1070], [660, 1220]], [[600, 880], [740, 950], [880, 1070], [1010, 1220]]) + tree(1500, 900, 1.8, 6) + S.vignette();
    g += clouds('morning', [[660, 150, 0.95, 4], [1060, 240, 0.6, 9]]) + T.smoke(480, 380, 0.8) + S.birds([[900, 360, 1], [970, 330, 0.8]]);
    g += baa(430, 1120, 1.2, { pose: 'wave', tap: true });
    g += jii(980, 1140, 1.72, { behind: A.seoi(), arms: [66, -138], expr: 'happy', tilt: 4, tap: true });
    return g + corners('morning') + C.onpu(1230, 640, 0.8, '#e8788a') + C.onpu(760, 660, 0.8, '#5fb0a4') + C.butterfly(700, 860, '#f6d678');
  }, story: [['rock', 'jii', { r: 4, x: 12, ms: 700 }], ['hop', 'jii', { n: 0, h: 20, ms: 700 }], ...both('jii', { deg: 10, ms: 350 }), ['wave', 'baa', { deg: 14, ms: 420 }]] },

  { label: 'あめやどりを する おじいさん', text: 'あるひ、やまで しばかりを していると、\nざあざあ おおあめが ふってきました。\nおじいさんは おおきな きの うろで\nあまやどり。', draw() { // 3
    const u = A.uro(860, 1090, 1.12, { c: '#7f6452' });
    let g = land('day', 9, { ridge: 'twin', sky: 'gray', mt: '#7f8ea4', mist: '#c8d0d0', wm: '#c4d0c4', woods: T.LEAF.far, flowers: 30 }) + L.tone(tree(230, 850, 1.4, 5) + tree(1430, 860, 1.5, 7), '#a8b8c8', 0.5) + `<g>${u.back}</g>` + P(box(0, 0, 1600, 1200), '#4a5f78', op(0.16)) + S.vignette('#2a3444', 0.42);
    g += clouds('dusk', []) + [[260, 120, 1.3, 3], [760, 80, 1.4, 5], [1300, 130, 1.4, 8]].map(q => T.cloud(q[0], q[1], q[2], { seed: q[3], tint: ['#b8c0ca', '#98a4b2', '#6f7c90'] })).join('');
    g += jii(860, 1090, 1.08, { sit: true, pose: 'hold', expr: 'surprised', look: -2, tap: true }) + `<g>${u.front}</g>`;
    g += `<g>${at(1290, 1130, 0.9, A.seoi().replace(/^/, '')).replace('translate(1290 1130)', 'translate(1300 1290)')}</g>`;
    return g + A.ame(46, 5) + [[300, 1130, 60], [560, 1170, 80], [1130, 1180, 70], [1440, 1160, 70]].map(q => `<g class="wv"><g transform="translate(${q[0]} ${q[1]})">${soft(ell(0, 0, q[2], q[2] * 0.2), '#9ab8cc', 0.8, 3)}${LN(ell(0, 0, q[2] * 0.6, q[2] * 0.12), '#eef6fa', 4, op(0.8))}</g></g>`).join('') + corners('day', 60, 1550, { flower: false });
  }, story: [['nod', 'jii', { n: 0, deg: 6, ms: 1700 }], ['shake', 'jii', { deg: 0.8, at: 400, n: 24 }]] },

  { label: 'よるの もりで おにたちが えんかいを はじめる', text: 'いつのまにか ねむってしまい、\nめを さますと、もう まよなか。\nどんどん、ぴーひゃら。\nなんと、おにたちの えんかいです！', draw() { // 4
    const u = A.uro(270, 1130, 1.2, { c: '#4a4058', night: true, lit: true });
    let g = A.mori('night', 12, { moon: [900, 190, 84], near: false }) + tree(1560, 940, 2.0, 6, 'night') + hi(1060, 1000, 480) + `<g>${u.back}</g>` + S.vignette('#0c1030', 0.5);
    g += lit(jii(280, 1130, 1.1, { expr: 'surprised', look: 6, arms: [14, -40], tilt: 8, shadow: false, tap: true })) + `<g>${u.front}</g>`;
    g += lit(oni('green', 860, 930, 0.86, { pose: 'cheer', expr: 'happy', tap: true }) + oni('yellow', 1240, 930, 0.86, { pose: 'cheer', expr: 'happy', tap: true }));
    g += A.takibi(1060, 1050, 1.3);
    g += lit(oni('blue', 790, 1150, 1.1, { arms: [20, -90], expr: 'happy', heldR: held(-90, A.sakazuki(), 0, 0, 20), tap: true }) + oni('red', 1370, 1150, 1.16, { arms: [92, -120], expr: 'open', tap: true })) + A.taiko(1160, 1180, 0.9);
    return g + C.onpu(960, 640, 0.9, '#ffd860') + C.onpu(1180, 600, 0.9, '#f8a0b0') + C.onpu(1070, 540, 0.8, '#90d8c0');
  }, story: [['from', 'jii', { x: -60, ms: 1600 }], ['shake', 'jii', { deg: 0.8, at: 1600, n: 24 }], ['hop', 'oni,oni#1', { n: 0, h: 32, ms: 620, gap: 200 }], ...both('oni', { deg: 11, ms: 310 }), ...both('oni#1', { deg: 11, ms: 310 }), ['wave', 'oni#2', { deg: 6, ms: 900 }], ['wave', 'oni#3', { deg: 20, ms: 310 }], ['wave', 'oni#3', { part: '.p-armL', deg: 20, ms: 310 }], ['hop', 'taiko', { n: 0, h: 5, ms: 310 }]] },

  { label: 'おどりたくて むずむずする おじいさん', text: 'はじめは こわかった おじいさん。\nでも、たいこの おとを きいていると……\nむず、むずむず。\n「ああ、おどりたくて たまらない！」', draw() { // 5
    let g = A.mori('night', 15, { moon: [330, 200, 84], near: false, skip: [0] }) + tree(60, 940, 2.0, 11, 'night') + hi(420, 900, 300) + S.vignette('#0c1030', 0.46);
    g += lit(oni('blue', 250, 880, 0.6, { pose: 'cheer', expr: 'happy' }) + oni('red', 590, 880, 0.6, { pose: 'cheer', expr: 'happy' })) + A.takibi(420, 900, 0.7);
    // てまえの 木の かげ
    const c = '#4a4058', R = rng(6);
    g += lit(jii(960, 1150, 1.9, { arms: [40, -122], expr: 'open', look: -5, tilt: -7, tap: true }));
    g += `<g>${solid('M1230 1230C1320 1120 1340 960 1330 760C1322 620 1352 520 1340 380C1330 240 1310 120 1290 -30L1660 -30V1230Z', c, { s: 40, in: B.strands(Array.from({ length: 60 }, () => { const a = R.in(1290, 1600), b = R() * 1150, l = R.in(80, 220); return [[a, b], [a + R.pm(9), b + l / 2], [a, b + l]]; }), 13, B.dark(c, 0.5), 0.5) + B.strands(Array.from({ length: 30 }, () => { const a = R.in(1300, 1460), b = R() * 1150, l = R.in(60, 160); return [[a, b], [a + R.pm(9), b + l / 2], [a, b + l]]; }), 9, B.light(c, 0.3), 0.4) })}${T.foliage([[1290, 1190, 80], [1420, 1200, 90], [1560, 1190, 80]], T.LEAF.night, 5, { size: 15 })}</g>`;
    return g + C.onpu(700, 620, 1.0, '#ffd860') + C.onpu(620, 520, 0.8, '#f8a0b0') + C.onpu(1180, 560, 0.9, '#90d8c0') + corners('night', 60, 1100, { flower: false }) + sparkles([[760, 760, 18]]);
  }, story: [['rock', 'jii', { r: 3, x: 8, ms: 310 }], ['hop', 'jii', { n: 0, h: 14, ms: 310 }], ...both('jii', { deg: 9, ms: 155 }), ['nod', 'jii', { n: 0, deg: 6, ms: 620 }], ['hop', 'oni,oni#1', { n: 0, h: 22, ms: 620, gap: 310 }], ...both('oni', { deg: 11, ms: 310 }), ...both('oni#1', { deg: 11, ms: 310 })] },

  { label: 'おにの まえに とびだして おどる おじいさん', text: 'おじいさんは ぴょーんと とびだして、\nおどりだしました。\n「あ、それそれ！ よいよい！」\nおにたちは びっくり！', draw() { // 6
    let g = A.mori('night', 18, { moon: [1280, 200, 84] }) + hi(800, 1050, 560) + S.vignette('#0c1030', 0.46);
    g += lit(oni('green', 540, 900, 0.82, { pose: 'shake', expr: 'surprised', tap: true }) + oni('yellow', 1080, 900, 0.82, { pose: 'shake', expr: 'surprised', tap: true }));
    g += lit(oni('red', 260, 1140, 1.3, { arms: [120, -120], expr: 'surprised', look: 5, tap: true }) + oni('blue', 1350, 1140, 1.3, { arms: [120, -120], expr: 'surprised', look: -5, tap: true }));
    g += e('tobu', 810, 1050, 1, {}, `<g transform="rotate(-7)">${lit(jii(0, 0, 1.6, { shadow: false, arms: [70, -150], expr: 'happy', tilt: -5, tap: true }))}</g>`);
    g += e('kage', 810, 1130, 1, {}, ground(150, 22));
    return g + C.pikkuri(260, 570, 1.1) + C.pikkuri(1350, 570, 1.1) + sparkles([[620, 540, 24], [1010, 540, 26], [810, 420, 22], [590, 960, 18], [1040, 960, 18]]);
  }, story: [['path', 'tobu', { ms: 1200, pts: [[0, 480, -260, 40, 0.6, 0], [0.4, 150, -380, 14, 0.9, 1], [0.8, 0, 40, 0, 1, 1], [1, 0, 0, 0, 1, 1]] }], ['hop', 'tobu', { at: 1300, n: 0, h: 60, ms: 640 }], ['rock', 'tobu', { r: 8, x: 26, ms: 640 }], ...both('jii', { deg: 16, ms: 320 }), ['shake', 'oni,oni#1,oni#2,oni#3', { deg: 1.6, at: 800, n: 18 }], ['hop', 'oni,oni#1,oni#2,oni#3', { at: 700, n: 1, h: 60 }]] },

  { label: 'たきびを かこんで みんなで おどる', text: '「これは おもしろい！」\nおにも いっしょに おどりだします。\nどんどこ、ぴーひゃら、あ、それそれ。\nもりは おおにぎわい。', draw() { // 7
    let g = A.mori('night', 21, { moon: [800, 180, 90] }) + hi(800, 1030, 620) + S.vignette('#0c1030', 0.44);
    g += A.taru(170, 1010, 0.9) + A.taru(300, 1040, 0.8);
    g += lit(oni('green', 560, 900, 0.86, { pose: 'cheer', expr: 'happy', tap: true }) + oni('yellow', 800, 880, 0.82, { pose: 'cheer', expr: 'happy', tap: true }) + oni('pink', 1050, 900, 0.86, { pose: 'cheer', expr: 'happy', tap: true }));
    g += A.takibi(800, 1060, 1.36);
    g += lit(oni('blue', 1330, 1150, 1.26, { arms: [140, -60], expr: 'happy', tap: true }) + jii(480, 1150, 1.5, { arms: [60, -148], expr: 'happy', tilt: 5, tap: true }) + oni('red', 1070, 1170, 1.0, { arms: [60, -140], expr: 'happy', tap: true }));
    return g + `<g>${A.ofuda(770, 1172, 1)}</g>` + [[330, 640, '#ffd860'], [690, 560, '#f8a0b0'], [940, 580, '#90d8c0'], [1240, 640, '#b8a8f8']].map(q => C.onpu(q[0], q[1], 0.9, q[2])).join('') + sparkles([[640, 700, 20], [980, 720, 20]]);
  }, story: [['hop', 'oni,oni#1,oni#2', { n: 0, h: 36, ms: 620, gap: 100 }], ['rock', 'oni,oni#1,oni#2', { r: 8, x: 16, ms: 620 }], ...both('oni', { deg: 13, ms: 310 }), ...both('oni#1', { deg: 13, ms: 310 }), ...both('oni#2', { deg: 13, ms: 310 }), ['rock', 'jii', { r: 8, x: 22, ms: 620 }], ['hop', 'jii', { n: 0, h: 36, ms: 620 }], ...both('jii', { deg: 14, ms: 310 }), ['rock', 'oni#3', { r: -7, x: -18, ms: 620 }], ['hop', 'oni#3', { n: 0, h: 34, ms: 620 }], ...both('oni#3', { deg: 14, ms: 310 }), ['rock', 'oni#4', { r: 7, x: 18, ms: 620 }], ['hop', 'oni#4', { n: 0, h: 30, ms: 620 }], ...both('oni#4', { deg: 14, ms: 310 })] },

  { label: 'こぶを とってもらう おじいさん', text: '「あしたも きっと くるんだぞ。\nやくそくに、この こぶを あずかろう」\nおにが こぶを つまむと、ぽんっ！\nちっとも いたくありません。', draw() { // 8
    let g = land('dusk', 24, { ridge: 'right', stars: 40, moon: [260, 220, 66] }) + tree(420, 790, 0.9, 5, 'duskfar') + tree(1150, 790, 0.8, 7, 'duskfar') + tree(60, 960, 2.2, 11, 'duskfar') + tree(1550, 950, 2.0, 6, 'duskfar') + S.vignette('#1c1838', 0.44);
    g += lit(jii(500, 1150, 1.8, { kobu: false, arms: [44, -44], expr: 'surprised', tap: true }));
    g += lit(oni('red', 1160, 1150, 1.7, { arms: [104, -20], expr: 'happy', look: -4, tap: true }));
    g += L.glow(806, 640, 190) + A.kobuBall(806, 640, 1.8);
    return g + [-1, 1].map(k => C.pikkuri(806, 560, 1.1)).slice(0, 1).join('') + corners('dusk', 60, 1550, { flower: false }) + sparkles([[700, 560, 26], [910, 570, 26], [806, 760, 20], [660, 700, 18]]);
  }, story: [['path', 'kobu', { ms: 1500, at: 500, pts: [[0, -156, 60, 0, 1], [0.3, -150, 60, 0, 1.1], [0.42, -60, -20, 40, 0.86], [0.7, 0, -30, 180, 1.1], [1, 0, 0, 360, 1]] }], ['rock', 'kobu', { y: 8, r: 6, ms: 900, at: 2000 }], ['shake', 'jii', { deg: 1.4, at: 900, n: 8 }], ['hop', 'jii', { at: 2000, n: 3, h: 40 }], ['wave', 'oni', { part: '.p-armL', deg: 6, ms: 700, at: 1800 }], ['nod', 'oni', { n: 0, deg: 5, ms: 1400 }]] },

  { label: 'つるつるの ほっぺで かえってきた おじいさん', text: 'あさに なって、おじいさんは いえに かえりました。\n「おばあさん、みておくれ！」\n「まあ、ほっぺが つるつる！」\nふたりは おおよろこび。', draw() { // 9
    let g = land('morning', 27, { ridge: 'soft', sun: [1040, 370, 60] }) + tree(1290, 790, 0.9, 5) + at(400, 870, 1.08, T.houseArt()) + tree(1500, 900, 1.7, 6) + S.pathway([[520, 880], [620, 960], [700, 1070], [720, 1220]], [[650, 880], [810, 950], [960, 1070], [1080, 1220]]) + S.vignette();
    g += clouds('morning', [[660, 150, 0.95, 4], [1300, 190, 0.7, 9]]) + T.smoke(520, 330, 0.8);
    g += baa(620, 1140, 1.5, { pose: 'cheer', expr: 'joytears', tap: true }) + jii(1080, 1140, 1.64, { kobu: false, arms: [144, -40], expr: 'happy', tap: true });
    return g + corners('morning') + sparkles([[1210, 740, 26], [1240, 830, 18], [940, 640, 18], [820, 760, 18]]) + T.petals(4, 6, 200, 200, 1200, 700);
  }, story: [['from', 'jii', { x: 320, ms: 1800 }], ['hop', 'jii', { at: 1800, n: 0, h: 30, ms: 680 }], ['wave', 'jii', { part: '.p-armL', deg: 12, ms: 340 }], ['hop', 'baa', { at: 1500, n: 0, h: 38, ms: 640 }], ...both('baa', { deg: 13, ms: 320 })] },

  { label: 'はなしを きいて うらやましがる となりの おじいさん', text: 'となりの おじいさんにも、\nほっぺに こぶが ありました。\n「わしの こぶも とってもらおう！」\nよるを まって、やまへ でかけます。', draw() { // 10
    let g = L.room({ wall: ['#8a6848', '#c8a070', '#b28a5a'], wood: '#5f4634', seed: 30, glow: [800, 720, 440] }) + L.windowBox(620, 190, 360, 300, land('day', 5, { sun: [400, 200, 60] }) + tree(1050, 900, 1.8, 5), { wood: '#5f4634', bars: 1 }) + L.irori(800, 1060, 1.0) + L.gloom(800, 820, '#2a1810', 0.42);
    g += L.fire(800, 1040, 0.7) + L.pot(800, 830, 0.8);
    g += jii(330, 1140, 1.5, { sit: true, kobu: false, arms: [20, -62], expr: 'happy', look: 3, tap: true });
    g += tonari(1250, 1140, 1.56, { sit: true, arms: [58, -20], expr: 'surprised', look: -4, tap: true });
    return g + `<g>${C.ochawan(560, 1160, 1.4)}${C.ochawan(1030, 1160, 1.4, '#a87a6a')}</g>` + T.smoke(800, 700, 0.7) + C.pikkuri(1250, 520, 1.1);
  }, story: [['nod', 'jii', { n: 0, deg: 6, ms: 1300 }], ['wave', 'jii', { deg: 9, ms: 500 }], ['hop', 'tonari', { at: 1200, n: 3, h: 24 }], ['wave', 'tonari', { part: '.p-armL', deg: 5, ms: 260 }], ['nod', 'tonari', { n: 0, deg: -6, ms: 1500 }]] },

  { label: 'こわくて うまく おどれない となりの おじいさん', text: 'ところが、となりの おじいさんは\nおにが こわくて ぶるぶる ぶるぶる。\nあしは よろよろ、こえは へろへろ。\nおどりに なりません。', draw() { // 11
    let g = A.mori('night', 33, { moon: [1290, 210, 84] }) + hi(860, 1040, 520) + S.vignette('#0c1030', 0.48);
    g += lit(oni('green', 900, 890, 0.82, { pose: 'hips', arms: [40, -40], expr: 'grumpy', look: -3, tap: true }) + oni('yellow', 1160, 900, 0.86, { arms: [40, -40], expr: 'sorry', look: -3, tap: true })) + A.takibi(720, 1000, 1.0);
    g += L.tone(tonari(440, 1150, 1.66, { arms: [84, -110], expr: 'sorry', look: 4, tilt: -9, tap: true }), '#b0a8e0', 0.34);
    g += lit(oni('red', 1290, 1160, 1.5, { arms: [44, -44], expr: 'grumpy', look: -5, tap: true }));
    return g + corners('night', 60, 1550, { flower: false }) + e('ase', 440, 700, 1, {}, [[-150, 0], [150, 20], [-170, 90]].map(q => at(q[0], q[1], 0.9, P('M0 -20C12 0 16 10 12 20C6 32 -6 32 -12 20C-16 10 -12 0 0 -20Z', '#a8d8ef') + P(ell(-4, 14, 4), '#fff'))).join(''));
  }, story: [['shake', 'tonari', { deg: 1.8, n: 0, ms: 90 }], ['rock', 'tonari', { r: 7, x: 24, ms: 1100 }], ...both('tonari', { deg: 9, ms: 180 }), ['path', 'ase', { n: 0, ms: 1100, pts: [[0, 0, 0, 0, 0.6, 0], [0.3, 0, 0, 0, 1, 1], [1, 0, 90, 0, 1, 0]] }], ['nod', 'oni,oni#1,oni#2', { n: 0, deg: 5, ms: 1500 }]] },

  { label: 'こぶが ふたつに なった となりの おじいさん', text: '「なんだ、へたくそだなあ。\nこの こぶは かえすぞ、それっ！」\nぺたん！\nあらあら、こぶが ふたつに なってしまいました。', draw() { // 12
    let g = land('dusk', 36, { ridge: 'twin', stars: 40 }) + tree(1120, 790, 0.9, 5, 'duskfar') + tree(440, 790, 0.8, 7, 'duskfar') + tree(1550, 950, 2.2, 6, 'duskfar') + tree(50, 950, 2.0, 11, 'duskfar') + S.vignette('#1c1838', 0.44);
    g += lit(oni('red', 1200, 1150, 1.6, { arms: [100, -30], expr: 'happy', look: -4, tap: true }));
    g += L.tone(tonari(570, 1150, 1.86, { two: true, arms: [120, -120], expr: 'surprised', tap: true }), '#c8b0e0', 0.24);
    return g + corners('dusk', 60, 1550, { flower: false }) + C.pikkuri(570, 260, 1.2) + C.pikkuri(860, 620, 0.9) + sparkles([[820, 760, 22]]);
  }, story: [['shake', 'tonari', { deg: 3, n: 8, at: 300 }], ['hop', 'tonari', { at: 300, n: 1, h: 50 }], ['wave', 'oni', { part: '.p-armL', deg: 14, ms: 340, n: 4 }], ['nod', 'tonari', { n: 0, deg: 9, ms: 1200, at: 1500 }], ...both('tonari', { deg: 7, ms: 300 }), ['nod', 'oni', { n: 0, deg: 5, ms: 1400 }]] },

  { label: 'みんなで たのしく おどる', text: 'しょんぼりする となりの おじいさんに、\nやさしい おじいさんが いいました。\n「いっしょに おどれば たのしいよ」\nそれそれ、よいよい！ みんな にっこり。おしまい。', draw() { // 13
    let g = land('eve', 39, { ridge: 'soft', sun: [800, 440, 62] }) + tree(80, 950, 2.0, 11, 'eve') + tree(1520, 950, 2.1, 6, 'eve') + at(360, 820, 0.7, T.houseArt({ evening: true })) + at(1230, 820, 0.7, T.houseArt({ evening: true, seed: 4 })) + S.vignette('#4a2430', 0.34);
    g += clouds('eve', [[430, 170, 0.85, 5], [1190, 180, 0.8, 8]]) + [[330, 250], [560, 200], [1040, 200], [1270, 250]].map(q => L.chochin(q[0], q[1] - 30, 1.1)).join('');
    g += C.mura(1, 250, 1050, 1.0, { pose: 'cheer', tap: true }) + C.mura(0, 1360, 1050, 1.0, { pose: 'cheer', tap: true });
    g += jii(630, 1150, 1.5, { kobu: false, arms: [66, -146], expr: 'happy', tilt: 5, tap: true }) + tonari(980, 1150, 1.5, { two: true, arms: [146, -66], expr: 'happy', tilt: -5, tap: true });
    g += baa(330, 1170, 1.24, { arms: [140, -66], expr: 'happy', tap: true }) + C.ko(1, 1270, 1170, 1.2, { arms: [66, -146], tap: true });
    return g + corners('eve') + [[480, 640, '#e8788a'], [810, 560, '#f0a83c'], [1140, 640, '#5fb0a4']].map(q => C.onpu(q[0], q[1], 0.9, q[2])).join('') + sparkles([[800, 720, 20]]);
  }, story: [['rock', 'jii,tonari,baa,ko', { r: 7, x: 18, ms: 640 }], ['hop', 'jii,tonari,baa,ko', { n: 0, h: 30, ms: 640, gap: 80 }], ['hop', 'mura,mura#1', { n: 0, h: 24, ms: 640, gap: 320 }], ...both('jii', { deg: 14, ms: 320 }), ...both('tonari', { deg: 14, ms: 320 }), ...both('baa', { deg: 12, ms: 320 }), ...both('ko', { deg: 13, ms: 320 }), ...both('mura', { deg: 11, ms: 320 }), ...both('mura#1', { deg: 11, ms: 320 })] },
] };

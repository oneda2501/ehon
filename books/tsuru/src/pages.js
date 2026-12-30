// つるの おんがえし — 13ページの 場面・文章・うごき（うごかない物を先に、うごく部品をあとに書く）
'use strict';
const B = require('../../../tools/paint/base'), L = require('../../../tools/paint/land'), F = require('../../../tools/paint/folk'), A = require('./art');
const { P, LN, ell, box, taper, soft, op, bl, at, pv, rg, lg, solid, S, T, e, rng } = B;
const { jii, baa, musume, tsuru, snowmt, FIELD, pineRow, karekusa } = A;
const { cloud, sparkles } = T;
const FAR = p => S.woods(712, { pal: p || T.LEAF.snowfar, seed: 6, mist: '#f0eef0' });
const dimN = (s, k = 0.28) => L.tone(s, '#98a4e0', k, L.LAMP);
const WARM = ['#ffe9cc', '#f0c4bc', '#b8a4c4'], COLD = ['#fbfaf8', '#dde4ee', '#aab8d0'];
const NIGHTROOM = { wall: ['#5a4234', '#8f6a4a', '#7a5840'], floor: ['#4a3226', '#74503a', '#5c3e2c'], wood: '#4a3428' };
const flap = (deg = 1) => [['wave', 'tsuru', { part: '.p-wingF', deg: 14 * deg, ms: 420 }], ['wave', 'tsuru', { part: '.p-wingC', deg: -14 * deg, ms: 420 }]];

module.exports = { title: 'つるの おんがえし', pages: [
  { label: 'ゆうやけの ゆきのを とぶ つる', text: 'つるの おんがえし', draw() { // 1
    let g = L.sky('snowdawn', { sun: [820, 560, 70], seed: 3 }) + snowmt(4, '#8f94c0', '#fbdcc8') + FAR(['#8a90b8', '#a09cc0', '#b8acc8', '#d0c0cc', '#ecdcd8']) + L.snowfield(FIELD, { pal: 'dawn', seed: 5 }) + at(800, 1050, 0.62, L.snowhouse({ evening: true, snow: 'dawn' })) + pineRow([[190, 1010, 1.0, 3], [350, 930, 0.62, 5], [1420, 1000, 0.98, 7], [1260, 920, 0.6, 9]], { snow: 'dawn' }) + S.vignette('#4a3a5a', 0.3);
    g += cloud(270, 190, 0.9, { seed: 4, tint: WARM }) + cloud(1370, 160, 0.8, { seed: 7, tint: WARM });
    g += tsuru(770, 560, 1.26, { pose: 'fly', expr: 'happy', tap: true });
    return g + L.snowfall(15, 4) + sparkles([[430, 330, 18], [1180, 300, 20], [1010, 620, 16]]);
  }, story: [['path', 'tsuru', { ms: 5200, ease: 'cubic-bezier(.2,.7,.3,1)', pts: [[0, -1100, 220, -8, 0.8], [0.6, -200, -20, -4, 0.96], [1, 0, 0, 0, 1]] }], ['circle', 'tsuru', { x: 70, y: 26, ms: 9000 }], ['nod', 'tsuru', { n: 0, deg: 4, ms: 2600 }]] },

  { label: 'ゆきの むらの いえと おじいさん おばあさん', text: 'むかしむかし、ゆきの ふる やまの むらに、\nやさしい おじいさんと おばあさんが\nすんで いました。', draw() { // 2
    let g = L.sky('snow', { seed: 6 }) + snowmt(6) + FAR() + L.snowfield(FIELD, { seed: 7 }) + pineRow([[90, 960, 1.15, 3], [270, 880, 0.8, 5], [1530, 960, 1.15, 7], [1380, 860, 0.7, 9]]) + at(690, 940, 1.16, L.snowhouse({ evening: true, seed: 5 })) + soft(ell(690, 990, 300, 40), '#ffe0a0', 0.4, 20) + S.vignette('#3a4a6a', 0.28);
    g += cloud(420, 150, 0.9, { seed: 3, tint: COLD }) + cloud(1220, 170, 1, { seed: 8, tint: COLD }) + T.smoke(850, 340, 1);
    g += jii(1050, 1130, 1.1, { pose: 'wave', expr: 'happy', tap: true }) + baa(1330, 1134, 1.08, { pose: 'hold', expr: 'smile', tap: true });
    return g + karekusa(80, 1206, 1.2, 4) + karekusa(480, 1210, 1.0, 9) + L.snowfall(15, 7);
  }, story: [['from', 'jii', { x: -200, o: 0, ms: 1400 }], ['from', 'baa', { x: -200, o: 0, ms: 1400, at: 400 }], ['wave', 'jii', { ms: 460, at: 1200 }], ['hop', 'jii', { at: 1800, n: 2, h: 22 }], ['nod', 'baa', { at: 2000, n: 4 }]] },

  { label: 'わなに かかった つると おじいさん', text: 'ある さむい ゆきの ひ。\nまちへ いく とちゅうで、おじいさんは\nわなに かかった つるを みつけました。', draw() { // 3
    let g = L.sky('snow', { seed: 9 }) + snowmt(9, '#93a2c0') + FAR() + L.snowfield(FIELD, { seed: 9 }) + at(170, 950, 1.35, L.baretree(5, { snow: true }).svg) + at(1470, 930, 1.05, L.baretree(12, { snow: true }).svg) + pineRow([[660, 790, 0.4, 3], [760, 780, 0.32, 5], [1240, 790, 0.42, 7]]) + A.wana(860, 1090, 1.15) + S.vignette('#3a4a6a', 0.28);
    g += cloud(520, 160, 0.9, { seed: 5, tint: COLD });
    g += jii(480, 1120, 1.26, { behind: A.takigi(), arms: [36, -58], expr: 'surprised', look: 3, tap: true }) + tsuru(1170, 1110, 1.22, { pose: 'spread', expr: 'sad', flip: true, tap: true });
    return g + karekusa(90, 1206, 1.3, 4) + karekusa(860, 1206, 0.9, 6) + karekusa(1520, 1206, 1.3, 9) + L.snowfall(15, 9);
  }, story: [...flap(1.1), ['shake', 'tsuru', { deg: 1.5, ms: 140, n: 0 }], ['nod', 'tsuru', { n: 0, deg: 9, ms: 1100 }], ['from', 'jii', { x: -460, ms: 2800 }], ['rock', 'jii', { y: 8, ms: 340, n: 9 }], ['hop', 'jii', { at: 3000, h: 36 }], ['wave', 'jii', { at: 3400, deg: 9 }]] },

  { label: 'おじいさんが つるの わなを ほどく', text: '「おお、かわいそうに。いま はずして あげようね」\nおじいさんは そっと、\nわなを ほどいて あげました。', draw() { // 4
    let g = L.sky('snow', { seed: 12, sun: [420, 190, 56] }) + snowmt(12, '#93a2c0') + FAR() + L.snowfield(FIELD, { seed: 12 }) + at(1500, 930, 1.2, L.baretree(8, { snow: true }).svg) + pineRow([[140, 870, 0.8, 3], [280, 820, 0.5, 5]]) + A.rope(800, 1126, 1.25) + S.vignette('#3a4a6a', 0.26);
    g += cloud(900, 150, 0.95, { seed: 6, tint: COLD });
    g += tsuru(560, 1090, 1.34, { expr: 'happy', tap: true }) + jii(1080, 1150, 1.42, { sit: true, arms: [58, -20], front: true, expr: 'gentle', tap: true });
    return g + karekusa(80, 1206, 1.3, 4) + karekusa(1530, 1206, 1.3, 9) + L.snowfall(13, 12) + sparkles([[700, 520, 18], [420, 700, 14], [850, 900, 16]]);
  }, story: [['wave', 'jii', { part: '.p-armL', deg: 7, ms: 420 }], ['nod', 'jii', { n: 4, at: 600 }], ['nod', 'tsuru', { n: 0, deg: 7, ms: 1600 }], ['hop', 'tsuru', { at: 3200, n: 3, h: 34 }]] },

  { label: 'そらへ とんで いく つる', text: 'つるは「こう、こう」と うれしそうに ないて、\nそらへ たかく とんで いきました。', draw() { // 5
    let g = L.sky('day', { seed: 14, sun: [1330, 210, 60] }) + snowmt(14, '#8fa6cc', '#f0ece4') + FAR() + L.snowfield([[-60, 780], [400, 752], [900, 776], [1300, 756], [1660, 772]], { seed: 14 }) + pineRow([[1500, 1000, 1.1, 3], [1340, 910, 0.7, 5], [1160, 850, 0.42, 7], [90, 900, 0.7, 9]]) + S.vignette('#3a4a6a', 0.24);
    g += cloud(330, 170, 1.1, { seed: 7 }) + cloud(1130, 350, 0.7, { seed: 4 });
    g += tsuru(900, 540, 1.2, { pose: 'fly', expr: 'happy', tap: true }) + jii(370, 1130, 1.2, { pose: 'wave', expr: 'happy', behind: A.takigi(), tap: true });
    return g + karekusa(620, 1206, 1.0, 4) + karekusa(1520, 1206, 1.2, 9) + sparkles([[620, 380, 18], [1240, 560, 20], [820, 660, 14]]);
  }, story: [['path', 'tsuru', { ms: 5600, ease: 'cubic-bezier(.3,.5,.3,1)', pts: [[0, -260, 560, -14, 0.8], [0.4, -240, 160, -16, 0.92], [1, 0, 0, 0, 1]] }], ['circle', 'tsuru', { x: 120, y: 44, ms: 8000, at: 5600 }], ['wave', 'jii', { ms: 440 }], ['hop', 'jii', { at: 2600, n: 3, h: 28 }], ['nod', 'jii', { n: 3, deg: -6, at: 900 }]] },

  { label: 'よるに たずねて きた むすめ', text: 'その よる、とん とん、と とを たたく おと。\n「みちに まよって しまいました。\nひとばん とめて くださいな」\nそこには、うつくしい むすめが たって いました。', draw() { // 6
    let g = L.sky('night', { seed: 16, stars: 90, moon: [330, 230, 84] }) + S.range([[-60, 640], [160, 520], [330, 430], [520, 560], [760, 610], [1660, 640]], 720, '#4a5a96', { snow: true, seed: 6, mist: '#8a98cc' }).split('#fbf6ec').join('#a9b8de') + FAR(T.LEAF.nightfar) + L.snowfield(FIELD, { pal: 'night', seed: 16 }) + pineRow([[120, 960, 1.1, 3], [300, 870, 0.66, 5]], { snow: 'night', c: ['#16323e', '#22494e', '#35645e'] }) + at(1130, 1000, 1.62, L.night(L.snowhouse({ evening: true, snow: 'night', seed: 5 }), 0.4)) + soft(ell(1000, 1060, 460, 70), '#ffd98a', 0.42, 34) + S.vignette('#0c1434', 0.44);
    g += jii(960, 1120, 1.14, { expr: 'surprised', arms: [34, -10], tap: true, look: -2 }) + baa(1220, 1124, 1.12, { expr: 'gentle', pose: 'hold', tap: true }) + dimN(musume(560, 1134, 1.3, { pose: 'hold', expr: 'smile', tap: true, shoulders: soft(ell(-46, -262, 28, 9), '#fff', 0.9, 2) + soft(ell(46, -262, 28, 9), '#fff', 0.9, 2) }), 0.16);
    return g + L.snowfall(16, 16);
  }, story: [['from', 'musume', { x: -420, ms: 2800 }], ['bow', 'musume', { at: 3000, deg: 8, n: 2 }], ['from', 'jii', { x: 90, o: 0, ms: 900, at: 2600 }], ['from', 'baa', { x: 90, o: 0, ms: 900, at: 3000 }], ['hop', 'jii', { at: 3600, h: 26 }], ['nod', 'baa', { at: 4400, n: 4 }]] },

  { label: 'むすめが はたを おらせて と たのむ', text: 'むすめは、ふたりの こどもに なりました。\nある ひ、むすめは いいました。\n「はたを おらせて ください。\nでも、けっして のぞかないで くださいね」', draw() { // 7
    const out = L.sky('snow', { seed: 3 }) + snowmt(3) + L.snowfield(FIELD, { seed: 3 }) + pineRow([[620, 1000, 1.5, 3], [1060, 980, 1.2, 5]]);
    let g = L.room({ glow: [800, 960, 400] }) + L.windowBox(300, 240, 330, 280, out) + L.shoji(960, 216, 400, 540, { nx: 4, ny: 6 }) + L.irori(800, 1060, 1.02) + L.gloom(800, 820, '#2a1620', 0.36) + soft(ell(1160, 1000, 340, 180), '#fff4d0', 0.24, 60);
    g += L.fire(800, 1056, 1.05) + L.pot(800, 900, 0.86);
    return g + jii(250, 1130, 1.22, { sit: true, expr: 'gentle', tap: true, look: 3 }) + baa(540, 1150, 1.18, { sit: true, expr: 'smile', tap: true, look: 3 }) + musume(1290, 1140, 1.26, { sit: true, pose: 'hold', expr: 'open', tap: true, flip: true });
  }, story: [['bow', 'musume', { at: 700, deg: 7, n: 2 }], ['nod', 'jii', { at: 2600, n: 4 }], ['nod', 'baa', { at: 3000, n: 4 }], ['nod', 'musume', { at: 5400, n: 3, deg: -5 }]] },

  { label: 'よるに はたを おる おと', text: 'とん からり、とん からり。\nむすめは みっか みばん、\nやすまずに はたを おりつづけました。', draw() { // 8
    let g = L.room({ ...NIGHTROOM, glow: [1090, 600, 480], posts: [150, 640, 1500] }) + L.shoji(730, 190, 730, 580, { lit: true, nx: 6, ny: 6, c: '#ffdf9a', lo: '#d08a48' }) + soft('M730 780L1460 780L1590 1200L560 1200Z', '#ffd98a', 0.4, 34) + L.andon(170, 1020, 1.3) + L.gloom(900, 620, '#1a1022', 0.62);
    // しょうじに うつる かげ
    const c = '#7a4a34'; g += e('kage', 1000, 768, 1, {}, `<g data-paint="raw" opacity="0.62">${P('M-120 0C-128 -80 -96 -130 -76 -170C-94 -200 -90 -250 -40 -256C16 -254 22 -206 4 -176C30 -140 60 -100 64 0Z', c, bl(3))}${P(ell(-86, -228, 24, 20), c, bl(3))}${P(taper([[-6, -140], [60, -128], [118, -140]], 34), c, bl(3))}</g>`);
    g += e('hatakage', 1240, 768, 1, {}, `<g data-paint="raw" opacity="0.5">${P(box(-120, -400, 18, 400) + box(104, -400, 18, 400) + box(-134, -408, 268, 18) + box(-134, -150, 268, 20), c, bl(3))}${Array.from({ length: 12 }, (_, i) => LN(`M${-92 + i * 17} -390V-150`, c, 3, op(0.6))).join('')}</g>`);
    return g + jii(700, 1160, 1.12, { sit: true, expr: 'surprised', look: 3 }) + baa(440, 1164, 1.1, { sit: true, expr: 'smile', look: 3 }) + sparkles([[1100, 300, 16], [860, 380, 14], [1360, 620, 16]]);
  }, story: [['rock', 'kage', { x: 9, r: 2.4, ms: 620 }], ['rock', 'hatakage', { x: 3, ms: 310 }], ['nod', 'jii', { n: 0, ms: 2400, deg: 6 }], ['nod', 'baa', { n: 0, ms: 2800, deg: 5 }], ['to', 'jii', { x: 14, r: 2, ms: 1600, at: 1500 }]] },

  { label: 'むすめが ひかる ぬのを わたす', text: '「おじいさん、おばあさん、これを どうぞ」\nそれは ひかりかがやく、\nそれは それは うつくしい ぬのでした。', draw() { // 9
    let g = L.room({ glow: [860, 880, 520] }) + L.shoji(560, 216, 720, 540, { nx: 6, ny: 6 }) + L.gloom(860, 840, '#2a1620', 0.44);
    g += L.rays(890, 900, 620, 14, '#fff3c4', 50) + L.glow(890, 900, 400);
    g += jii(260, 1130, 1.26, { sit: true, expr: 'surprised', arms: [40, -40], look: 3, tap: true }) + baa(570, 1150, 1.2, { sit: true, expr: 'happy', pose: 'pray', tap: true }) + musume(1240, 1140, 1.34, { sit: true, arms: [72, -14], expr: 'happy', tap: true });
    g += e('nuno', 905, 1000, 1.32, { tap: true }, A.nuno());
    return g + sparkles([[760, 800, 26], [1040, 820, 28], [900, 700, 22], [820, 1060, 18], [1000, 1080, 18], [720, 640, 16], [1080, 620, 16]]);
  }, story: [['from', 'nuno', { x: 200, y: -10, s: 0.6, o: 0, ms: 2000 }], ['rock', 'nuno', { y: 5, ms: 1400 }], ['wave', 'musume', { part: '.p-armL', deg: 5, ms: 900 }], ['hop', 'jii', { at: 1800, n: 2, h: 26 }], ['wave', 'jii', { at: 1800, deg: 11 }], ['wave', 'jii', { at: 1800, deg: 11, part: '.p-armL' }], ['nod', 'baa', { at: 2200, n: 5 }], ['nod', 'musume', { at: 3400, n: 3 }]] },

  { label: 'ふたりが そっと しょうじを のぞく', text: 'むすめは また、はたを おりはじめました。\nふたりは どうしても きに なって、\nそっと しょうじを のぞいて しまいました。', draw() { // 10
    const out = L.sky('night', { seed: 5, stars: 50, moon: [960, 460, 170] }) + at(560, 1260, 2.2, L.night(L.baretree(5, { snow: true }).svg));
    let g = L.room({ ...NIGHTROOM, glow: [1130, 640, 420], posts: [120, 760, 1530] }) + L.roundWindow(440, 420, 190, out, { wood: '#4a3428' }) + L.shoji(850, 190, 290, 580, { lit: true, nx: 3, ny: 6, c: '#ffdf9a', lo: '#d08a48', mid: false }) + L.shoji(1220, 190, 290, 580, { lit: true, nx: 3, ny: 6, c: '#ffdf9a', lo: '#d08a48', mid: false }) + P(box(1152, 196, 58, 580), '#fff6cc') + soft(box(1140, 190, 84, 590), '#fffbe0', 0.8, 12) + soft('M1140 780L1222 780L1130 1200L820 1200Z', '#fff0b0', 0.55, 20) + L.andon(230, 1040, 1.3) + L.gloom(1100, 640, '#1a1022', 0.6);
    return g + baa(860, 1150, 1.2, { expr: 'surprised', arms: [12, -70], look: 3 }) + jii(1090, 1160, 1.24, { expr: 'surprised', pose: 'offerL', arms: [20, -50], look: 2 }) + sparkles([[1180, 420, 18], [1180, 640, 16], [1210, 300, 13]]);
  }, story: [['from', 'jii', { x: -260, ms: 3000 }], ['from', 'baa', { x: -260, ms: 3200 }], ['rock', 'jii,baa', { y: 4, ms: 420, n: 7 }], ['to', 'jii', { x: 24, r: 4, ms: 1200, at: 3000 }], ['to', 'baa', { x: 24, r: 4, ms: 1200, at: 3300 }], ['hop', 'jii,baa', { at: 5200, h: 22, gap: 120 }]] },

  { label: 'はたを おる つる', text: 'すると……\nはたを おって いたのは、いちわの つる。\nじぶんの やわらかな はねで、\nぬのを おって いたのです。', draw() { // 11
    let g = L.room({ ...NIGHTROOM, glow: [760, 760, 560] }) + soft(ell(700, 1110, 640, 90), '#ffe0a0', 0.4, 34) + L.andon(1370, 1040, 1.5) + L.gloom(760, 780, '#1a1022', 0.56) + A.hata(500, 1110, 1.36);
    g += L.glow(500, 940, 300) + tsuru(1050, 1120, 1.42, { expr: 'calm', flip: true, bend: true, tap: true });
    return g + [[820, 560, 20], [940, 440, -30], [1220, 520, 50], [700, 680, 10], [1120, 640, -14]].map(q => A.plume(...q)).join('') + sparkles([[380, 860, 22], [600, 1000, 20], [480, 760, 18], [660, 860, 16]]);
  }, story: [['nod', 'tsuru', { n: 0, deg: 9, ms: 1300 }], ['rock', 'tsuru', { r: 1.2, ms: 1300 }]] },

  { label: 'つるが おわかれを いう', text: '「わたしは、あのとき\nたすけて もらった つるです。\nほんとうに ありがとう ございました。\nでも、もう いかなくては なりません」', draw() { // 12
    let g = L.sky('snowdawn', { seed: 19, sun: [1000, 480, 56] }) + snowmt(19, '#8f94c0', '#fbdcc8') + FAR(['#8a90b8', '#a09cc0', '#b8acc8', '#d0c0cc', '#ecdcd8']) + L.snowfield(FIELD, { pal: 'dawn', seed: 19 }) + at(250, 960, 1.3, L.snowhouse({ evening: true, snow: 'dawn', seed: 8 })) + pineRow([[1520, 960, 1.05, 3], [1390, 870, 0.62, 5]], { snow: 'dawn' }) + S.vignette('#4a3a5a', 0.28);
    g += cloud(760, 170, 0.9, { seed: 5, tint: WARM }) + baa(330, 1120, 1.14, { expr: 'weep', pose: 'pray', tap: true }) + jii(600, 1130, 1.18, { expr: 'sorry', arms: [10, -46], look: 3, tap: true });
    g += tsuru(1130, 1120, 1.44, { pose: 'spread', expr: 'calm', flip: true, tap: true });
    return g + L.snowfall(13, 19) + sparkles([[940, 560, 18], [1330, 640, 18], [1200, 380, 16]]);
  }, story: [['nod', 'tsuru', { n: 4, deg: 13, ms: 2200, at: 400 }], ['wave', 'tsuru', { part: '.p-wingF', deg: 7, ms: 1300 }], ['wave', 'tsuru', { part: '.p-wingC', deg: -7, ms: 1300 }], ['nod', 'baa', { n: 3, at: 1600 }], ['wave', 'jii', { deg: 8, ms: 900, at: 1400 }], ['to', 'jii', { x: 30, ms: 1600, at: 1400 }]] },

  { label: 'そらを みあげて てを ふる おじいさんと おばあさん', text: 'つるは、ふたりの うえを くるりと まわって、\nとおい そらへ かえって いきました。\nふたりは いつまでも、てを ふりました。\nおしまい', draw() { // 13
    let g = L.sky('morning', { seed: 21, sun: [330, 260, 62] }) + snowmt(21, '#93a4cc', '#fbe6cc') + FAR() + L.snowfield(FIELD, { pal: 'dawn', seed: 21 }) + at(1330, 950, 1.16, L.snowhouse({ evening: true, snow: 'dawn', seed: 6 })) + pineRow([[100, 960, 1.1, 3], [260, 870, 0.66, 5], [1010, 830, 0.46, 7]], { snow: 'dawn' }) + S.vignette('#4a3a5a', 0.24);
    g += cloud(1240, 190, 1, { seed: 6, tint: ['#fffaf0', '#f3e2dc', '#c4b8cc'] }) + tsuru(820, 400, 0.88, { pose: 'fly', expr: 'happy', flip: true, tap: true });
    g += jii(560, 1130, 1.28, { pose: 'wave', expr: 'joytears', tap: true }) + baa(890, 1134, 1.24, { pose: 'wave', expr: 'joytears', tap: true });
    return g + karekusa(80, 1206, 1.2, 4) + karekusa(1500, 1206, 1.2, 9) + [[600, 620, 20], [980, 560, -30], [760, 700, 40]].map(q => A.plume(...q)).join('') + sparkles([[560, 420, 18], [1080, 330, 18], [820, 560, 14]]);
  }, story: [['circle', 'tsuru', { x: -260, y: 70, ms: 7600 }], ['to', 'tsuru', { x: -160, y: -80, s: 0.75, ms: 22000 }], ['wave', 'jii', { ms: 460 }], ['wave', 'baa', { ms: 500 }], ['nod', 'jii', { n: 0, ms: 2600, deg: -5 }], ['nod', 'baa', { n: 0, ms: 2900, deg: -5 }], ['hop', 'jii,baa', { at: 3200, n: 2, h: 22, gap: 250 }]] },
] };

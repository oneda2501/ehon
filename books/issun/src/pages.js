// 一寸法師 — 13ページの 場面・文章・うごき（うごかない物を先に、うごく部品をあとに書く）
'use strict';
const B = require('../../../tools/paint/base'), L = require('../../../tools/paint/land'), F = require('../../../tools/paint/folk'), C = require('../../../tools/paint/cast'), W = require('../../../tools/paint/town'), A = require('./art');
const { P, LN, ell, box, taper, soft, op, bl, at, pv, rg, lg, solid, ground, clip, S, T, e, rng } = B;
const { jii, baa, issun, oogata, hime, tono } = A, { land, clouds, corners, tree, both, held, tanuki } = C, { sparkles } = T;
// かわ：y0 から 下が 水。むこうぎしの 草の ふち つき
const kawa = (y0, seed, o = {}) => S.water(`M0 ${y0}H1600V1220H0Z`, y0, 1220, { seed, k: 1000, ...o }) + T.foliage(Array.from({ length: 34 }, (_, i) => [i * 50 - 20, y0 - 4 + (i % 3) * 3, 17 + (i * 7) % 11]), T.LEAF.bush, seed, { size: 6, den: 0.8 }) + soft(box(-40, y0 + 6, 1700, 22), '#2f5a5c', 0.42, 8);
const heya = (seed, o = {}) => L.room({ wall: ['#94704c', '#d0a572', '#bc8f5e'], floor: ['#8f8a54', '#b8b070', '#a09858'], tatami: true, wood: '#6a4834', seed, ...o });

module.exports = { title: 'いっすんぼうし', grain: 0.16, pages: [
  { label: 'おわんの ふねに のって かわを くだる いっすんぼうし', text: 'いっすんぼうし', draw() { // 1
    let g = land('spring', 3, { ridge: 'twin', sun: [300, 180, 54], nearPts: null, flowers: 0, mid: tree(1370, 800, 1.7, 5, 'sakura') + tree(130, 780, 1.1, 8, 'sakura') + tree(560, 740, 0.44, 4) }) + kawa(790, 5) + A.hasu(230, 1010, 1.1, { hana: true }) + A.hasu(1420, 960, 0.9) + S.vignette();
    g += clouds('spring', [[660, 150, 0.9, 3], [1030, 240, 0.6, 8]]) + S.glints(12, 60, 1540, 850, 1180, 3);
    g += A.fune(800, 1130, 1.3, { tap: true }) + A.wake(800, 1140, 400);
    return g + A.ashi(60, 1230, 1, 4) + A.ashi(1560, 1230, 0.94, 7) + T.petals(4, 14, 200, 180, 1200, 640) + sparkles([[450, 760, 22], [1180, 720, 24], [1100, 560, 16]]);
  }, story: [['from', 'fune', { x: -620, ms: 3600 }], ['from', 'nami', { x: -620, ms: 3600 }], ['rock', 'fune', { y: 10, r: 3, ms: 1300 }], ['wave', 'issun', { deg: 7, ms: 650 }], ['hop', 'issun', { at: 3800, n: 2, h: 22 }]] },

  { label: 'おみやに おまいりする おじいさんと おばあさん', text: 'むかしむかし、あるところに\nおじいさんと おばあさんが いました。\n「ちいさくても よいので、\nこどもを さずけてください」', draw() { // 2
    let g = land('morning', 6, { ridge: 'left', sun: [1290, 230, 52] }) + tree(180, 850, 1.9, 11) + tree(1430, 860, 2.0, 6) + tree(480, 760, 0.7, 4) + S.pathway([[730, 850], [690, 940], [620, 1060], [540, 1220]], [[870, 850], [910, 940], [980, 1060], [1060, 1220]], { c: '#d8ccb0' }) + W.yashiro(800, 860, 1.5) + W.doro(440, 990, 1.1) + W.doro(1160, 990, 1.1) + S.vignette();
    g += clouds('morning', [[560, 130, 0.8, 4]]) + `<g>${W.torii(800, 1010, 2.2)}</g>`;
    g += jii(650, 1160, 1.24, { view: 'back', front: false, arms: [24, -24], tap: true }) + baa(950, 1160, 1.2, { view: 'back', front: false, arms: [24, -24], bow: '#e8c87c', tap: true });
    return g + corners('morning') + sparkles([[800, 620, 22], [690, 700, 16], [920, 690, 16]]);
  }, story: [['bow', 'jii', { at: 700, n: 3, deg: 5, ms: 2600 }], ['bow', 'baa', { at: 1000, n: 3, deg: -5, ms: 2600 }]] },

  { label: 'ゆびさきほどの ちいさな おとこのこが うまれる', text: 'すると、ゆびさきほどの\nちいさな おとこのこが うまれました。\nふたりは「いっすんぼうし」と なづけて、\nだいじに だいじに そだてました。', draw() { // 3
    const out = land('spring', 5, { ridge: 'soft', sun: [500, 200, 60] }) + tree(1050, 900, 1.8, 5, 'sakura');
    let g = heya(9, { glow: [800, 880, 420] }) + L.windowBox(560, 220, 480, 330, out, { wood: '#6a4834', bars: 1 }) + L.gloom(800, 820, '#3a2418', 0.4) + ground(10, 4);
    g += L.rays(800, 960, 480, 14, '#fff3b0', 44) + L.glow(800, 960, 260);
    g += jii(380, 1140, 1.62, { sit: true, expr: 'happy', arms: [20, -58], look: 3, tilt: 4, tap: true }) + baa(1220, 1140, 1.56, { sit: true, expr: 'joytears', pose: 'pray', tilt: -4, tap: true });
    g += e('zabuton', 800, 1150, 1, {}, ground(170, 18) + solid('M-170 -30C-176 -62 -140 -66 0 -68C140 -66 176 -62 170 -30C176 -4 140 2 0 4C-140 2 -176 -4 -170 -30Z', '#d8605c', { s: 16, hi: '#ffb8a0', in: [-110, -40, 30, 100].map(v => [0, 1, 2, 3, 4].map(i => P(ell(v + Math.cos(i * 1.257) * 9, -34 + Math.sin(i * 1.257) * 7, 7, 5), '#fbe0c4', op(0.8))).join('')).join('') }));
    g += issun(800, 1104, 0.56, { pose: 'cheer', expr: 'happy', shadow: false, tap: true });
    return g + sparkles([[660, 860, 24], [940, 840, 26], [800, 760, 20], [720, 980, 16], [890, 990, 16]]);
  }, story: [['pop', 'issun', { at: 500, ms: 900 }], ...both('issun', { deg: 13, ms: 330, at: 1400 }), ['hop', 'issun', { at: 1500, n: 0, h: 26, ms: 680 }], ['nod', 'jii', { n: 0, deg: 6, ms: 1500 }], ['rock', 'jii', { r: 1.4, ms: 1300 }], ['hop', 'baa', { at: 1200, n: 3, h: 22 }], ['nod', 'baa', { n: 0, deg: -5, ms: 1700 }]] },

  { label: 'おわんと おはしと はりを もつ いっすんぼうし', text: 'あるひ、いっすんぼうしは いいました。\n「みやこへ いって、りっぱな さむらいに なります」\nおわんの ふねに、おはしの かい。\nこしには はりの かたな。', draw() { // 4
    let g = heya(14, { glow: [820, 700, 460], fy: 700 }) + L.shoji(1080, 150, 380, 430, { lit: true }) + L.gloom(800, 720, '#3a2418', 0.4);
    g += jii(330, 1010, 1.62, { sit: true, expr: 'surprised', arms: [16, -30], look: 4, tap: true }) + baa(1290, 1010, 1.56, { sit: true, expr: 'gentle', pose: 'pray', tap: true });
    // おおきく 見える つくえの うえ
    g += `<g>${solid('M-40 920Q800 890 1640 920L1640 990Q800 964 -40 990Z', '#a8683c', { s: 14, hi: '#ecc08c', in: T.planks('#a8683c', 910, 985, 3, 900, rng(3)).replace(/^/, '') })}${P('M-40 976Q800 950 1640 976V1220H-40Z', lg([[0, '#7a4a2c'], [1, '#54301f']]))}</g>`;
    g += `<g>${A.wan(1130, 930, 0.86)}<g transform="translate(500 968) rotate(82)">${A.hashi(420)}</g><g transform="translate(540 944) rotate(84)">${A.hashi(420)}</g></g>`;
    g += issun(800, 970, 1.0, { pose: 'brave', needle: true, nt: 10, expr: 'open', tap: true });
    return g + sparkles([[960, 520, 24], [1010, 640, 16], [640, 640, 18]]);
  }, story: [['pop', 'issun', { at: 200 }], ['wave', 'issun', { deg: 8, ms: 520, at: 900 }], ['hop', 'issun', { at: 1300, n: 3, h: 34 }], ['nod', 'jii', { at: 1800, n: 3, deg: 7 }], ['nod', 'baa', { at: 2200, n: 3, deg: -6 }]] },

  { label: 'おわんの ふねで おおきな かわを すすむ', text: 'どんぶらこ、どんぶらこ。\nおはしで すいすい こいで、\nちいさな ふねは おおきな かわを\nげんきに すすみます。', draw() { // 5
    let g = land('day', 12, { ridge: 'right', fuji: [420, 706, 380, 300], sun: [1240, 170, 52], nearPts: null, flowers: 0, mid: tree(1180, 770, 0.9, 6) + tree(1330, 790, 1.2, 11) + tree(280, 750, 0.5, 4) + at(860, 742, 0.32, T.houseArt()) }) + kawa(780, 9) + A.hasu(1250, 900, 0.7) + A.hasu(1060, 1090, 1.5) + A.hasu(300, 880, 0.6, { hana: true }) + S.rock(1500, 950, 120, 70, 4) + S.vignette();
    g += clouds('day', [[720, 150, 1, 3], [1120, 280, 0.6, 7]]) + S.glints(16, 40, 1560, 840, 1190, 6) + S.birds([[700, 330, 1], [770, 300, 0.8]]);
    g += A.sakana(1360, 1090, 1.0, '#7f98ac', { flip: true, tap: true }) + A.fune(560, 1060, 0.86, { tap: true }) + A.wake(560, 1068, 270);
    g += require('../../hanasaka/src/art').kaeru(1070, 1086, 1.3, { tap: true });
    return g + A.tonbo(690, 520, 0.9) + A.ashi(1530, 1240, 1.3, 5) + A.ashi(40, 1240, 1.2, 9) + A.ashi(170, 1260, 0.8, 11);
  }, story: [['from', 'fune', { x: -560, ms: 6000 }], ['from', 'nami', { x: -560, ms: 6000 }], ['rock', 'fune', { y: 12, r: 4, ms: 1000 }], ['wave', 'issun', { deg: 9, ms: 600 }], ['hop', 'kaeru', { at: 3000, n: 3, h: 44, ms: 700 }], ['path', 'sakana', { ms: 4200, n: 0, pts: [[0, 160, 190, 40, 1, 0], [0.12, 130, 60, 40, 1, 1], [0.3, 40, -130, 0, 1, 1], [0.48, -70, 60, -50, 1, 1], [0.56, -90, 190, -50, 1, 0], [1, -90, 190, -50, 1, 0]] }]] },

  { label: 'にぎやかな みやこに ついた いっすんぼうし', text: 'とうとう みやこに つきました。\nおおきな いえが ずらり、ひとが いっぱい。\n「わあ、にぎやかだなあ！」', draw() { // 6
    let g = land('day', 15, { ridge: 'low', sun: [820, 170, 54], nearPts: null, flowers: 0 }) + W.pagoda(860, 780, 0.96) + W.machiya(640, 800, 0.7, { c: '#7a9a56' }) + W.machiya(1070, 800, 0.7, { c: '#c87a3c' }) + P('M-20 800H1620V1220H-20Z', lg([[0, '#e6d2a8'], [1, '#c8a878']])) + S.pathway([[-60, 790], [-60, 900], [-60, 1050], [-60, 1220]], [[1660, 790], [1660, 900], [1660, 1050], [1660, 1220]], { c: '#dcc69c' }) + W.machiya(300, 930, 1.36, { c: '#3f5f9c' }) + W.machiya(1330, 930, 1.36, { c: '#b8443c' }) + S.vignette();
    g += clouds('day', [[470, 120, 0.7, 5], [1160, 140, 0.7, 9]]);
    g += C.mura(1, 760, 950, 0.72, { expr: 'smile', tap: true }) + C.mura(0, 930, 940, 0.7, { tap: true }) + C.mura(3, 480, 1080, 1.14, { arms: [12, -50], tap: true }) + C.ko(0, 660, 1080, 1.0, { pose: 'wave', tap: true }) + C.mura(2, 1180, 1070, 1.12, { pose: 'wave', tap: true }) + C.ko(1, 1370, 1080, 0.98, { pose: 'cheer', tap: true });
    g += issun(910, 1160, 0.4, { pose: 'cheer', expr: 'happy', tap: true });
    return g + L.chochin(150, 560, 1.2) + L.chochin(1500, 560, 1.2) + sparkles([[830, 1010, 18], [1000, 1020, 18], [910, 980, 16]]);
  }, story: [['from', 'issun', { x: -520, ms: 3000 }], ['hop', 'issun', { n: 0, h: 22, ms: 440 }], ...both('issun', { deg: 13, ms: 300 }), ['rock', 'mura,mura#1', { x: 30, ms: 2600 }], ['hop', 'ko,ko#1', { n: 0, h: 22, ms: 700, gap: 200 }], ['wave', 'mura#3', { deg: 12, ms: 420 }], ['wave', 'ko', { deg: 13, ms: 360 }]] },

  { label: 'おおきな げたの よこで あいさつする いっすんぼうし', text: 'りっぱな おやしきで、\n「ごめんください！」\n「おや、こえは するのに だれも いない」\n「ここです、げたの よこです！」', draw() { // 7
    let g = L.room({ wall: ['#a8845c', '#e6cf9e', '#cfae78'], wood: '#5f4232', fy: 640, posts: [210, 1340], seed: 6, floor: ['#a89478', '#cbb898', '#b09a7c'] }) + L.shoji(300, 170, 300, 440, { lit: true }) + L.shoji(990, 170, 300, 440, { lit: true }) + W.byobu(640, 260, 300, 350, T.foliage([[70, 110, 36], [120, 80, 40], [170, 120, 34]], T.LEAF.pine, 5, { size: 6 }) + solid(taper([[130, 340], [110, 220], [140, 90]], 22, { a: 1, b: 0.4 }), '#7a5240', { s: 6 }), { k: 2 });
    // あがりぐち と つちの ゆか
    g += L.beam(-20, 830, 1640, 74, '#8a6040', 4) + P(box(0, 900, 1600, 320), lg([[0, '#8a7a68'], [0.2, '#b8a68c'], [1, '#9c8a72']])) + Array.from({ length: 60 }, (_, i) => { const R = rng(i + 4); return soft(ell(R() * 1600, 920 + R() * 270, R.in(30, 90), R.in(5, 14)), R.pick(['#d0c0a4', '#857560', '#c4b294']), 0.5, 3); }).join('') + L.gloom(860, 820, '#2a1a18', 0.5);
    g += tono(1000, 900, 1.3, { expr: 'surprised', arms: [44, -30], look: -4, tilt: 5, tap: true });
    g += `<g>${A.geta(560, 1150, 1.06)}${A.geta(1240, 1180, 0.96)}</g>`;
    g += issun(200, 1160, 0.7, { pose: 'cheer', expr: 'open', tap: true });
    return g + C.pikkuri(860, 420, 1.0) + sparkles([[120, 860, 18], [300, 880, 18]]);
  }, story: [...both('issun', { deg: 15, ms: 300 }), ['hop', 'issun', { n: 0, h: 36, ms: 560 }], ['nod', 'tono', { at: 900, n: 5, deg: -8, ms: 1200 }], ['from', 'tono', { x: 200, ms: 1600 }]] },

  { label: 'おひめさまの てのひらに のる いっすんぼうし', text: 'いっすんぼうしは、\nおやしきで はたらくことに なりました。\nおひめさまとも すっかり なかよし。\nいつも いっしょです。', draw() { // 8
    const out = land('spring', 4, { ridge: 'soft', sun: [1100, 200, 60] }) + tree(760, 930, 2.2, 5, 'sakura');
    let g = heya(20, { glow: [640, 700, 420], wall: ['#a07c5a', '#e2c494', '#c8a26e'] }) + L.roundWindow(480, 420, 230, out, { wood: '#6a4834' }) + L.shoji(1000, 160, 400, 520, { lit: true }) + L.gloom(800, 800, '#3a2430', 0.36);
    g += hime(700, 1150, 1.62, { sit: true, trail: false, arms: [14, -80], expr: 'happy', look: 4, tap: true });
    g += e('tenohira', 1040, 930, 1, {}, issun(24, 18, 0.5, { pose: 'cheer', expr: 'happy', shadow: false, tap: true }));
    g += `<g>${C.goza(1090, 1090, 330, 60, '#b8584c', '#e6b548')}${at(1250, 1120, 1, solid('M-110 -14L110 -14L120 12L-120 12Z', '#fbf6e8', { s: 7, in: [-80, -50, -20, 10, 40, 70].map(v => P(taper([[v, -8], [v + 2, 0], [v, 8]], 5), '#6a5a54', op(0.6))).join('') }) + [-116, 116].map(v => solid(box(v - 9, -22, 18, 42), '#7a68b0', { s: 5 })).join(''))}</g>`;
    return g + T.petals(6, 9, 300, 300, 900, 500) + sparkles([[940, 760, 20], [1200, 760, 22], [1070, 660, 16]]);
  }, story: [['rock', 'tenohira', { y: 6, ms: 1300 }], ['wave', 'hime', { deg: 2, ms: 1300 }], ...both('issun', { deg: 13, ms: 360 }), ['hop', 'issun', { n: 0, h: 20, ms: 720 }], ['nod', 'hime', { n: 0, deg: 5, ms: 1600 }]] },

  { label: 'もりの みちで おにに であう', text: 'あるひ、おまいりの かえりみち。\nおおきな おにが でて きました！\n「おひめさまは、ぼくが まもる！」', draw() { // 9
    let g = land('autumn', 21, { ridge: 'left', sky: 'eve', mt: '#8f7aa4', mist: '#f3c49c', sun: [820, 420, 56] }) + tree(1050, 800, 1.1, 5, 'fallred') + tree(560, 780, 0.8, 7, 'fall') + S.pathway([[700, 800], [600, 910], [420, 1040], [160, 1220]], [[840, 800], [900, 910], [1060, 1040], [1360, 1220]], { pal: 'autumn' }) + tree(1480, 980, 2.5, 6, 'fall') + tree(60, 960, 2.2, 11, 'fallred') + S.vignette('#4a2430', 0.42);
    g += hime(330, 1130, 1.24, { pose: 'both', expr: 'surprised', look: 3, tap: true });
    g += C.oni('red', 1200, 1130, 1.86, { arms: [128, -128], expr: 'open', look: -4, tap: true });
    g += issun(720, 1150, 0.56, { pose: 'brave', needle: true, nt: 40, expr: 'brave', look: 3, tap: true });
    return g + corners('autumn', 50, 1560, { c1: '#f0a04a', c2: '#e8685c' }) + C.leafFall(4, 14, 100, 120, 1400, 700) + sparkles([[830, 900, 20]]);
  }, story: [['from', 'oni', { x: 560, ms: 1500 }], ['hop', 'oni', { at: 1500, n: 3, h: 34, ms: 700 }], ...both('oni', { deg: 7, ms: 420 }), ['shake', 'hime', { deg: 1.2, at: 1500, n: 20 }], ['hop', 'issun', { at: 2600, n: 0, h: 30, ms: 640 }], ['wave', 'issun', { deg: 14, ms: 300, at: 2400 }]] },

  { label: 'おにの おなかの なかで はりを つかう いっすんぼうし', text: 'おには いっすんぼうしを ぱくっ！\nでも、おなかの なかで\nはりの かたなが ちくちく ちくちく。\n「いたた、いたたた！」', draw() { // 10
    let g = land('eve', 24, { ridge: 'right', sun: [260, 420, 56] }) + tree(120, 930, 1.7, 6, 'fall') + tree(1500, 950, 1.9, 5, 'fallred') + S.vignette('#4a2430', 0.42);
    const mado = soft(ell(0, -108, 82, 66), '#fff0c0', 0.75, 8) + solid(ell(0, -108, 72, 55), '#f0a09a', { s: 20, lo: '#b85a64', hi: '#ffd8c8', in: Array.from({ length: 9 }, (_, i) => P(taper([[-100, -170 + i * 15], [0, -163 + i * 15], [100, -170 + i * 15]], 8), '#e08a88', op(0.5))).join('') });
    g += C.oni('red', 800, 1160, 2.5, { arms: [112, -112], expr: 'sorry', front: `<g>${mado}</g>` + issun(-4, -62, 0.24, { pose: 'brave', needle: true, nt: 30, expr: 'brave', shadow: false, tap: true }) });
    g += [[500, 860], [1100, 860]].map(q => C.pikkuri(q[0], q[1], 1.3, '#fff0a8')).join('');
    return g + corners('eve') + C.leafFall(6, 9, 60, 120, 1480, 700) + sparkles([[930, 700, 20], [660, 720, 18]]);
  }, story: [['shake', 'oni', { deg: 1.8, n: 0, ms: 130 }], ['hop', 'oni', { n: 0, h: 34, ms: 900 }], ...both('oni', { deg: 16, ms: 240 }), ['wave', 'issun', { deg: 18, ms: 200 }], ['hop', 'issun', { n: 0, h: 16, ms: 400 }]] },

  { label: 'にげていく おにと のこされた うちでの こづち', text: '「まいった、まいった！」\nおには いっすんぼうしを はきだして、\nいちもくさんに にげていきました。\nあとには、きらりと ひかる こづちが ひとつ。', draw() { // 11
    let g = land('eve', 27, { ridge: 'twin', sun: [1280, 430, 56] }) + tree(1060, 790, 0.9, 5, 'fallred') + tree(1500, 830, 1.3, 7, 'fall') + S.pathway([[1200, 800], [1060, 900], [760, 1050], [420, 1220]], [[1300, 800], [1260, 910], [1160, 1050], [1080, 1220]], { pal: 'eve' }) + tree(70, 980, 2.3, 11, 'fall') + S.vignette('#4a2430', 0.4);
    g += C.oni('red', 1310, 930, 0.92, { pose: 'cheer', expr: 'sorry', tap: true });
    g += hime(390, 1140, 1.36, { arms: [20, -88], expr: 'open', look: 4, tap: true });
    g += L.glow(870, 1050, 230) + A.kozuchiE(870, 1130, 1.5) + issun(650, 1160, 0.54, { arms: [40, -96], expr: 'surprised', look: 3, tap: true });
    return g + e('kemuri', 1180, 930, 1, { paint: 'wash' }, [[0, 0, 40], [-60, 16, 30], [-110, 24, 20]].map(q => soft(ell(q[0], q[1], q[2], q[2] * 0.7), '#fbeed8', 0.85, 5)).join('')) + corners('eve') + sparkles([[790, 960, 28], [970, 980, 26], [880, 900, 22], [1000, 1080, 18]]);
  }, story: [['path', 'oni', { ms: 5200, pts: [[0, -260, 130, 0, 1.5], [0.25, -200, 80, 0, 1.36], [1, 40, -20, 0, 0.8]] }], ['rock', 'oni', { r: 6, ms: 200 }], ...both('oni', { deg: 14, ms: 220 }), ['fade', 'kemuri', { a: 1, b: 0.2, ms: 4000 }], ['rock', 'kozuchi', { r: 5, ms: 800, at: 3000 }], ['hop', 'issun', { at: 3600, n: 3, h: 34 }], ['nod', 'hime', { at: 3200, n: 3 }]] },

  { label: 'こづちを ふると いっすんぼうしが おおきくなる', text: 'ねがいを かなえる うちでの こづち。\nおひめさまが ふると……\n「おおきく なあれ、おおきく なあれ！」\nぐん、ぐん、ぐーん！', draw() { // 12
    let g = land('dusk', 30, { ridge: 'soft', stars: 40 }) + tree(90, 960, 2.1, 11, 'fall') + tree(1520, 950, 1.9, 6, 'fallred') + S.vignette('#2a2040', 0.42);
    g += L.rays(1010, 760, 900, 18, '#fff3b0', 70) + L.glow(1010, 800, 520);
    const a = [18, -128];
    g += oogata(1010, 1150, 1.6, { pose: 'cheer', expr: 'happy', tap: true });
    g += hime(440, 1150, 1.46, { arms: a, expr: 'happy', heldR: held(a[1], A.kozuchi(), 24), tap: true });
    return g + corners('dusk') + sparkles([[720, 420, 28], [1290, 420, 30], [780, 760, 22], [1260, 780, 24], [1010, 300, 24], [640, 260, 20], [1180, 960, 18]]);
  }, story: [['wave', 'hime', { deg: 20, ms: 420 }], ['path', 'issun', { ms: 4200, pts: [[0, 0, 0, 0, 0.26], [0.22, 0, 0, 0, 0.26], [0.32, 0, 0, 0, 0.52], [0.46, 0, 0, 0, 0.48], [0.56, 0, 0, 0, 0.8], [0.7, 0, 0, 0, 0.74], [0.84, 0, 0, 0, 1.08], [1, 0, 0, 0, 1]] }], ...both('issun', { deg: 9, ms: 420 }), ['hop', 'issun', { at: 4400, n: 3, h: 44 }], ['hop', 'hime', { at: 4600, n: 2, h: 20 }]] },

  { label: 'さくらの したで みんな しあわせに くらす', text: 'りっぱな わかものに なった いっすんぼうしは、\nおひめさまと けっこんしました。\nおじいさんと おばあさんも よんで、\nみんな しあわせに くらしました。おしまい。', draw() { // 13
    let g = land('spring', 33, { ridge: 'twin', sun: [800, 240, 58] }) + W.yashiki(800, 850, 0.86, { w: 980, open: true }) + S.pathway([[720, 850], [680, 930], [560, 1060], [420, 1220]], [[880, 850], [920, 930], [1040, 1060], [1180, 1220]]) + tree(110, 1000, 2.5, 5, 'sakura') + tree(1500, 1000, 2.5, 8, 'sakura') + S.vignette('#5a3a4a', 0.26);
    g += clouds('spring', [[470, 150, 0.7, 5], [1140, 140, 0.7, 9]]);
    g += jii(300, 1130, 1.2, { pose: 'cheer', expr: 'joytears', tap: true }) + baa(1310, 1130, 1.16, { pose: 'pray', expr: 'joytears', tap: true });
    g += oogata(660, 1150, 1.46, { arms: [20, -60], expr: 'happy', tap: true }) + hime(990, 1150, 1.38, { arms: [60, -16], expr: 'happy', tap: true });
    return g + corners('spring') + T.petals(9, 26, 60, 120, 1480, 900) + sparkles([[820, 700, 24], [560, 560, 18], [1120, 580, 18]]);
  }, story: [['from', 'issun', { x: -60, o: 0, ms: 1200 }], ['from', 'hime', { x: 60, o: 0, ms: 1200 }], ['nod', 'issun', { n: 0, deg: 5, ms: 1600 }], ['nod', 'hime', { n: 0, deg: -5, ms: 1600 }], ['hop', 'jii', { n: 0, h: 26, ms: 760 }], ...both('jii', { deg: 11, ms: 380 }), ['bow', 'baa', { n: 0, deg: -5, ms: 2600 }], ['hop', 'issun,hime', { at: 4200, n: 2, h: 26 }]] },
] };

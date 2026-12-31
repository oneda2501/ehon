// 舌切りすずめ — 13ページの 場面・文章・うごき
'use strict';
const B = require('../../../tools/paint/base'), L = require('../../../tools/paint/land'), F = require('../../../tools/paint/folk'), C = require('../../../tools/paint/cast'), W = require('../../../tools/paint/town'), A = require('./art');
const { P, LN, ell, box, taper, soft, op, bl, at, pv, rg, lg, solid, ground, clip, S, T, e, rng } = B;
const { jii, baa } = A, { land, clouds, corners, tree, both, held, suzume, suzumeFly } = C, { sparkles } = T;
const RED = '#e0605a', BLUE = '#5a8ac8', GREEN = '#6aa858', YEL = '#e8ac40', PUR = '#9a78c4';
const lamps = l => l.map(q => L.chochin(q[0], q[1], q[2] || 1.1)).join('');
const heya = (seed, o = {}) => L.room({ wall: ['#8a6a4c', '#c4a070', '#ae885a'], wood: '#5f4634', seed, ...o });
// すずめの まい（せんす）
const sensu = () => at(0, 70, 0.5, `<g transform="rotate(180)">${require('../../hanasaka/src/art').sensu()}</g>`);

module.exports = { title: 'したきりすずめ', grain: 0.16, pages: [
  { label: 'たけやぶの おじいさんと すずめたち', text: 'したきりすずめ', draw() { // 1
    let g = A.yabu('day', { seed: 5, light: [800, 520, 520] });
    g += jii(640, 1140, 1.74, { arms: [50, -92], expr: 'happy', look: 3, tap: true });
    g += suzumeFly(400, 420, 1.3, { c: BLUE, expr: 'happy' }) + suzumeFly(1240, 460, 1.4, { c: GREEN, flip: true, expr: 'happy' });
    g += suzume(1010, 802, 0.86, { c: RED, pose: 'cheer', expr: 'happy', bow: true, shadow: false, tap: true }) + suzume(1210, 1150, 1.24, { c: YEL, pose: 'wave', expr: 'happy', tap: true }) + suzume(1400, 1170, 1.0, { c: PUR, pose: 'cheer', expr: 'happy', tap: true });
    return g + corners('bamboo', 60, 1560, { flower: false }) + sparkles([[900, 680, 22], [1120, 680, 24], [520, 620, 16], [1010, 560, 18]]);
  }, story: [['hop', 'suzume', { n: 0, h: 16, ms: 620 }], ...both('suzume', { deg: 14, ms: 240 }), ['hop', 'suzume#1,suzume#2', { n: 0, h: 34, ms: 680, gap: 180 }], ['circle', 'tobisuzume', { x: 70, y: 36, ms: 5200 }], ['circle', 'tobisuzume#1', { x: 80, y: 30, ms: 6000 }], ['nod', 'jii', { n: 0, deg: 5, ms: 1500 }], ['wave', 'jii', { deg: 3, ms: 900 }]] },

  { label: 'すずめを かわいがる おじいさん', text: 'むかしむかし、やさしい おじいさんが\nけがを した すずめを たすけました。\nすずめは げんきに なって、\nいつも おじいさんと いっしょです。', draw() { // 2
    let g = land('spring', 6, { ridge: 'right', sun: [1300, 180, 54] }) + tree(150, 850, 1.5, 5, 'sakura') + at(470, 870, 1.08, T.houseArt()) + S.pathway([[570, 880], [660, 960], [740, 1070], [760, 1220]], [[700, 880], [830, 950], [980, 1070], [1100, 1220]]) + tree(1500, 860, 1.3, 9) + S.vignette();
    g += clouds('spring', [[760, 150, 0.95, 4], [1080, 250, 0.6, 9]]) + T.smoke(590, 340, 0.8) + C.butterfly(1240, 640, '#f6d678');
    g += jii(960, 1140, 1.6, { arms: [14, -88], expr: 'happy', tilt: 4, tap: true });
    g += suzume(1270, 890, 0.94, { c: RED, bow: true, pose: 'cheer', expr: 'happy', shadow: false, tap: true });
    return g + corners('spring') + T.petals(4, 10, 100, 200, 1300, 700) + sparkles([[1160, 760, 20], [1380, 780, 22], [1270, 660, 18]]);
  }, story: [['from', 'suzume', { x: 260, y: -420, r: 20, ms: 1500 }], ...both('suzume', { deg: 20, ms: 170 }), ['hop', 'suzume', { at: 1700, n: 0, h: 22, ms: 640 }], ['nod', 'jii', { n: 0, deg: 6, ms: 1500 }], ['wave', 'jii', { deg: 3, ms: 800 }]] },

  { label: 'のりを ぺろぺろ なめる すずめ', text: 'あるひ、おじいさんが でかけた あと。\nおなかの すいた すずめは、\nおばあさんの だいじな のりを\nぺろぺろ なめてしまいました。', draw() { // 3
    let g = heya(9, { glow: [900, 720, 420] }) + L.windowBox(980, 200, 330, 290, land('spring', 5, { sun: [500, 200, 60] }) + tree(1050, 900, 1.8, 5, 'sakura'), { wood: '#5f4634', bars: 2 });
    // しょうじを はる しごと：はりかけの しょうじ
    g += `<g transform="rotate(-5 420 700)">${L.shoji(280, 260, 300, 560, { lit: false, nx: 3, ny: 5, mid: false, in: '' })}</g>` + L.gloom(800, 820, '#2a1c18', 0.4);
    g += `<g>${T.table(860, 1110, 1.3)}</g>` + A.nori(900, 944, 1.5);
    g += suzume(660, 946, 1.5, { c: RED, bow: true, arms: [30, -96], expr: 'happy', look: 3, tap: true });
    g += `<g>${solid('M1130 930C1160 916 1240 916 1270 930L1262 946H1140Z', '#fbf6ec', { s: 5 })}${solid(taper([[1180, 924], [1240, 880], [1320, 846]], 15, { a: 0.9, b: 0.8 }), '#c89a62', { s: 4 })}</g>`;
    return g + [[790, 760], [740, 700]].map((q, i) => C.onpu(q[0], q[1], 0.7, ['#e8788a', '#5fb0a4'][i])).join('') + sparkles([[1030, 760, 20], [830, 830, 16]]);
  }, story: [['bow', 'suzume', { n: 0, deg: 12, ms: 900 }], ['nod', 'suzume', { n: 0, deg: 12, ms: 450 }], ['rock', 'nori', { r: 1.6, ms: 450 }], ['wave', 'suzume', { deg: 8, ms: 450 }]] },

  { label: 'おこる おばあさんと とんでいく すずめ', text: '「わたしの のりを なめたね！」\nおばあさんは かんかん。\nすずめの したを ちょきんと きってしまいました。\nすずめは なきながら とんでいきました。', draw() { // 4
    let g = heya(12, { glow: [560, 720, 380], posts: [150, 980] }) + clip(box(1060, 130, 470, 640), land('dusk', 4, { ridge: 'soft', k: 1400, stars: 20 })) + L.beam(1034, 110, 28, 680, '#5f4634', 4) + L.beam(1528, 110, 28, 680, '#5f4634', 6) + L.beam(1034, 100, 520, 26, '#5f4634', 8) + L.gloom(760, 800, '#1c1020', 0.52);
    g += baa(520, 1140, 1.74, { arms: [150, -96], expr: 'grumpy', look: 3, tap: true });
    g += A.nori(860, 1150, 1.1) + suzumeFly(1240, 560, 1.7, { c: RED, expr: 'cry', tap: true });
    g += e('namida', 1130, 690, 1, {}, [[0, 0, 1], [-50, 60, 0.8], [-20, 120, 0.7]].map(q => at(q[0], q[1], q[2], P('M0 -20C12 0 16 10 12 20C6 32 -6 32 -12 20C-16 10 -12 0 0 -20Z', '#a8d8ef') + P(ell(-4, 14, 4), '#fff'))).join(''));
    return g + [[250, 560], [790, 560]].map(q => C.pikkuri(q[0], q[1], 1.2, '#ffc0a0')).join('') + T.petals(2, 0, 0, 0, 1, 1);
  }, story: [['hop', 'baa', { n: 0, h: 22, ms: 420 }], ...both('baa', { deg: 9, ms: 210 }), ['nod', 'baa', { n: 0, deg: 7, ms: 420 }], ['path', 'tobisuzume', { ms: 5200, pts: [[0, -330, 380, 0, 1], [0.3, -150, 160, 0, 1], [0.6, 0, 0, 0, 1], [1, 170, -230, 0, 0.72]] }], ['path', 'namida', { ms: 1500, n: 0, pts: [[0, 0, -30, 0, 1, 0], [0.2, 0, 0, 0, 1, 1], [1, 0, 200, 0, 1, 0]] }]] },

  { label: 'たけやぶで すずめを さがす おじいさん', text: 'それを きいた おじいさんは、\nしんぱいで たまりません。\n「すずめや、すずめ。おやどは どこじゃ」\nたけやぶを どんどん あるきます。', draw() { // 5
    let g = A.yabu('eve', { seed: 9, light: [1040, 540, 460], pl: [[1000, 780], [900, 880], [700, 1030], [440, 1220]], pr: [[1080, 780], [1110, 880], [1190, 1030], [1330, 1220]], big: [[70, 104], [1420, 90], [1560, 116]] });
    const a = [24, -140];
    g += jii(640, 1140, 1.6, { arms: [130, -20], expr: 'open', look: 3, tilt: -4, tap: true });
    g += pv('p-glow', 1040, 640, `<g data-paint="raw">${P(ell(1040, 640, 260), rg([[0, '#fffbe0', 0.7], [1, '#fff0b0', 0]]))}</g>`);
    g += suzumeFly(1130, 520, 0.8, { c: BLUE, tap: true });
    return g + corners('bamboo', 60, 1540, { flower: false }) + S.beams([[1160, 1180, 110, 260, 1100]]) + sparkles([[980, 620, 18], [1220, 600, 18]]);
  }, story: [['from', 'jii', { x: -420, ms: 3600 }], ['walk', 'jii', { ms: 460 }], ['wave', 'jii', { part: '.p-armL', deg: 5, ms: 800 }], ['nod', 'jii', { n: 0, deg: 8, ms: 1700 }], ['circle', 'tobisuzume', { x: 130, y: 50, ms: 4600 }]] },

  { label: 'すずめの おやどで むかえられる おじいさん', text: 'たけやぶの おくに、すずめの おやどが ありました。\n「おじいさん、よく きてくれました！」\nしたを きられた すずめも にっこり。\nもう すっかり げんきです。', draw() { // 6
    let g = A.yabu('day', { seed: 12, light: [820, 620, 560], pl: [[860, 860], [780, 930], [620, 1050], [420, 1220]], pr: [[980, 860], [1000, 930], [1060, 1050], [1160, 1220]], big: [[60, 104], [1560, 110]], mid: '' }) + A.oyado(940, 850, 1.16) + S.vignette('#2a3a20', 0.2);
    g += lamps([[560, 420, 1.2], [1330, 420, 1.2]]);
    g += suzume(1300, 900, 0.8, { c: YEL, pose: 'cheer', expr: 'happy', tap: true }) + suzume(720, 880, 0.76, { c: GREEN, pose: 'cheer', expr: 'happy', tap: true });
    g += jii(420, 1140, 1.5, { arms: [40, -86], expr: 'joytears', tap: true });
    g += suzume(880, 1130, 1.6, { c: RED, bow: true, pose: 'cheer', expr: 'happy', tap: true }) + suzume(1130, 1150, 1.24, { c: BLUE, pose: 'wave', expr: 'happy', tap: true }) + suzume(1360, 1140, 1.3, { c: PUR, pose: 'cheer', expr: 'happy', tap: true });
    return g + corners('bamboo', 60, 1560, { flower: false }) + sparkles([[740, 820, 22], [1010, 820, 24], [880, 720, 18]]);
  }, story: [['from', 'jii', { x: -260, ms: 1600 }], ['hop', 'suzume,suzume#1,suzume#2,suzume#3,suzume#4', { n: 0, h: 32, ms: 640, gap: 120 }], ...both('suzume#2', { deg: 16, ms: 260 }), ...both('suzume#4', { deg: 16, ms: 280 }), ['wave', 'suzume#3', { deg: 16, ms: 280 }], ['hop', 'jii', { at: 1800, n: 3, h: 28 }]] },

  { label: 'ごちそうと すずめおどり', text: 'おいしい ごちそうに、たのしい すずめおどり。\nちゅん ちゅん、ちゅちゅんが ちゅん。\nおじいさんは とっても うれしそうです。', draw() { // 7
    let g = A.zashiki(18);
    g += lamps([[220, 150, 1.2], [630, 140, 1.1], [970, 140, 1.1], [1380, 150, 1.2]]);
    g += suzume(760, 900, 0.96, { c: BLUE, pose: 'cheer', expr: 'happy', tap: true }) + suzume(960, 890, 0.96, { c: GREEN, pose: 'cheer', expr: 'happy', tap: true }) + suzume(1160, 900, 0.96, { c: PUR, pose: 'cheer', expr: 'happy', tap: true });
    g += jii(360, 1130, 1.5, { sit: true, expr: 'happy', arms: [20, -40], tap: true });
    g += `<g>${C.ozen(690, 1150, 1.3, C.owan(-60, -70, 1) + C.owan(60, -70, 1, '#3f3438', '#e8c878') + at(0, -84, 0.5, C.tai(0, 0, 1)))}</g>`;
    g += suzume(1040, 1150, 1.6, { c: RED, bow: true, pose: 'cheer', expr: 'happy', heldR: sensu(), tap: true }) + suzume(1340, 1150, 1.44, { c: YEL, pose: 'cheer', expr: 'happy', heldR: sensu(), tap: true });
    return g + C.onpu(600, 760, 0.8, '#e8788a') + C.onpu(1250, 720, 0.8, '#5fb0a4') + C.onpu(880, 700, 0.7, '#f0a83c') + sparkles([[560, 860, 18], [1200, 840, 20]]);
  }, story: [['hop', 'suzume,suzume#1,suzume#2', { n: 0, h: 34, ms: 620, gap: 150 }], ['rock', 'suzume,suzume#1,suzume#2', { r: 7, x: 14, ms: 620 }], ['rock', 'suzume#3', { r: 9, x: 20, ms: 620 }], ['rock', 'suzume#4', { r: -9, x: -20, ms: 620 }], ...both('suzume#3', { deg: 16, ms: 310 }), ...both('suzume#4', { deg: 16, ms: 310 }), ['nod', 'jii', { n: 0, deg: 7, ms: 620 }], ['wave', 'jii', { deg: 9, ms: 310 }]] },

  { label: 'おおきい つづらと ちいさい つづらを えらぶ', text: '「おみやげです。おおきい つづらと\nちいさい つづら、どちらが いいですか？」\n「わしは としよりだから、\nちいさいので じゅうぶんじゃよ」', draw() { // 8
    let g = A.zashiki(21);
    g += lamps([[220, 150, 1.2], [630, 140, 1.1], [970, 140, 1.1], [1380, 150, 1.2]]);
    g += A.tsuzura(1300, 1010, 1.4, { name: 'ookii', tap: true }) + suzume(1080, 910, 0.96, { c: BLUE, pose: 'wave', expr: 'happy', tap: true });
    g += jii(370, 1130, 1.56, { sit: true, arms: [16, -66], expr: 'happy', look: 2, tap: true }) + soft(ell(780, 1100, 190, 90), '#fff0a8', 0.6, 34) + A.tsuzura(780, 1130, 0.8, { name: 'chiisai', tap: true });
    g += suzume(1050, 1150, 1.6, { c: RED, bow: true, pose: 'open', expr: 'open', tap: true }) + suzume(1400, 1160, 1.3, { c: YEL, pose: 'cheer', expr: 'happy', tap: true });
    return g + sparkles([[680, 940, 20], [890, 950, 22], [780, 860, 16]]);
  }, story: [['hop', 'ookii', { at: 900, h: 18, n: 1 }], ['hop', 'chiisai', { at: 1700, h: 40, n: 2 }], ...both('suzume#1', { deg: 9, ms: 520 }), ['bow', 'suzume#1', { at: 4600, n: 2 }], ['wave', 'jii', { deg: 7, ms: 520, at: 2200 }], ['nod', 'jii', { n: 4, at: 2400 }], ['hop', 'suzume,suzume#2', { n: 0, h: 24, ms: 680, gap: 140 }]] },

  { label: 'つづらから たからものが でてくる', text: 'いえに かえって あけてみると……\nきらきら ひかる たからものが いっぱい！\n「おやおや、すずめさん ありがとう」', draw() { // 9
    let g = L.room({ wall: ['#6a4c38', '#a87e56', '#94704a'], floor: ['#54392a', '#8a6242', '#6f4c34'], wood: '#54392a', glow: [860, 940, 480], seed: 5 }) + L.windowBox(300, 210, 270, 270, L.sky('night', { seed: 6, stars: 50, moon: [900, 420, 160] }), { wood: '#54392a', bars: 3 }) + L.andon(1450, 1000, 1.2) + L.gloom(860, 860, '#1a1022', 0.52);
    g += L.rays(900, 960, 660, 14, '#fff3b0', 50) + L.glow(900, 950, 420);
    g += A.tsuzura(900, 1140, 1.3, { name: 'tsuzura', open: true, inn: A.kobans(30, 118) + [[-80, -150, '#8fc3d8'], [54, -160, '#e8788a'], [0, -186, '#9ad0a0']].map(q => solid(ell(q[0], q[1], 24), q[2], { s: 11, hi: '#fff' })).join('') + [[-30, -140], [90, -134]].map(q => solid(taper([[q[0], q[1] + 20], [q[0] + 10, q[1] - 30], [q[0] + 40, q[1] - 60], [q[0] + 30, q[1] - 90]], 13, { a: 0.8, b: 0.4 }), '#f08a7c', { s: 4 }) + solid(taper([[q[0] + 8, q[1] - 20], [q[0] - 14, q[1] - 50]], 10), '#f08a7c', { s: 3 })).join(''), tap: true });
    g += e('kobanA', 900, 1000, 1, {}, [[-110, -190, -20], [40, -260, 30], [140, -160, 10], [-40, -140, 40]].map(q => L.koban(q[0], q[1], 30, q[2])).join('')) + `<g>${[[680, 1166, 10], [1120, 1160, -14], [1180, 1180, 20]].map(q => L.koban(q[0], q[1], 30, q[2])).join('')}</g>`;
    g += jii(440, 1140, 1.6, { sit: true, arms: [70, -92], expr: 'happy', tap: true }) + baa(1310, 1140, 1.4, { sit: true, arms: [100, -100], expr: 'surprised', look: -4, tap: true });
    return g + sparkles([[780, 740, 28], [1040, 720, 30], [900, 620, 24], [700, 920, 20], [1110, 900, 22]]);
  }, story: [['path', 'kobanA', { ms: 1600, n: 0, pts: [[0, 0, 140, 0, 0.4, 0], [0.4, 0, -20, 6, 1, 1], [0.75, 0, 10, -6, 1.05, 1], [1, 0, 130, 0, 0.8, 0]] }], ['pop', 'tsuzura', { ms: 700 }], ['hop', 'jii', { n: 0, h: 22, ms: 760, at: 700 }], ['wave', 'jii', { deg: 8, ms: 380 }], ['shake', 'baa', { deg: 1.4, at: 900, n: 14 }], ['nod', 'baa', { at: 2400, n: 0, deg: -7, ms: 1300 }]] },

  { label: 'おおきい つづらを ほしがる おばあさん', text: 'よくばりな おばあさんも、\nすずめの おやどへ いきました。\n「わたしは おおきい つづらを もらうよ！」\n「おもいので、いえまで あけないでね」', draw() { // 10
    let g = A.yabu('eve', { seed: 15, light: [860, 620, 540], pl: [[860, 860], [780, 930], [620, 1050], [420, 1220]], pr: [[980, 860], [1000, 930], [1060, 1050], [1160, 1220]], big: [[60, 104], [1560, 110]] }) + A.oyado(940, 850, 1.16, true) + S.vignette('#3a3020', 0.26);
    g += lamps([[560, 420, 1.2], [1330, 420, 1.2]]);
    g += suzume(1440, 900, 0.8, { c: GREEN, expr: 'smile', tap: true });
    g += A.tsuzura(620, 1150, 1.6, { name: 'ookii', tap: true }) + baa(330, 1150, 1.56, { arms: [40, -100], expr: 'open', look: 3, tap: true });
    g += suzume(1010, 1140, 1.54, { c: RED, bow: true, arms: [20, -108], expr: 'surprised', look: -2, tap: true }) + suzume(1290, 1150, 1.24, { c: BLUE, expr: 'smile', look: -2, tap: true });
    return g + corners('bamboo', 60, 1560, { flower: false }) + sparkles([[480, 780, 18], [800, 800, 18]]);
  }, story: [['wave', 'baa', { deg: 9, ms: 320 }], ['hop', 'baa', { n: 0, h: 18, ms: 640 }], ['shake', 'ookii', { deg: 1.4, at: 1400, n: 12 }], ['wave', 'suzume#1', { deg: 10, ms: 460 }], ['nod', 'suzume#1', { n: 0, deg: 6, ms: 1300 }], ['nod', 'suzume#2', { n: 0, deg: 6, ms: 1500 }]] },

  { label: 'つづらから おばけが でてくる', text: 'がまんできずに、とちゅうで あけると……\nひゅー、どろどろどろ！\nなかから おばけが いっぱい！\n「きゃあ、たすけてー！」', draw() { // 11
    let g = A.yabu('night', { seed: 18, light: [960, 640, 480], big: [[60, 100], [1550, 108]] });
    g += L.glow(1000, 900, 420, ['#e8f0ff', '#a8b8f0', '#7a88d8']);
    g += A.obake(1070, 780, 1.24, { tap: true }) + A.karakasa(1330, 1030, 1.24, { tap: true }) + A.bakechochin(840, 560, 0.86, { tap: true }) + A.obake(1310, 560, 0.86, { c: '#f8dce8', tap: true });
    g += A.tsuzura(1010, 1140, 1.4, { name: 'tsuzura', open: true, inn: soft(ell(0, -130, 110, 40), '#e8f0ff', 0.9, 8) });
    g += L.tone(baa(360, 1140, 1.6, { arms: [138, -138], expr: 'surprised', look: 3, tilt: -6, tap: true }), '#a0a8e8', 0.3);
    return g + corners('night', 60, 1550, { flower: false }) + C.pikkuri(360, 430, 1.2) + sparkles([[860, 560, 20], [1160, 420, 20], [1190, 820, 18]]);
  }, story: [['path', 'obake', { ms: 1400, pts: [[0, 0, 380, 0, 0.1, 0], [0.5, 0, -40, -8, 1.1, 1], [1, 0, 0, 0, 1, 1]] }], ['path', 'obake#1', { ms: 1500, at: 500, pts: [[0, -300, 480, 0, 0.1, 0], [0.5, -40, -40, 8, 1.1, 1], [1, 0, 0, 0, 1, 1]] }], ['path', 'chochin', { ms: 1400, at: 300, pts: [[0, 280, 380, 0, 0.1, 0], [0.5, 20, -40, 8, 1.1, 1], [1, 0, 0, 0, 1, 1]] }], ['path', 'karakasa', { ms: 1300, at: 700, pts: [[0, -320, 0, 0, 0.1, 0], [0.5, -60, -120, -8, 1.1, 1], [1, 0, 0, 0, 1, 1]] }], ['rock', 'obake,obake#1,chochin', { y: 16, r: 5, ms: 1100, at: 1600 }], ['hop', 'karakasa', { at: 2000, n: 0, h: 46, ms: 620 }], ['shake', 'baa', { deg: 2, n: 0, ms: 110 }], ...both('baa', { deg: 10, ms: 220 }), ['pop', 'tsuzura', { ms: 500 }]] },

  { label: 'おじいさんに あやまる おばあさん', text: 'おばあさんは はしって にげかえりました。\n「ああ、わたしが よくばりで いじわるだった。\nすずめさんに あやまりに いこう」\n「うん、いっしょに いこう」', draw() { // 12
    let g = land('night', 33, { ridge: 'right', moon: [1240, 230, 80] }) + L.night(tree(150, 850, 1.5, 5, 'round'), 0.6) + L.night(at(470, 870, 1.08, T.houseArt({ evening: true })), 0.55) + S.vignette('#0c1430', 0.42) + soft(ell(520, 900, 380, 80), '#ffcf78', 0.35, 34);
    g += clouds('night', [[760, 180, 0.8, 4]]);
    g += L.tone(jii(760, 1140, 1.56, { arms: [20, -72], expr: 'gentle', tilt: 4, tap: true }) + baa(1130, 1140, 1.5, { pose: 'cry', arms: [-40, 40], front: true, expr: 'sorry', tilt: -5, tap: true }), '#b8b8f0', 0.24);
    return g + corners('night', 60, 1550, { flower: false }) + [[330, 1040], [620, 960], [1380, 980], [1470, 820]].map(q => pv('x-fly', q[0], q[1], `<g data-paint="raw">${soft(ell(q[0], q[1], 17), '#e8f6a0', 0.7, 8)}${P(ell(q[0], q[1], 5), '#fbffd8')}</g>`)).join('');
  }, story: [['from', 'baa', { x: 420, ms: 1500 }], ['shake', 'baa', { deg: 1, at: 1500, n: 16 }], ['bow', 'baa', { at: 2800, n: 0, deg: -8, ms: 2800 }], ['wave', 'jii', { deg: 5, ms: 700 }], ['nod', 'jii', { n: 0, deg: 6, ms: 1500 }]] },

  { label: 'すずめたちと なかよく くらす ふたり', text: '「ごめんなさい」「いいですよ」\nそれから おばあさんも やさしくなって、\nすずめたちと なかよし。\nちゅん ちゅん、ちゅちゅんが ちゅん。おしまい。', draw() { // 13
    let g = land('spring', 36, { ridge: 'left', sun: [800, 190, 56] }) + tree(100, 940, 2.0, 5, 'sakura') + tree(1510, 940, 2.1, 8, 'sakura') + at(1010, 850, 0.8, T.houseArt()) + C.goza(400, 1030, 800, 140) + S.vignette();
    g += clouds('spring', [[470, 150, 0.75, 5], [1160, 170, 0.75, 9]]) + T.smoke(1100, 450, 0.66);
    g += suzumeFly(560, 480, 1.1, { c: GREEN, expr: 'happy' }) + suzumeFly(1220, 440, 1.0, { c: PUR, flip: true, expr: 'happy' });
    g += jii(560, 1130, 1.44, { sit: true, arms: [80, -20], expr: 'happy', tap: true }) + baa(1010, 1130, 1.4, { sit: true, arms: [20, -80], expr: 'happy', robe: '#c8788c', trim: '#f8e4e6', tap: true });
    g += suzume(300, 1000, 0.8, { c: BLUE, pose: 'cheer', expr: 'happy', shadow: false, tap: true }) + suzume(785, 1160, 1.24, { c: RED, bow: true, pose: 'cheer', expr: 'happy', tap: true }) + suzume(1270, 1002, 0.8, { c: YEL, pose: 'cheer', expr: 'happy', shadow: false, tap: true }) + suzume(1390, 1170, 1.0, { c: GREEN, pose: 'wave', expr: 'happy', tap: true });
    return g + corners('spring') + T.petals(7, 20, 60, 120, 1480, 900) + C.onpu(690, 800, 0.8, '#e8788a') + C.onpu(890, 780, 0.8, '#5fb0a4') + sparkles([[785, 860, 20]]);
  }, story: [['circle', 'tobisuzume', { x: 100, y: 40, ms: 5000 }], ['circle', 'tobisuzume#1', { x: 110, y: 36, ms: 5600 }], ['hop', 'suzume,suzume#1,suzume#2,suzume#3', { n: 0, h: 26, ms: 640, gap: 140 }], ...both('suzume#1', { deg: 16, ms: 280 }), ['nod', 'jii', { n: 0, deg: -6, ms: 1300 }], ['nod', 'baa', { n: 0, deg: 6, ms: 1500 }], ['bow', 'baa', { at: 600, n: 1 }]] },
] };

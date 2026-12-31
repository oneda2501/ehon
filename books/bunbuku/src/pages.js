// ぶんぶく茶釜 — 13ページの 場面・文章・うごき
'use strict';
const B = require('../../../tools/paint/base'), L = require('../../../tools/paint/land'), F = require('../../../tools/paint/folk'), C = require('../../../tools/paint/cast'), W = require('../../../tools/paint/town'), A = require('./art');
const { P, LN, ell, box, taper, soft, op, bl, at, pv, rg, lg, solid, ground, clip, S, T, e, rng } = B;
const { ani, chagama, gamadanu } = A, { land, clouds, corners, tree, both, held, tanuki, osho, kozo } = C, { sparkles } = T;
const lamps = l => l.map(q => L.chochin(q[0], q[1], q[2] || 1.1)).join('');
const kasaR = (a, c, t = 0) => held(a, A.higasa(c), t), ougi = a => held(a, A.sensu(0.62), 6);
const heya = (seed, o = {}) => L.room({ wall: ['#8a6a4c', '#c8a272', '#b28c5c'], wood: '#5f4634', seed, ...o });
// おてらの なか
const honDo = (seed, o = {}) => L.room({ wall: ['#a88458', '#e6cc98', '#ccaa74'], floor: ['#8f8a54', '#bcb474', '#a49c5c'], tatami: true, wood: '#7a4a38', seed, posts: [120, 1440], ...o }) + [[250, 170], [980, 170]].map(q => L.shoji(q[0], q[1], 380, 540, { lit: true })).join('');
const matsuri = seed => land('day', seed, { ridge: 'low', sun: [800, 150, 54], nearPts: null, flowers: 0 }) + W.machiya(250, 800, 0.9, { c: '#7a9a56' }) + W.machiya(1350, 800, 0.9, { c: '#c87a3c' }) + P('M-20 780H1620V1220H-20Z', lg([[0, '#e6d2a8'], [1, '#c8a878']])) + A.kohaku(560, 250);

module.exports = { title: 'ぶんぶくちゃがま', grain: 0.16, pages: [
  { label: 'かさと せんすを もって つなわたりを する ちゃがまの たぬき', text: 'ぶんぶくちゃがま', draw() { // 1
    let g = matsuri(3) + A.hashira(110, 700, 1140) + A.hashira(1490, 700, 1140) + S.vignette('#4a2420', 0.3);
    g += clouds('day', [[430, 130, 0.7, 4], [1180, 140, 0.7, 9]]) + lamps([[60, 330, 1.1], [330, 300, 1.1], [1270, 300, 1.1], [1540, 330, 1.1]]);
    g += `<g>${A.tsuna(110, 1490, 1010, 44)}</g>`;
    g += gamadanu(800, 1052, 1.7, { arms: [104, -128], expr: 'happy', shadow: false, heldL: held(104, A.sensu(0.62), 0), heldR: kasaR(-128, '#d8504a', 10), tap: true });
    return g + A.okyaku([[230, 1150, 0.9], [560, 1175, 0.86], [1050, 1175, 0.86], [1370, 1150, 0.9]]) + sparkles([[560, 420, 24], [1240, 780, 20], [420, 640, 18], [800, 330, 22]]) + T.petals(4, 10, 100, 150, 1400, 600);
  }, story: [['path', 'gama', { n: 0, ms: 6400, pts: [[0, -170, -8, -5, 1], [0.25, -60, 6, 4, 1], [0.5, 170, -8, 5, 1], [0.75, 60, 6, -4, 1], [1, -170, -8, -5, 1]] }], ...both('gama', { deg: 9, ms: 520 }), ['walk', 'gama', { ms: 400 }], ['hop', 'kyaku,kyaku#1,kyaku#2,kyaku#3', { n: 0, h: 12, ms: 700, gap: 170 }]] },

  { label: 'わなに かかった たぬきを たすける おにいさん', text: 'むかしむかし、びんぼうだけれど\nやさしい おにいさんが いました。\nあるひ、わなに かかった たぬきを みつけて、\n「かわいそうに」と たすけてあげました。', draw() { // 2
    let g = land('autumn', 6, { ridge: 'right', sun: [300, 180, 54] }) + tree(620, 780, 0.8, 5, 'fallred') + tree(120, 900, 1.8, 11, 'fall') + S.pathway([[300, 800], [260, 900], [180, 1040], [60, 1220]], [[420, 800], [480, 900], [560, 1040], [660, 1220]], { pal: 'autumn' }) + tree(1500, 920, 2.0, 6, 'fallred') + S.vignette('#4a2c20', 0.36);
    g += clouds('day', [[660, 150, 0.95, 4], [1050, 240, 0.6, 9]]);
    g += `<g>${require('../../tsuru/src/art').wana(1330, 1130, 1.2)}</g>`;
    g += ani(530, 1140, 1.62, { arms: [20, -66], expr: 'gentle', look: 3, tilt: 5, tap: true });
    g += tanuki(1010, 1150, 1.56, { sit: true, pose: 'pray', expr: 'cry', tap: true });
    return g + corners('autumn', 60, 1550, { c1: '#f0a04a', c2: '#e8685c' }) + C.leafFall(4, 12, 100, 120, 1400, 640) + sparkles([[880, 820, 20], [1160, 820, 18]]);
  }, story: [['wave', 'ani', { deg: 7, ms: 600 }], ['nod', 'ani', { n: 0, deg: 6, ms: 1500 }], ['bow', 'tanuki', { at: 1200, n: 0, deg: -7, ms: 2600 }], ['hop', 'tanuki', { at: 600, n: 1, h: 30 }]] },

  { label: 'どろんと ちゃがまに ばける たぬき', text: 'そのよる、たぬきが やってきました。\n「おれいに ちゃがまに ばけます。\nおてらに うって、おかねに してください」\nくるりん、どろん！', draw() { // 3
    let g = heya(9, { glow: [900, 760, 460] }) + L.windowBox(290, 190, 300, 280, L.sky('night', { seed: 6, stars: 50, moon: [800, 460, 170] }), { wood: '#5f4634', bars: 2 }) + L.andon(1470, 1000, 1.3) + L.gloom(860, 840, '#1a1022', 0.5);
    g += ani(420, 1140, 1.6, { sit: true, arms: [30, -80], expr: 'surprised', look: 4, tap: true });
    g += A.doron(1010, 900, 1.5) + chagama(1010, 1110, 1.5, { tap: true }) + tanuki(1010, 1120, 1.36, { name: 'mae', leaf: true, pose: 'pray', expr: 'smile' });
    return g + `<g transform="translate(1010 620)">${''}</g>` + e('konoha', 1010, 660, 1, {}, C.konoha(0, 30, 1.3, 20)) + sparkles([[780, 720, 26], [1240, 720, 26], [850, 560, 20], [1180, 560, 20], [1330, 900, 18]]);
  }, story: [['path', 'mae', { ms: 2600, pts: [[0, 0, 0, 0, 1, 1], [0.5, 0, 0, 0, 1, 1], [0.7, 0, -120, 180, 0.9, 1], [0.86, 0, -40, 340, 0.6, 0], [1, 0, 0, 360, 0.4, 0]] }], ['path', 'doron', { ms: 5200, pts: [[0, 0, 0, 0, 0.2, 0], [0.36, 0, 0, 0, 0.2, 0], [0.46, 0, 0, 10, 1.1, 1], [0.6, 0, -20, 16, 1.2, 1], [1, 0, -60, 26, 1.45, 0]] }], ['path', 'chagama', { ms: 3200, pts: [[0, 0, 0, 0, 0.3, 0], [0.7, 0, 0, 0, 0.3, 0], [0.82, 0, -30, 0, 1.12, 1], [1, 0, 0, 0, 1, 1]] }], ['hop', 'chagama', { at: 3600, n: 2, h: 22 }], ['path', 'konoha', { ms: 5200, at: 2200, n: 0, pts: [[0, 0, -40, 0, 1, 0], [0.1, 0, -40, 0, 1, 1], [0.4, 60, 60, 60, 1, 1], [0.7, -40, 180, -40, 1, 1], [0.95, 40, 360, 40, 1, 1], [1, 40, 380, 40, 1, 0]] }], ['shake', 'ani', { deg: 1.2, at: 2200, n: 12 }]] },

  { label: 'おしょうさんが ちゃがまを かう', text: 'おにいさんは おてらへ いきました。\n「おお、これは みごとな ちゃがまじゃ」\nおしょうさんは おおよろこびで、\nちゃがまを かってくれました。', draw() { // 4
    let g = land('morning', 12, { ridge: 'left', sun: [1330, 210, 54] }) + tree(110, 860, 1.7, 11) + tree(1500, 860, 1.8, 6, 'ginkgo') + S.pathway([[700, 880], [660, 960], [560, 1070], [440, 1220]], [[900, 880], [950, 960], [1060, 1070], [1190, 1220]], { c: '#d8ccb0' }) + W.tera(800, 880, 1.1) + W.doro(300, 1000, 1.0) + W.doro(1330, 1000, 1.0) + S.vignette();
    g += clouds('morning', [[460, 150, 0.7, 4], [1080, 140, 0.7, 9]]);
    g += osho(480, 1140, 1.5, { arms: [44, -78], expr: 'happy', look: 3, tap: true }) + ani(1150, 1140, 1.5, { arms: [78, -20], expr: 'happy', look: -3, tap: true });
    g += chagama(815, 1130, 1.24, { tap: true });
    return g + corners('morning') + sparkles([[670, 860, 24], [960, 860, 24], [815, 790, 18]]);
  }, story: [['nod', 'osho', { n: 0, deg: 6, ms: 1300 }], ['wave', 'osho', { deg: 5, ms: 800 }], ['bow', 'ani', { at: 900, n: 2, deg: -7 }], ['hop', 'chagama', { at: 2600, n: 1, h: 14 }], ['shake', 'chagama', { at: 3400, n: 8, deg: 2 }]] },

  { label: 'ひに かけられて あちちと とびだす たぬき', text: 'おしょうさんが おちゃを わかそうと\nちゃがまを ひに かけると……\n「あち、あちちち！」\nあたまと しっぽが ぴょーん！', draw() { // 5
    let g = honDo(15, { glow: [820, 900, 420] }) + L.gloom(800, 820, '#3a1c10', 0.4) + `<g>${A.furo(820, 1140, 1.36)}</g>`;
    g += pv('p-glow', 820, 1050, `<g data-paint="raw">${P(ell(820, 1050, 300), rg([[0, '#ffd070', 0.7], [0.5, '#ff9c40', 0.24], [1, '#ff9c40', 0]]))}</g>`);
    g += [[-60, 0.7], [60, 0.7], [0, 0.9]].map(q => `<g transform="translate(${820 + q[0]} 1030) scale(${q[1]})">` + pv('x-flame', 0, 0, solid(L.flameShape(46, 120), '#f0803a', { s: 11, lo: '#c8442c', hi: '#ffb860', e: 0.1 })) + pv('x-flame', 0, 0, solid(L.flameShape(28, 74), '#fcc04c', { s: 7, lo: '#f0903a', hi: '#ffeaa0', e: 0 })) + '</g>').join('');
    g += osho(300, 1140, 1.5, { sit: true, arms: [120, -120], expr: 'surprised', look: 4, tap: true }) + kozo(1340, 1150, 1.5, { arms: [130, -130], expr: 'surprised', look: -4, tap: true });
    g += gamadanu(820, 950, 1.4, { arms: [136, -136], expr: 'surprised', shadow: false, tap: true });
    return g + T.smoke(650, 700, 0.9) + T.smoke(990, 700, 0.9) + C.pikkuri(300, 560, 1.1) + C.pikkuri(1340, 560, 1.1) + sparkles([[560, 520, 20], [1090, 520, 20]]);
  }, story: [['path', 'gama', { ms: 1200, n: 0, pts: [[0, 0, 60, 0, 1], [0.3, 0, -110, -6, 1], [0.5, 0, 40, 4, 1], [0.7, 0, -70, 6, 1], [1, 0, 60, 0, 1]] }], ...both('gama', { deg: 16, ms: 160 }), ['hop', 'osho', { at: 300, n: 3, h: 30 }], ...both('osho', { deg: 8, ms: 200 }), ['hop', 'kozo', { at: 400, n: 0, h: 34, ms: 560 }], ...both('kozo', { deg: 10, ms: 200 })] },

  { label: 'おてらを にげまわる ちゃがまの たぬき', text: '「ちゃがまが にげたぞ！」\nどたばた、どたばた、\nこぞうさんたちが おいかけます。\nたぬきは ぴょんぴょん にげだしました。', draw() { // 6
    let g = land('day', 18, { ridge: 'soft', sun: [1300, 170, 54] }) + tree(640, 760, 0.7, 5) + W.tera(330, 860, 1.0) + W.yashiki(1300, 840, 0.7, { w: 760, open: true }) + tree(1530, 880, 1.6, 6) + C.yokomichi(950, 1170, { c: '#dccfae' }) + S.vignette();
    g += clouds('day', [[760, 150, 0.95, 4], [1090, 260, 0.55, 9]]);
    g += osho(200, 1010, 1.0, { arms: [120, -120], expr: 'open', tap: true });
    g += kozo(330, 1150, 1.36, { arms: [90, -120], expr: 'open', look: 4, tilt: 8, tap: true }) + kozo(660, 1130, 1.26, { arms: [80, -130], expr: 'surprised', robe: '#7a9a6c', look: 4, tilt: 8, tap: true });
    g += e('nige', 1130, 1080, 1, {}, `<g transform="rotate(9)">${gamadanu(0, 0, 1.36, { arms: [80, -120], expr: 'surprised', look: 3, shadow: false, tap: true })}</g>`);
    g += e('hokori', 960, 1140, 1, { paint: 'wash' }, [[0, 0, 44], [-66, 8, 34], [-122, 14, 24]].map(q => soft(ell(q[0], q[1], q[2], q[2] * 0.66), '#f3e8d0', 0.92, 5)).join(''));
    return g + corners('day', 60, 1550);
  }, story: [['from', 'nige,hokori', { x: -240, ms: 1600 }], ['hop', 'nige', { n: 0, h: 70, ms: 520 }], ...both('gama', { deg: 16, ms: 190 }), ['from', 'kozo,kozo#1', { x: -300, ms: 1800 }], ['hop', 'kozo,kozo#1,osho', { n: 0, h: 34, ms: 460, gap: 120 }], ...both('kozo', { deg: 12, ms: 230 }), ...both('kozo#1', { deg: 12, ms: 230 }), ['to', 'nige,hokori', { x: 260, ms: 7000, at: 2000, ease: 'linear' }]] },

  { label: 'もとに もどれなく なった たぬき', text: 'たぬきは おにいさんの いえに かえってきました。\n「くすん、もとの すがたに もどれないんです」\n「だいじょうぶ。ずっと ここに いて いいんだよ」', draw() { // 7
    let g = heya(21, { glow: [760, 760, 440] }) + L.windowBox(960, 190, 330, 290, L.sky('night', { seed: 9, stars: 60, moon: [600, 420, 150] }), { wood: '#5f4634', bars: 2 }) + L.irori(330, 1070, 0.86) + L.andon(1480, 1010, 1.3) + L.gloom(860, 840, '#1a1022', 0.5);
    g += L.fire(330, 1050, 0.72) + L.pot(330, 850, 0.74);
    g += gamadanu(870, 1140, 1.54, { sit: true, arms: [18, -18], expr: 'cry', tilt: 6, tap: true });
    g += ani(1240, 1140, 1.5, { sit: true, arms: [78, -16], expr: 'gentle', tilt: -5, tap: true });
    return g + T.smoke(330, 720, 0.7) + sparkles([[1060, 740, 18]]);
  }, story: [['nod', 'gama', { n: 0, deg: 6, ms: 1500 }], ['shake', 'gama', { deg: 0.8, n: 0, ms: 200 }], ['wave', 'ani', { part: '.p-armL', deg: 5, ms: 620 }], ['nod', 'ani', { n: 0, deg: -6, ms: 1500 }]] },

  { label: 'つなわたりの れんしゅう', text: '「ありがとう！ そうだ、ぼく げいを します」\nたぬきは つなわたりを れんしゅうします。\nそろり、そろり……おっとっと！\n「うまい、うまい！」', draw() { // 8
    let g = land('spring', 24, { ridge: 'twin', sun: [800, 170, 54] }) + tree(1420, 800, 1.2, 5, 'sakura') + at(330, 850, 0.9, T.houseArt()) + tree(100, 870, 1.5, 11) + A.hashira(560, 760, 1120) + A.hashira(1330, 760, 1140) + S.vignette();
    g += clouds('spring', [[560, 150, 0.8, 4], [1160, 170, 0.75, 9]]);
    g += `<g>${A.tsuna(560, 1330, 960, 30)}</g>`;
    g += gamadanu(930, 992, 1.24, { arms: [98, -98], expr: 'surprised', shadow: false, heldR: kasaR(-98, '#5a8ac8', 14), tilt: -6, tap: true });
    g += ani(330, 1150, 1.5, { arms: [64, -124], expr: 'happy', look: 4, tap: true });
    return g + corners('spring') + T.petals(5, 10, 300, 150, 1200, 700) + sparkles([[760, 620, 18], [1190, 560, 20]]);
  }, story: [['rock', 'gama', { r: 9, x: 14, ms: 640 }], ...both('gama', { deg: 14, ms: 320 }), ['walk', 'gama', { ms: 700 }], ['hop', 'ani', { n: 0, h: 24, ms: 720 }], ...both('ani', { deg: 10, ms: 240 })] },

  { label: 'ちゃがまの たぬきの つなわたり', text: 'さあさあ、よってらっしゃい、みてらっしゃい！\nぶんぶくちゃがまの つなわたり！\nかさを くるくる、せんすを ひらひら。\n「わあ、すごい！」', draw() { // 9
    let g = P(box(0, 0, 1600, 1200), lg([[0, '#3a2a5c'], [0.5, '#8a5a7c'], [1, '#d89a6c']])) + soft(ell(800, 520, 700, 420), '#ffd890', 0.6, 60) + A.kohaku(330, 470) + P('M-20 800H1620V1220H-20Z', lg([[0, '#c08a54'], [1, '#7a4f30']])) + Array.from({ length: 9 }, (_, i) => P(taper([[-20, 812 + i * i * 5], [800, 814 + i * i * 5], [1620, 812 + i * i * 5]], 4), '#6a4028', op(0.6))).join('') + soft(ell(800, 860, 600, 70), '#fff0c0', 0.55, 34) + A.hashira(170, 560, 900) + A.hashira(1430, 560, 900) + `<g>${A.donchou(200)}</g>` + S.vignette('#1c1030', 0.46);
    g += S.beams([[300, 500, 140, 420, 860], [1160, 700, 140, 420, 860]]) + lamps([[240, 220, 1.2], [560, 240, 1.2], [1040, 240, 1.2], [1360, 220, 1.2]]);
    g += `<g>${A.tsuna(170, 1430, 760, 40)}</g>`;
    g += ani(330, 1010, 0.94, { arms: [60, -120], expr: 'happy', robe: '#c8583c', patc: '#f6c8a8', vest: '#4a4a7c', tap: true });
    g += gamadanu(820, 800, 1.24, { arms: [116, -116], expr: 'happy', shadow: false, heldL: held(116, A.sensu(0.62), 0), heldR: kasaR(-116, '#e8788a', 8), tap: true });
    return g + A.okyaku([[150, 1110, 1.1], [430, 1150, 1.06], [720, 1120, 1.1], [1010, 1150, 1.06], [1290, 1115, 1.1], [1540, 1150, 1.06]]) + sparkles([[560, 480, 26], [1110, 460, 26], [700, 340, 20], [980, 620, 18]]);
  }, story: [['path', 'gama', { n: 0, ms: 7200, pts: [[0, -280, -14, -4, 1], [0.25, -80, 0, 4, 1], [0.5, 280, -14, 4, 1], [0.75, 80, 0, -4, 1], [1, -280, -14, -4, 1]] }], ['walk', 'gama', { ms: 380 }], ...both('gama', { deg: 10, ms: 420 }), ['hop', 'kyaku,kyaku#1,kyaku#2,kyaku#3,kyaku#4,kyaku#5', { n: 0, h: 16, ms: 620, gap: 110 }], ['wave', 'ani', { deg: 12, ms: 400 }], ['hop', 'ani', { n: 0, h: 16, ms: 800 }]] },

  { label: 'おきゃくさんの だいかっさい', text: 'くるりん、ぽん！ ぴたっ！\nぱちぱちぱち、ぱちぱちぱち！\nぶんぶくちゃがまは、\nたちまち みやこじゅうの にんきものに なりました。', draw() { // 10
    let g = matsuri(30) + S.vignette('#4a2420', 0.32);
    g += clouds('day', [[430, 130, 0.7, 4], [1180, 140, 0.7, 9]]) + lamps([[60, 330, 1.1], [330, 300, 1.1], [1270, 300, 1.1], [1540, 330, 1.1]]);
    g += L.rays(800, 760, 700, 16, '#fff3b0', 56);
    g += C.mura(0, 330, 960, 0.9, { pose: 'cheer', tap: true }) + C.mura(3, 530, 940, 0.86, { pose: 'cheer', tap: true }) + C.mura(2, 1070, 940, 0.86, { pose: 'cheer', tap: true }) + C.mura(1, 1270, 960, 0.9, { pose: 'cheer', tap: true });
    g += gamadanu(800, 1150, 1.72, { arms: [140, -140], expr: 'happy', heldL: held(140, A.sensu(0.66), -10), heldR: held(-140, A.sensu(0.66), 10), tap: true });
    g += C.ko(0, 240, 1160, 1.2, { pose: 'cheer', tap: true }) + C.ko(1, 480, 1175, 1.1, { pose: 'cheer', tap: true }) + C.ko(2, 1130, 1175, 1.1, { pose: 'cheer', tap: true }) + C.ko(3, 1370, 1160, 1.2, { pose: 'cheer', tap: true });
    return g + e('zeniA', 800, 640, 1, {}, [[-300, 0, 10], [-150, -90, -20], [160, -80, 30], [310, 10, -14], [-230, -150, 24], [240, -170, 0]].map(q => A.zeni(q[0], q[1], q[2])).join('')) + sparkles([[560, 560, 24], [1040, 560, 24], [800, 420, 22]]) + T.petals(7, 14, 80, 100, 1440, 700);
  }, story: [['path', 'gama', { ms: 1600, pts: [[0, 0, -40, 0, 0.9], [0.35, 0, -420, 180, 1], [0.7, 0, 20, 360, 1.04], [0.85, 0, -16, 360, 1], [1, 0, 0, 360, 1]] }], ['hop', 'gama', { at: 2000, n: 0, h: 28, ms: 720 }], ...both('gama', { deg: 13, ms: 360 }), ['hop', 'mura,mura#1,mura#2,mura#3', { n: 0, h: 26, ms: 600, gap: 130 }], ['hop', 'ko,ko#1,ko#2,ko#3', { n: 0, h: 36, ms: 560, gap: 110 }], ...both('ko', { deg: 14, ms: 280 }), ...both('ko#1', { deg: 14, ms: 280 }), ...both('ko#2', { deg: 14, ms: 280 }), ...both('ko#3', { deg: 14, ms: 280 }), ['path', 'zeniA', { n: 0, ms: 2200, pts: [[0, 0, -240, 0, 1, 0], [0.2, 0, -120, 10, 1, 1], [0.8, 0, 260, 30, 1, 1], [1, 0, 330, 40, 1, 0]] }]] },

  { label: 'ふたりで おだんごを たべる', text: 'おにいさんは おかねもちに なりました。\n「みんな たぬきさんの おかげだよ」\nふたりで なかよく おだんごを ぱくり。\n「おいしいね！」', draw() { // 11
    const KG = require('../../kaguya/src/art');
    let g = land('eve', 33, { ridge: 'soft', sun: [800, 450, 64], nearPts: null, flowers: 0 }) + tree(330, 780, 0.9, 5, 'eve') + tree(1290, 780, 1.0, 7, 'eve') + S.meadow([[-60, 830], [800, 812], [1660, 826]], { pal: 'eve', k: 1600, seed: 4 }) + KG.engawa(970, '#8a5c40') + L.beam(-20, -20, 1640, 90, '#5a3a2c', 7) + L.beam(40, -20, 54, 1020, '#5a3a2c', 9) + L.beam(1506, -20, 54, 1020, '#5a3a2c', 11) + S.vignette('#4a2430', 0.34);
    g += clouds('eve', [[460, 200, 0.85, 5], [1160, 190, 0.8, 8]]) + S.birds([[980, 330, 1], [1050, 300, 0.8]], '#7a5a7c');
    const D = r => `<g transform="rotate(${r})">${P(taper([[0, 40], [0, -40], [0, -130]], 6, { a: 1, b: 1 }), '#c9a05e')}${[[-44, '#8fc06a'], [-80, '#fbf6ea'], [-116, '#ee9ab0']].map(k => solid(ell(0, k[0], 20), k[1], { s: 8 })).join('')}</g>`;
    g += ani(520, 1150, 1.54, { sit: true, robe: '#c8583c', patc: '#f6c8a8', vest: '#4a4a7c', arms: [20, -100], expr: 'happy', heldR: held(-100, D(0), 10), tap: true });
    g += gamadanu(1000, 1150, 1.5, { sit: true, arms: [96, -30], expr: 'happy', heldL: held(96, D(0), -8), tap: true });
    return g + `<g>${A.zaruZeni(1370, 1160, 1.1)}${require('../../hanasaka/src/art').sanshoku(230, 1170, 0.94)}</g>` + sparkles([[1370, 1020, 22], [1300, 1060, 16], [760, 760, 18]]);
  }, story: [['nod', 'ani', { n: 0, deg: 6, ms: 1200 }], ['nod', 'gama', { n: 0, deg: -6, ms: 1100 }], ['wave', 'ani', { deg: 6, ms: 600 }], ['wave', 'gama', { part: '.p-armL', deg: 7, ms: 550 }], ['hop', 'gama', { at: 2200, n: 2, h: 18 }]] },

  { label: 'つかれて ねむる たぬき', text: 'たくさん はたらいた たぬきは、\nすっかり つかれて ねむりました。\nすやすや、すう、すう。\n「ゆっくり おやすみ。ありがとう」', draw() { // 12
    const f = require('../../kachikachi/src/art').futon(800, 1130, 800, '#c8788a');
    let g = heya(36, { glow: [420, 760, 400], tatami: true, floor: ['#6f6c44', '#9a9560', '#847e4c'] }) + L.roundWindow(900, 390, 200, L.sky('night', { seed: 9, stars: 70, moon: [760, 520, 210] }), { wood: '#5f4634' }) + L.andon(200, 1000, 1.4) + L.gloom(700, 860, '#141030', 0.6) + P(box(0, 0, 1600, 1200), '#1c2050', op(0.14)) + `<g>${f.shiki}${solid('M450 1030C446 1002 480 990 540 992C600 990 630 1006 626 1034C628 1064 590 1072 540 1070C480 1072 446 1062 450 1030Z', '#e6b868', { s: 12 })}</g>`;
    g += L.tone(e('neru c-live', 545, 1010, 1, { tap: true }, `<g transform="rotate(-14) scale(1.3)">${pv('p-head', 0, 60, C.tanukiHead('sleep') + A.futa(4, -76, 6))}</g>`), '#c8c0f0', 0.2) + `<g>${L.tone(f.kake + at(1010, 1000, 1, soft(ell(0, 0, 150, 60), '#fff', 0, 5)), '#c8c0f0', 0.2)}</g>`;
    g += L.tone(ani(1300, 1130, 1.44, { sit: true, arms: [70, -16], expr: 'gentle', tilt: -7, tap: true }), '#c8c0f0', 0.2);
    return g + [[660, 800, 1.0], [720, 700, 0.8], [770, 620, 0.62]].map(q => `<g transform="translate(${q[0]} ${q[1]}) scale(${q[2]})"><g class="x-bub">${LN(ell(0, 0, 30), '#f0f4ff', 5, op(0.85))}${P(ell(0, 0, 30), '#e8f0ff', op(0.22))}${P(ell(-10, -10, 6), '#fff')}</g></g>`).join('') + sparkles([[900, 180, 16], [1130, 300, 14]]);
  }, story: [['rock', 'neru', { y: 5, ms: 1700 }], ['nod', 'ani', { n: 0, deg: -5, ms: 2200 }], ['wave', 'ani', { part: '.p-armL', deg: 5, ms: 1100 }]] },

  { label: 'おてらの たからものに なった ちゃがま', text: 'やがて ちゃがまは おてらに かざられ、\nたいせつな たからものに なりました。\nときどき こっそり、しっぽが でるんですって。\nふふふ。おしまい。', draw() { // 13
    let g = honDo(39, { glow: [800, 700, 520] }) + L.gloom(800, 720, '#3a1c10', 0.44) + solid('M500 1010L1100 1010L1150 1080H450Z', '#7a2f2c', { s: 11 }) + solid(box(540, 860, 520, 160), '#b8443c', { s: 14, in: P(box(520, 880, 560, 10), '#e6b548') + P(box(520, 988, 560, 10), '#e6b548') + [620, 800, 980].map(v => [0, 1, 2, 3, 4].map(i => P(ell(v + Math.cos(i * 1.257) * 18, 936 + Math.sin(i * 1.257) * 18, 13), '#e6b548')).join('') + P(ell(v, 936, 7), '#b8443c')).join('') });
    g += L.rays(800, 700, 560, 16, '#fff3b0', 44) + L.glow(800, 720, 330);
    g += `<g>${solid('M640 840C634 812 700 806 800 804C900 806 966 812 960 840C966 866 900 872 800 874C700 872 634 866 640 840Z', '#7a5aa8', { s: 15, hi: '#c8b0ec' })}</g>` + chagama(800, 836, 1.34, { shippo: true, shadow: false, tap: true });
    g += `<g>${L.mochi(800, 1176, 0.9)}</g>`;
    g += osho(240, 1150, 1.4, { sit: true, pose: 'pray', expr: 'calm', tap: true }) + ani(1360, 1150, 1.4, { sit: true, robe: '#c8583c', patc: '#f6c8a8', vest: '#4a4a7c', pose: 'pray', expr: 'happy', tap: true }) + kozo(590, 1175, 1.1, { sit: true, pose: 'hold', expr: 'surprised', tap: true }) + kozo(1000, 1175, 1.1, { sit: true, pose: 'hold', robe: '#7a9a6c', expr: 'happy', tap: true });
    return g + lamps([[180, 160, 1.1], [1420, 160, 1.1]]) + sparkles([[600, 640, 26], [1010, 640, 26], [800, 470, 22], [690, 540, 18], [920, 540, 18]]);
  }, story: [['turn', 'chagama', { part: '.p-tail', deg: 0, ms: 10 }], ['wave', 'chagama', { part: '.p-tail', deg: 14, ms: 420, at: 1600 }], ['shake', 'chagama', { deg: 2, at: 1400, n: 10 }], ['hop', 'chagama', { at: 4200, n: 2, h: 16 }], ['bow', 'osho', { at: 600, n: 0, deg: 5, ms: 3000 }], ['bow', 'ani', { at: 900, n: 0, deg: -5, ms: 3000 }], ['hop', 'kozo', { at: 2000, n: 2, h: 20 }], ['nod', 'kozo#1', { n: 0, deg: -6, ms: 1400 }]] },
] };

// かぐやひめ — 13ページの 場面・文章・うごき（うごかない物を先に、うごく部品をあとに書く）
'use strict';
const B = require('../../../tools/paint/base'), L = require('../../../tools/paint/land'), F = require('../../../tools/paint/folk'), A = require('./art');
const { P, LN, ell, box, taper, soft, op, bl, at, pv, rg, lg, solid, ground, clip, S, T, e, rng } = B;
const { jii, baa, hime, child, noble, tennyo, culm, BC, grove, nightland, dim } = A;
const { cloud, grass, flower, petals, sparkles } = T;
const still = (kind, x, y, s, seed) => T.tree(x, y, s, { still: true, kind, seed });
const FAR = [[-60, 706], [300, 690], [700, 714], [1100, 692], [1660, 708]];
const mts = (seed, c, mist) => S.range([[-60, 640], [160, 540], [360, 460], [560, 570], [780, 520], [1000, 590], [1240, 470], [1440, 560], [1660, 620]], 706, c, { seed, mist });
const eaves = () => L.beam(-20, -30, 1640, 96, '#3f2e30', 7) + soft(box(0, 60, 1600, 60), '#10142c', 0.5, 12);
const night3 = (l, r) => A.susukiN(l, 1210, 1.05, 4) + A.susukiN(r, 1210, 1.15, 9);

module.exports = { title: 'かぐやひめ', grain: 0.16, pages: [
  { label: 'かぐやひめ — まんげつを せに たつ おひめさま', text: 'かぐやひめ', draw() { // 1
    let g = nightland({ seed: 3, moon: [800, 470, 260] }) + soft(box(0, 700, 1600, 200), '#8f9ad0', 0.35, 34) + culm(130, -30, 1090, 58, BC.night, 5, { ls: 1.25, lf: 0.8 }) + culm(330, -30, 960, 38, BC.night, 8, { ls: 0.9, lf: 0.7, tilt: 20 }) + culm(1480, -30, 1100, 60, BC.night, 11, { ls: 1.25, lf: 0.8 }) + culm(1270, -30, 960, 36, BC.night, 15, { ls: 0.9, lf: 0.7, tilt: -20 }) + S.vignette('#0c1034', 0.5);
    g += L.glow(800, 900, 420, ['#fff6cc', '#ffeeb0', '#ffe48a']) + A.susukiN(300, 1200, 1.2, 4) + A.susukiN(1310, 1200, 1.25, 9);
    g += hime(800, 1130, 1.62, { arms: [26, -26], tap: true });
    return g + sparkles([[560, 640, 22], [1050, 600, 24], [620, 880, 16], [1010, 860, 18], [700, 380, 14], [930, 330, 16]]) + L.twinkles([[480, 160], [1120, 120], [220, 420, 12], [1400, 380, 12]]);
  }, story: [['from', 'hime', { y: 60, o: 0, ms: 2200 }], ['rock', 'hime', { y: 6, ms: 2200 }], ['wave', 'hime', { deg: 7, ms: 1400, at: 2200 }], ['wave', 'hime', { part: '.p-armL', deg: 7, ms: 1400, at: 2200 }]] },

  { label: 'あさの たけやまの いえと、おじいさんと おばあさん', text: 'むかしむかし、 たけやまの ふもとに\nおじいさんと おばあさんが すんでいました。\nおじいさんは たけで かごや ざるを つくります。', draw() { // 2
    let g = L.sky('morning', { sun: [1330, 230, 54], seed: 5 }) + mts(6, '#9ab0c4') + S.woods(694, { seed: 4 }) + S.meadow(FAR, { pal: 'far', k: 900 });
    for (let i = 0; i < 13; i++) g += culm(30 + i * 62 + (i % 3) * 14, 40 + (i * 53) % 130, 800, 24 + (i % 3) * 7, i % 2 ? BC.day : BC.far, i * 9 + 2, { ls: 0.62, lf: 0.6, tilt: (i % 5 - 2) * 14 });
    g += still('round', 1520, 800, 0.6, 9) + S.meadow([[-60, 800], [400, 786], [900, 800], [1660, 776]], { seed: 12, k: 3000 }) + S.specks(70, 0, 1600, 860, 1190, 6) + S.pathway([[430, 850], [470, 930], [480, 1050], [400, 1220]], [[550, 850], [640, 930], [720, 1050], [760, 1220]]) + at(480, 860, 0.94, T.houseArt()) + S.vignette();
    g += A.kago(760, 1130, 1.0) + A.kago(1500, 1090, 0.95) + at(1440, 1000, 1, [0, 1, 2, 3].map(i => culm(20 + i * 26, -260 + i * 12, 0, 20, BC.day, i + 40, { leaf: false, tilt: 34 })).join(''));
    g += cloud(300, 130, 0.9, { seed: 3 }) + cloud(960, 150, 0.8, { seed: 8 }) + T.smoke(600, 390, 0.8);
    g += jii(960, 1100, 1.12, { pose: 'wave', expr: 'happy', tap: true }) + baa(1250, 1104, 1.1, { pose: 'hold', expr: 'smile', tap: true });
    return g + grass(60, 1206, 1.4) + grass(1550, 1206, 1.3, { seed: 7 }) + flower(140, 1204, 1.1) + flower(1440, 1206, 1.0, { color: '#c6b0de' });
  }, story: [['from', 'jii', { y: 50, o: 0, ms: 900 }], ['from', 'baa', { y: 50, o: 0, ms: 900, at: 350 }], ['hop', 'jii', { at: 1200, n: 2, h: 26 }], ['wave', 'jii', { at: 900, ms: 460 }], ['nod', 'baa', { at: 1600, n: 4 }], ['hop', 'baa', { at: 2600, n: 1, h: 22 }]] },

  { label: 'ゆうぐれの たけやぶで、きんいろに ひかる たけを みつけた おじいさん', text: 'ある ひ、 たけやぶの おくで\nぴかぴか ひかる たけを みつけました。\n「おや、 なんと ふしぎな たけじゃろう」', draw() { // 3
    let g = P(box(0, 0, 1600, 1200), lg([[0, '#4f7a64'], [0.4, '#a4b878'], [0.62, '#f0dc98'], [1, '#c4b468']])) + soft(ell(1040, 560, 560, 460), '#fff2a8', 0.8, 60) + grove('eve', { seed: 5 }) + S.meadow([[-60, 790], [500, 770], [1000, 784], [1660, 776]], { pal: 'bamboo', seed: 9, k: 3000 }) + soft(ell(1040, 900, 520, 90), '#fff0a0', 0.55, 34) + culm(80, -30, 1130, 92, BC.eve, 5, { ls: 1.4, lf: 0.8 }) + culm(1500, -30, 1130, 96, BC.eve, 9, { ls: 1.4, lf: 0.8 }) + culm(700, -30, 900, 44, BC.eve, 12, { ls: 0.9 }) + S.vignette('#1f3a34', 0.5);
    g += L.rays(1040, 640, 620, 14, '#fff6b8', 60) + L.glow(1040, 640, 340) + `<g class="x-take">${A.hikaru(1040, -30, 960, 62)}</g>`;
    g += jii(400, 1110, 1.34, { arms: [12, -112], expr: 'surprised', look: 3, tap: true });
    return g + sparkles([[930, 480, 24], [1150, 420, 26], [900, 740, 18], [1180, 700, 22], [1040, 280, 18], [1240, 560, 16]]) + grass(200, 1208, 1.4, { seed: 3 }) + grass(1330, 1208, 1.4, { seed: 8 }) + grass(820, 1212, 1.1, { seed: 6 }) + grass(1040, 976, 1.0, { seed: 5 }) + grass(80, 1150, 1.3, { seed: 2 }) + grass(1500, 1150, 1.3, { seed: 5 });
  }, story: [['from', 'jii', { x: -480, ms: 2600 }], ['rock', 'jii', { y: 8, ms: 320, n: 8 }], ['hop', 'jii', { at: 2700, h: 44 }], ['wave', 'jii', { at: 3000, deg: 9, ms: 520 }], ['nod', 'jii', { at: 3600, n: 3 }]] },

  { label: 'ひかる たけの なかに すわる ちいさな おんなのこと、よろこぶ おじいさん', text: 'そっと のぞいてみると……\nなかに ちいさな ちいさな おんなのこ！\nてのひらに のるくらいの、 かわいい こでした。', draw() { // 4
    let g = P(box(0, 0, 1600, 1200), lg([[0, '#3f6a5c'], [0.5, '#86a068'], [1, '#6a8850']])) + soft(ell(980, 520, 640, 520), '#fff0a0', 0.75, 60) + grove('eve', { seed: 9, y: 900 }) + S.meadow([[-60, 960], [500, 930], [1000, 950], [1660, 940]], { pal: 'bamboo', seed: 9, k: 2200 }) + culm(70, -30, 1220, 120, BC.eve, 5, { ls: 1.6, lf: 0.8 }) + culm(1530, -30, 1220, 124, BC.eve, 9, { ls: 1.6, lf: 0.8 }) + S.vignette('#1f3a34', 0.55);
    g += L.rays(980, 520, 700, 16, '#fff6b8', 60) + L.glow(980, 520, 420);
    const w = 150; // きりくちの おく → おんなのこ → てまえの たけ
    g += `<g class="x-take">${solid(ell(980, 640, w, 46), '#b8a84a', { s: 14, lo: '#7a6a2c', hi: '#fff3b0', in: soft(ell(980, 650, 110, 30), '#fffbe0', 0.9, 8) })}</g>`;
    g += child(980, 700, 1.0, { sit: true, shadow: false, pose: 'open', arms: [50, -50], tap: true });
    g += `<g class="x-take">${soft(box(830, 660, 300, 560), '#fff3a8', 0.5, 20)}${solid('M830 640Q836 900 830 1230L1130 1230Q1124 900 1130 640Q1116 694 980 694Q844 694 830 640Z', '#dcdc80', { s: 40, dx: 0.9, dy: 0.1, lo: '#8f9a3c', hi: '#fffde0', in: B.strands(Array.from({ length: 24 }, (_, i) => [[846 + i * 12, 700], [848 + i * 12, 900], [846 + i * 12, 1200]]), 4, '#a8a850', 0.4) + P(taper([[826, 980], [980, 1014], [1134, 980]], 20, { a: 0.9, b: 0.9 }), '#fbf8c0') + P(taper([[826, 996], [980, 1032], [1134, 996]], 11, { a: 0.8, b: 0.8 }), '#8f9a3c') })}${P(taper([[830, 640], [850, 680], [980, 698], [1110, 680], [1130, 640]], 13, { a: 0.8, b: 0.8 }), '#fffde0')}</g>`;
    g += jii(420, 1290, 1.7, { pose: 'open', arms: [40, -84], expr: 'happy', look: 3, tap: true });
    return g + sparkles([[760, 360, 28], [1200, 330, 30], [1240, 620, 20], [980, 190, 24], [700, 640, 18], [1130, 480, 18], [840, 480, 16]]);
  }, story: [['from', 'hime', { y: 150, s: 0.7, o: 0, ms: 1500, at: 900 }], ['wave', 'hime', { deg: 13, ms: 460, at: 2300 }], ['wave', 'hime', { part: '.p-armL', deg: 13, ms: 460, at: 2300 }], ['from', 'jii', { x: -220, ms: 1800 }], ['nod', 'jii', { at: 2400, n: 5, deg: 6 }], ['wave', 'jii', { deg: 6, ms: 800, at: 1800 }]] },

  { label: 'よるの へやで あかちゃんを だく おばあさんと おじいさん', text: 'おじいさんは おんなのこを だいじに つれてかえりました。\n「まあ、 なんて かわいい こ」 おばあさんも おおよろこび。\nふたりは 「かぐやひめ」と なまえを つけました。', draw() { // 5
    const out = L.sky('night', { seed: 8, stars: 60, moon: [900, 420, 180] }) + culm(420, -30, 1200, 70, BC.night, 3, { ls: 1.6, lf: 0.9 }) + culm(1240, -30, 1200, 60, BC.night, 6, { ls: 1.5, lf: 0.9 });
    let g = L.room({ wall: ['#8f6a48', '#c89c68', '#b88a58'], floor: ['#8a7c4c', '#b8a868', '#a0924e'], tatami: true, glow: [330, 860, 420] }) + L.roundWindow(1170, 420, 210, out, {}) + L.andon(280, 1010, 1.5) + soft(ell(820, 1120, 560, 80), '#ffe9a8', 0.4, 34) + L.gloom(760, 820, '#2a1620', 0.5);
    g += jii(640, 1130, 1.36, { sit: true, expr: 'happy', tap: true, look: 3 }) + baa(1080, 1134, 1.36, { sit: true, expr: 'gentle', arms: [-34, 34], frontProp: at(8, -142, 0.96, A.okurumi()), tap: true });
    return g + sparkles([[900, 760, 18], [1290, 860, 20], [860, 620, 14], [940, 1000, 14]]);
  }, story: [['rock', 'baa', { r: 2.2, ms: 1500 }], ['nod', 'baa', { deg: -5, n: 0, ms: 2600 }], ['from', 'jii', { x: -60, ms: 1600 }], ['nod', 'jii', { deg: 9, n: 3, at: 1400, ms: 1400 }], ['hop', 'jii', { at: 5600, n: 2, h: 24 }]] },

  { label: 'はるの のはらで あそぶ こどもの かぐやひめと、みまもる おじいさんと おばあさん', text: 'かぐやひめは すくすく すくすく。\nはるも なつも にこにこ わらって、\nみるみる おおきく なりました。', draw() { // 6
    let g = L.sky('day', { sun: [820, 170, 50], seed: 9 }) + mts(11, '#93a9c4') + S.woods(694, { seed: 12 }) + S.meadow(FAR, { pal: 'far', k: 900 }) + still('sakura', 170, 880, 1.18, 9) + still('round', 1040, 760, 0.42, 5) + still('sakura', 1510, 830, 0.86, 4) + at(1240, 800, 0.44, T.houseArt({ seed: 5 })) + S.meadow([[-60, 810], [400, 790], [900, 804], [1660, 790]], { seed: 15, k: 3000 }) + S.specks(150, 0, 1600, 850, 1190, 12) + S.pathway([[1190, 806], [1060, 900], [900, 1020], [760, 1220]], [[1270, 806], [1210, 900], [1130, 1020], [1080, 1220]]) + S.vignette();
    g += cloud(420, 150, 0.9, { seed: 5 }) + cloud(1230, 150, 0.9, { seed: 6 });
    // ちょうちょ
    g += [[930, 560, '#f6d678', 1], [380, 640, '#ffffff', 0.8], [860, 700, '#f2a9b8', 0.7]].map(q => pv('x-fly', q[0], q[1], at(q[0], q[1], q[3], [-1, 1].map(k => solid(`M0 0C${k * 8} -34 ${k * 44} -38 ${k * 40} -10C${k * 46} 14 ${k * 14} 24 0 4Z`, q[2], { s: 6 })).join('') + P(taper([[0, -14], [0, 2], [0, 18]], 6), '#5a4438')))).join('');
    g += jii(1160, 1080, 0.9, { pose: 'hold', expr: 'happy', tap: true }) + baa(1390, 1084, 0.9, { pose: 'wave', expr: 'happy', tap: true });
    g += child(640, 1120, 1.7, { pose: 'cheer', tap: true });
    return g + grass(60, 1206, 1.4) + flower(130, 1202, 1.1) + flower(200, 1206, 0.95, { color: '#f6d678' }) + grass(1550, 1206, 1.4, { seed: 7 }) + flower(1470, 1204, 1.1, { color: '#c6b0de' }) + petals(9, 12, 60, 300, 1440, 560);
  }, story: [['from', 'hime', { s: 0.5, sy: 0.5, ms: 2600 }], ['hop', 'hime', { at: 2700, n: 6, h: 60, ms: 720 }], ['wave', 'hime', { deg: 12, ms: 380 }], ['wave', 'hime', { part: '.p-armL', deg: 12, ms: 380 }], ['wave', 'baa', { ms: 460 }], ['nod', 'jii', { n: 5, at: 600 }], ['hop', 'jii,baa', { at: 4000, n: 2, h: 20, gap: 200 }]] },

  { label: 'なつの ゆうぐれ、ひかりを まとって たつ おひめさまの かぐやひめ', text: 'やがて かぐやひめは、 ひかりかがやくような\nうつくしい おひめさまに なりました。\nおうちの なかは いつも ぽかぽか あかるいのです。', draw() { // 7
    let g = L.sky('dusk', { seed: 11 }) + mts(13, '#7a6c9c', '#e8a8a4') + S.woods(694, { pal: T.LEAF.duskfar, mist: '#d8a8b0', seed: 7 }) + S.meadow(FAR, { pal: 'dusk', k: 900 }) + at(800, 900, 1.36, L.dusk(T.houseArt({ evening: true }), 0.36)) + S.meadow([[-60, 900], [400, 880], [900, 890], [1660, 880]], { pal: 'dusk', seed: 12, k: 2600 }) + soft(ell(800, 1040, 560, 120), '#ffe9a0', 0.55, 34) + S.vignette('#2f1f44', 0.46);
    g += cloud(280, 170, 0.9, { seed: 4, tint: ['#f6cfc4', '#c89ab4', '#7f6c9c'] }) + cloud(1360, 200, 0.8, { seed: 7, tint: ['#f6cfc4', '#c89ab4', '#7f6c9c'] });
    g += L.glow(800, 760, 520) + jii(350, 1110, 1.06, { expr: 'happy', pose: 'pray', tap: true }) + baa(1250, 1110, 1.06, { expr: 'happy', pose: 'pray', tap: true }) + hime(800, 1130, 1.52, { arms: [42, -42], expr: 'gentle', tap: true });
    g += A.ajisai(110, 1200, 1.25, 4) + A.ajisai(1490, 1200, 1.3, 7);
    return g + sparkles([[560, 620, 24], [1050, 580, 26], [640, 420, 18], [960, 380, 18], [500, 860, 18], [1110, 840, 20]]) + [[260, 760], [460, 700], [1180, 720], [1400, 780], [1300, 620]].map(f => pv('x-fly', f[0], f[1], `<g data-paint="raw">${soft(ell(f[0], f[1], 13), '#e6ff9a', 0.8, 5)}${P(ell(f[0], f[1], 4), '#fbffd8')}</g>`)).join('');
  }, story: [['from', 'hime', { y: 30, s: 0.7, o: 0, ms: 2600 }], ['wave', 'hime', { deg: 7, ms: 1300 }], ['wave', 'hime', { part: '.p-armL', deg: 7, ms: 1300 }], ['nod', 'jii', { n: 4, at: 1800 }], ['nod', 'baa', { n: 4, at: 2100, deg: -7 }], ['hop', 'jii,baa', { at: 3600, n: 2, h: 22, gap: 200 }]] },

  { label: 'おくりものを もって やってきた ひとたちと、やさしく ことわる かぐやひめ', text: 'うわさを きいて、 おおぜいの ひとが やってきました。\n「どうか わたしの およめさんに なってください」\nでも かぐやひめは 「ごめんなさい」。\nおじいさん、 おばあさんと いっしょに いたいのです。', draw() { // 8
    let g = L.sky('day', { sun: [1380, 170, 48], seed: 13 }) + mts(16, '#a4a4bc') + S.woods(694, { seed: 18, pal: ['#a87850', '#bc8c5c', '#cca068', '#dcb880', '#ecd4a0'] }) + S.meadow(FAR, { pal: 'autumn', k: 900 }) + still('fall', 120, 850, 1.1, 13) + still('fall', 560, 770, 0.46, 5) + S.meadow([[-60, 810], [400, 790], [900, 800], [1660, 806]], { seed: 19, pal: 'autumn', k: 3000 }) + at(1300, 850, 0.86, T.houseArt({ seed: 6 })) + S.vignette();
    g += cloud(420, 150, 0.95, { seed: 6 }) + cloud(960, 170, 0.75, { seed: 3 });
    g += noble(0, 160, 1110, 0.96, { frontProp: at(0, 6, 1.12, A.gift(0)), expr: 'happy', tap: true }) + noble(1, 400, 1124, 0.96, { frontProp: at(0, 6, 1.12, A.gift(1)), expr: 'smile', tap: true }) + noble(2, 640, 1110, 0.96, { frontProp: at(0, 6, 1.12, A.gift(2)), expr: 'open', tap: true });
    g += jii(1230, 1030, 0.86, { expr: 'smile' }) + baa(1440, 1034, 0.86, { expr: 'smile' }) + hime(1010, 1140, 1.34, { pose: 'pray', expr: 'calm', tap: true });
    const R = rng(7); let lf = ''; for (let i = 0; i < 12; i++) { const x = Math.round(60 + R() * 1440), y = Math.round(260 + R() * 460); lf += pv('pet', x, y, `<g transform="translate(${x} ${y}) rotate(${i * 50})">${solid('M0 -20C12 -12 18 4 0 22C-18 4 -12 -12 0 -20Z', ['#d9763a', '#c8502c', '#eba04a'][i % 3], { s: 6, e: 0.2 })}</g>`); }
    return g + lf + grass(780, 1212, 1.1, { seed: 6, pal: ['#6f6a34', '#94883f', '#baa44e', '#dcc46c'] }) + grass(1550, 1208, 1.3, { seed: 9, pal: ['#6f6a34', '#94883f', '#baa44e', '#dcc46c'] });
  }, story: [['from', 'kizoku,kizoku#1,kizoku#2', { x: -620, ms: 2600, gap: 260 }], ['rock', 'kizoku,kizoku#1,kizoku#2', { y: 7, ms: 320, n: 8 }], ['bow', 'kizoku,kizoku#1,kizoku#2', { at: 3400, n: 2, gap: 350 }], ['bow', 'hime', { at: 5400, deg: -6, n: 2 }], ['nod', 'jii,baa', { at: 5800, n: 3, gap: 200 }]] },

  { label: 'あきの よる、つきを みあげて なみだを こぼす かぐやひめと、よりそう おじいさんと おばあさん', text: 'ある あきの よる、 かぐやひめは つきを みて しくしく。\n「わたしは つきの みやこから きたの。\nこんどの じゅうごやに、 かえらなくては ならないの」', draw() { // 9
    let g = nightland({ seed: 9, moon: [1250, 250, 118] }) + at(270, 850, 0.98, L.night(T.houseArt({ evening: true }), 0.62)) + S.meadow([[-60, 860], [400, 840], [900, 852], [1660, 846]], { pal: 'night', seed: 14, k: 2400 }) + soft('M1190 340L1310 340L1000 1190L520 1190Z', '#e6ecff', 0.17, 34) + S.vignette('#0c1034', 0.46);
    g += cloud(1060, 330, 0.7, { seed: 7, tint: ['#aab4dc', '#7a88bc', '#4f5e98'] }) + cloud(420, 180, 0.8, { seed: 3, tint: ['#7f8cc0', '#5a689f', '#3f4c84'] });
    g += dim(jii(560, 1110, 1.12, { expr: 'sad', tap: true, look: 2 })) + dim(baa(1110, 1112, 1.1, { expr: 'sad', tap: true })) + dim(hime(830, 1136, 1.42, { pose: 'pray', expr: 'weep', tilt: 5, tap: true }), 0.22);
    return g + night3(1390, 1520) + A.susukiN(90, 1210, 1.0, 6) + L.twinkles([[640, 130], [820, 240, 12], [1480, 120], [160, 180, 12]]);
  }, story: [['shake', 'hime', { deg: 0.7, ms: 170, n: 0 }], ['nod', 'hime', { n: 0, deg: 5, ms: 2600 }], ['to', 'jii', { x: 40, r: 2, ms: 1800, at: 1000 }], ['to', 'baa', { x: -40, r: -2, ms: 1800, at: 1300 }], ['nod', 'jii', { n: 4, at: 2600 }], ['nod', 'baa', { n: 4, at: 2900, deg: -7 }]] },

  { label: 'じゅうごやの おおきな まんげつと、てを つなぐ おじいさん、かぐやひめ、おばあさん', text: 'そして、 じゅうごやの よる。\nまんまるの おおきな おつきさまが のぼりました。\nおじいさんと おばあさんは、 かぐやひめの てを ぎゅっ。', draw() { // 10
    let g = nightland({ seed: 12, moon: [800, 420, 290] }) + culm(110, -30, 1060, 60, BC.night, 5, { ls: 1.25, lf: 0.8 }) + culm(270, -30, 960, 36, BC.night, 8, { ls: 0.9, lf: 0.7, tilt: 20 }) + culm(1500, -30, 1060, 60, BC.night, 11, { ls: 1.25, lf: 0.8 }) + A.engawa(1010, '#6a4c48') + soft(ell(800, 1120, 620, 60), '#ffe9b0', 0.3, 34) + S.vignette('#0c1034', 0.46);
    g += dim(jii(510, 1150, 1.16, { arms: [10, -62], expr: 'sorry', tap: true, look: 2 }), 0.24) + dim(baa(1090, 1150, 1.14, { arms: [62, -10], expr: 'sad', tap: true }), 0.24) + dim(hime(800, 1160, 1.42, { arms: [60, -60], expr: 'calm', tap: true }), 0.16);
    g += e('dango', 1370, 1160, 1.0, {}, A.dango(0, 0, 1)) + A.susukiN(1470, 1190, 0.95, 9);
    return g + L.twinkles([[430, 140], [1180, 160], [360, 420, 12], [1330, 420, 12]]);
  }, story: [['wave', 'jii', { deg: 4, ms: 900 }], ['wave', 'baa', { part: '.p-armL', deg: 4, ms: 900 }], ['wave', 'hime', { deg: 4, ms: 900 }], ['wave', 'hime', { part: '.p-armL', deg: 4, ms: 900 }], ['to', 'jii', { x: 26, r: 2, ms: 1800, at: 1200 }], ['to', 'baa', { x: -26, r: -2, ms: 1800, at: 1200 }], ['nod', 'jii', { n: 3, at: 3000 }], ['nod', 'hime', { n: 0, ms: 3000, deg: 4 }]] },

  { label: 'ひかる くもに のって おりてくる つきの ひとたちと、みあげる かぐやひめたち', text: 'すると、 まんまるの つきから ひかる くもに のって、\nつきの ひとたちが むかえに きました。\nきらきら、 しゃらしゃら、 やさしい ひかり。', draw() { // 11
    let g = nightland({ seed: 15, moon: [1390, 210, 150] }) + at(200, 850, 0.9, L.night(T.houseArt({ evening: true }), 0.62)) + S.meadow([[-60, 860], [400, 844], [900, 852], [1660, 846]], { pal: 'night', seed: 17, k: 2400 }) + soft('M900 560L1400 560L1140 1190L380 1190Z', '#fff3c0', 0.24, 34) + S.vignette('#0c1034', 0.46);
    // くもと つきの ひとは ひとまとめで うごく
    const kumo = (() => { const R = rng(5), c = []; for (let i = 0; i < 26; i++) c.push([-390 + i * 31, R.in(-4, 56), R.in(50, 78)]); let q = ''; [['#b8a8dc', 1.1, 0.7, 12], ['#e8dcf4', 1, 0.8, 8], ['#fffbe8', 0.74, 0.9, 5]].forEach((v, j) => c.forEach(p => { q += soft(ell(p[0] - j * 5, p[1] - j * 9, p[2] * v[1], p[2] * v[1] * 0.7), v[0], v[2], v[3]); })); return q; })();
    g += e('kumo', 1090, 560, 1, {}, `<g class="p-glow" style="transform-origin:0px -40px"><g data-paint="raw">${P(ell(0, -60, 520, 380), rg([[0, '#fff6cc', 0.8], [0.5, '#ffe9a8', 0.3], [1, '#ffe48a', 0]]))}</g></g>` + tennyo(0, -240, 20, 0.72) + tennyo(2, 240, 20, 0.72) + tennyo(1, 0, 26, 0.86, { pose: 'open', arms: [56, -56] }) + `<g transform="translate(0 40)"><g class="x-float" data-paint="wash">${kumo}</g></g>`);
    g += dim(jii(330, 1130, 1.02, { expr: 'surprised', look: 3, tap: true }), 0.24) + dim(baa(870, 1134, 1.0, { expr: 'surprised', tap: true, look: 3 }), 0.24) + dim(hime(610, 1150, 1.24, { pose: 'hold', expr: 'smile', look: 3, tap: true }), 0.14);
    return g + sparkles([[760, 300, 26], [900, 180, 20], [1300, 440, 24], [700, 560, 20], [1480, 620, 22], [960, 760, 18], [800, 690, 16]]) + night3(1360, 1530);
  }, story: [['from', 'kumo', { x: 420, y: -520, s: 0.4, o: 0, ms: 5200 }], ['rock', 'kumo', { y: 9, ms: 1900 }], ['hop', 'jii', { at: 1800, h: 26 }], ['hop', 'baa', { at: 2200, h: 26 }], ['nod', 'hime', { at: 3600, n: 3, deg: -6 }], ['nod', 'jii,baa', { at: 3400, n: 3, gap: 300, deg: -6 }]] },

  { label: 'はごろもを まとい てを ふって つきへ のぼる かぐやひめと、てを ふる おじいさんと おばあさん', text: '「おじいさん、 おばあさん、 ありがとう。 だいすきよ」\nかぐやひめは はごろもを ふわりと まとい、\nにっこり てを ふって、 つきへ かえっていきました。', draw() { // 12
    let g = nightland({ seed: 18, moon: [800, 270, 190] }) + S.meadow([[-60, 880], [400, 864], [900, 872], [1660, 866]], { pal: 'night', seed: 20, k: 2400 }) + soft('M640 300L960 300L1240 1190L360 1190Z', '#fff3c0', 0.24, 34) + S.vignette('#0c1034', 0.46);
    g += cloud(1330, 380, 0.9, { seed: 5, tint: ['#fffbe8', '#dcd4f0', '#a49ccc'] }) + cloud(250, 330, 0.75, { seed: 8, tint: ['#fffbe8', '#dcd4f0', '#a49ccc'] }) + L.glow(800, 560, 430, ['#fffbe0', '#fff0b8', '#ffe9a0']);
    g += hime(800, 830, 1.2, { pose: 'wave', expr: 'happy', shadow: false, behind: A.robeOfWind('#fdf6e0', 1), tap: true });
    g += dim(jii(330, 1130, 1.18, { pose: 'wave', expr: 'joytears', tap: true }), 0.24) + dim(baa(1270, 1130, 1.16, { pose: 'waveL', expr: 'joytears', tap: true }), 0.24);
    return g + sparkles([[560, 540, 24], [1060, 500, 26], [600, 880, 20], [1010, 860, 20], [800, 960, 18], [470, 720, 16], [1130, 720, 18]]) + night3(90, 1520);
  }, story: [['path', 'hime', { ms: 9000, pts: [[0, 0, 240, 0, 1.05], [0.3, 10, 160, -2, 1.03], [0.7, -10, 40, 2, 1], [1, 0, 0, 0, 1]] }], ['rock', 'hime', { x: 12, y: 8, r: 1.2, ms: 2000 }], ['wave', 'hime', { ms: 480 }], ['wave', 'jii', { ms: 460 }], ['wave', 'baa', { part: '.p-armL', ms: 480 }], ['hop', 'jii,baa', { at: 3000, n: 2, h: 20, gap: 300 }]] },

  { label: 'えんがわで ならんで まんまるの つきを みあげる おじいさんと おばあさん', text: 'おじいさんと おばあさんは、\nいまも まんまるの おつきさまを みあげます。\n「げんきかい、 かぐやひめ」 おつきさまが きらり。\nおしまい', draw() { // 13
    let g = nightland({ seed: 21, moon: [980, 360, 220] }) + culm(1500, 40, 1010, 60, BC.night, 11, { ls: 1.25, lf: 0.8 }) + culm(1370, 40, 940, 36, BC.night, 15, { ls: 0.9, lf: 0.8, tilt: -10 }) + A.engawa(960, '#6a4c48') + eaves() + L.beam(60, -20, 56, 990, '#4f3838') + soft(ell(760, 1120, 620, 70), '#ffe9b0', 0.28, 34) + S.vignette('#0c1034', 0.5);
    g += A.susukiN(1270, 980, 0.85, 9) + A.susukiN(220, 980, 0.75, 4) + dim(e('dango', 1180, 1130, 1.0, {}, A.dango(0, 0, 1)), 0.2);
    g += dim(jii(560, 1140, 1.3, { sit: true, view: 'back', tap: true, arms: [10, -10] }), 0.26) + dim(baa(880, 1140, 1.26, { sit: true, view: 'back', bow: '#d9b04c', tap: true, arms: [10, -10] }), 0.26);
    return g + sparkles([[1090, 260, 34], [860, 200, 18], [1180, 470, 20]]) + L.twinkles([[380, 220], [620, 180, 12], [300, 460, 12], [1330, 200, 12]]);
  }, story: [['nod', 'jii', { n: 0, deg: 5, ms: 3000 }], ['nod', 'baa', { n: 0, deg: -5, ms: 3400 }], ['to', 'jii', { x: 16, r: 2, ms: 2000, at: 1500 }], ['to', 'baa', { x: -16, r: -2, ms: 2000, at: 1500 }]] },
] };

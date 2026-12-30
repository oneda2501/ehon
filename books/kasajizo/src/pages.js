// かさじぞう — 13ページの 場面・文章・うごき（うごかない物を先に、うごく部品をあとに書く）
'use strict';
const B = require('../../../tools/paint/base'), L = require('../../../tools/paint/land'), F = require('../../../tools/paint/folk'), A = require('./art');
const { P, LN, ell, box, taper, soft, op, bl, at, pv, rg, lg, solid, S, T, e, rng } = B;
const { jii, baa, jizo, kasa, FIELD, NP, DP } = A;
const { cloud, sparkles } = T;
const FAR = p => S.woods(712, { pal: p || T.LEAF.snowfar, seed: 6, mist: '#f0eef0' });
const COLD = ['#fbfaf8', '#dde4ee', '#aab8d0'], DUSK = ['#e8c8d0', '#b49ac0', '#7468a0'], NIGHT = ['#9aa6d4', '#6876b0', '#48568f'];
const dim = (s, k = 0.24) => L.tone(s, '#98a4e0', k, L.LAMP);
const straw = (x, y, s, seed) => T.grass(x, y, s, { seed, pal: ['#8f7a54', '#ac9464', '#c8b07c', '#e2cf9c'] });
const nightField = (seed, moon) => L.sky('night', { seed, stars: 100, moon }) + A.mtsNight(seed) + FAR(T.LEAF.nightfar) + L.snowfield(FIELD, { pal: 'night', seed });
const duskField = seed => L.sky('dusk', { seed }) + A.mts(seed, '#7a78ac', '#e0b4bc').split('#fbf6ec').join('#ece0e8') + FAR(T.LEAF.duskfar) + L.snowfield(FIELD, { pal: 'dusk', seed });
const HOME = { wall: ['#5a4234', '#94704e', '#7f5e42'], floor: ['#4a3226', '#7a563c', '#604230'], wood: '#4a3428' };
const snowOut = () => L.sky('night', { seed: 4, stars: 40 }) + L.snowfield([[-60, 760], [800, 730], [1660, 760]], { pal: 'night' }) + A.pines([[560, 1040, 1.6, 3], [1120, 1000, 1.3, 5]], NP);

module.exports = { title: 'かさじぞう', pages: [
  { label: 'ゆきの なか おじぞうさまに かさを かぶせる おじいさん', text: 'かさじぞう', draw() { // 1
    let g = duskField(3) + A.pines([[110, 980, 1.2, 3], [290, 880, 0.7, 5], [1520, 960, 1.1, 7]], DP) + S.vignette('#241c44', 0.36);
    g += cloud(360, 170, 0.9, { seed: 4, tint: DUSK }) + cloud(1220, 150, 0.8, { seed: 7, tint: DUSK });
    g += dim(jizo(1420, 900, 0.72, { hat: 'kasa', tone: 'dusk' }) + jizo(1250, 930, 0.8, { hat: 'kasa', tone: 'dusk' }), 0.12) + jizo(990, 1140, 1.4, { hat: 'kasa', tap: true });
    g += jii(560, 1140, 1.4, { arms: [12, -122], expr: 'gentle', tap: true });
    return g + L.snowfall(16, 4);
  }, story: [['from', 'jii', { x: -360, ms: 2200 }], ['rock', 'jii', { y: 7, ms: 340, n: 6 }], ['wave', 'jii', { deg: 6, ms: 700, at: 2200 }], ['nod', 'jizo#2', { at: 3400, n: 0, ms: 3600, deg: -5 }], ['nod', 'jii', { n: 3, at: 3000 }]] },

  { label: 'ゆきの むらの ちいさな いえと おじいさん おばあさん', text: 'むかし むかし、ゆきぶかい やまの むらに、\nやさしい おじいさんと おばあさんが\nすんで いました。\nふたりは とても まずしい くらしでした。', draw() { // 2
    let g = L.sky('snow', { seed: 6 }) + A.mts(6) + FAR() + L.snowfield(FIELD, { seed: 7 }) + at(180, 950, 1.2, L.baretree(5, { snow: true }).svg) + A.pines([[1500, 950, 1.1, 7], [1360, 850, 0.66, 9]]) + at(900, 930, 0.98, L.snowhouse({ evening: true, seed: 5 })) + A.fence(1200, 1010, 1.0, 6) + S.vignette('#3a4a6a', 0.28);
    g += [[110, 640], [240, 600], [300, 700]].map(q => solid(ell(q[0], q[1], 15, 14), '#e8823c', { s: 6, hi: '#ffd09a' })).join('');
    g += cloud(430, 150, 0.9, { seed: 3, tint: COLD }) + cloud(1210, 170, 1, { seed: 8, tint: COLD }) + T.smoke(1040, 430, 0.8);
    g += jii(500, 1130, 1.16, { bare: true, pose: 'stand', expr: 'smile', tap: true }) + baa(790, 1134, 1.12, { pose: 'hold', expr: 'gentle', tap: true });
    return g + straw(70, 1206, 1.2, 4) + straw(1530, 1206, 1.1, 9) + L.snowfall(15, 7);
  }, story: [['from', 'jii', { y: 40, o: 0, ms: 900 }], ['from', 'baa', { y: 40, o: 0, ms: 900, at: 350 }], ['bow', 'jii', { at: 1500, deg: 6 }], ['bow', 'baa', { at: 1900, deg: 6 }], ['nod', 'jii', { at: 4200, n: 3 }], ['nod', 'baa', { at: 4500, n: 3, deg: -6 }]] },

  { label: 'いろりばたで かさを あむ おじいさんと おばあさん', text: 'もうすぐ おしょうがつ。でも おもちを\nかう おかねが ありません。\n「そうだ、かさを あんで まちで うろう」\nふたりは すげの かさを いつつ あみました。', draw() { // 3
    let g = L.room({ ...HOME, glow: [800, 940, 520] }) + L.windowBox(1090, 230, 260, 260, snowOut(), { wood: '#4a3428', bars: 3 }) + L.irori(800, 1070, 1.04) + A.kasaPile(3, 1470, 1150, 0.92) + L.gloom(800, 860, '#1a1022', 0.6);
    g += L.fire(800, 1064, 1.1) + L.pot(800, 900, 0.9);
    const ami = () => at(0, -166, 0.84, kasa(0, 0, 1) + [[-90, 30], [-50, 44], [60, 42], [100, 26]].map((q, i) => P(taper([[q[0], q[1]], [q[0] * 1.14, q[1] + 24], [q[0] * 1.2, q[1] + 50]], 5), '#e6c884')).join(''));
    return g + jii(330, 1150, 1.36, { bare: true, sit: true, expr: 'smile', look: 2, frontProp: ami(), arms: [-30, 30], tap: true }) + baa(1190, 1150, 1.3, { sit: true, expr: 'gentle', frontProp: ami(), arms: [-30, 30], tap: true });
  }, story: [['wave', 'jii', { deg: 6, ms: 420 }], ['wave', 'jii', { part: '.p-armL', deg: -6, ms: 420 }], ['wave', 'baa', { deg: 6, ms: 460 }], ['wave', 'baa', { part: '.p-armL', deg: -6, ms: 460 }], ['nod', 'jii', { n: 0, ms: 1700, deg: 5 }], ['nod', 'baa', { n: 0, ms: 1900, deg: -5 }]] },

  { label: 'あさ、かさを せおって まちへ いく おじいさんと みおくる おばあさん', text: 'つぎの あさ、おじいさんは かさを せおって、\nゆきの みちを まちへ でかけました。\n「いって くるよ」「きを つけてね」', draw() { // 4
    let g = L.sky('snowdawn', { seed: 9, sun: [1220, 440, 62] }) + A.mts(9, '#8f94c0', '#fbdcc8') + FAR(['#8a90b8', '#a09cc0', '#b8acc8', '#d0c0cc', '#ecdcd8']) + L.snowfield(FIELD, { pal: 'dawn', seed: 9 }) + at(330, 900, 0.98, L.snowhouse({ evening: true, snow: 'dawn', seed: 5 })) + A.pines([[1510, 960, 1.15, 7], [1370, 860, 0.66, 9]], { snow: 'dawn' });
    for (let i = 0; i < 9; i++) g += soft(ell(500 + i * 62, 1080 + (i % 2) * 26, 20, 9), '#a49cc4', 0.6, 2);
    g += S.vignette('#4a3a5a', 0.26) + cloud(720, 170, 0.95, { seed: 5, tint: ['#ffe9cc', '#f0c4bc', '#b8a4c4'] });
    g += baa(420, 1090, 1.04, { pose: 'wave', expr: 'happy', tap: true }) + jii(1080, 1130, 1.34, { behind: A.kasaBack(5), pose: 'waveL', expr: 'happy', tap: true });
    return g + L.snowfall(10, 9) + straw(1530, 1206, 1.1, 9);
  }, story: [['from', 'jii', { x: -420, ms: 5200, ease: 'linear' }], ['walk', 'jii', {}], ['rock', 'jii', { y: 8, r: 1, ms: 360, n: 14 }], ['wave', 'jii', { part: '.p-armL', ms: 440 }], ['wave', 'baa', { ms: 460 }], ['hop', 'baa', { at: 2600, n: 2, h: 18 }]] },

  { label: 'にぎやかな まちで かさを うる おじいさん', text: 'まちは おしょうがつの かいもので にぎやか。\n「かさは いらんかね、かさは いらんかね」\nけれども、だれも かって くれません。', draw() { // 5
    let g = L.sky('snow', { seed: 12 }) + A.mts(12) + A.mise(800, 800, 0.62, { color: '#5a8a5c', seed: 9, mark: 'mochi' }) + L.snowfield([[-60, 800], [400, 780], [900, 792], [1300, 780], [1660, 800]], { seed: 12 }) + A.mise(290, 900, 1.12, { color: '#3f6aa0', seed: 4, mark: 'tai' }) + A.mise(1330, 900, 1.12, { color: '#b84a44', seed: 6 }) + A.kadomatsu(640, 900, 0.9) + A.kadomatsu(985, 900, 0.9) + S.vignette('#3a4a6a', 0.28);
    g += A.lampion(70, 470, 0.9) + A.lampion(560, 470, 0.9) + A.lampion(1060, 470, 0.9) + A.lampion(1560, 470, 0.9);
    const bag = c => at(6, 50, 0.72, solid('M-30 -5C-48 -20 -42 -52 -18 -60L18 -60C42 -52 48 -20 30 -5Q0 8 -30 -5Z', c, { s: 12 }) + LN('M-14 -60Q0 -96 14 -60', c, 6));
    g += F.person('hitoA', 190, 1040, 0.88, { build: 'lady', robe: '#7f9a5c', pat: 'leaf', patc: '#e4ecc8', hair: 'tied', obi: '#c8743a', expr: 'smile', heldR: bag('#d8607c') }) + F.person('hitoB', 1130, 1020, 0.84, { build: 'man', robe: '#6a7ca4', pat: 'stripe', patc: '#a8b4d0', hair: 'chonmage', obi: '#3f3a48', expr: 'gentle', heldL: bag('#8a6240') }) + F.person('hitoC', 1420, 1060, 0.9, { build: 'lady', robe: '#c87a94', pat: 'plum', patc: '#fbe8ec', gap: 60, hair: 'tied', obi: '#5f8a8a', expr: 'happy', heldR: bag('#e0a040') }) + F.person('hitoD', 1260, 1070, 0.84, { build: 'child', robe: '#e0a43c', pat: 'dots', patc: '#fff4d8', hair: 'okappa', knot: '#d9483c', expr: 'happy' });
    g += jii(660, 1140, 1.36, { arms: [14, -128], heldR: `<g transform="rotate(150)">${kasa(4, -34, 0.8)}</g>`, front: true, expr: 'open', tap: true }) + e('kasaPile', 400, 1150, 1.0, {}, A.kasaPile(4, 0, 0, 1));
    return g + L.snowfall(13, 12);
  }, story: [['wave', 'jii', { deg: 7, ms: 520 }], ['nod', 'jii', { n: 0, ms: 1500, deg: 6 }], ['path', 'hitoA', { ms: 9000, pts: [[0, -260, 0], [1, 60, 0]] }], ['rock', 'hitoA', { y: 6, ms: 360 }], ['path', 'hitoB', { ms: 11000, pts: [[0, 40, 0], [1, -120, 0]] }], ['rock', 'hitoB', { y: 5, ms: 380 }], ['path', 'hitoC,hitoD', { ms: 11000, pts: [[0, 200, 0], [1, 0, 0]] }], ['rock', 'hitoC,hitoD', { y: 6, ms: 340 }]] },

  { label: 'ゆうぐれの ゆきの なかを かえる おじいさん', text: 'ひが くれて、ゆきが こんこん ふって きました。\nかさは ひとつも うれないまま。\nおじいさんは とぼとぼ かえりみち。', draw() { // 6
    let g = duskField(15) + soft(ell(520, 640, 500, 130), '#ffc88a', 0.42, 60) + at(250, 1010, 1.6, L.dusk(L.baretree(5, { snow: true }).svg, 0.4)) + at(1450, 900, 1.0, L.dusk(L.baretree(12, { snow: true }).svg, 0.4)) + A.pines([[600, 820, 0.46, 3], [710, 800, 0.36, 5], [1190, 820, 0.46, 9]], DP);
    for (let i = 0; i < 9; i++) g += soft(ell(1090 + i * 62, 1130 + (i % 2) * 24, 20, 9), '#6f6aa4', 0.65, 2);
    g += S.vignette('#241c44', 0.42) + cloud(420, 190, 1, { seed: 5, tint: DUSK }) + cloud(1200, 160, 0.9, { seed: 8, tint: DUSK });
    g += dim(jii(850, 1130, 1.4, { behind: A.kasaBack(5), pose: 'droop', expr: 'sorry', flip: true, tap: true, tilt: 5 }), 0.12);
    return g + L.snowfall(22, 15);
  }, story: [['from', 'jii', { x: 460, ms: 7000, ease: 'linear' }], ['rock', 'jii', { y: 5, r: 1.4, ms: 620, n: 12 }], ['nod', 'jii', { n: 0, deg: -6, ms: 2400 }]] },

  { label: 'ゆきを かぶった むっつの おじぞうさま', text: 'みちばたに、おじぞうさまが むっつ。\nあたまにも かたにも ゆきが つもって、\nとても さむそうです。', draw() { // 7
    let g = duskField(18) + A.pines([[560, 900, 0.9, 3], [1540, 900, 1.05, 7], [90, 920, 1.0, 9]], DP) + S.vignette('#241c44', 0.4);
    g += cloud(320, 170, 0.9, { seed: 6, tint: DUSK }) + cloud(1180, 190, 0.8, { seed: 3, tint: DUSK });
    [[690, 960, 0.74], [840, 984, 0.8], [1000, 1012, 0.87], [1170, 1044, 0.94], [1350, 1080, 1.01]].forEach((q, i) => { g += jizo(q[0], q[1], q[2], { hat: 'snow', seed: i + 3, tap: true }); }); g += jizo(530, 940, 0.68, { hat: 'snow', seed: 11, tap: true });
    g += jii(270, 1140, 1.36, { behind: A.kasaBack(5), arms: [30, -58], expr: 'surprised', look: 3, tap: true });
    return g + L.snowfall(20, 18);
  }, story: [['from', 'jii', { x: -460, ms: 3000 }], ['rock', 'jii', { y: 7, ms: 380, n: 8 }], ['shake', 'jizo,jizo#1,jizo#2,jizo#3,jizo#4,jizo#5', { deg: 0.7, ms: 130, n: 0, gap: 40 }], ['hop', 'jii', { at: 3200, h: 26 }], ['wave', 'jii', { deg: 8, ms: 800, at: 3400 }]] },

  { label: 'おじぞうさまに かさを かぶせる おじいさん', text: '「おお、さむかろう、つめたかろう」\nおじいさんは あたまの ゆきを はらって、\nかさを ひとつずつ かぶせました。', draw() { // 8
    let g = duskField(21) + A.pines([[70, 880, 0.9, 3], [1550, 880, 0.9, 7], [820, 800, 0.4, 9]], DP) + S.vignette('#241c44', 0.4);
    g += cloud(420, 180, 0.9, { seed: 7, tint: DUSK }) + cloud(1240, 160, 0.85, { seed: 4, tint: DUSK });
    [[170, 'kasa'], [430, 'kasa'], [1130, 'snow'], [1300, 'snow'], [1470, 'snow']].forEach((q, i) => { g += jizo(q[0] + (i < 2 ? 0 : 10), i < 2 ? 1060 : 1010, i < 2 ? 1.06 : 0.86, { hat: q[1], seed: i + 3, tap: true }); });
    g += jizo(690, 1090, 1.16, { hat: 'kasa', seed: 9, tap: true });
    g += jii(980, 1150, 1.36, { behind: A.kasaBack(2), arms: [124, -14], expr: 'happy', tap: true });
    return g + L.snowfall(20, 21) + sparkles([[250, 640, 16], [520, 640, 16], [800, 610, 18]]);
  }, story: [['wave', 'jii', { part: '.p-armL', deg: 7, ms: 520 }], ['nod', 'jii', { n: 0, ms: 1800, deg: -5 }], ['nod', 'jizo,jizo#1,jizo#5', { n: 0, ms: 3400, deg: 5, gap: 500 }], ['hop', 'jizo,jizo#1,jizo#5', { h: 10, at: 1600, n: 1, gap: 700 }]] },

  { label: 'さいごの おじぞうさまに てぬぐいを むすぶ おじいさん', text: 'ところが、かさは いつつ。\nおじぞうさまは むっつ。\n「そうだ、わしの てぬぐいを どうぞ」\nさいごの おじぞうさまに、きゅっと むすびました。', draw() { // 9
    let g = duskField(24) + A.pines([[1540, 900, 1.0, 7], [60, 860, 0.7, 3]], DP) + S.vignette('#241c44', 0.4);
    g += cloud(360, 180, 0.95, { seed: 8, tint: DUSK }) + cloud(1230, 170, 0.8, { seed: 5, tint: DUSK });
    [[120, 960, 0.76], [280, 976, 0.8], [445, 994, 0.84], [615, 1014, 0.88], [790, 1034, 0.92]].forEach((q, i) => { g += jizo(q[0], q[1], q[2], { hat: 'kasa', seed: i + 3, tap: true }); });
    g += jizo(1050, 1130, 1.3, { hat: 'tenugui', seed: 9, tap: true, expr: 'happy' });
    g += jii(1370, 1150, 1.36, { bare: true, arms: [116, -16], expr: 'happy', tap: true });
    return g + L.snowfall(20, 24) + sparkles([[930, 640, 20], [1160, 620, 20], [1050, 560, 16]]);
  }, story: [['wave', 'jii', { part: '.p-armL', deg: 6, ms: 420 }], ['nod', 'jii', { n: 4, at: 400, deg: -6 }], ['nod', 'jizo#5', { n: 0, deg: 7, ms: 2400, at: 1500 }], ['nod', 'jizo,jizo#1,jizo#2,jizo#3,jizo#4', { n: 0, deg: 4, ms: 3600, gap: 300 }], ['hop', 'jii', { at: 5000, h: 22, n: 2 }]] },

  { label: 'いえで はなしを きいて にっこり わらう おばあさん', text: 'いえに かえって はなすと、\nおばあさんは にっこり わらいました。\n「それは よい ことを しましたね」', draw() { // 10
    let g = L.room({ ...HOME, glow: [800, 940, 540] }) + L.windowBox(260, 230, 280, 270, snowOut(), { wood: '#4a3428', bars: 3 }) + L.andon(1350, 1000, 1.3) + L.irori(800, 1070, 1.04) + L.gloom(800, 860, '#1a1022', 0.58);
    g += L.fire(800, 1064, 1.15) + L.pot(800, 896, 0.9);
    return g + jii(390, 1150, 1.5, { bare: true, sit: true, arms: [20, -64], expr: 'happy', tap: true, look: 2 }) + baa(1180, 1154, 1.46, { sit: true, pose: 'pray', expr: 'happy', tap: true }) + sparkles([[980, 640, 16], [1380, 700, 16], [620, 640, 14]]);
  }, story: [['wave', 'jii', { deg: 9, ms: 620 }], ['nod', 'jii', { n: 0, deg: 5, ms: 1500 }], ['nod', 'baa', { n: 5, deg: 8, ms: 1300, at: 1500 }], ['hop', 'baa', { at: 4200, h: 16, n: 2 }]] },

  { label: 'つきよに そりを ひいて くる おじぞうさまたち', text: 'その よる。ゆきの なかから、\n「よいさ、よいさ」と こえが きこえます。\nおじぞうさまたちが、なにかを ひいて きます。', draw() { // 11
    let g = nightField(27, [1200, 220, 100]) + at(210, 900, 0.8, L.night(L.snowhouse({ evening: true, snow: 'night', seed: 5 }), 0.4)) + A.pines([[1520, 900, 1.05, 7], [1390, 830, 0.6, 9], [520, 830, 0.6, 3]], NP) + soft(ell(210, 940, 260, 50), '#ffd98a', 0.4, 20) + S.vignette('#0c1434', 0.44);
    g += cloud(560, 190, 0.9, { seed: 6, tint: NIGHT }) + L.twinkles([[420, 130], [760, 90, 12], [900, 260, 12], [1450, 140]]);
    // つなを ひく 4つ、うしろから おす 2つ
    g += e('tsuna', 0, 0, 1, {}, P(taper([[340, 1010], [560, 1046], [800, 1040], [940, 1062]], 11, { a: 1, b: 1 }), '#c9a26a'));
    g += dim(A.sori(1090, 1120, 0.98), 0.2);
    [[300, 1090, 0.84, 'kasa'], [450, 1120, 0.88, 'kasa'], [610, 1090, 0.88, 'kasa'], [760, 1126, 0.92, 'kasa'], [1400, 1100, 0.9, 'kasa'], [1520, 1136, 0.92, 'tenugui']].forEach((q, i) => { g += dim(jizo(q[0], q[1], q[2], { hat: q[3], seed: i + 3, tap: true, tone: 'night' }), 0.16); });
    return g + L.snowfall(14, 27);
  }, story: [['from', 'jizo,jizo#1,jizo#2,jizo#3,jizo#4,jizo#5,sori,tsuna', { x: 900, ms: 8000, ease: 'cubic-bezier(.3,.4,.5,1)' }], ['rock', 'jizo,jizo#2,jizo#4', { y: 9, r: 2.4, ms: 420 }], ['rock', 'jizo#1,jizo#3,jizo#5', { y: 9, r: 2.4, ms: 420, at: 210 }], ['rock', 'sori', { y: 3, r: 0.4, ms: 420 }]] },

  { label: 'とぐちの まえに おもちや おこめや たからものが いっぱい', text: 'あさ、とぐちを あけると びっくり！\nおもちに おこめ、やさいに おさかな、\nきらきらの たからものまで。', draw() { // 12
    let g = L.sky('day', { seed: 30, sun: [1290, 200, 58] }) + A.mts(30, '#8fa6cc', '#f0ece4') + FAR() + L.snowfield(FIELD, { seed: 30 }) + A.pines([[1530, 860, 0.8, 7], [1420, 810, 0.5, 9]]) + at(400, 930, 1.22, L.snowhouse({ evening: true, seed: 5 }));
    // とおくへ かえっていく おじぞうさま
    g += [[1130, 0], [1170, 6], [1210, 0], [1250, 6], [1290, 0], [1330, 6]].map((q, i) => at(q[0], 822 + q[1], 0.15, jizo(0, 0, 1, { hat: i < 5 ? 'kasa' : 'tenugui' }))).join('') + S.vignette('#3a4a6a', 0.24);
    g += cloud(760, 170, 0.95, { seed: 5 }) + baa(300, 1090, 1.1, { expr: 'happy', pose: 'cheer', tap: true }) + jii(590, 1110, 1.16, { bare: true, expr: 'surprised', pose: 'open', tap: true });
    g += e('takara', 1100, 1096, 1, { tap: true }, L.tawara(-160, -40, 1.15) + L.tawara(60, -40, 1.15) + L.tawara(-46, -132, 1.15) + L.mochi(290, -20, 1.2) + A.daikon(-250, 26, 0.95) + A.daikon(-190, 50, 0.9) + A.ninjin(-60, 40, 1) + A.ninjin(-20, 52, 1) + A.hakoT(130, 50, 0.92) + A.tai(340, 40, 0.9));
    return g + sparkles([[1230, 940, 24], [1000, 830, 22], [1420, 960, 22], [1180, 1040, 16], [1330, 1120, 16], [900, 1010, 18]]);
  }, story: [['pop', 'takara', { ms: 800, at: 300 }], ['hop', 'jii', { at: 900, n: 4, h: 40 }], ['hop', 'baa', { at: 1100, n: 4, h: 40 }], ['wave', 'baa', { deg: 10, ms: 380 }], ['wave', 'baa', { part: '.p-armL', deg: 10, ms: 380 }], ['wave', 'jii', { deg: 8, ms: 420 }], ['wave', 'jii', { part: '.p-armL', deg: 8, ms: 420 }]] },

  { label: 'はつひのでの なか、おじぞうさまに てを あわせる おじいさんと おばあさん', text: '「おじぞうさま、ありがとう ございます」\nふたりは てを あわせて、\nあたたかい おしょうがつを むかえました。\nおしまい。', draw() { // 13
    let g = L.sky('snowdawn', { seed: 33, sun: [760, 560, 96] }) + A.mts(33, '#8f94c0', '#fbdcc8') + FAR(['#8a90b8', '#a09cc0', '#b8acc8', '#d0c0cc', '#ecdcd8']) + L.snowfield(FIELD, { pal: 'dawn', seed: 33 }) + A.pines([[1540, 860, 0.9, 7], [80, 900, 0.9, 3]], { snow: 'dawn' }) + soft(ell(760, 860, 420, 60), '#ffe0a8', 0.5, 34) + S.vignette('#4a3a5a', 0.24) + A.umeEda(-10, 130, 1.15);
    g += cloud(1180, 180, 0.95, { seed: 5, tint: ['#ffe9cc', '#f0c4bc', '#b8a4c4'] });
    [[840, 960, 0.74], [980, 980, 0.79], [1125, 1002, 0.84], [1275, 1026, 0.89], [1430, 1054, 0.94]].forEach((q, i) => { g += jizo(q[0], q[1], q[2], { hat: 'kasa', seed: i + 3, tap: true, expr: 'happy' }); }); g += jizo(700, 940, 0.7, { hat: 'tenugui', seed: 12, tap: true, expr: 'happy' });
    g += e('mochi', 1010, 1140, 0.9, {}, L.mochi(0, 0, 1)) + baa(250, 1130, 1.26, { pose: 'pray', expr: 'calm', tap: true }) + jii(520, 1140, 1.3, { bare: true, pose: 'pray', expr: 'calm', tap: true });
    return g + sparkles([[700, 640, 20], [1010, 1000, 18], [1200, 640, 20], [420, 520, 16], [1480, 700, 16]]);
  }, story: [['bow', 'jii', { n: 2, deg: 8, at: 700, ms: 2600 }], ['bow', 'baa', { n: 2, deg: 8, at: 1000, ms: 2600 }], ['nod', 'jizo,jizo#1,jizo#2,jizo#3,jizo#4,jizo#5', { n: 0, deg: 6, ms: 2600, gap: 220 }], ['hop', 'jizo,jizo#1,jizo#2,jizo#3,jizo#4,jizo#5', { at: 6200, h: 14, gap: 140, n: 2 }]] },
] };

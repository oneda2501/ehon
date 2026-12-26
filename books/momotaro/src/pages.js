// ももたろう — 13ページの 場面
// 並び順のきまり: はじめに うごかない物（はいけい）を ぜんぶ書き、そのあとに うごく部品を置く。
// さいしょの ひとかたまりが 1枚の はいけい画（pNN-bg.webp）になる。
'use strict';
const K = require('./kit');
const { P, LN, ell, box, taper, soft, op, bl, at, pv, rg, lg, solid } = K;
const { momotaro } = require('./people');
const { ojiisan, obaasan, oniRed, oniBlue } = require('./elders');
const { inu, saru, kiji } = require('./animals');
const T = require('./things');
const S = require('./scenery');
const { tree, grass, flower, cloud, house, sparkles, petals } = T;

const still = (kind, x, y, s, seed) => tree(x, y, s, { still: true, kind, seed });
const PINK = '#f2a9b8', YEL = '#f6d678', LIL = '#c6b0de', WHT = '#fbf3ea';
// てまえの 草花（ゆれる）
const front = (l, r) => grass(l, 1204, 1.5, { seed: 4 }) + grass(l + 110, 1210, 1.15, { seed: 9 }) + flower(l + 62, 1200, 1.15, { color: PINK }) + flower(l + 168, 1206, 0.95, { color: YEL }) +
  grass(r, 1204, 1.5, { seed: 6 }) + grass(r - 120, 1210, 1.15, { seed: 9 }) + flower(r - 66, 1202, 1.15, { color: LIL }) + flower(r - 178, 1208, 0.95, { color: PINK });
const hillFar = [[-60, 706], [300, 690], [700, 714], [1100, 692], [1660, 708]];
const mtA = (seed, c) => S.range([[-60, 650], [130, 540], [310, 440], [500, 560], [700, 530], [920, 620]], 706, c || '#93a9c4', { seed });
const fuji = (x, seed, c) => S.range(S.FUJI(x, 696, 520, 330), 706, c || '#8099bd', { snow: true, seed, amp: 13 });

module.exports = [
  { label: 'ももたろう', draw() { // 1 ひょうし
    let g = S.sky('morning', { sun: [1330, 210, 58], seed: 3 }) + mtA(4) + fuji(1120, 2) + S.woods(694) + S.meadow(hillFar, { pal: 'far', k: 1000 }) +
      still('sakura', 150, 850, 0.95, 4) + still('sakura', 390, 800, 0.62, 8) + still('round', 1300, 800, 0.56, 5) + still('sakura', 1480, 850, 0.9, 6) +
      S.meadow([[-60, 900], [300, 870], [800, 838], [1300, 872], [1660, 905]], { seed: 9, k: 3000 }) + S.specks(80, 0, 1600, 900, 1190, 4) + S.vignette();
    g += cloud(330, 170, 1.05, { seed: 2 }) + cloud(880, 110, 0.7, { seed: 7 });
    g += T.bigPeach(800, 1010, 1.62, { glow: true, sparkle: true, tap: true });
    return g + front(60, 1540) + petals(12, 7, 90, 240, 420, 460) + petals(31, 7, 1120, 260, 420, 420);
  } },
  { label: 'おじいさんと おばあさん', draw() { // 2
    let g = S.sky('morning', { sun: [1390, 190, 54], seed: 5 }) + mtA(6) + fuji(1050, 5) + S.woods(694, { seed: 4 }) + S.meadow(hillFar, { pal: 'far', k: 900 }) +
      still('sakura', 70, 800, 0.95, 6) + still('round', 770, 780, 0.55, 5) + still('round', 1460, 800, 0.62, 9) + still('sakura', 1330, 780, 0.45, 3) +
      S.meadow([[-60, 800], [400, 786], [900, 800], [1660, 776]], { seed: 12, k: 3000 }) + S.specks(70, 0, 1600, 860, 1190, 6) +
      S.pathway([[380, 840], [430, 930], [430, 1050], [330, 1220]], [[500, 840], [590, 930], [680, 1050], [700, 1220]]) + house(430, 850, 0.98) +
      S.vignette();
    g += S.birds([[700, 330, 1], [760, 300, 0.8], [800, 350, 0.7]]) + cloud(250, 150, 0.95, { seed: 3 }) + cloud(820, 130, 0.65, { seed: 8 }) + T.smoke(560, 370, 0.8);
    g += ojiisan(960, 1090, 1.08, { pose: 'wave', firewood: true, expr: 'smile', tap: true }) + obaasan(1280, 1096, 1.08, { pose: 'wave', expr: 'smile', tap: true });
    return g + front(50, 1550) + petals(5, 8, 40, 420, 500, 400);
  } },
  { label: 'かわに ももが ながれてきた', draw() { // 3
    const bank = 'M1700 700C1420 716 1180 736 1020 790C860 850 790 960 700 1220L1700 1220Z';
    let g = S.sky('day', { sun: [1430, 160, 50], seed: 7 }) + mtA(8) + fuji(1000, 7) + S.woods(694, { seed: 9 }) + S.meadow(hillFar, { pal: 'far', k: 900 }) +
      still('round', 120, 800, 0.85, 3) + still('sakura', 370, 780, 0.68, 5) + still('round', 1190, 760, 0.42, 6) + still('sakura', 1480, 760, 0.6, 8) +
      S.meadow([[-60, 800], [400, 780], [900, 768], [1660, 730]], { seed: 14, k: 2800 }) + S.specks(60, 0, 740, 860, 1190, 9) +
      soft(bank, '#2f4a3c', 0.5, 12) + S.water(bank, 700, 1220, { seed: 4, k: 1100 });
    // きしの 石と あし
    [[1010, 806, 34, 24, 2], [930, 856, 44, 34, 3], [850, 926, 58, 44, 4], [790, 1010, 66, 52, 5], [744, 1110, 78, 60, 6], [886, 892, 26, 20, 7], [812, 1064, 34, 26, 8]].forEach(q => { g += S.rock(...q); });
    g += S.rock(250, 1010, 84, 60, 12) + S.vignette();
    g += cloud(270, 150, 1, { seed: 4 }) + cloud(800, 110, 0.65, { seed: 9 }) + S.glints(9, 1000, 1540, 830, 1170, 5);
    g += T.bigPeach(1220, 1050, 1.12, { noShadow: true, sink: true, tap: true });
    // ももの まわりの 水の わ と あわ（ももと いっしょに ながれてくる）
    g += K.e('ripples', 1220, 1000, 1, { paint: 'wash' }, [[262, 44, 9, 0.6], [340, 62, 6, 0.42]].map((q, i) => LN(`M${-q[0]} ${-14}C${-q[0]} ${q[1]} ${-q[0] * 0.45} ${q[1] * 1.3} 0 ${q[1] * 1.3}C${q[0] * 0.45} ${q[1] * 1.3} ${q[0]} ${q[1]} ${q[0]} -14`, '#fbfdf6', q[2], op(q[3]) + bl(2))).join('') +
      P(taper([[-206, -34], [-120, 10], [0, 26], [120, 10], [206, -34]], 44, { a: 0.5, b: 0.5 }), '#6fb2ca', op(0.95) + bl(3)) + P(taper([[-206, -40], [-120, -4], [0, 12], [120, -4], [206, -40]], 17, { a: 0.4, b: 0.4 }), '#fdfef8', op(0.95) + bl(1)) +
      [[-218, -46, 12], [-236, -70, 7], [-196, -26, 15], [-160, -4, 11], [-90, 14, 9], [80, 16, 10], [160, -4, 12], [198, -26, 15], [222, -48, 12], [246, -76, 7]].map(q => P(ell(q[0], q[1], q[2], q[2] * 0.85), '#fdfef8', op(0.92))).join(''));
    g += obaasan(420, 1050, 1.08, { pose: 'kneel', expr: 'open', look: 3 }) + T.tub(440, 1168, 1.02);
    return g + grass(60, 1204, 1.5) + flower(130, 1200, 1.1, { color: PINK }) + flower(190, 1206, 0.95, { color: YEL }) + grass(660, 1212, 1.2, { seed: 8 }) + grass(1550, 1212, 1.5, { seed: 5 }) + petals(7, 6, 60, 380, 700, 380);
  } },
  { label: 'ももを きろうと すると', draw() { // 4
    let g = S.interior() + T.table(800, 1110, 1.2);
    g += T.bigPeach(800, 968, 1.12, { cut: true, tap: true });
    g += ojiisan(310, 1150, 1.2, { pose: 'hold', expr: 'open', look: 3 }) + obaasan(1292, 1150, 1.2, { pose: 'hold', expr: 'happy', flip: true });
    return g;
  } },
  { label: 'ももから うまれた', draw() { // 5
    let g = S.interior() + soft(ell(800, 1110, 620, 70), '#fff0b8', 0.5, 34);
    const ray = lg([[0, '#fff3bf', 0], [1, '#fff3bf', 0.42]]); let rays = ''; for (let i = 0; i < 14; i++) rays += `<path transform="rotate(${i * 25.7} 800 760)" d="M790 760L740 -140L860 -140L810 760Z" fill="${ray}"/>`;
    g += pv('x-glow', 800, 760, `<g data-paint="raw">${P(ell(800, 760, 640), rg([[0, '#fffbe0', 0.95], [0.35, '#ffefac', 0.6], [1, '#ffe48a', 0]]))}</g>`);
    g += pv('x-rays', 800, 760, `<g data-paint="raw"${bl(8)}>${rays}</g>`);
    g += T.peachOpen(800, 1120, 1.12) + momotaro(800, 1108, 1.36, { pose: 'baby', expr: 'happy', tap: true });
    g += ojiisan(232, 1160, 1.14, { pose: 'open', expr: 'surprised' }) + obaasan(1372, 1160, 1.14, { pose: 'open', expr: 'happy', flip: true });
    return g + sparkles([[560, 480, 26], [1030, 430, 30], [690, 340, 18], [900, 300, 22], [480, 640, 16], [1120, 620, 18], [800, 200, 16]]) + petals(8, 9, 420, 260, 760, 500);
  } },
  { label: 'おにがしまへ いくよ', draw() { // 6
    let g = S.sky('day', { sun: [1390, 170, 58], seed: 9 }) + mtA(11) + fuji(1080, 9) + S.woods(694, { seed: 12 }) + S.meadow(hillFar, { pal: 'far', k: 900 }) +
      still('sakura', 60, 800, 0.9, 9) + still('round', 640, 770, 0.5, 5) + still('sakura', 1520, 790, 0.66, 4) +
      S.meadow([[-60, 790], [400, 776], [900, 792], [1660, 770]], { seed: 15, k: 3000 }) + S.specks(70, 0, 1600, 860, 1190, 12) +
      S.pathway([[1010, 776], [930, 850], [760, 960], [560, 1220]], [[1050, 776], [1030, 850], [1000, 960], [1010, 1220]]) + house(330, 830, 0.82, { seed: 5 }) + S.vignette();
    g += cloud(280, 150, 1, { seed: 5 }) + cloud(900, 130, 0.8, { seed: 6 }) + T.smoke(430, 430, 0.7);
    g += ojiisan(1210, 1040, 0.84, { expr: 'smile' }) + obaasan(1430, 1044, 0.84, { expr: 'smile' });
    g += momotaro(780, 1130, 1.5, { pose: 'fist', expr: 'brave', tap: true });
    return g + front(60, 1550) + petals(9, 8, 60, 380, 520, 420) + sparkles([[1040, 470, 20], [1090, 560, 14], [560, 520, 14]]);
  } },
  { label: 'きびだんごを もって しゅっぱつ', draw() { // 7
    let g = S.sky('morning', { sun: [1440, 160, 50], seed: 11 }) + mtA(13) + fuji(980, 12) + S.woods(694, { seed: 15 }) + S.meadow(hillFar, { pal: 'far', k: 900 }) +
      still('sakura', 1570, 800, 0.72, 7) + still('round', 840, 760, 0.4, 5) +
      S.meadow([[-60, 800], [400, 780], [900, 790], [1660, 772]], { seed: 17, k: 3000 }) + S.specks(70, 0, 1600, 860, 1190, 15) +
      S.pathway([[1290, 830], [1240, 900], [1130, 1010], [830, 1220]], [[1390, 830], [1400, 900], [1370, 1010], [1300, 1220]]) + house(1340, 826, 0.7, { seed: 8 }) + still('sakura', 130, 980, 1.5, 12) + S.vignette();
    g += cloud(520, 130, 0.8, { seed: 4 }) + cloud(1050, 190, 0.6, { seed: 9 }) + ojiisan(1130, 850, 0.54, { pose: 'wave', expr: 'smile' });
    g += obaasan(470, 1120, 1.2, { pose: 'give', expr: 'happy' }) + momotaro(920, 1126, 1.24, { pose: 'wave', flag: true, bag: true, flip: true, expr: 'happy' }) + T.dangoBag(724, 960, 1.25, { tap: true });
    return g + front(50, 1550) + petals(14, 14, 60, 260, 1200, 620);
  } },
  { label: 'いぬに あう', draw() { // 8
    let g = S.sky('day', { sun: [1400, 170, 52], seed: 13 }) + mtA(16) + fuji(1140, 15) + S.woods(694, { seed: 18 }) + S.meadow(hillFar, { pal: 'far', k: 900 }) +
      still('round', 80, 830, 1, 13) + still('round', 330, 780, 0.6, 5) + still('round', 1500, 830, 1.02, 16) + still('sakura', 1250, 770, 0.5, 4) + still('round', 960, 760, 0.38, 7) +
      S.meadow([[-60, 810], [400, 782], [900, 786], [1660, 806]], { seed: 19, k: 3000 }) + S.specks(110, 0, 1600, 850, 1190, 18) +
      S.pathway([[770, 784], [720, 870], [600, 990], [430, 1220]], [[812, 784], [830, 870], [880, 990], [1000, 1220]]) + S.vignette();
    g += cloud(300, 150, 1.05, { seed: 6 }) + cloud(880, 120, 0.7, { seed: 3 });
    g += momotaro(500, 1126, 1.32, { pose: 'offer', hold: 'dango', bag: true, flag: true, expr: 'happy' }) + inu(1110, 1130, 1.6, { pose: 'sit', expr: 'happy', tap: true });
    return g + front(50, 1550);
  } },
  { label: 'さるに あう', draw() { // 9
    const F = T.LEAF.round, far = ['#7fa58a', '#93b795', '#a9c9a2', '#c3dcae', '#dfedc4'], mid = ['#4f7f58', '#649567', '#80ad6c', '#a3c97b', '#c9e097'];
    let g = P(box(0, 0, 1600, 1200), lg([[0, '#a9d3c4'], [0.4, '#dcebc6'], [0.62, '#f3f0cc'], [1, '#d9e3ae']])) + soft(ell(820, 420, 520, 340), '#fffadc', 0.85, 60);
    const R = K.rng(5), row = (y, k, pal, tw, c, sz) => { let s = ''; for (let i = 0; i < k; i++) { const x = -40 + i * 1680 / k + R.pm(34), h = y * 0.92 * R.in(0.8, 1); s += P(taper([[x, y + 10], [x + R.pm(12), y - h * 0.5], [x + R.pm(20), y - h]], tw * R.in(0.7, 1.2), { a: 1, b: 0.5 }), c); } const cs = []; for (let i = 0; i < k * 2.6; i++) cs.push([R.in(-60, 1660), R.in(-30, y * 0.42), R.in(60, 120)]); return s + T.foliage(cs, pal, k, { size: sz, den: 0.55 }); };
    g += row(690, 17, far, 22, '#93a88a', 11) + soft(box(0, 380, 1600, 340), '#fbf6d2', 0.5, 34) + row(730, 9, mid, 42, '#7a7a5a', 13) + soft(box(0, 520, 1600, 230), '#f7f2c8', 0.4, 34) + S.woods(752, { pal: mid, k: 1.3, seed: 3, mist: '#eef0c4' });
    g += S.meadow([[-60, 770], [500, 752], [1000, 762], [1660, 770]], { pal: 'forest', seed: 21, k: 3000 }) + S.specks(60, 0, 1600, 830, 1190, 20) +
      S.pathway([[770, 756], [740, 840], [620, 980], [430, 1220]], [[830, 756], [880, 840], [960, 980], [1090, 1220]], { pal: 'forest' });
    g += at(40, 1010, 1.75, T.treeArt('round', 14, { size: 9 })) + at(1450, 1060, 2, T.treeArt('round', 11, { size: 8 })) + T.foliage([[-20, 20, 120], [150, -30, 110], [300, -60, 100], [1300, -40, 110], [1470, 10, 120], [1620, 60, 120]], F, 9, { size: 15 });
    // きのこ
    [[196, 1130, 1], [252, 1150, 0.7], [1440, 1140, 0.9]].forEach(m => { g += at(m[0], m[1], m[2], soft(ell(2, 2, 34, 7), '#2f4a2f', 0.5, 5) + solid('M-11 0C-14 -20 -10 -34 -8 -44L8 -44C10 -34 14 -20 11 0Q0 5 -11 0Z', '#f1e4cc', { s: 6 }) + solid('M-38 -38C-34 -70 -14 -80 0 -80C14 -80 34 -70 38 -38Q0 -26 -38 -38Z', '#cf5344', { s: 10, in: [[-18, -52, 6], [4, -64, 7], [20, -48, 5]].map(q => P(ell(q[0], q[1], q[2], q[2] * 0.8), '#fff3de')).join('') })); });
    g += S.vignette('#24402f', 0.42);
    g += S.beams([[560, 300, 120, 220, 1000], [820, 640, 90, 180, 1050], [1040, 900, 130, 230, 1020]]);
    g += momotaro(330, 1126, 1.22, { pose: 'offer', hold: 'dango', expr: 'happy', bag: true }) + inu(660, 1140, 1.05, { pose: 'stand', expr: 'happy' }) + saru(1120, 1124, 1.42, { pose: 'reach', expr: 'open', flip: true, tap: true });
    return g + grass(50, 1206, 1.5) + grass(1540, 1206, 1.5, { seed: 6 }) + flower(120, 1204, 1.1, { color: WHT }) + flower(1460, 1206, 1.1, { color: LIL });
  } },
  { label: 'きじに あう', draw() { // 10
    let g = S.sky('day', { sun: [250, 180, 56], seed: 15 }) + S.range([[-60, 640], [90, 600], [240, 590], [420, 640]], 650, '#a3bccb', { seed: 3 }) + S.water('M0 640H1600V900H0Z', 640, 900, { seed: 6, k: 700 }) + at(1390, 660, 0.24, S.island(0, 0, 1, { tiny: true })) +
      soft('M-20 800C300 770 700 772 1000 800C1300 826 1500 800 1640 780L1640 900L-20 900Z', '#fbf6e4', 0.9, 5) + P('M-20 812C300 782 700 784 1000 812C1300 838 1500 812 1640 792L1640 1000L-20 1000Z', '#e6d2a0') +
      still('round', 90, 870, 0.92, 15) + still('round', 280, 850, 0.6, 5) + still('pine', 1520, 880, 0.95, 5) +
      S.meadow([[-60, 860], [400, 838], [800, 866], [1200, 858], [1660, 880]], { seed: 23, k: 2800 }) + S.specks(90, 0, 1600, 900, 1190, 24) +
      S.pathway([[1180, 860], [1040, 920], [700, 1010], [160, 1220]], [[1260, 860], [1250, 920], [1200, 1010], [1040, 1220]]) + S.vignette();
    g += S.birds([[760, 300, 0.9], [820, 330, 0.7]]) + cloud(640, 140, 0.95, { seed: 7 }) + cloud(1430, 200, 0.7, { seed: 2 }) + S.glints(7, 420, 1500, 680, 770, 8) + T.boat(1080, 768, 0.24, { oar: false });
    g += inu(270, 1130, 0.96, { pose: 'walk', expr: 'happy' }) + momotaro(590, 1130, 1.18, { pose: 'walk', flag: true, bag: true, expr: 'happy' }) + saru(900, 1132, 1.04, { pose: 'wave', expr: 'happy' });
    g += kiji(1190, 580, 1.15, { pose: 'fly', expr: 'happy', flip: true, tap: true });
    return g + front(40, 1555) + sparkles([[1400, 380, 18], [1460, 470, 13], [1010, 400, 14]]);
  } },
  { label: 'おにがしまに ついたよ', draw() { // 11
    let g = S.sky('day', { sun: [200, 170, 52], seed: 17 }) + S.range([[-60, 640], [70, 600], [190, 606], [330, 640]], 650, '#a3bccb', { seed: 6 }) + S.water('M0 640H1600V1200H0Z', 640, 1200, { seed: 8, k: 1300 }) + S.island(1060, 850, 1.02) + S.vignette();
    g += cloud(420, 190, 0.95, { seed: 8 }) + cloud(1060, 120, 0.7, { seed: 5 }) + S.glints(12, 60, 1540, 920, 1170, 9);
    g += oniBlue(1190, 838, 0.56, { pose: 'fists', expr: 'grumpy', look: -3 }) + oniRed(940, 840, 0.6, { pose: 'peek', expr: 'grumpy', look: -3, tap: true });
    g += kiji(640, 760, 0.62, { pose: 'fly', expr: 'open' });
    g += inu(210, 1098, 0.72, { pose: 'sit', expr: 'open', look: 3 }) + saru(600, 1098, 0.72, { pose: 'wave', expr: 'smile', look: 3 }) + momotaro(404, 1096, 0.94, { pose: 'fist', expr: 'brave', flag: true, look: 2 });
    g += T.boat(410, 1150, 1.28);
    // ふねの まえの なみ
    let w = ''; [[-20, 1168, 330], [250, 1186, 380], [560, 1172, 300]].forEach(q => { w += `<g class="wv"><g transform="translate(${q[0]} ${q[1]})">` + P(taper([[0, 10], [q[2] * 0.3, -8], [q[2] * 0.7, 12], [q[2], 0]], 34), '#5fa9c6', op(0.9)) + P(taper([[0, 0], [q[2] * 0.3, -18], [q[2] * 0.7, 2], [q[2], -8]], 13), '#fdfef8', op(0.95)) + '</g></g>'; });
    return g + w;
  } },
  { label: 'なかよく なりました', draw() { // 12
    let g = S.sky('day', { seed: 19, sun: [800, 120, 40], disc: false }) + S.water('M0 660H1600V840H0Z', 660, 840, { seed: 9, k: 400 }) + soft(box(0, 640, 1600, 40), '#f6f0d8', 0.5, 12);
    g += S.rainbow(800, 800, 690);
    g += `<g>` + S.crag([[-90, 860], [-60, 640], [20, 520], [80, 430], [130, 500], [200, 560], [280, 700], [330, 860]], '#8a7c98', 4) + S.crag([[1270, 860], [1320, 700], [1400, 570], [1480, 500], [1520, 420], [1570, 520], [1650, 620], [1690, 860]], '#8a7c98', 6) + S.gate(800, 840, 0.86) +
      still('sakura', 240, 880, 0.9, 5) + still('sakura', 1370, 880, 0.9, 9) + S.meadow([[-60, 850], [400, 836], [800, 842], [1200, 836], [1660, 850]], { seed: 25, k: 2800 }) + S.specks(130, 0, 1600, 880, 1190, 27) + P(box(0, 830, 1600, 400), lg([[0, '#4a3a2a', 0], [0.6, '#4a3a2a', 0], [1, '#4a3a2a', 0.22]])) + '</g>';
    g += cloud(230, 150, 0.9, { seed: 9 }) + cloud(1400, 170, 0.8, { seed: 4 });
    g += kiji(820, 330, 0.8, { pose: 'fly', expr: 'happy', tap: true });
    g += oniBlue(1260, 1120, 0.98, { pose: 'bow', expr: 'sorry' }) + oniRed(560, 1130, 1.05, { pose: 'shake', expr: 'sorry', look: 2 }) + momotaro(930, 1132, 1.18, { pose: 'offer', expr: 'happy', flip: true });
    g += inu(200, 1160, 0.92, { pose: 'sit', expr: 'happy', tap: true }) + saru(1492, 1164, 0.88, { pose: 'cheer', expr: 'happy', flip: true });
    return g + `<g>${T.dangoPlate(1090, 1180, 0.78)}</g>` + petals(17, 16, 80, 240, 1440, 620) + sparkles([[740, 960, 18], [760, 880, 13]]);
  } },
  { label: 'めでたし めでたし', draw() { // 13
    let g = S.sky('eve', { seed: 21, sun: [640, 480, 70], disc: false });
    g += K.e('sun', 640, 470, 1, {}, `<g class="p-glow"><g data-paint="raw">${P(ell(0, 0, 210), rg([[0, '#fff3b8', 0.95], [0.45, '#ffdf94', 0.5], [1, '#ffcf80', 0]]))}</g></g>` + soft(ell(0, 0, 78), '#fff0b0', 1, 2) + soft(ell(-10, -12, 50), '#fffbe0', 0.9, 12));
    g += '<g>' + S.range([[-60, 640], [130, 540], [320, 450], [520, 590], [760, 640], [920, 620]], 716, '#a98aa6', { seed: 8, mist: '#fbd9a8' }) + S.range(S.FUJI(1080, 700, 520, 330), 716, '#9a83aa', { snow: true, seed: 9, amp: 13, mist: '#fbd9a8' }) + S.woods(694, { pal: T.LEAF.eve, mist: '#fbe0ae', seed: 7 }) +
      S.meadow(hillFar, { pal: 'eve', k: 900 }) + house(130, 770, 0.36, { evening: true, seed: 3 }) + still('sakuraEve', 330, 780, 0.5, 5) + still('sakuraEve', 1560, 830, 0.95, 8) +
      S.meadow([[-60, 800], [400, 786], [900, 800], [1660, 780]], { seed: 27, pal: 'eve', k: 3000 }) + S.specks(70, 0, 1600, 870, 1190, 30, ['#ffe3d0', '#f6b0a8', '#f7cf6e', '#e2a8c0']) +
      S.pathway([[1010, 850], [900, 930], [560, 1040], [100, 1220]], [[1130, 850], [1120, 930], [1060, 1040], [1000, 1220]], { c: '#d8b080', pal: 'eve' }) + house(1180, 846, 1, { evening: true }) + P(box(0, 780, 1600, 430), lg([[0, '#5a2f3a', 0], [0.5, '#5a2f3a', 0], [1, '#5a2f3a', 0.26]])) + '</g>';
    g += cloud(1000, 150, 0.8, { seed: 6, tint: ['#ffe3bd', '#f2b7a0', '#a9789a'] }) + cloud(260, 190, 0.95, { seed: 3, tint: ['#ffe3bd', '#f2b7a0', '#a9789a'] }) + T.smoke(1310, 370, 0.8);
    g += kiji(470, 620, 0.66, { pose: 'fly', expr: 'happy' });
    g += ojiisan(1010, 1080, 1, { pose: 'open', expr: 'joytears', flip: true }) + obaasan(1370, 1084, 1, { pose: 'open', expr: 'joytears', flip: true });
    g += T.cart(300, 1156, 0.9, { tap: true }) + saru(300, 1000, 0.66, { pose: 'cheer', expr: 'happy' }) + momotaro(640, 1134, 1.2, { pose: 'wave', expr: 'happy', flag: true }) + inu(110, 1180, 0.84, { pose: 'walk', expr: 'happy' });
    g += [[180, 900], [820, 860], [1240, 900], [1500, 960], [420, 840]].map(f => pv('x-fly', f[0], f[1], `<g data-paint="raw">${soft(ell(f[0], f[1], 13), '#ffe98a', 0.8, 5)}${P(ell(f[0], f[1], 4), '#fffbd8')}</g>`)).join('');
    return g + grass(1540, 1206, 1.5, { seed: 6, pal: ['#5a5a36', '#85803f', '#b39d4e', '#dcc06c'] }) + flower(1460, 1204, 1.1, { color: '#f0a49c' }) + petals(19, 12, 60, 260, 1480, 560);
  } },
];

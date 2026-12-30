// うらしまたろう — 13ページの 場面・文章・うごき
// 並び順のきまり: はじめに うごかない物（はいけい）を ぜんぶ書き、そのあとに うごく部品を置く。
'use strict';
const B = require('../../../tools/paint/base'), L = require('../../../tools/paint/land'), F = require('../../../tools/paint/folk'), A = require('./art');
const { P, LN, ell, box, taper, soft, op, bl, at, pv, rg, lg, solid, clip, S, T, e, rng, spot } = B;
const { taro, hime, kid, kame, tai, kozakana, hirame, jelly, coral, weed, bubbles, sea, sand, pine, isle } = A;
const { cloud, grass, sparkles } = T;
const C = { o: '#f0a04a', y: '#f2cf58', b: '#6fb4e4', p: '#ee8fa4', g: '#86c46c' };
const school = l => l.map(q => kozakana(q[0], q[1], q[2], C[q[3]], { flip: !!q[4] })).join('');
const BEACH = [[-60, 800], [300, 770], [760, 800], [1200, 786], [1660, 760]];
const reeds = (l, r) => grass(l, 1206, 1.3, { seed: 4, pal: ['#5a7a48', '#7f9a54', '#a4b464', '#d0cc84'] }) + grass(r, 1206, 1.3, { seed: 9, pal: ['#5a7a48', '#7f9a54', '#a4b464', '#d0cc84'] });
// かめが すいすい およぐ
const swim = (at = 0) => [['wave', 'kame', { part: '.p-finA', deg: 13, ms: 760, at }], ['wave', 'kame', { part: '.p-finB', deg: 11, ms: 760, at }], ['wave', 'kame', { part: '.p-finC', deg: -12, ms: 760, at }], ['rock', 'kame', { y: 12, r: 1.6, ms: 1500 }]];
const seat = (o = {}) => at(-14, -176, 1, '') + `<g transform="translate(-16 -160)">${F.person('taro', 0, 0, 0.86, { build: 'man', robe: '#3566a4', pat: 'wave', patc: '#cfe2ee', gap: 48, trim: '#e9eef0', obi: '#d98a3c', hair: 'topknot', sit: true, shadow: false, pose: 'wave', front: false, expr: 'happy', ...o })}</g>`;

module.exports = { title: 'うらしまたろう', pages: [
  { label: 'かめの せなかに のって うみを およぐ うらしまたろう', text: 'うらしまたろう', draw() { // 1
    let g = A.deep({ seed: 3 }) + `<g opacity="0.34">${at(1240, 1080, 0.62, A.palace())}</g>` + soft(box(0, 700, 1600, 400), '#3f93b4', 0.32, 34) + A.seabed(1040, { seed: 4 }) + S.rock(120, 1150, 150, 100, 4, '#6f8f9c') + S.rock(1500, 1160, 170, 110, 7, '#6f8f9c') + coral(170, 1130, 1.1, '#ec7f72', 4) + coral(1330, 1130, 0.9, '#f2a45c', 7) + S.vignette('#143a5c', 0.34);
    g += weed(60, 1190, 1.1) + weed(1540, 1190, 1.15, undefined, 6) + weed(1440, 1200, 0.8, ['#3f8f8a', '#5fae9a', '#9cd4b0'], 9);
    g += school([[1240, 330, 1, 'y'], [1360, 400, 0.9, 'o'], [1300, 490, 0.8, 'b'], [1450, 300, 0.8, 'g'], [1470, 480, 0.75, 'p']]) + tai(300, 720, 1.05);
    g += kame(760, 890, 1.5, { swim: true, expr: 'happy', tap: true, rider: seat() });
    return g + bubbles([[1180, 700, 1.4], [1120, 520, 1], [420, 500, 1.2], [230, 420, 0.9], [980, 260, 1], [620, 1080, 1.2], [1400, 860, 1.1]]);
  }, story: [['from', 'kame', { x: -1150, y: 160, r: -6, ms: 4200 }], ...swim(), ['wave', 'taro', { ms: 420, deg: 13 }], ['from', 'fish', { x: -900, ms: 4600 }], ['from', 'fish#1,fish#2,fish#3,fish#4', { x: -900, ms: 4800, gap: 160 }], ['from', 'tai', { x: -700, ms: 5200 }]] },

  { label: 'あさの うみべの むらと つりざおを もった うらしまたろう', text: 'むかしむかし、うみの そばの むらに\nうらしまたろうという\nやさしい わかものが いました。', draw() { // 2
    let g = L.sky('morning', { sun: [420, 470, 54], seed: 6 }) + isle([[980, 600], [1120, 530], [1260, 480], [1420, 540], [1660, 580]], 612, '#8fa4c0') + sea(600, 840, 'warm') + sand(BEACH, { seed: 3 }) +
      pine(90, 1010, 1.5, 5) + at(400, 830, 0.52, T.houseArt({ seed: 4 })) + at(680, 806, 0.36, T.houseArt({ seed: 8 })) + pine(1530, 900, 1.05, 8) + S.vignette();
    g += S.birds([[900, 330, 1.1], [980, 290, 0.8], [1050, 340, 0.7]]) + cloud(560, 160, 0.95, { seed: 4, tint: ['#fff6e6', '#f6e4dc', '#c4b4cc'] }) + cloud(1240, 180, 1.1, { seed: 7, tint: ['#fff6e6', '#f6e4dc', '#c4b4cc'] }) + S.glints(8, 880, 1420, 640, 750, 5);
    g += T.boat(440, 1060, 0.9, { oar: false });
    g += taro(1090, 1120, 1.4, { front: true, arms: [12, -34], heldR: A.rod(), heldL: A.creel(), expr: 'smile', tap: true });
    return g + reeds(60, 1540);
  }, story: [['from', 'taro', { x: 620, ms: 3000 }], ['rock', 'taro', { y: 8, r: 1, ms: 340, n: 9 }], ['nod', 'taro', { at: 3200, n: 3, deg: -6 }], ['hop', 'taro', { at: 4300, n: 2 }]] },

  { label: 'はまべで こどもたちが かめを つついている', text: 'ある ひ、はまべで こどもたちが\nいっぴきの かめを つついて いました。\n「かめさんが かわいそう…」', draw() { // 3
    let g = L.sky('day', { sun: [1380, 180, 52], seed: 7 }) + isle([[-60, 600], [90, 560], [230, 530], [420, 596]], 612) + sea(600, 840, 'day', 8) + sand(BEACH, { seed: 6 }) + pine(1500, 960, 1.4, 5) + pine(1290, 850, 0.8, 9) + S.vignette();
    g += cloud(320, 170, 1.05, { seed: 3 }) + cloud(960, 130, 0.8, { seed: 8 }) + S.glints(9, 100, 1200, 640, 760, 7);
    const stick = a => `<g transform="rotate(${a})">${P(taper([[0, 20], [4, -70], [0, -150]], 11, { a: 0.8, b: 0.5 }), '#8a6240')}</g>`;
    g += kid(3, 1010, 910, 1.0, { expr: 'happy', pose: 'cheer', tap: true });
    g += taro(230, 1090, 1.26, { expr: 'surprised', arms: [40, -62], look: 3, tap: true });
    g += kid(1, 560, 1080, 1.16, { expr: 'open', arms: [14, -70], heldR: stick(110), tap: true }) + kame(880, 1110, 0.95, { expr: 'sad', tap: true }) + kid(2, 1340, 1110, 1.16, { expr: 'happy', arms: [14, -70], heldR: stick(110), flip: true, tap: true });
    return g + reeds(70, 1540);
  }, story: [['wave', 'kid1,kid2', { deg: 9, ms: 330, gap: 160 }], ['hop', 'kid3', { h: 26, n: 6, ms: 560 }], ['shake', 'kame', { deg: 1.4, n: 0, ms: 150 }], ['from', 'taro', { x: -420, ms: 2200, at: 1200 }], ['rock', 'taro', { y: 8, ms: 300, n: 8, at: 1200 }], ['wave', 'taro', { at: 3500, deg: 10 }]] },

  { label: 'たろうが こどもたちに やさしく いい、かめが うみへ かえっていく', text: '「かめさんを はなして あげようね」\nたろうが やさしく いうと、\nこどもたちは「ごめんね」。\nかめは うみへ かえって いきました。', draw() { // 4
    const shore = [[-60, 880], [400, 850], [800, 890], [1120, 980], [1660, 1130]];
    let g = L.sky('day', { sun: [240, 170, 50], seed: 9 }) + isle([[900, 600], [1060, 556], [1200, 520], [1400, 596]], 612) + sea(600, 1160, 'day', 5) + sand(shore, { seed: 8 }) + pine(80, 930, 1.3, 8) + S.vignette();
    g += cloud(560, 150, 0.85, { seed: 5 }) + cloud(1240, 180, 1.05, { seed: 2 }) + S.glints(10, 760, 1540, 660, 940, 9);
    g += kame(1290, 850, 0.86, { sea: true, expr: 'happy', tap: true }) + A.seaLine(1290, 846, 260);
    g += kid(3, 250, 1010, 1.0, { pose: 'hold', expr: 'sorry', tap: true }) + kid(1, 420, 1070, 1.1, { pose: 'hold', expr: 'sorry', tap: true }) + kid(2, 610, 1120, 1.14, { pose: 'hold', expr: 'gentle', tap: true });
    g += taro(900, 1140, 1.36, { pose: 'wave', expr: 'happy', flip: true, tap: true });
    return g + reeds(70, 800);
  }, story: [['bow', 'kid1,kid2,kid3', { n: 2, gap: 250, at: 500 }], ['to', 'kame,wake', { x: 190, y: -60, s: 0.86, ms: 12000 }], ['rock', 'kame', { y: 8, r: 2, ms: 900 }], ['wave', 'taro', { ms: 420 }], ['nod', 'taro', { n: 3, at: 600 }], ['hop', 'kid1,kid2,kid3', { at: 5600, n: 2, gap: 160 }]] },

  { label: 'なみの あいだから かめが かおを だして はなしかける', text: 'つぎの ひ、うみから あの かめが\nかおを だしました。\n「たすけて くれて ありがとう。\nりゅうぐうじょうへ ごあんない します」', draw() { // 5
    const shore = [[-60, 960], [300, 930], [620, 960], [900, 1050], [1300, 1180], [1660, 1230]];
    let g = L.sky('day', { sun: [1360, 170, 54], seed: 11 }) + isle([[300, 600], [460, 562], [600, 540], [760, 596]], 612) + sea(600, 1230, 'day', 11) + sand(shore, { seed: 10 }) + pine(70, 1000, 1.35, 6) + S.vignette();
    g += cloud(420, 170, 1.05, { seed: 6 }) + cloud(1030, 130, 0.75, { seed: 3 }) + S.glints(12, 640, 1540, 660, 1000, 4);
    g += kame(1200, 1000, 1.24, { sea: true, expr: 'open', flip: true, tap: true }) + A.seaLine(1200, 996, 380);
    return g + taro(370, 1150, 1.46, { arms: [38, -66], expr: 'open', look: 3, tap: true }) + reeds(60, 760);
  }, story: [['from', 'kame', { x: 420, y: 60, ms: 3200 }], ['from', 'wake', { x: 420, ms: 3200 }], ['rock', 'kame', { y: 9, r: 1.6, ms: 1100 }], ['nod', 'kame', { at: 3300, n: 5, deg: 6 }], ['hop', 'taro', { at: 2600, n: 1, h: 44 }], ['wave', 'taro', { at: 3200, deg: 9 }], ['nod', 'taro', { at: 5200, n: 3 }]] },

  { label: 'かめの せなかに のって うみの なかを およぐ たろうと さかなたち', text: 'たろうは かめの せなかに のって、\nうみの なかへ すいすい すい。\nおさかなたちも いっしょに およぎます。', draw() { // 6
    let g = A.deep({ seed: 8 }) + A.seabed(1080, { seed: 9 }) + S.rock(1460, 1180, 240, 170, 9, '#64879a') + S.rock(80, 1180, 170, 120, 5, '#64879a') + coral(420, 1150, 1.0, '#f2a45c', 5) + coral(1250, 1160, 1.15, '#e87a92', 8) + coral(180, 1090, 0.8, '#c48fd4', 11) + S.vignette('#143a5c', 0.34);
    g += weed(60, 1200, 1.2, undefined, 4) + weed(1560, 1200, 1.3, undefined, 7) + weed(1080, 1204, 0.7, ['#3f8f8a', '#5fae9a', '#9cd4b0'], 2) + jelly(1420, 260, 0.9) + jelly(1530, 420, 0.6, '#b8c8f0');
    g += school([[180, 340, 1, 'b'], [300, 420, 0.95, 'y'], [170, 500, 0.85, 'p'], [330, 260, 0.8, 'g'], [1400, 580, 1, 'o'], [1450, 700, 0.9, 'y'], [1340, 780, 0.85, 'b']]) + tai(1260, 940, 1.2) + tai(260, 860, 0.9);
    g += kame(790, 860, 1.6, { swim: true, expr: 'happy', tap: true, rider: seat({ pose: 'cheer' }) });
    return g + bubbles([[1180, 420, 1.3], [1080, 260, 1], [480, 620, 1.2], [420, 240, 1], [980, 1040, 1.3], [640, 1100, 1], [1500, 900, 1.2]]);
  }, story: [['from', 'kame', { x: -900, y: -340, r: 12, ms: 4200 }], ...swim(), ['wave', 'taro', { deg: 10, ms: 420 }], ['wave', 'taro', { part: '.p-armL', deg: 10, ms: 420 }], ['from', 'fish,fish#1,fish#2,fish#3', { x: -500, ms: 5000, gap: 200 }], ['from', 'fish#4,fish#5,fish#6', { x: -1500, ms: 5600, gap: 200 }], ['circle', 'tai', { x: 70, y: 36, ms: 5200 }], ['from', 'tai#1', { x: -600, ms: 5200 }]] },

  { label: 'うみの そこに ひかる りゅうぐうじょう', text: 'うみの そこに、きらきら ひかる\nりゅうぐうじょうが みえて きました。\n「わあ、きれい！」', draw() { // 7
    let g = A.deep({ seed: 12, top: false, g: [[0, '#3f9cb8'], [0.4, '#2f7eaa'], [0.75, '#2f6a9c'], [1, '#28548a']] }) + soft(ell(1080, 700, 520, 460), '#fff0b4', 0.5, 60) + soft(ell(1080, 760, 330, 330), '#fff6cc', 0.5, 60) + A.seabed(970, { seed: 12, c: '#a4c0b8' }) + at(1080, 1010, 1.02, A.palace()) + S.rock(420, 1060, 130, 80, 9, '#64879a') + S.rock(80, 1180, 220, 150, 5, '#5a7c94') + S.rock(1570, 1180, 170, 130, 7, '#5a7c94') + coral(250, 1150, 1.25, '#ec7f72', 5) + coral(1480, 1130, 1.1, '#f2a45c', 8) + coral(640, 1040, 0.6, '#c48fd4', 11) + S.vignette('#12305a', 0.4);
    g += weed(60, 1200, 1.2, undefined, 4) + weed(1560, 1200, 1.2, undefined, 7) + weed(720, 1110, 0.55, undefined, 2) + jelly(1420, 330, 0.85) + jelly(1530, 480, 0.55, '#b8c8f0');
    g += school([[760, 560, 0.7, 'y'], [840, 500, 0.6, 'o'], [1380, 640, 0.75, 'p', 1], [1450, 720, 0.65, 'y', 1]]);
    g += kame(390, 640, 1.12, { swim: true, expr: 'happy', rider: seat({ arms: [12, -112], expr: 'open' }), tap: true });
    return g + sparkles([[1080, 180, 24], [860, 470, 18], [1310, 420, 20], [980, 640, 15], [1210, 700, 16], [1100, 420, 14]]) + bubbles([[700, 380, 1], [620, 800, 1.2], [180, 800, 1], [300, 260, 1.1], [1300, 900, 0.9]]);
  }, story: [['from', 'kame', { x: -640, y: -220, r: 8, ms: 4400 }], ...swim(), ['wave', 'taro', { deg: 9, ms: 500, at: 2600 }], ['circle', 'fish,fish#1', { x: 60, y: 24, ms: 6000, gap: 300 }], ['circle', 'fish#2,fish#3', { x: -60, y: 24, ms: 6600, gap: 300 }]] },

  { label: 'りゅうぐうじょうで おとひめさまが たろうを でむかえる', text: 'おとひめさまが にっこり でむかえて くれました。\n「かめを たすけて くれて ありがとう」', draw() { // 8
    let g = A.deep({ seed: 14, top: false, g: [[0, '#4fa8b8'], [0.4, '#5fb0bc'], [0.7, '#8fc4bc'], [1, '#a4ccc0']] }) + soft(ell(800, 560, 620, 480), '#fff2bc', 0.55, 60) + at(800, 860, 1.06, A.palace());
    g += A.seabed(850, { seed: 15, c: '#e0c4b8' }) + S.pathway([[720, 852], [640, 940], [480, 1060], [260, 1220]], [[880, 852], [960, 940], [1120, 1060], [1340, 1220]], { c: '#f0dcc4', pal: 'far' }) + coral(120, 1060, 1.25, '#ec7f72', 5) + coral(1500, 1060, 1.25, '#f2a45c', 8) + coral(300, 930, 0.7, '#c48fd4', 11) + S.vignette('#2a4a6a', 0.3);
    g += weed(50, 1200, 1.1, undefined, 4) + weed(1560, 1200, 1.1, undefined, 7) + tai(270, 560, 0.95) + tai(1340, 520, 0.95, { flip: true }) + school([[210, 380, 0.8, 'y'], [1400, 340, 0.8, 'b', 1], [1290, 250, 0.7, 'y', 1]]);
    g += kame(270, 1130, 0.72, { expr: 'happy', tap: true }) + taro(610, 1120, 1.2, { pose: 'hold', expr: 'happy', tap: true }) + hime(1050, 1130, 1.32, { arms: [52, -52], expr: 'gentle', tap: true });
    return g + sparkles([[830, 420, 18], [1280, 760, 20], [880, 700, 14], [800, 60, 18]]) + bubbles([[460, 420, 1], [1160, 420, 1], [120, 760, 1.2], [1480, 800, 1]]);
  }, story: [['from', 'hime', { y: 40, s: 0.94, o: 0, ms: 1600 }], ['bow', 'hime', { at: 2000, deg: 5 }], ['bow', 'taro', { at: 2600, deg: 7, n: 2 }], ['wave', 'hime', { at: 4400, deg: 8, ms: 700 }], ['wave', 'hime', { part: '.p-armL', at: 4400, deg: 8, ms: 700 }], ['nod', 'kame', { n: 4, at: 1200 }], ['circle', 'tai', { x: 90, y: 44, ms: 5200 }], ['circle', 'tai#1', { x: -90, y: 44, ms: 5200 }]] },

  { label: 'ごちそうを たべ たいや ひらめの おどりを みる たろう', text: 'ごちそうを たべたり、\nたいや ひらめの おどりを みたり。\nたのしくて じかんを わすれて しまいました。', draw() { // 9
    const view = sd => A.deep({ seed: sd, top: false }) + coral(560, 1190, 2.2, '#ec7f72', 5) + coral(1040, 1200, 1.8, '#f2a45c', 8);
    let g = L.room({ wall: ['#e0b46a', '#f3d9a0', '#eac888'], floor: ['#b0503f', '#cf6f58', '#b8584a'], wood: '#b8402f', posts: [118, 776, 1432], fy: 800 });
    // かべの せいがいは
    let w = ''; for (let j = 0; j < 4; j++) for (let i = 0; i < 9; i++) for (const r of [36, 24, 12]) w += LN(`M${560 + i * 56 + (j % 2) * 28 - r} ${760 - j * 30}a${r} ${r} 0 0 1 ${r * 2} 0`, '#4fa098', 4, op(0.5)); g += clip(box(530, 600, 540, 170), w);
    g += L.roundWindow(440, 420, 170, view(5), { wood: '#c98a34' }) + L.roundWindow(1160, 420, 170, view(9), { wood: '#c98a34' });
    // たれまく
    let cur = ''; for (let i = 0; i < 6; i++) { const x = -20 + i * 274; cur += solid(`M${x} 40H${x + 274}C${x + 266} 130 ${x + 200} 190 ${x + 137} 194C${x + 74} 190 ${x + 8} 130 ${x} 40Z`, i % 2 ? '#8a62b4' : '#9a70c4', { s: 16, in: [0.2, 0.36, 0.5, 0.64, 0.8].map(u => B.fold([[x + 274 * u, 40], [x + 137 + (u - 0.5) * 220, 110], [x + 137 + (u - 0.5) * 120, 190]], 9, '#4f3478')).join('') }) + P(taper([[x, 44], [x + 40, 150], [x + 137, 196], [x + 234, 150], [x + 274, 44]], 9, { a: 0.9, b: 0.9 }), '#e6b548'); } g += cur + L.gloom(800, 700, '#4a1c20', 0.4);
    g += tai(700, 520, 1.5, { tap: true }) + hirame(960, 700, 1.25, { tap: true, flip: true }) + school([[640, 740, 0.8, 'p'], [980, 470, 0.8, 'y', 1], [560, 610, 0.7, 'b']]);
    // ごぜん
    const dish = (x, y, s, i) => at(x, y, s, solid(ell(0, 0, 54, 15), '#f6f0e4', { s: 6, in: LN(ell(0, -1, 40, 9), '#5f86b8', 3) }) + i);
    g += taro(300, 1120, 1.3, { sit: true, legs: '', expr: 'happy', pose: 'open', arms: [34, -60], tap: true }) + hime(1330, 1140, 1.24, { sit: true, trail: false, pose: 'hold', expr: 'gentle', tap: true });
    g += e('gozen', 640, 1130, 1.1, {}, B.ground(190, 20) + solid('M-180 -96L180 -96L172 -70L-172 -70Z', '#b8342f', { s: 8, hi: '#f0907c' }) + solid('M-160 -72L160 -72L150 0L-150 0Z', '#8f2828', { s: 10, in: P(box(-160, -20, 320, 8), '#e6b548') }) + dish(-100, -106, 1, solid('M-34 -6C-24 -30 24 -30 34 -6Z', '#fbf7ec', { s: 6 })) + dish(0, -108, 1.1, solid('M-40 -6C-24 -26 16 -26 30 -10L44 -20L42 2L28 -4C16 4 -24 4 -40 -6Z', '#e8685c', { s: 6 }) + P(ell(-24, -10, 3), F.INK)) + dish(108, -106, 1, [[-16, -10, '#86b456'], [6, -12, '#f2cf58'], [22, -8, '#ee8fa4'], [-2, -20, '#f0a04a']].map(q => solid(ell(q[0], q[1], 14, 11), q[2], { s: 5 })).join('')));
    return g + bubbles([[880, 380, 1], [600, 320, 0.8], [1060, 620, 1]]) + sparkles([[830, 420, 16], [600, 480, 14], [1080, 760, 15]]);
  }, story: [['circle', 'tai', { x: 130, y: 60, ms: 4200 }], ['rock', 'tai', { r: 10, ms: 520 }], ['circle', 'hirame', { x: -130, y: 50, ms: 4200 }], ['rock', 'hirame', { r: 12, ms: 520 }], ['circle', 'fish,fish#1,fish#2', { x: 60, y: 40, ms: 3600, gap: 300 }], ['wave', 'taro', { deg: 10, ms: 400 }], ['wave', 'taro', { part: '.p-armL', deg: 8, ms: 400 }], ['nod', 'taro', { n: 0, deg: 5, ms: 1000 }], ['nod', 'hime', { n: 0, deg: -4, ms: 1300 }]] },

  { label: 'おとひめさまが たろうに たまてばこを わたす', text: 'やがて たろうは むらが こいしく なりました。\n「おみやげに たまてばこを どうぞ。\nでも、けっして あけては いけませんよ」', draw() { // 10
    let g = A.deep({ seed: 18, top: false, g: [[0, '#6a7fc0'], [0.4, '#8a94cc'], [0.7, '#b4aed4'], [1, '#c8b4d0']], c: ['#c4c0e8', '#8a90cc', '#6a78b8', '#e4d0e4'] }) + soft(ell(800, 560, 520, 440), '#ffe8c4', 0.45, 60) + B.at(800, 850, 1.0, L.tone(A.palace(), '#c8a8d0', 0.4, L.LAMP)) + A.seabed(840, { seed: 19, c: '#c8b0c4' }) + coral(130, 1040, 1.2, '#d87a9a', 5) + coral(1480, 1040, 1.2, '#b48ad0', 8) + S.vignette('#3a2a5a', 0.32);
    g += weed(50, 1200, 1.1, ['#3f6f8a', '#5f8fa0', '#94b8bc'], 4) + weed(1560, 1200, 1.1, ['#3f6f8a', '#5f8fa0', '#94b8bc'], 7) + school([[260, 420, 0.8, 'b'], [360, 500, 0.7, 'p'], [1310, 420, 0.8, 'y', 1]]);
    g += kame(1312, 1150, 0.76, { expr: 'smile', tap: true }) + taro(480, 1120, 1.3, { arms: [12, -58], expr: 'smile', tap: true }) + hime(1010, 1130, 1.36, { arms: [66, -12], expr: 'gentle', tap: true }) + A.hako(730, 990, 1.05, { shadow: false, tap: true });
    return g + sparkles([[660, 860, 16], [800, 850, 18], [730, 1040, 12]]) + bubbles([[240, 760, 1.1], [1240, 640, 1], [560, 420, 1]]);
  }, story: [['from', 'hako', { x: 110, y: -10, ms: 3000, at: 900 }], ['wave', 'hime', { part: '.p-armL', deg: 5, ms: 900 }], ['wave', 'taro', { deg: 5, ms: 900 }], ['nod', 'hime', { at: 4200, n: 3, deg: -6 }], ['bow', 'taro', { at: 4300, deg: 7 }], ['rock', 'hako', { y: 5, ms: 900 }], ['nod', 'kame', { n: 3, at: 2000 }]] },

  { label: 'はまに もどると むらの ようすが かわっていて ふしぎそうな たろう', text: 'かめに おくって もらって はまに もどると…\nむらの ようすが すっかり かわって いました。\n「あれれ？ しってる ひとが いないよ」', draw() { // 11
    const big = (x, y, s, sd) => at(x, y, s, T.houseArt({ seed: sd }).replace(/#8c6c3e/g, '#4f5a6c').replace(/#b08b4e/g, '#6a7688').replace(/#cfab66/g, '#8c98a8').replace(/#e8cd8c/g, '#b4bcc4'));
    let g = L.sky('eve', { sun: [1180, 440, 58], seed: 13 }) + isle([[840, 600], [980, 556], [1100, 530], [1290, 596]], 612, '#a890a8', { mist: '#fbd9a8' }) + sea(600, 860, 'dusk', 9) + sand([[-60, 820], [300, 800], [760, 820], [1200, 806], [1660, 790]], { seed: 12, c: '#e6c094' }) + pine(430, 900, 1.35, 5, s => L.tone(s, '#d8a890', 0.3)) + big(170, 900, 0.74, 4) + big(640, 850, 0.46, 6) + big(860, 830, 0.34, 9) + pine(60, 1010, 1.6, 8, s => L.tone(s, '#d8a890', 0.3)) + S.vignette('#4a2a3a', 0.3);
    g += cloud(420, 150, 1, { seed: 5, tint: ['#ffe9cc', '#f6c4a8', '#b08aa8'] }) + cloud(1060, 190, 0.8, { seed: 8, tint: ['#ffe9cc', '#f6c4a8', '#b08aa8'] }) + S.glints(8, 860, 1560, 650, 780, 3) + kame(1400, 800, 0.42, { sea: true, expr: 'smile' }) + A.seaLine(1400, 798, 130, { c: '#a4809c' });
    g += F.person('mura', 1000, 900, 0.46, { build: 'lady', robe: '#7a8a5c', hair: 'tied', apron: '#efe4d0', expr: 'smile' }) + F.person('mura', 1110, 910, 0.46, { build: 'man', robe: '#8a5c4c', hair: 'chonmage', legs: 'short', expr: 'smile' });
    return g + taro(780, 1140, 1.42, { pose: 'hold', arms: [-34, 34], expr: 'surprised', propUnder: true, frontProp: at(0, -96, 1.0, A.hako(0, 0, 1, { shadow: false })), tap: true }) + reeds(70, 1540);
  }, story: [['nod', 'taro', { deg: 12, ms: 1700, n: 0 }], ['from', 'taro', { x: 520, ms: 3000 }], ['rock', 'taro', { y: 8, ms: 340, n: 9 }], ['hop', 'taro', { at: 3600, h: 26 }], ['to', 'kame,wake', { x: 130, ms: 14000 }], ['nod', 'mura,mura#1', { n: 0, ms: 1500, deg: 6, gap: 400 }]] },

  { label: 'たまてばこを あけると きらきら ひかる しろい けむりが でてくる', text: 'たろうが そっと はこを あけると、\nしろい けむりが もくもく もくもく。\nけむりは きらきら ひかって、\nそらへ きえて いきました。', draw() { // 12
    let g = L.sky('dusk', { seed: 15 }) + isle([[-60, 600], [120, 552], [260, 530], [430, 596]], 612, '#8a78a4', { mist: '#f0b8a4' }) + sea(600, 860, 'dusk', 12) + sand([[-60, 830], [300, 806], [760, 830], [1200, 812], [1660, 796]], { seed: 16, c: '#d8a898' }) + pine(1520, 960, 1.4, 5, s => L.dusk(s)) + S.vignette('#3a2244', 0.36) + soft(ell(950, 640, 460, 520), '#fff0dc', 0.4, 60);
    g += e('kemuri', 960, 1000, 1, { paint: 'wash' }, `<g transform="translate(30 -640)">${A.puff(4, 330, 170)}</g>` + `<g transform="translate(-40 -400)">${A.puff(7, 190, 130)}</g>` + `<g transform="translate(20 -210)">${A.puff(9, 110, 110)}</g>` + `<g transform="translate(-10 -90)">${A.puff(12, 62, 80)}</g>`);
    // けむりの なかの おもいで
    g += `<g class="e e-omoide" transform="translate(990 370)"><g class="in" data-paint="raw"><g opacity="0.62">${soft(ell(0, 0, 210, 100), '#fff6d8', 0.8, 34)}</g></g></g>`;
    g += kame(900, 400, 0.44, { swim: true, expr: 'happy' }) + tai(1100, 330, 0.62) + tai(1090, 440, 0.5, { flip: true });
    g += A.hako(980, 1080, 1.5, { open: true, tap: true }) + taro(500, 1110, 1.44, { sit: true, legs: '', arms: [46, -66], expr: 'surprised', look: 3, tap: true });
    return g + sparkles([[720, 420, 24], [1240, 380, 26], [850, 660, 18], [1080, 700, 20], [960, 200, 22], [1300, 560, 16], [700, 620, 14]]) + reeds(60, 1500);
  }, story: [['from', 'kemuri', { y: 120, s: 0.1, o: 0, ms: 3200, at: 700 }], ['rock', 'kemuri', { x: 10, y: 8, r: 1, ms: 2600 }], ['fade', 'kame,tai,tai#1,omoide', { at: 3000, ms: 1800 }], ['circle', 'kame', { x: 50, y: 20, ms: 6000 }], ['circle', 'tai', { x: 60, y: 24, ms: 5000 }], ['circle', 'tai#1', { x: -60, y: 24, ms: 5400 }], ['hop', 'taro', { at: 1000, h: 30 }], ['wave', 'taro', { deg: 10, at: 1600, ms: 700 }], ['wave', 'taro', { part: '.p-armL', deg: 10, at: 1600, ms: 700 }], ['shake', 'hako', { deg: 2, n: 8 }]] },

  { label: 'つきよの うみべで かめと たろうが なかよく ならぶ', text: 'おつきさまの でた うみに、あの かめが きました。\n「たろうさん、また あおうね」\n「うん、ずっと ともだちだよ」\nおしまい。', draw() { // 13
    const shore = [[-60, 900], [400, 876], [800, 930], [1140, 1040], [1660, 1200]];
    let g = L.sky('night', { seed: 17, stars: 110, moon: [1080, 250, 112] }) + soft(box(0, 470, 1600, 150), '#c490b4', 0.4, 34) + isle([[-60, 600], [160, 556], [330, 520], [520, 596]], 612, '#4a5690', { mist: '#8a86b8' }) + sea(600, 1230, 'night', 14);
    const R = rng(4); for (let i = 0; i < 110; i++) { const v = R(), y = 612 + v * 430, w = 30 + v * 120; g += P(taper([[1080 + R.pm(40 + v * 130) - w, y], [1080, y + R.pm(4)], [1080 + R.pm(40 + v * 130) + w, y]], 3 + v * 7), '#ffeeb8', op(R.in(0.3, 0.75))); }
    g += sand(shore, { seed: 18, c: '#8a80a4' }) + pine(110, 1010, 1.6, 5, s => L.night(s, 0.7)) + S.vignette('#0c1434', 0.42);
    g += S.glints(9, 700, 1540, 660, 900, 8) + L.twinkles([[300, 140], [620, 90, 16], [1420, 180], [1500, 420, 12], [760, 330, 12]]);
    g += kame(1200, 1000, 1.14, { sea: true, expr: 'happy', flip: true, tap: true }) + A.seaLine(1200, 996, 340, { c: '#4a5f9c' });
    return g + taro(480, 1140, 1.46, { sit: true, legs: '', front: false, arms: [30, -140], expr: 'happy', tap: true });
  }, story: [['from', 'kame,wake', { x: 460, ms: 4200 }], ['rock', 'kame', { y: 8, r: 1.6, ms: 1300 }], ['wave', 'taro', { ms: 460 }], ['nod', 'kame', { at: 4200, n: 0, ms: 2000 }], ['nod', 'taro', { at: 4800, n: 3, deg: 6 }]] },
] };

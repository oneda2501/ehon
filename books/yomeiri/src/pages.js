// ねずみの嫁入り — 13ページの 場面・文章・うごき
'use strict';
const B = require('../../../tools/paint/base'), L = require('../../../tools/paint/land'), F = require('../../../tools/paint/folk'), C = require('../../../tools/paint/cast'), W = require('../../../tools/paint/town'), A = require('./art');
const { P, LN, ell, box, taper, soft, op, bl, at, pv, rg, lg, solid, ground, clip, S, T, e, rng } = B;
const { tou, kaa, chuko, chusuke, yome, muko, aka, mura } = A, { land, clouds, corners, tree, both, held } = C, { sparkles } = T;
const lamps = l => l.map(q => L.chochin(q[0], q[1], q[2] || 1.1)).join('');
const PK = '#f2a9b8', YL = '#f6d678', LV = '#c6b0de', WH = '#fff6f0';
// ねずみの 目の たかさの 野原（てまえの 草花が おおきい）
const nohara = (time, seed, o = {}) => land(time, seed, { k: 3600, flowers: 120, ...o });
const kusa = (l, pal) => l.map(q => T.grass(q[0], q[1], q[2], { seed: q[3] || 4, pal: pal || C.GP.spring })).join('');
// くらの なか（こめだわら）
const kura = (seed, o = {}) => L.room({ wall: ['#7a5a48', '#c49a74', '#a87c5a'], floor: ['#5f4332', '#97704c', '#785440'], wood: '#543c30', seed, ...o }) + [[190, 770, 1.1], [420, 776, 1.1], [305, 672, 1.1]].map(q => L.tawara(...q)).join('');

module.exports = { title: 'ねずみの よめいり', grain: 0.16, pages: [
  { label: 'さくらの したの ねずみの はなよめと はなむこ', text: 'ねずみの よめいり', draw() { // 1
    let g = nohara('spring', 3, { ridge: 'twin', sun: [800, 190, 58] }) + tree(120, 930, 2.2, 5, 'sakura') + tree(1490, 930, 2.3, 8, 'sakura') + tree(620, 770, 0.6, 9, 'sakura') + tree(1000, 770, 0.6, 5, 'sakura') + S.vignette('#5a3a4a', 0.26);
    g += clouds('spring', [[540, 150, 0.75, 4], [1070, 160, 0.75, 9]]) + soft(ell(800, 860, 560, 380), '#fff6d8', 0.4, 60);
    g += muko(560, 1130, 2.5, { arms: [20, -62], expr: 'happy', tap: true }) + yome(1030, 1130, 2.5, { arms: [48, 30], front: true, expr: 'shy', tap: true });
    return g + kusa([[60, 1210, 1.6], [1550, 1210, 1.6, 7]]) + A.bigflower(170, 1212, 1.8, PK) + A.bigflower(1430, 1212, 1.8, YL) + A.bigflower(250, 1216, 1.3, WH) + A.bigflower(1350, 1216, 1.3, LV) + T.petals(4, 24, 60, 80, 1480, 900) + sparkles([[800, 520, 26], [330, 640, 20], [1280, 620, 22], [800, 800, 18]]);
  }, story: [['from', 'muko', { x: -200, ms: 1400 }], ['from', 'yome', { x: 200, ms: 1400 }], ['bow', 'yome', { at: 1600, n: 2, deg: -5 }], ['hop', 'muko', { at: 1600, n: 0, h: 22, ms: 760 }], ['nod', 'muko', { n: 0, deg: 5, ms: 1500 }]] },

  { label: 'くらに すむ ねずみの かぞく', text: 'むかしむかし、おおきな くらに\nねずみの かぞくが すんでいました。\nひとりむすめの ちゅうこは、\nやさしくて かわいい むすめです。', draw() { // 2
    let g = kura(6, { glow: [860, 760, 480] }) + L.windowBox(980, 200, 330, 280, land('spring', 5, { sun: [500, 200, 60] }) + tree(1050, 900, 1.8, 5, 'sakura'), { wood: '#543c30', bars: 3 }) + S.beams([[1040, 700, 170, 380, 1050]]) + C.goza(420, 1010, 780, 150, '#d8605c', '#f3dcae') + L.gloom(800, 820, '#2a1810', 0.42);
    g += tou(400, 1130, 2.1, { arms: [20, -64], expr: 'happy', look: 2, tap: true }) + kaa(1230, 1130, 2.0, { pose: 'hold', expr: 'happy', tap: true });
    g += chuko(820, 1150, 2.3, { arms: [66, -66], expr: 'happy', tap: true });
    return g + `<g>${[[640, 1170], [980, 1176], [1040, 1160]].map(q => C.ochawan(q[0], q[1], 1.2)).slice(0, 1).join('')}</g>` + sparkles([[660, 720, 22], [980, 720, 22], [820, 560, 20]]);
  }, story: [['hop', 'chuko', { n: 0, h: 26, ms: 760 }], ['rock', 'chuko', { r: 4, ms: 760 }], ...both('chuko', { deg: 9, ms: 380 }), ['nod', 'tou', { n: 0, deg: 6, ms: 1400 }], ['nod', 'kaa', { n: 0, deg: -6, ms: 1600 }]] },

  { label: 'せかいいちの おむこさんを そうだんする ふたり', text: 'おとうさんと おかあさんは いいました。\n「ちゅうこには、せかいで いちばん つよい\nおむこさんを みつけよう」\n「それなら おひさまですよ！」', draw() { // 3
    let g = nohara('morning', 9, { ridge: 'soft', sun: [1230, 300, 74] }) + tree(1430, 800, 0.9, 5) + at(400, 860, 1.05, T.houseArt()) + S.vignette();
    g += clouds('morning', [[620, 160, 0.9, 4], [1000, 130, 0.55, 9]]);
    g += tou(560, 1140, 2.3, { arms: [20, -128], expr: 'open', look: 4, tap: true }) + kaa(1010, 1140, 2.2, { arms: [40, -138], expr: 'happy', tap: true });
    return g + A.kinoko(1330, 1160, 1.3) + A.clover(180, 1210, 1.5) + kusa([[60, 1210, 1.6], [1550, 1210, 1.6, 7]], C.GP.morning) + A.bigflower(1450, 1212, 1.9, PK) + A.bigflower(300, 1214, 1.7, YL) + sparkles([[1080, 420, 24], [1390, 420, 22]]);
  }, story: [['wave', 'tou', { deg: 6, ms: 600 }], ['wave', 'kaa', { deg: 7, ms: 520 }], ['nod', 'tou', { n: 0, deg: -7, ms: 1300 }], ['hop', 'kaa', { at: 1500, n: 3, h: 34 }], ['hop', 'tou', { at: 1900, n: 3, h: 28 }]] },

  { label: 'おひさまに おねがいする', text: '「おひさま、せかいいち つよい あなたに、\nむすめを もらって ほしいのです」\n「わたしより、くもさんの ほうが つよいよ。\nくもさんが くると、かくれてしまうから」', draw() { // 4
    let g = L.sky('day', { seed: 12 }) + soft(ell(1000, 380, 700, 520), '#fff3b0', 0.55, 60) + S.range(C.RIDGE.low, 760, '#9ab0cc', { seed: 5 }) + S.woods(752, { seed: 4 }) + S.meadow([[-60, 764], [400, 750], [900, 768], [1660, 756]], { pal: 'far', k: 900, seed: 4 }) + S.meadow([[-60, 960], [300, 900], [640, 860], [960, 900], [1300, 980], [1660, 1020]], { seed: 9, k: 3000, pal: 'fresh' }) + S.specks(110, 0, 1600, 960, 1190, 8) + S.vignette();
    g += clouds('day', [[260, 180, 0.8, 4], [1450, 640, 0.7, 9]]) + A.ohi(1060, 380, 1.24, { expr: 'happy', tap: true });
    g += tou(420, 1080, 1.7, { arms: [30, -128], expr: 'open', look: 4, tap: true }) + kaa(720, 1070, 1.64, { pose: 'pray', expr: 'happy', tap: true });
    return g + kusa([[60, 1210, 1.8], [1550, 1210, 1.8, 7]]) + A.bigflower(180, 1212, 2.0, PK) + A.bigflower(1400, 1212, 2.0, YL) + A.clover(1250, 1212, 1.5) + sparkles([[700, 300, 24], [1420, 280, 24], [760, 600, 20]]);
  }, story: [['rock', 'ohi', { r: 3, y: 8, ms: 1700 }], ['wave', 'tou', { deg: 8, ms: 520 }], ['bow', 'kaa', { at: 900, n: 0, deg: 6, ms: 2600 }], ['bow', 'tou', { at: 1400, n: 2, deg: 7 }]] },

  { label: 'くもさんに おねがいする', text: '「くもさん、くもさん。\nせかいいち つよい おむこさんは あなたですね」\n「いやいや、かぜさんの ほうが つよいよ。\nぴゅうっと ふかれたら、とばされてしまうから」', draw() { // 5
    let g = L.sky('day', { seed: 15 }) + S.range(C.RIDGE.right, 760, '#8fa4c4', { seed: 7 }) + S.woods(752, { seed: 6 }) + S.meadow([[-60, 764], [400, 750], [900, 768], [1660, 756]], { pal: 'far', k: 900, seed: 6 }) + S.meadow([[-60, 1000], [300, 960], [700, 900], [1100, 860], [1400, 900], [1660, 960]], { seed: 12, k: 3000 }) + S.specks(110, 0, 1600, 980, 1190, 9) + P(box(0, 0, 1600, 1200), '#6a80a8', op(0.1)) + S.vignette();
    g += `<g class="x-glow" style="transform-origin:900px 170px">${soft(ell(900, 170, 260), '#fff3b0', 0.7, 34)}</g>` + A.kumo(660, 400, 1.6, { expr: 'smile', tap: true });
    g += clouds('day', [[1370, 230, 0.9, 5]]);
    g += tou(1020, 1080, 1.7, { arms: [130, -30], expr: 'open', look: -4, tap: true }) + kaa(1320, 1080, 1.64, { arms: [128, -20], expr: 'happy', tap: true });
    return g + kusa([[60, 1210, 1.8], [1550, 1210, 1.8, 7]], C.GP.day) + A.bigflower(200, 1212, 2.0, LV) + A.bigflower(1440, 1212, 1.9, PK) + A.kinoko(380, 1170, 1.4, '#e0954c') + sparkles([[330, 230, 20], [1010, 280, 20]]);
  }, story: [['from', 'kumosan', { x: -560, ms: 2600 }], ['rock', 'kumosan', { x: 14, y: 8, ms: 1900 }], ['wave', 'tou', { part: '.p-armL', deg: 8, ms: 520 }], ['wave', 'kaa', { part: '.p-armL', deg: 8, ms: 560 }], ['bow', 'tou', { at: 2600, n: 2, deg: -7 }]] },

  { label: 'かぜさんに おねがいする', text: 'ぴゅうう、ぴゅうう！\n「かぜさん、せかいいち つよい あなたに……」\n「いやいや、かべさんの ほうが つよいぞ。\nいくら ふいても、びくとも しないんだから」', draw() { // 6
    let g = L.sky('day', { seed: 18 }) + S.range(C.RIDGE.left, 760, '#8fa8c0', { seed: 9 }) + S.woods(752, { seed: 8 }) + S.meadow([[-60, 764], [400, 750], [900, 768], [1660, 756]], { pal: 'far', k: 900, seed: 8 }) + S.meadow([[-60, 940], [300, 900], [700, 920], [1100, 960], [1660, 1000]], { seed: 15, k: 3000, pal: 'fresh' }) + S.specks(110, 0, 1600, 980, 1190, 11) + tree(160, 900, 1.3, 5) + S.vignette();
    g += A.kaze(1130, 400, 1.36, { tap: true }) + A.fuku(860, 430, 1.4) + A.fuku(700, 640, 1.0);
    g += clouds('day', [[330, 170, 0.8, 4]]);
    g += e('tobu', 560, 1090, 1, {}, `<g transform="rotate(-8)">${tou(-140, 0, 1.66, { arms: [70, -120], expr: 'surprised', look: 3, tap: true })}${kaa(150, 20, 1.6, { arms: [110, -110], expr: 'surprised', look: 3, tap: true })}</g>`);
    return g + kusa([[60, 1210, 1.8], [1200, 1212, 1.5, 5], [1550, 1210, 1.8, 7]]) + A.bigflower(1330, 1212, 2.0, PK) + A.bigflower(1440, 1214, 1.6, YL) + C.leafFall(5, 10, 60, 420, 760, 560, ['#7ab85a', '#a8cc6c', '#f2a9b8']);
  }, story: [['rock', 'kaze', { x: 16, y: 12, r: 4, ms: 900 }], ['path', 'fuku', { n: 0, ms: 1100, pts: [[0, 160, 0, 0, 0.7, 0], [0.3, 40, 0, 0, 1, 1], [1, -260, 10, 0, 1.1, 0]] }], ['path', 'fuku#1', { n: 0, ms: 1300, at: 300, pts: [[0, 160, 0, 0, 0.7, 0], [0.3, 40, 0, 0, 1, 1], [1, -260, 10, 0, 1.1, 0]] }], ['rock', 'tobu', { x: 14, r: 3, ms: 420 }], ...both('tou', { deg: 12, ms: 240 }), ...both('kaa', { deg: 12, ms: 260 })] },

  { label: 'かべさんに おねがいする', text: '「どっしり つよい かべさん。\nせかいいち つよい おむこさんは、あなたですね？」\n「いやいや、ぼくより つよい ひとが いますよ」', draw() { // 7
    let g = nohara('day', 21, { ridge: 'soft', sun: [260, 180, 54] }) + tree(1500, 850, 1.3, 6) + S.vignette();
    g += clouds('day', [[480, 170, 0.7, 4], [1430, 180, 0.7, 9]]) + A.kabe(1010, 1010, 1.24, { expr: 'smile', look: -4, tap: true });
    g += tou(290, 1140, 1.9, { arms: [40, -124], expr: 'open', look: 4, tap: true }) + kaa(590, 1160, 1.84, { pose: 'pray', expr: 'happy', tap: true });
    return g + kusa([[60, 1210, 1.6], [1550, 1210, 1.8, 7], [1020, 1214, 1.2, 5]], C.GP.day) + A.bigflower(1430, 1212, 2.0, PK) + A.bigflower(1310, 1214, 1.6, YL) + A.clover(1180, 1214, 1.3) + sparkles([[720, 460, 20]]);
  }, story: [['wave', 'tou', { deg: 8, ms: 520 }], ['bow', 'kaa', { at: 900, n: 0, deg: 6, ms: 2600 }], ['nod', 'kabesan', { n: 0, deg: 1.6, ms: 1700 }], ['bow', 'tou', { at: 1600, n: 2, deg: 7 }]] },

  { label: 'かべの あなから かおを だす ちゅうすけ', text: '「それは、ねずみさんです。\nカリカリ かじられると、\nぼくにも あなが あいてしまうんだもの」\nあなから、となりの ちゅうすけが ひょっこり。', draw() { // 8
    const R = rng(8), hole = B.blob(1010, 880, 300, 262, R, 0.07, 14);
    let g = P(box(0, 0, 1600, 1200), '#f3ead6') + W.plaster(-20, -20, 1640, 860, '#f8f0de', 9) + [...Array(9)].map((_, i) => soft(taper([[R() * 1600, R() * 700], [R() * 1600, R() * 700]].concat([[R() * 1600, R() * 700]]), 26), '#e0d2b4', 0.3, 20)).join('');
    g += clip(box(-20, 760, 1640, 460), P(box(-20, 760, 1640, 460), lg([[0, '#6a7084'], [1, '#4a5064']])) + Array.from({ length: 18 }, (_, i) => LN(`M${-500 + i * 170} 760l460 460M${-500 + i * 170} 1220l460 -460`, '#f0e8d8', 26)).join('')) + solid(box(-20, 744, 1640, 24), '#e8dcc4', { s: 8 });
    g += A.kabe ? '' : '';
    g += `<g transform="translate(560 380) scale(2.1)">${B.face({ expr: 'sorry', ex: 62, ey: 0, rx: 17, ry: 23, my: 48, mw: 30, cx: 104, cy: 40, cr: 28, by: -42, bw: 20, bh: 10, bc: '#6a5a54', cheek: '#f0a094', co: 0.7, look: 4 })}</g>`;
    g += solid(hole, '#4a3830', { s: 44, lo: '#1c1210', hi: '#a88c78', in: soft(ell(1010, 960, 170, 120), '#c88a4c', 0.5, 34) }) + LN(hole, '#fffaf0', 15, op(0.75) + bl(3)) + S.vignette('#4a3a2a', 0.34) + P(box(-20, 1130, 1640, 90), lg([[0, '#8fb060'], [1, '#5f8a44']])) + kusaS();
    g += `<g>${Array.from({ length: 16 }, (_, i) => { const a = 760 + (i * 67) % 520, b = 1130 + (i * 29) % 40; return solid(B.blob(a, b, 13 + i % 3 * 6, 10 + i % 3 * 3, R, 0.25, 7), '#f3e8d4', { s: 5 }); }).join('')}</g>`;
    g += chusuke(1010, 1112, 1.9, { arms: [40, -140], expr: 'happy', shadow: false, tap: true });
    g += tou(300, 1170, 1.9, { arms: [40, -92], expr: 'surprised', look: 4, tap: true });
    return g + kaa(1430, 1175, 1.84, { arms: [92, -40], expr: 'surprised', look: -4, tap: true }) + C.pikkuri(300, 660, 1.2, '#f0b04c') + C.pikkuri(1430, 680, 1.2, '#f0b04c') + sparkles([[790, 660, 24], [1240, 640, 24]]);
    function kusaS() { return Array.from({ length: 220 }, (_, i) => { const r = rng(i + 7), x = r() * 1600, h = r.in(20, 66); return P(taper([[x, 1140], [x + r.pm(6), 1140 - h * 0.6], [x + r.pm(h * 0.6), 1140 - h]], 9, { a: 0.8, b: 0 }), r.pick(C.GP.spring)); }).join(''); }
  }, story: [['from', 'chusuke', { y: 240, s: 0.6, o: 0, ms: 900, at: 700 }], ['hop', 'chusuke', { at: 1700, n: 0, h: 20, ms: 700 }], ['wave', 'chusuke', { deg: 14, ms: 340 }], ['hop', 'tou', { at: 1300, n: 2, h: 40 }], ['hop', 'kaa', { at: 1450, n: 2, h: 40 }]] },

  { label: 'ねずみが いちばん つよいと きづく', text: 'おとうさんと おかあさんは びっくり。\n「せかいいち つよいのは、ねずみだったのか！」\nちゅうすけは はたらきもので、\nとっても やさしい わかものです。', draw() { // 9
    let g = nohara('day', 27, { ridge: 'twin', sun: [800, 180, 58] }) + tree(130, 860, 1.5, 11) + tree(1480, 860, 1.6, 6) + S.vignette();
    g += L.rays(800, 700, 760, 18, '#fff3b0', 60) + clouds('day', [[440, 170, 0.8, 4], [1160, 180, 0.8, 9]]);
    g += chusuke(800, 1140, 2.5, { arms: [40, -40], expr: 'smile', heldR: held(-40, `<g transform="translate(0 0) scale(0.8)">${L.tawara(20, 50, 0.7)}</g>`, 0, 0, -10), tap: true });
    g += tou(370, 1150, 2.1, { pose: 'cheer', expr: 'happy', tap: true }) + kaa(1250, 1150, 2.0, { pose: 'cheer', expr: 'happy', tap: true });
    return g + kusa([[60, 1210, 1.8], [1550, 1210, 1.8, 7]], C.GP.day) + A.bigflower(600, 1214, 1.7, YL) + A.bigflower(1030, 1214, 1.7, PK) + sparkles([[600, 560, 26], [1010, 560, 26], [800, 460, 22], [530, 760, 18], [1080, 780, 18]]);
  }, story: [['hop', 'tou', { n: 0, h: 46, ms: 620 }], ['hop', 'kaa', { n: 0, h: 46, ms: 620, at: 200 }], ...both('tou', { deg: 13, ms: 310 }), ...both('kaa', { deg: 13, ms: 310 }), ['nod', 'chusuke', { n: 0, deg: 5, ms: 1400 }], ['bow', 'chusuke', { at: 1500, n: 2, deg: 7 }]] },

  { label: 'はなばたけの ちゅうこと ちゅうすけ', text: 'ちゅうこと ちゅうすけは、\nちいさい ころからの なかよし。\n「ぼくの およめさんに なって くれますか？」\n「はい！」', draw() { // 10
    let g = nohara('spring', 30, { ridge: 'soft', sun: [330, 190, 56], flowers: 260 }) + tree(1430, 830, 1.5, 5, 'sakura') + tree(230, 790, 0.9, 7, 'sakura') + S.vignette('#5a3a4a', 0.24);
    g += clouds('spring', [[700, 160, 0.95, 4], [1090, 230, 0.6, 9]]) + soft(ell(800, 880, 480, 320), '#fff0e4', 0.45, 60);
    const bq = `<g>${[-16, 0, 16].map((v, i) => P(taper([[v * 0.3, 30], [v * 0.8, -20], [v * 1.6, -60]], 6, { a: 0.8, b: 0.8 }), '#5a9148') + T.flowerHead(v * 1.7, -66 - (i === 1 ? 20 : 0), 14, [PK, WH, YL][i])).join('')}</g>`;
    g += chusuke(560, 1140, 2.4, { arms: [20, -84], expr: 'happy', heldR: held(-84, `<g transform="scale(0.72)">${bq}</g>`, 6), tap: true }) + chuko(1040, 1140, 2.4, { pose: 'pray', expr: 'shy', tap: true });
    // はーと
    g += [[800, 640, 1.5], [890, 540, 0.9], [720, 520, 0.8]].map(q => `<g transform="translate(${q[0]} ${q[1]}) scale(${q[2]})"><g class="x-float">${solid('M0 34C-46 2 -46 -36 -18 -38C-6 -38 0 -28 0 -22C0 -28 6 -38 18 -38C46 -36 46 2 0 34Z', '#f0808c', { s: 11, hi: '#ffd8d8' })}</g></g>`).join('');
    return g + kusa([[60, 1210, 1.8], [1550, 1210, 1.8, 7]]) + A.bigflower(190, 1212, 2.1, PK) + A.bigflower(320, 1216, 1.5, WH) + A.bigflower(1400, 1212, 2.1, LV) + A.bigflower(1280, 1216, 1.5, YL) + T.petals(8, 14, 80, 100, 1440, 800) + C.butterfly(1240, 620, '#f6d678') + C.butterfly(400, 640, '#ffffff') + sparkles([[640, 800, 18], [960, 780, 18]]);
  }, story: [['bow', 'chusuke', { at: 500, n: 1, deg: 8 }], ['wave', 'chusuke', { deg: 5, ms: 700 }], ['nod', 'chuko', { at: 2600, n: 3, deg: -8 }], ['hop', 'chuko', { at: 3600, n: 0, h: 24, ms: 760 }], ['hop', 'chusuke', { at: 3400, n: 0, h: 30, ms: 700 }]] },

  { label: 'ちょうちんを もった よめいり ぎょうれつ', text: 'さあ、よめいりの ひが きました。\nちょうちんを ともして、\nしゃん、しゃん、しゃん。\nきれいな はなよめさんの ぎょうれつです。', draw() { // 11
    let g = land('dusk', 33, { ridge: 'twin', moon: [1220, 210, 80], stars: 70, k: 2600 }) + tree(140, 860, 1.4, 5, 'sakuraEve') + tree(1500, 850, 1.4, 8, 'sakuraEve') + tree(860, 780, 0.6, 9, 'sakuraEve') + C.yokomichi(960, 1160, { pal: 'dusk', c: '#a89488' }) + soft(ell(800, 1060, 800, 130), '#ffcf80', 0.32, 34) + S.vignette('#1c1838', 0.42);
    g += clouds('dusk', [[520, 190, 0.8, 4]]);
    const t = [20, -152], l = held(-152, A.sao(), 4);
    g += e('retsu', 0, 0, 1, {}, mura(0, 130, 1110, 1.46, { arms: t, heldR: l, tap: true }) + tou(400, 1130, 1.6, { arms: t, heldR: l, expr: 'happy', tap: true }) + muko(700, 1140, 1.84, { arms: [20, -40], expr: 'happy', tap: true }) + yome(970, 1140, 1.84, { arms: [-34, 34], front: true, tap: true }) + kaa(1230, 1130, 1.56, { arms: t, heldR: l, expr: 'happy', tap: true }) + mura(1, 1460, 1110, 1.46, { arms: t, heldR: l, tap: true }));
    return g + kusa([[60, 1214, 1.5], [1550, 1214, 1.5, 7]], C.GP.dusk) + T.petals(5, 12, 60, 150, 1480, 800) + [[300, 800], [560, 720], [1080, 760], [1340, 820]].map(q => pv('x-fly', q[0], q[1], `<g data-paint="raw">${soft(ell(q[0], q[1], 17), '#ffe9a0', 0.7, 8)}${P(ell(q[0], q[1], 5), '#fffbd8')}</g>`)).join('');
  }, story: [['from', 'retsu', { x: -420, ms: 7000, ease: 'linear' }], ['hop', 'mura,tou,muko,kaa,mura#1', { n: 0, h: 14, ms: 640, gap: 130 }], ['rock', 'yome', { y: 4, ms: 900 }], ['wave', 'mura,mura#1', { deg: 5, ms: 640 }], ['wave', 'tou', { deg: 5, ms: 640 }], ['wave', 'kaa', { deg: 5, ms: 640 }]] },

  { label: 'けっこんしき', text: 'きんの びょうぶの まえで けっこんしき。\n「おめでとう！ おめでとう！」\nおひさまも、くもさんも、かぜさんも、\nみんな にこにこ おいわいしました。', draw() { // 12
    let g = L.room({ wall: ['#a8644c', '#f0c890', '#dca468'], floor: ['#94904f', '#c8c07c', '#aea65e'], tatami: true, wood: '#7a3a30', seed: 36, posts: [40, 1510], glow: [800, 640, 620] }) + W.byobu(420, 200, 760, 580, `<g transform="translate(380 250)">${solid(ell(0, 0, 120), '#e0605a', { s: 26, hi: '#ffb098' })}</g>` + [[90, 500, 1.0], [640, 490, 1.1]].map(q => at(q[0], q[1], q[2], T.treeArt('pine', 5))).join('') + T.foliage([], [], 1), { k: 4 }) + L.gloom(800, 720, '#4a1c14', 0.34);
    // まどから のぞく おひさま・くもさん
    g += L.roundWindow(220, 390, 130, L.sky('day', { seed: 4 }), { wood: '#7a3a30' }) + L.roundWindow(1380, 390, 130, L.sky('day', { seed: 8 }), { wood: '#7a3a30' }) + `<g>${C.goza(440, 960, 720, 130, '#d8504a', '#f6dca0')}</g>`;
    g += A.ohi(220, 400, 0.44, { expr: 'happy' }) + A.kumo(1380, 400, 0.38, { expr: 'happy' }) + lamps([[60, 130, 1.1], [420, 120, 1.1], [1180, 120, 1.1], [1540, 130, 1.1]]);
    g += muko(620, 1060, 2.1, { pose: 'hold', expr: 'happy', tap: true }) + yome(970, 1060, 2.1, { arms: [-34, 34], front: true, expr: 'shy', tap: true });
    g += `<g>${C.ozen(790, 1170, 1.3, at(0, -84, 0.6, C.tai(0, 0, 1)))}</g>`;
    g += tou(250, 1150, 1.7, { arms: [30, -120], expr: 'happy', tap: true }) + kaa(1340, 1150, 1.66, { arms: [120, -30], expr: 'happy', tap: true }) + aka(0, 480, 1180, 1.16, { pose: 'cheer', tap: true }) + aka(1, 1120, 1180, 1.16, { pose: 'cheer', tap: true });
    return g + T.petals(9, 18, 80, 80, 1440, 900) + sparkles([[800, 860, 24], [500, 520, 22], [1100, 520, 22]]);
  }, story: [['bow', 'muko', { at: 700, n: 2, deg: 6 }], ['bow', 'yome', { at: 1000, n: 2, deg: -6 }], ['rock', 'ohi', { r: 4, y: 3, ms: 1100 }], ['rock', 'kumosan', { x: 6, y: 3, ms: 1300 }], ['hop', 'aka,aka#1', { n: 0, h: 34, ms: 580, gap: 200 }], ...both('aka', { deg: 14, ms: 290 }), ...both('aka#1', { deg: 14, ms: 290 }), ['wave', 'tou', { deg: 10, ms: 400 }], ['wave', 'kaa', { part: '.p-armL', deg: 10, ms: 420 }]] },

  { label: 'あかちゃんねずみと しあわせに くらす', text: 'やがて、かわいい あかちゃんが\nたくさん うまれました。\nちゅう、ちゅう、ちゅう！\nねずみの かぞくは、いつまでも しあわせ。おしまい。', draw() { // 13
    let g = nohara('spring', 39, { ridge: 'twin', flowers: 200 }) + tree(110, 900, 1.8, 5, 'sakura') + tree(1500, 900, 1.8, 8, 'sakura') + S.vignette('#5a3a4a', 0.24);
    g += A.ohi(800, 250, 0.7, { expr: 'happy' }) + A.kumo(390, 250, 0.62, { expr: 'happy' }) + A.kaze(1190, 270, 0.56, { blow: false });
    g += chusuke(560, 1070, 2.1, { arms: [60, -30], expr: 'happy', tap: true }) + chuko(1010, 1070, 2.1, { arms: [30, -60], expr: 'happy', crown: '', robe: '#e07a94', tap: true });
    g += tou(200, 1090, 1.6, { arms: [20, -90], expr: 'happy', tap: true }) + kaa(1390, 1090, 1.56, { arms: [90, -20], expr: 'happy', tap: true });
    g += [[340, 1170, 0], [520, 1185, 1], [700, 1170, 2], [880, 1185, 3], [1060, 1170, 4], [1240, 1185, 0]].map(q => aka(q[2], q[0], q[1], 0.98, { pose: q[2] % 2 ? 'wave' : 'cheer', tap: true })).join('');
    return g + kusa([[50, 1214, 1.5], [1560, 1214, 1.5, 7]]) + A.bigflower(140, 1214, 1.7, PK) + A.bigflower(1450, 1214, 1.7, YL) + T.petals(6, 14, 80, 300, 1440, 700) + sparkles([[790, 700, 22], [420, 640, 18], [1200, 640, 18]]);
  }, story: [['hop', 'aka,aka#1,aka#2,aka#3,aka#4,aka#5', { n: 0, h: 36, ms: 580, gap: 110 }], ...both('aka', { deg: 14, ms: 290 }), ...both('aka#2', { deg: 14, ms: 290 }), ...both('aka#4', { deg: 14, ms: 290 }), ['wave', 'aka#1', { deg: 14, ms: 280 }], ['wave', 'aka#3', { deg: 14, ms: 280 }], ['rock', 'ohi', { r: 3, y: 6, ms: 1500 }], ['rock', 'kumosan', { x: 10, y: 5, ms: 1700 }], ['rock', 'kaze', { x: 10, y: 6, r: 3, ms: 1300 }], ['nod', 'chusuke', { n: 0, deg: 5, ms: 1400 }], ['nod', 'chuko', { n: 0, deg: -5, ms: 1500 }]] },
] };

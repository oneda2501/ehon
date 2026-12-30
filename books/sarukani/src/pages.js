// さるかにがっせん — 13ページの 場面・文章・うごき（うごかない物を先に、うごく部品をあとに書く）
'use strict';
const B = require('../../../tools/paint/base'), L = require('../../../tools/paint/land'), F = require('../../../tools/paint/folk'), A = require('./art');
const { P, LN, ell, box, taper, soft, op, bl, at, pv, rg, lg, solid, ground, S, T, e, rng, spot } = B;
const { kani, saru, kakimi, kakinoki, tane, hachi, kuri, usuC, fun } = A;
const { cloud, grass, flower, sparkles } = T;
const FAR = [[-60, 706], [300, 690], [700, 714], [1100, 692], [1660, 708]], near = [[-60, 806], [400, 786], [900, 800], [1660, 790]];
const mts = (seed, c, mist) => S.range([[-60, 640], [100, 580], [280, 540], [470, 610], [640, 560], [820, 480], [980, 540], [1180, 600], [1380, 520], [1660, 620]], 706, c || '#97a4c8', { seed, mist });
const land = (seed, o = {}) => L.sky(o.sky || 'day', { sun: o.sun || [1380, 180, 54], seed, disc: o.disc }) + mts(seed + 1, o.mt, o.mist) + S.woods(694, { seed: seed + 4, pal: o.woods, mist: o.wm }) + S.meadow(FAR, { pal: o.far || 'far', k: 900 });
const EVE = { sky: 'eve', sun: [1180, 520, 64], mt: '#a08ab0', mist: '#fbd9a8', woods: T.LEAF.eve, wm: '#fbe0ae', far: 'eve' }, EP = ['#5a5a36', '#85803f', '#b39d4e', '#dcc06c'];
const front = (l, r, pal) => grass(l, 1206, 1.4, { seed: 4, pal }) + flower(l + 80, 1202, 1.0) + grass(r, 1206, 1.4, { seed: 7, pal }) + flower(r - 80, 1204, 1.0, { color: '#c6b0de' });
const walkK = ms => ['walk', 'kani', { ms: ms || 260 }];
const NOMURA = p => S.pathway([[760, 790], [660, 880], [500, 1000], [300, 1220]], [[850, 790], [900, 880], [980, 1000], [1100, 1220]], p);

module.exports = { title: 'さるかにがっせん', pages: [
  { label: 'かきの きの したの かにさん さるさんと なかまたち', text: 'さるかにがっせん', draw() { // 1
    let g = land(3, { sun: [1400, 190, 56] }) + S.meadow(near, { seed: 9, k: 3000 }) + S.specks(90, 0, 1600, 860, 1190, 4) + kakinoki(800, 1010, 1.42, { mi: 'red' }) + S.vignette();
    g += cloud(230, 170, 0.95, { seed: 2 }) + cloud(1230, 120, 0.7, { seed: 7 });
    g += usuC(300, 1010, 0.86, { expr: 'happy', tap: true }) + hachi(330, 520, 1.15, { expr: 'happy', tap: true });
    g += kani(600, 1130, 1.36, { pose: 'cheer', expr: 'happy', tap: true }) + saru(1090, 1120, 1.5, { pose: 'wave', expr: 'happy', tap: true }) + at(1282, 806, 1.1, kakimi(0, 0, 40)) + kuri(1340, 1140, 1.0, { expr: 'smile', tap: true }) + fun(1500, 1156, 0.94, { expr: 'happy', tap: true });
    return g + front(60, 1550) + sparkles([[460, 480, 18], [1180, 620, 18], [1060, 380, 16]]);
  }, story: [['wave', 'kani', { deg: 12, ms: 380 }], ['wave', 'kani', { part: '.p-armL', deg: 12, ms: 380 }], ['hop', 'kani', { n: 3, at: 500, h: 26 }], ['wave', 'saru', { deg: 8, ms: 460 }], ['hop', 'saru', { n: 3, at: 900, h: 30 }], ['hop', 'kuri', { n: 0, h: 34, ms: 760 }], ['circle', 'hachi', { x: 90, y: 40, ms: 4200 }], ['hop', 'usu', { at: 1500, n: 3, h: 20 }], ['hop', 'fun', { at: 1900, n: 4, h: 22 }]] },

  { label: 'かにさんが みちで おにぎりを みつける', text: 'むかしむかし、かにさんが のみちを あるいていると、\nおいしそうな おにぎりを みつけました。', draw() { // 2
    let g = land(6, { sky: 'morning', sun: [280, 330, 56] }) + T.tree(1460, 820, 1.0, { still: true, seed: 9 }) + T.tree(1200, 760, 0.44, { still: true, seed: 5 }) + S.meadow(near, { seed: 12, k: 3000 }) + S.specks(110, 0, 1600, 860, 1190, 6) + NOMURA() + S.vignette();
    g += cloud(640, 170, 0.95, { seed: 3, tint: ['#fff6e6', '#f6e4dc', '#c4b4cc'] }) + cloud(1200, 150, 0.8, { seed: 8, tint: ['#fff6e6', '#f6e4dc', '#c4b4cc'] });
    g += kani(480, 1110, 1.46, { pose: 'wave', arms: [18, -26], expr: 'surprised', look: 4, tap: true }) + e('onigiri', 1060, 1120, 1.4, { tap: true }, L.onigiri(0, 0, 1));
    return g + front(60, 1550) + sparkles([[930, 900, 24], [1200, 920, 24], [1060, 860, 18]]);
  }, story: [['from', 'kani', { x: -640, ms: 2800, ease: 'ease-out' }], walkK(), ['hop', 'kani', { at: 3000, n: 2, h: 44 }], ['wave', 'kani', { at: 3000, deg: 12, ms: 380 }], ['wave', 'kani', { at: 3000, deg: 12, ms: 380, part: '.p-armL' }], ['rock', 'onigiri', { r: 2, ms: 900 }]] },

  { label: 'さるさんが かきの たねを みせる', text: 'そこへ さるさんが やってきて いいました。\n「かきの たねと、おにぎりを とりかえっこ しよう。\nたねを うえれば、かきが たくさん なるよ」', draw() { // 3
    let g = land(9, { sun: [240, 180, 54] }) + T.tree(120, 830, 1.0, { still: true, seed: 6 }) + S.meadow(near, { seed: 15, k: 3000 }) + S.specks(110, 0, 1600, 860, 1190, 9) + NOMURA() + S.vignette();
    g += cloud(620, 160, 1, { seed: 4 }) + cloud(1290, 140, 0.8, { seed: 9 });
    g += kani(480, 1120, 1.4, { arms: [40, -40], expr: 'smile', look: 4, front: L.onigiri(0, -18, 0.86, { shadow: false }), tap: true }) + saru(1140, 1120, 1.66, { pose: 'offer', arms: 0, expr: 'smile', flip: true, look: 2, tap: true }) + e('tane', 928, 930, 1.35, {}, tane(0, 0, 1));
    return g + front(60, 1550) + sparkles([[880, 860, 18], [990, 880, 16]]);
  }, story: [['from', 'saru', { x: 620, ms: 1800 }], ['from', 'tane', { x: 620, ms: 1800 }], ['hop', 'saru', { h: 24, ms: 360, n: 5 }], ['rock', 'tane', { y: 7, r: 6, ms: 520 }], ['wave', 'saru', { part: '.p-armR', deg: 6, ms: 520 }], ['nod', 'saru', { n: 5, at: 2000 }], ['nod', 'kani', { n: 4, at: 3000, deg: 5 }]] },

  { label: 'さるさんは おにぎりを たべ、かにさんは たねを もって かえる', text: 'さるさんは おにぎりを ぱくぱく。\nかにさんは かきの たねを だいじに もって、\nおうちへ かえりました。', draw() { // 4
    let g = land(12, { sun: [1330, 180, 54] }) + T.tree(1500, 830, 1.0, { still: true, seed: 13 }) + S.meadow(near, { seed: 19, k: 3000 }) + S.specks(110, 0, 1600, 860, 1190, 12) + NOMURA() + S.vignette();
    g += cloud(300, 160, 1, { seed: 6 }) + cloud(860, 130, 0.75, { seed: 3 });
    g += saru(1210, 1120, 1.6, { pose: 'stand', expr: 'happy', tap: true }) + e('onigiri', 1210, 1000, 0.86, {}, L.onigiri(0, 0, 1, { shadow: false }));
    g += kani(470, 1120, 1.4, { arms: [18, 14], expr: 'happy', held: tane(0, -8, 1.3), tap: true });
    const R = rng(3); return g + front(60, 1550) + e('gohan', 1210, 1090, 1, {}, Array.from({ length: 14 }, () => solid(ell(R.pm(110), R.in(-30, 30), 6, 4), '#fbf8ee', { s: 2 })).join('')) + sparkles([[640, 740, 18], [560, 660, 16]]);
  }, story: [['to', 'kani', { x: -230, ms: 9000, ease: 'linear', at: 600 }], walkK(300), ['wave', 'kani', { deg: 5, ms: 600 }], ['path', 'onigiri', { ms: 1300, n: 0, pts: [[0, 0, 0], [0.4, 0, -46], [0.55, 0, -46], [1, 0, 0]] }], ['nod', 'saru', { n: 0, deg: 7, ms: 650 }], ['wave', 'saru', { deg: 7, ms: 650 }], ['wave', 'saru', { part: '.p-armL', deg: 7, ms: 650 }]] },

  { label: 'かにさんが たねを うえて みずを やると めが でる', text: 'かにさんは たねを うえて、\nまいにち みずを やりました。\n「はやく めを だせ、かきの たね」\nすると、ぴょこんと めが でました。', draw() { // 5
    let g = land(15, { sun: [980, 160, 50] }) + T.tree(130, 810, 0.86, { still: true, seed: 9 }) + S.meadow(near, { seed: 22, k: 3000 }) + S.specks(90, 0, 1080, 860, 1190, 14) + A.kawa(4) + A.uneC(870, 1090, 1.25) + S.vignette();
    g += cloud(420, 160, 0.95, { seed: 5 }) + cloud(1330, 180, 0.85, { seed: 8 }) + S.glints(6, 1330, 1540, 960, 1160, 5);
    g += A.me(870, 1064, 1.45) + kani(420, 1130, 1.36, { arms: [18, 6], expr: 'happy', held: A.hishaku(), tap: true });
    // みずの つぶ
    g += e('mizu', 868, 800, 1, {}, [[-30, 0], [-6, 34], [20, 10], [-20, 70], [10, 84], [34, 56]].map(q => solid(`M${q[0]} ${q[1] - 18}C${q[0] + 13} ${q[1] + 4} ${q[0] + 9} ${q[1] + 16} ${q[0]} ${q[1] + 16}C${q[0] - 9} ${q[1] + 16} ${q[0] - 13} ${q[1] + 4} ${q[0]} ${q[1] - 18}Z`, '#8fcbe6', { s: 5, hi: '#fff' })).join(''));
    return g + grass(60, 1206, 1.4, { seed: 4 }) + flower(150, 1204, 1.0) + grass(1000, 1212, 1.1, { seed: 9 }) + sparkles([[760, 900, 20], [1000, 890, 22], [880, 840, 16]]);
  }, story: [['path', 'mizu', { ms: 1100, n: 0, pts: [[0, -20, -50, 0, 0.8, 0], [0.2, 0, 0, 0, 1, 1], [0.8, 10, 150, 0, 1, 1], [1, 10, 190, 0, 0.8, 0]] }], ['wave', 'kani', { deg: 8, ms: 550 }], ['pop', 'me', { at: 2400, ms: 1000 }], ['rock', 'me', { r: 4, ms: 900, at: 3400 }], ['hop', 'kani', { at: 3300, n: 3, h: 40 }]] },

  { label: 'かきの きが おおきく なって あかい みが たくさん なる', text: '「はやく みが なれ、かきの き」\nかきの きは ぐんぐん おおきく なって、\nあかい みが たくさん なりました。', draw() { // 6
    let g = land(18, { sun: [1430, 170, 52] }) + S.meadow(near, { seed: 25, k: 3000 }) + S.specks(90, 0, 1080, 860, 1190, 16) + A.kawa(6) + S.vignette();
    g += cloud(240, 170, 0.95, { seed: 7 }) + cloud(1290, 290, 0.75, { seed: 4 }) + S.glints(6, 1330, 1540, 960, 1160, 6);
    g += e('ki', 860, 1080, 1.55, {}, kakinoki(0, 0, 1, { mi: 'red', seed: 7 })) + kani(340, 1140, 1.4, { pose: 'cheer', expr: 'happy', tap: true });
    return g + grass(60, 1206, 1.4, { seed: 4 }) + grass(1010, 1212, 1.1, { seed: 9 }) + flower(620, 1206, 1.0) + sparkles([[560, 420, 24], [1160, 440, 24], [860, 180, 22], [700, 640, 18], [1040, 680, 18]]);
  }, story: [['from', 'ki', { s: 0.12, sy: 0.08, ms: 3400, ease: 'cubic-bezier(.3,.9,.4,1.08)' }], ['wave', 'kani', { deg: 12, ms: 380 }], ['wave', 'kani', { part: '.p-armL', deg: 12, ms: 380 }], ['hop', 'kani', { n: 0, h: 32, ms: 760, at: 1500 }], ['rock', 'ki', { r: 0.6, ms: 3000, at: 3600 }]] },

  { label: 'さるさんが きに のぼって かきを ひとりで たべる', text: 'でも、かにさんは きに のぼれません。\nそこへ さるさんが きて、するする のぼると、\nあまい かきを ひとりで むしゃむしゃ。', draw() { // 7
    let g = land(21, { sun: [240, 170, 52] }) + S.meadow(near, { seed: 28, k: 3000 }) + S.specks(90, 0, 1080, 860, 1190, 18) + A.kawa(8) + kakinoki(800, 1080, 1.55, { mi: 'red', seed: 7, branch: true, skip: [5, 9, 10, 14, 16] }) + S.vignette();
    g += cloud(470, 130, 0.8, { seed: 8 }) + S.glints(6, 1330, 1540, 960, 1160, 7);
    g += saru(1150, 590, 1.3, { pose: 'stand', expr: 'happy', tap: true, shadow: false }) + e('kaki', 1150, 486, 1, {}, kakimi(0, 0, 40)) + kani(350, 1140, 1.4, { pose: 'cheer', expr: 'sad', look: 4, tap: true });
    g += e('heta', 1130, 1090, 1, {}, [[-60, 0], [10, 14], [70, -4]].map(q => at(q[0], q[1], 1, [-2.5, -0.9, 0.6, 2.2].map(a => P(taper([[0, 0], [Math.cos(a) * 10, Math.sin(a) * 6], [Math.cos(a) * 20, Math.sin(a) * 11]], 10, { a: 0.6, b: 0.1 }), '#6f8a3c')).join('') + solid(ell(0, 0, 6, 4), '#c8803c', { s: 2 }))).join(''));
    return g + grass(60, 1206, 1.4, { seed: 4 }) + grass(1010, 1212, 1.1, { seed: 9 });
  }, story: [['path', 'saru', { ms: 2600, pts: [[0, -230, 520, 0, 1], [0.6, -230, 120, 0, 1], [1, 0, 0, 0, 1]] }], ['path', 'kaki', { ms: 900, at: 2700, n: 0, pts: [[0, 0, 0], [0.45, 0, -44], [0.6, 0, -44], [1, 0, 0]] }], ['fade', 'kaki', { at: 2200, ms: 400 }], ['nod', 'saru', { n: 0, deg: 7, ms: 450, at: 2700 }], ['wave', 'kani', { deg: 9, ms: 520 }], ['wave', 'kani', { part: '.p-armL', deg: 9, ms: 520 }], ['hop', 'kani', { n: 0, h: 20, ms: 900, at: 2000 }]] },

  { label: 'さるさんが あおい かきを なげる', text: '「わたしにも ちょうだい」と かにさんが いうと、\nさるさんは あおくて かたい かきを\nえいっと なげつけました。', draw() { // 8
    let g = land(24, { sky: 'gray', sun: [240, 170, 50], disc: false, mt: '#8f98b0', mist: '#dcdcd4' }) + S.meadow(near, { seed: 31, k: 3000 }) + S.specks(50, 0, 1080, 860, 1190, 20) + A.kawa(10) + kakinoki(860, 1080, 1.55, { mi: 'mix', seed: 7, branch: true, skip: [5, 9, 10, 14, 16] }) + S.vignette('#3a3a44', 0.34);
    const G = ['#e6e6e2', '#c4c8cc', '#98a0ac']; g += cloud(280, 170, 1, { seed: 6, tint: G }) + cloud(1400, 160, 0.8, { seed: 3, tint: G });
    g += saru(1210, 590, 1.3, { pose: 'wave', expr: 'grumpy', flip: true, tap: true }) + kani(370, 1140, 1.4, { arms: [10, -10], expr: 'surprised', look: 4, tap: true });
    g += e('aokaki', 560, 800, 1, {}, [0, 1, 2].map(i => P(taper([[60 + i * 8, -40 - i * 22 + 20], [120, -90 - i * 22 + 26], [200 - i * 20, -150 - i * 18 + 40]], 8), '#f6f3e4', op(0.75))).join('') + kakimi(0, 0, 46, { green: true, a: -20 }));
    g += e('hoshi', 390, 780, 1, {}, A.hoshi(-90, 10, 26) + A.hoshi(0, -30, 32, 0.3) + A.hoshi(90, 6, 26, -0.2));
    return g + grass(60, 1206, 1.4, { seed: 4 }) + grass(1010, 1212, 1.1, { seed: 9 });
  }, story: [['path', 'aokaki', { ms: 1900, n: 0, at: 500, ease: 'linear', pts: [[0, 560, -330, 0, 0.8, 0], [0.12, 520, -330, -30, 0.9, 1], [0.55, -130, 40, -300, 1, 1], [0.62, -120, -30, -320, 1, 1], [0.8, -260, 170, -460, 1, 1], [1, -300, 260, -520, 1, 0]] }], ['path', 'hoshi', { ms: 1900, n: 0, at: 500, pts: [[0, 0, 0, 0, 0.3, 0], [0.54, 0, 0, 0, 0.3, 0], [0.64, 0, -10, 10, 1.15, 1], [0.85, 0, -20, -10, 1, 1], [1, 0, -30, 0, 0.8, 0]] }], ['wave', 'saru', { deg: 20, ms: 475 }], ['rock', 'kani', { y: 7, ms: 475 }], ['shake', 'kani', { deg: 1.4, n: 0, ms: 160, at: 1500 }]] },

  { label: 'けがを した かにさんの ところへ なかまが くる', text: 'ごつん！ かにさんは けがを して、\nえんえん なきました。\nそこへ うすさん、はちさん、くりさん、\nうしのふんさんが かけつけました。', draw() { // 9
    let g = land(27, EVE) + S.meadow(near, { seed: 34, k: 3000, pal: 'eve' }) + T.tree(120, 830, 1.0, { still: true, seed: 6 }).replace(/#3f6a3a/g, '#6b6340') + A.kawa(12, 'eve') + S.vignette('#5a2f3a', 0.32);
    const W = ['#ffe3bd', '#f2b7a0', '#a9789a']; g += cloud(300, 180, 0.95, { seed: 5, tint: W }) + cloud(900, 150, 0.85, { seed: 8, tint: W });
    g += kani(440, 1130, 1.36, { arms: [30, -30], expr: 'cry', bandage: true, tap: true });
    g += hachi(900, 640, 1.35, { expr: 'sad', tap: true }) + usuC(840, 1090, 1.16, { expr: 'sad', tap: true }) + kuri(1100, 1130, 1.25, { expr: 'sad', tap: true }) + fun(1340, 1150, 1.25, { expr: 'sad', tap: true });
    return g + grass(60, 1206, 1.4, { seed: 4, pal: EP }) + grass(660, 1212, 1.0, { seed: 9, pal: EP });
  }, story: [['shake', 'kani', { deg: 1, n: 0, ms: 150 }], ['nod', 'kani', { n: 0, deg: 5, ms: 1200 }], ['from', 'usu', { x: 900, ms: 2400 }], ['hop', 'usu', { h: 34, ms: 400, n: 6 }], ['from', 'kuri', { x: 900, ms: 2700 }], ['hop', 'kuri', { h: 50, ms: 380, n: 7 }], ['from', 'fun', { x: 800, ms: 3000 }], ['hop', 'fun', { h: 26, ms: 420, n: 7 }], ['from', 'hachi', { x: 900, y: -260, ms: 2200 }], ['nod', 'usu,kuri,fun', { at: 3600, n: 4, gap: 200 }]] },

  { label: 'みんなが さるさんの いえで かくれて まつ', text: '「いじわるは だめだって、\nさるさんに わかって もらおう」\nみんなは さるさんの おうちで、そっと かくれました。', draw() { // 10
    let g = land(30, { ...EVE, sky: 'dusk', mt: '#7a6c9c', mist: '#e8a8a4', woods: T.LEAF.duskfar, wm: '#d8a8b0', far: 'dusk', disc: false, sun: [300, 600, 40] }) + T.tree(1480, 850, 1.2, { still: true, seed: 6, kind: 'eve' }) + S.meadow(near, { seed: 37, k: 2800, pal: 'dusk' }) + S.vignette('#241c44', 0.42);
    const W = ['#e8c8d0', '#b49ac0', '#7468a0']; g += cloud(300, 180, 0.95, { seed: 5, tint: W }) + cloud(1130, 150, 0.8, { seed: 8, tint: W });
    g += `<g>${at(840, 1040, 1.4, L.dusk(T.houseArt({ evening: true, seed: 9 }), 0.4))}</g>`;
    g += usuC(840, 372, 0.8, { expr: 'smile', tap: true }) + hachi(1290, 720, 1.0, { expr: 'smile', tap: true }) + kuri(826, 960, 0.62, { expr: 'smile', tap: true }) + fun(1090, 1130, 0.98, { expr: 'smile', tap: true });
    g += kani(370, 1120, 1.24, { arms: [26, -26], expr: 'smile', bandage: true, look: 4, tap: true }) + `<g>${T.foliage([[180, 1140, 84], [310, 1166, 80], [440, 1150, 78], [90, 1180, 70], [540, 1190, 56]], ['#2f4640', '#42604a', '#5c7c50', '#80985c', '#a8b470'], 5, { size: 14 })}</g>`;
    return g + grass(1540, 1206, 1.4, { seed: 7, pal: EP }) + L.twinkles([[520, 120, 12], [760, 220, 12], [1350, 260, 12]]);
  }, story: [['rock', 'usu', { r: 2.4, ms: 1100 }], ['path', 'kani', { ms: 3400, n: 0, pts: [[0, 0, 80], [0.35, 0, 0], [0.7, 0, 0], [1, 0, 80]] }], ['shake', 'kuri', { deg: 2, n: 0, ms: 240 }], ['rock', 'hachi', { x: 24, y: 10, ms: 900 }], ['nod', 'fun', { n: 0, ms: 1400 }]] },

  { label: 'くりが ぱちん はちが ちくっ', text: 'さるさんが かえってきて、いろりに あたると、\nくりが ぱちん！ はちが ちくっ！\n「あちち、いたた！」', draw() { // 11
    const out = L.sky('night', { seed: 4, stars: 50, moon: [800, 420, 170] });
    let g = L.room({ wall: ['#5a4234', '#94704e', '#7f5e42'], floor: ['#4a3226', '#7a563c', '#604230'], wood: '#4a3428', glow: [620, 940, 500] }) + L.windowBox(250, 240, 280, 280, out, { wood: '#4a3428', bars: 3 }) + L.irori(620, 1070, 1.12);
    // みずがめ
    g += at(1410, 1000, 1.25, ground(110, 16) + solid('M-60 -230C-120 -190 -122 -70 -66 2Q0 18 66 2C122 -70 120 -190 60 -230Z', '#8a6250', { s: 24, hi: '#d8b098', in: B.fold([[-90, -110], [0, -94], [90, -110]], 8, '#5a3c34') }) + solid(ell(0, -230, 70, 17), '#5a3c34', { s: 7 }));
    g += L.gloom(700, 860, '#1a1022', 0.56) + L.fire(620, 1062, 1.25) + L.pot(620, 890, 0.95);
    g += saru(960, 1130, 1.8, { pose: 'cheer', expr: 'surprised', tap: true });
    g += e('pachi', 730, 800, 1, {}, Array.from({ length: 10 }, (_, i) => { const a = i * 0.628; return P(taper([[Math.cos(a) * 96, Math.sin(a) * 96], [Math.cos(a) * 128, Math.sin(a) * 128], [Math.cos(a) * 160, Math.sin(a) * 160]], 15), i % 2 ? '#ffd860' : '#fff6cc'); }).join('')) + kuri(730, 850, 1.05, { expr: 'open', up: true, tap: true });
    g += hachi(1230, 700, 1.3, { expr: 'smile', flip: true, tap: true }) + e('chiku', 1140, 800, 1, {}, A.hoshi(0, 0, 32) + A.hoshi(36, 46, 20, 0.4));
    return g + sparkles([[830, 700, 18], [640, 700, 18]]);
  }, story: [['path', 'kuri', { ms: 1500, n: 0, pts: [[0, -100, 180, 0, 0.5, 0], [0.3, 0, -60, 120, 1.1, 1], [0.6, 20, 0, 340, 1, 1], [0.85, 20, 0, 360, 1, 1], [1, -60, 160, 360, 0.6, 0]] }], ['path', 'pachi', { ms: 1500, n: 0, pts: [[0, 0, 0, 0, 0.2, 0], [0.22, 0, 0, 0, 0.3, 0], [0.4, 0, 0, 20, 1.1, 1], [0.75, 0, 0, 30, 1.2, 0.8], [1, 0, 0, 30, 1.3, 0]] }], ['path', 'hachi', { ms: 1500, at: 750, n: 0, pts: [[0, 130, -70], [0.4, 0, 0], [0.55, -30, 30], [0.7, 0, 0], [1, 130, -70]] }], ['path', 'chiku', { ms: 1500, at: 750, n: 0, pts: [[0, 0, 0, 0, 0.2, 0], [0.46, 0, 0, 0, 0.2, 0], [0.6, 0, 0, 20, 1.2, 1], [0.85, 0, -14, 30, 1, 0.8], [1, 0, -20, 30, 1, 0]] }], ['hop', 'saru', { n: 0, h: 58, ms: 750 }], ['wave', 'saru', { deg: 14, ms: 190 }], ['wave', 'saru', { part: '.p-armL', deg: 14, ms: 190 }]] },

  { label: 'さるさんが ふんで すべり うすが のって あやまる', text: 'にげようと したら、ふんで つるん！\nうすが どすん！\n「ごめんなさい。いじわるして わるかった」\nさるさんは かにさんに あやまりました。', draw() { // 12
    const out = L.sky('night', { seed: 6, stars: 50, moon: [1000, 420, 150] }) + S.meadow([[-60, 900], [800, 880], [1660, 900]], { pal: 'night', k: 900 });
    let g = L.room({ wall: ['#5a4234', '#94704e', '#7f5e42'], floor: ['#4a3226', '#7a563c', '#604230'], wood: '#4a3428', glow: [1330, 860, 420], posts: [120, 560, 1520] }) + clipDoor(out) + L.irori(1330, 960, 0.66) + soft('M200 780L500 780L640 1200L60 1200Z', '#c8d4f4', 0.22, 34) + L.gloom(900, 880, '#1a1022', 0.5);
    g += L.fire(1330, 956, 0.8) + L.pot(1330, 850, 0.6);
    g += saru(830, 1120, 1.6, { pose: 'stand', expr: 'sorry', flip: true, tap: true }) + kani(360, 1130, 1.24, { arms: [16, -16], expr: 'smile', bandage: true, look: 4, tap: true }) + usuC(1130, 1150, 1.16, { expr: 'happy', tap: true }) + fun(600, 1166, 0.96, { expr: 'happy', tap: true }) + kuri(1400, 1150, 1.05, { expr: 'happy', tap: true }) + hachi(1010, 540, 1.15, { expr: 'happy', tap: true });
    return g;
  }, story: [['path', 'saru', { ms: 2400, pts: [[0, 260, -30, -30, 1], [0.35, 60, -90, 70, 1], [0.6, 0, 20, 86, 1], [0.8, 0, 20, 86, 1], [1, 0, 0, 0, 1]] }], ['path', 'usu', { ms: 1700, at: 500, pts: [[0, -160, -900, 0, 1], [0.55, -160, -60, 0, 1.04], [0.72, -60, -90, 6, 1], [1, 0, 0, 0, 1]] }], ['bow', 'saru', { at: 3000, n: 0, deg: 11, ms: 2600 }], ['nod', 'kani', { at: 3800, n: 0, deg: 5, ms: 1700 }], ['hop', 'kuri', { n: 0, h: 26, ms: 800, at: 3000 }], ['circle', 'hachi', { x: 70, y: 30, ms: 3600 }], ['nod', 'usu', { at: 3400, n: 0, ms: 1500 }]] },

  { label: 'みんなで かきを わけあって なかよし', text: 'それから さるさんは きに のぼって、\nかきを みんなに わけて くれました。\nみんな なかよし。あまくて おいしいね。\nおしまい。', draw() { // 13
    let g = land(33, { ...EVE, sun: [1330, 500, 64] }) + S.meadow(near, { seed: 40, k: 3000, pal: 'eve' }) + S.specks(80, 0, 1600, 860, 1190, 22, ['#ffe3d0', '#f6b0a8', '#f7cf6e', '#e2a8c0']) + kakinoki(840, 1040, 1.5, { mi: 'red', seed: 7, branch: true, skip: [5, 10, 14, 16] }) + S.vignette('#5a2f3a', 0.3);
    const W = ['#ffe3bd', '#f2b7a0', '#a9789a']; g += cloud(230, 180, 0.95, { seed: 5, tint: W }) + cloud(1390, 180, 0.8, { seed: 8, tint: W });
    g += saru(1170, 560, 1.22, { pose: 'wave', expr: 'happy', flip: true, tap: true });
    const have = (x, y, r = 36) => kakimi(x, y, r);
    g += hachi(420, 600, 1.2, { expr: 'happy', tap: true }) + e('mi', 420, 720, 1, {}, have(0, 0, 30)) + usuC(250, 1090, 1.08, { expr: 'happy', tap: true }) + kani(640, 1140, 1.3, { arms: [10, 12], expr: 'happy', held: have(0, -4, 38), tap: true }) + kuri(1130, 1140, 1.2, { expr: 'happy', tap: true }) + fun(1390, 1150, 1.2, { expr: 'happy', tap: true });
    g += e('kago', 910, 1160, 1, {}, ground(110, 14) + [[-54, -70], [0, -78], [54, -70], [-28, -104], [28, -104]].map(q => have(q[0], q[1], 32)).join('') + solid('M-98 -56L-74 2Q0 16 74 2L98 -56Q0 -34 -98 -56Z', '#c9a05e', { s: 12, in: [-34, -18, -2].map(v => P(taper([[-96, v - 8], [0, v + 6], [96, v - 8]], 5, { a: 1, b: 1 }), '#8f6832', op(0.6))).join('') })) + have(1240, 1160, 32) + have(1500, 1166, 32);
    return g + grass(60, 1206, 1.4, { seed: 4, pal: EP }) + grass(1550, 1206, 1.4, { seed: 7, pal: EP }) + sparkles([[620, 760, 18], [900, 940, 20], [1260, 900, 18], [300, 740, 16]]);
  }, story: [['wave', 'saru', { deg: 9, ms: 420 }], ['hop', 'kani', { n: 0, h: 26, ms: 820 }], ['wave', 'kani', { deg: 7, ms: 410 }], ['hop', 'kuri', { n: 0, h: 38, ms: 700 }], ['hop', 'fun', { n: 0, h: 22, ms: 760 }], ['hop', 'usu', { n: 0, h: 16, ms: 940 }], ['circle', 'hachi,mi', { x: 60, y: 30, ms: 4200 }], ['nod', 'saru', { n: 0, deg: 5, ms: 1100 }]] },
] };
// とぐち（よるの そと が みえる）
function clipDoor(out) { return B.clip(box(200, 230, 290, 550), `<g transform="translate(345 505) scale(0.46) translate(-800 -600)">${out}</g>`) + L.beam(180, 214, 330, 20, '#4a3428') + L.beam(180, 220, 22, 562, '#4a3428') + L.beam(488, 220, 22, 562, '#4a3428'); }

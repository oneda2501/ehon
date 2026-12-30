// はなさかじいさん — 13ページの 場面・文章・うごき（うごかない物を先に、うごく部品をあとに書く）
'use strict';
const B = require('../../../tools/paint/base'), L = require('../../../tools/paint/land'), F = require('../../../tools/paint/folk'), A = require('./art');
const { P, LN, ell, box, taper, soft, op, bl, at, pv, rg, lg, solid, S, T, e, rng, spot } = B;
const { jii, baa, iji, tono, kosho, shiro, hatake, tree, bloom } = A;
const { cloud, grass, flower, petals, sparkles } = T;
const FAR = [[-60, 706], [300, 690], [700, 714], [1100, 692], [1660, 708]];
const mts = (seed, c, mist) => S.range([[-60, 650], [120, 570], [300, 480], [480, 570], [660, 610], [900, 600], [1120, 500], [1290, 440], [1470, 550], [1660, 630]], 706, c || '#93a5c4', { seed, mist });
const near = [[-60, 810], [400, 788], [900, 802], [1660, 790]];
const front = (l, r, pal) => grass(l, 1206, 1.4, { seed: 4, pal }) + flower(l + 80, 1202, 1.1) + flower(l + 160, 1206, 0.9, { color: '#f6d678' }) + grass(r, 1206, 1.4, { seed: 7, pal }) + flower(r - 80, 1204, 1.1, { color: '#c6b0de' });
const DRY = ['#6f6448', '#8f8058', '#ac9a6c', '#c9b88a'];
const run = { h: 26, ms: 420 };

module.exports = { title: 'はなさかじいさん', pages: [
  { label: 'まんかいの さくらの したで はいを まく おじいさんと しろ', text: 'はなさかじいさん', draw() { // 1
    let g = L.sky('morning', { sun: [1180, 180, 54], seed: 3 }) + mts(4) + S.woods(694, { pal: ['#c88ca4', '#dca4b8', '#eabccb', '#f4d2da', '#fdeaea'], mist: '#fbeae4' }) + S.meadow(FAR, { pal: 'far', k: 900 }) + tree(1100, 790, 0.6, 8) + tree(1440, 900, 1.24, 6) + S.meadow([[-60, 890], [300, 866], [800, 850], [1300, 868], [1660, 890]], { seed: 9, k: 3000 }) + tree(330, 1010, 1.9, 4, 'sakura', { size: 7 }) + S.specks(90, 0, 1600, 900, 1190, 4) + S.vignette();
    g += cloud(800, 150, 0.85, { seed: 7 }) + cloud(1420, 210, 0.7, { seed: 2 });
    g += jii(690, 1130, 1.42, { pose: 'wave', arms: [-24, -142], front: true, frontProp: A.zaru(), expr: 'happy', tap: true }) + shiro(1130, 1140, 1.36, { pose: 'stand', expr: 'happy', flip: true, tap: true });
    g += spot('x-float', 930, 590, A.haiPuff(26, 90), 1, 'raw');
    return g + front(60, 1540) + petals(12, 10, 80, 260, 640, 620) + petals(31, 9, 900, 260, 640, 560) + sparkles([[960, 520, 22], [1060, 600, 18], [620, 420, 18], [420, 560, 16]]);
  }, story: [['wave', 'jii', { deg: 13, ms: 520 }], ['hop', 'inu', { h: 30, n: 4, at: 600 }], ['hop', 'jii', { at: 2600, n: 2, h: 24 }], ['nod', 'inu', { n: 0, ms: 900, deg: 6 }]] },

  { label: 'あさの いえの まえの おじいさん おばあさん しろ', text: 'むかし むかし、あるところに\nやさしい おじいさんと おばあさんが\nしろい いぬの しろと くらしていました。', draw() { // 2
    let g = L.sky('morning', { sun: [260, 330, 56], seed: 5 }) + mts(6) + S.woods(694, { seed: 4 }) + S.meadow(FAR, { pal: 'far', k: 900 }) + tree(1490, 830, 1.05, 9, 'round') + tree(960, 770, 0.46, 5, 'round') + S.meadow(near, { seed: 12, k: 3000 }) + S.specks(70, 0, 1600, 860, 1190, 6) + S.pathway([[480, 850], [560, 930], [620, 1050], [560, 1220]], [[610, 850], [740, 930], [880, 1050], [930, 1220]]) + at(420, 860, 1.02, T.houseArt()) + S.vignette();
    g += cloud(640, 170, 0.8, { seed: 3, tint: ['#fff6e6', '#f6e4dc', '#c4b4cc'] }) + cloud(1100, 140, 0.95, { seed: 8, tint: ['#fff6e6', '#f6e4dc', '#c4b4cc'] }) + T.smoke(560, 350, 0.8) + S.birds([[840, 360, 1], [910, 330, 0.8]]);
    g += jii(830, 1110, 1.16, { pose: 'wave', expr: 'happy', tap: true }) + baa(1110, 1114, 1.12, { pose: 'hold', expr: 'smile', tap: true }) + shiro(1370, 1130, 1.16, { pose: 'sit', expr: 'happy', tap: true });
    return g + front(60, 1550);
  }, story: [['from', 'jii', { y: 50, o: 0, ms: 900 }], ['from', 'baa', { y: 50, o: 0, ms: 900, at: 300 }], ['from', 'inu', { x: 380, ms: 1600, at: 700 }], ['hop', 'inu', { h: 28, ms: 320, n: 5, at: 700 }], ['wave', 'jii', { ms: 460 }], ['hop', 'inu', { at: 3000, n: 3, h: 40 }], ['nod', 'baa', { at: 2600, n: 4, deg: 7 }]] },

  { label: 'はたけで なく しろと おじいさん', text: 'ある ひ、はたけで しろが なきました。\n「ここほれ わんわん、\nここほれ わんわん！」', draw() { // 3
    let g = L.sky('day', { sun: [260, 180, 52], seed: 7 }) + mts(8) + S.woods(694, { seed: 9 }) + S.meadow(FAR, { pal: 'far', k: 900 }) + tree(1460, 800, 0.9, 6, 'round') + hatake(790, { seed: 5 }) + soft(ell(1080, 1150, 170, 34), '#5a3a26', 0.6, 8) + S.vignette();
    g += cloud(560, 160, 1.0, { seed: 4 }) + cloud(1120, 130, 0.75, { seed: 9 });
    g += jii(480, 1130, 1.36, { arms: [12, -52], front: true, heldR: `<g transform="rotate(46)">${A.nokuwa()}</g>`, expr: 'surprised', look: 3, tap: true });
    g += shiro(1130, 1130, 1.6, { pose: 'stand', expr: 'open', flip: true, look: -3, tap: true });
    // ほえる こえ・つちけむり
    g += `<g class="x-glow" style="transform-origin:880px 800px">${[[-1, 0], [0, 1], [1, 2]].map(q => P(taper([[870 - q[1] * 4, 810 + q[0] * 44], [840, 806 + q[0] * 58], [806, 800 + q[0] * 78]], 13), '#fff6d8', op(0.9))).join('')}</g>`;
    return g + sparkles([[1040, 1090, 20], [1230, 1120, 18], [1120, 1040, 14]]) + grass(60, 1208, 1.2, { seed: 4 }) + grass(1550, 1208, 1.2, { seed: 7 });
  }, story: [['hop', 'inu', { h: 34, ms: 520, n: 0 }], ['nod', 'inu', { deg: 12, ms: 520, n: 0 }], ['from', 'jii', { x: -340, ms: 2200 }], ['rock', 'jii', { y: 7, ms: 320, n: 7 }], ['hop', 'jii', { at: 2400, h: 26 }], ['nod', 'jii', { at: 3200, n: 4 }]] },

  { label: 'あなから おおばん こばんが でてくる', text: 'おじいさんが ほってみると…\nざっくざっく！\nおおばん こばんが でてきました。', draw() { // 4
    let g = L.sky('day', { sun: [1400, 180, 52], seed: 9 }) + mts(11) + S.woods(694, { seed: 12 }) + S.meadow(FAR, { pal: 'far', k: 900 }) + tree(110, 800, 0.9, 6, 'round') + hatake(790, { seed: 8 }) + A.ana(830, 1090, 1.35) + S.vignette();
    g += cloud(420, 160, 0.95, { seed: 5 }) + cloud(1060, 130, 0.7, { seed: 6 }) + L.rays(830, 1060, 640, 12, '#fff3b0', 60) + L.glow(830, 960, 420);
    g += e('kobanA', 830, 1080, 1, {}, A.takara(4, 13, 230, 420)) + e('kobanB', 830, 1080, 1, {}, A.takara(9, 13, 170, 300)) + e('kobanC', 830, 1112, 1, { tap: true }, Array.from({ length: 17 }, (_, i) => L.koban(-128 + i * 16, -14 - Math.sin(i / 16 * 3.14) * 40 + (i % 3) * 8, 30, (i * 47) % 60 - 30)).join(''));
    g += jii(370, 1130, 1.32, { pose: 'cheer', expr: 'happy', tap: true }) + shiro(1330, 1130, 1.42, { pose: 'stand', expr: 'happy', flip: true, tap: true });
    return g + sparkles([[660, 620, 28], [1010, 580, 30], [830, 460, 24], [1090, 800, 22], [590, 820, 20], [930, 740, 18]]);
  }, story: [['path', 'kobanA', { ms: 1500, n: 0, pts: [[0, 0, 160, 0, 0.3, 0], [0.4, 0, -40, 4, 1, 1], [0.75, 0, 0, -4, 1.12, 1], [1, 0, 200, 0, 1.2, 0]] }], ['path', 'kobanB', { ms: 1500, at: 750, n: 0, pts: [[0, 0, 160, 0, 0.3, 0], [0.4, 0, -60, -5, 1, 1], [0.75, 0, 0, 5, 1.2, 1], [1, 0, 200, 0, 1.3, 0]] }], ['pop', 'kobanC', { ms: 900 }], ['hop', 'jii', { n: 0, h: 34, ms: 720 }], ['wave', 'jii', { deg: 11, ms: 380 }], ['wave', 'jii', { deg: 11, ms: 380, part: '.p-armL' }], ['hop', 'inu', { n: 0, h: 44, ms: 620 }]] },

  { label: 'いじわるじいさんが しろを つれていく', text: 'それを みていた となりの いじわるじいさん。\n「わしにも しろを かしておくれ」\nむりやり しろを つれていきました。', draw() { // 5
    let g = L.sky('gray', { seed: 11 }) + mts(13, '#8f98ac', '#dcdcd4') + S.woods(694, { seed: 15, pal: ['#6a8070', '#7f9480', '#98ac92', '#b4c4a8', '#ccd6bc'] }) + S.meadow(FAR, { pal: 'dry', k: 900 }) + at(1300, 850, 0.96, L.tone(T.houseArt({ seed: 9 }), '#b8a894', 0.4)) + S.meadow(near, { pal: 'dry', seed: 15, k: 2800 }) + S.vignette('#3a3a44', 0.34);
    let fn = ''; for (let i = 0; i < 9; i++) fn += L.beam(20 + i * 62, 830, 15, 130, '#8a6a4c', i); g += L.beam(0, 850, 560, 13, '#8a6a4c', 2) + L.beam(0, 900, 560, 13, '#8a6a4c', 4) + fn;
    g += cloud(360, 170, 1.1, { seed: 6, tint: ['#e6e6e2', '#c4c8cc', '#98a0ac'] }) + cloud(1050, 150, 0.9, { seed: 3, tint: ['#e6e6e2', '#c4c8cc', '#98a0ac'] });
    g += jii(250, 1090, 1.06, { expr: 'sorry', arms: [10, -66], look: 3, tap: true });
    g += e('nawa', 0, 0, 1, {}, P(taper([[770, 990], [850, 1030], [930, 1000], [1010, 960]], 9, { a: 1, b: 1 }), '#c9a26a'));
    g += shiro(660, 1140, 1.36, { pose: 'sit', expr: 'sorry', flip: true, look: 3, tap: true }) + iji(1160, 1140, 1.42, { arms: [62, -40], expr: 'grumpy', tap: true });
    return g + grass(60, 1206, 1.3, { seed: 4, pal: DRY }) + grass(1550, 1206, 1.3, { seed: 7, pal: DRY });
  }, story: [['from', 'iji', { x: 420, ms: 1800 }], ['rock', 'iji', { y: 7, ms: 300, n: 6 }], ['rock', 'iji', { x: 9, r: 1.6, ms: 520, at: 2200 }], ['shake', 'inu', { deg: 1.6, ms: 150, n: 0, at: 2000 }], ['nod', 'inu', { n: 0, deg: 9, ms: 1300 }], ['wave', 'jii', { deg: 9, ms: 520 }], ['nod', 'iji', { n: 0, deg: 5, ms: 900 }]] },

  { label: 'いしころと なべと かえる', text: '「さあ ほれ！」 ほっても ほっても\nでてくるのは いしころと ふるい なべ。\nかえるが ぴょんと とびだしました。', draw() { // 6
    let g = L.sky('gray', { seed: 13 }) + mts(16, '#8f98ac', '#dcdcd4') + S.woods(694, { seed: 18, pal: ['#6a8070', '#7f9480', '#98ac92', '#b4c4a8', '#ccd6bc'] }) + S.meadow(FAR, { pal: 'dry', k: 900 }) + at(1390, 790, 0.5, L.tone(T.houseArt({ seed: 9 }), '#b8a894', 0.4)) + hatake(790, { seed: 11, c: '#8f7458', crop: false }) + A.ana(840, 1100, 1.4) + A.ishi([[620, 1140, 44, 3], [680, 1166, 30, 5], [1080, 1120, 48, 7], [1160, 1156, 34, 9], [980, 1168, 28, 4], [560, 1110, 26, 6]]) + S.vignette('#3a3a44', 0.34);
    g += cloud(500, 160, 1.05, { seed: 7, tint: ['#e6e6e2', '#c4c8cc', '#98a0ac'] }) + cloud(1120, 190, 0.85, { seed: 4, tint: ['#e6e6e2', '#c4c8cc', '#98a0ac'] });
    g += e('nabe', 1020, 1090, 1.3, {}, A.nabe(0, 0, 1)) + iji(390, 1130, 1.4, { pose: 'cheer', expr: 'surprised', tap: true, look: 3 }) + A.kaeru(810, 930, 1.35, { tap: true }) + shiro(1380, 1080, 1.12, { pose: 'walk', expr: 'surprised' });
    return g;
  }, story: [['path', 'kaeru', { ms: 2600, n: 0, pts: [[0, 0, 170, 0, 0.5, 0], [0.2, 0, -120, -6, 1.05, 1], [0.42, 0, 0, 0, 1, 1], [0.62, 0, -90, 5, 1, 1], [0.8, 0, 0, 0, 1, 1], [1, 0, 170, 0, 0.6, 0]] }], ['from', 'nabe', { x: -160, y: 60, r: -90, s: 0.4, o: 0, ms: 1200 }], ['hop', 'iji', { h: 34, n: 0, ms: 800 }], ['wave', 'iji', { deg: 11, ms: 330 }], ['wave', 'iji', { deg: 11, ms: 330, part: '.p-armL' }], ['to', 'inu', { x: 420, ms: 5000, at: 2200, ease: 'ease-in' }], ['hop', 'inu', { n: 0, h: 20, ms: 380 }]] },

  { label: 'ゆうやけの なか しろを だきしめる おじいさん', text: 'しろは いちもくさんに かえってきました。\nおじいさんは「よしよし、こわかったね」と\nしろを ぎゅっと だきしめました。', draw() { // 7
    let g = L.sky('eve', { sun: [1160, 480, 66], seed: 15 }) + mts(19, '#a58aa8', '#fbd9a8') + S.woods(694, { pal: T.LEAF.eve, mist: '#fbe0ae', seed: 7 }) + S.meadow(FAR, { pal: 'eve', k: 900 }) + at(260, 850, 0.94, T.houseArt({ evening: true, seed: 4 })) + S.meadow(near, { pal: 'eve', seed: 17, k: 3000 }) + soft(ell(800, 1130, 420, 60), '#ffe0a0', 0.4, 34) + S.vignette('#5a2f3a', 0.32);
    const W = ['#ffe3bd', '#f2b7a0', '#a9789a']; g += cloud(520, 160, 0.95, { seed: 5, tint: W }) + cloud(1330, 190, 0.8, { seed: 8, tint: W }) + T.smoke(390, 390, 0.75);
    g += baa(1210, 1120, 1.22, { pose: 'pray', expr: 'joytears', tap: true });
    g += jii(700, 1140, 1.5, { sit: true, front: true, arms: [-30, -64], expr: 'joytears', tap: true, tilt: 4 }) + shiro(920, 1156, 1.3, { pose: 'sit', expr: 'happy', flip: true, tap: true });
    return g + sparkles([[820, 640, 18], [1060, 760, 18], [560, 700, 16], [980, 600, 14]]) + grass(60, 1206, 1.3, { seed: 4, pal: ['#5a5a36', '#85803f', '#b39d4e', '#dcc06c'] }) + grass(1550, 1206, 1.3, { seed: 7, pal: ['#5a5a36', '#85803f', '#b39d4e', '#dcc06c'] });
  }, story: [['from', 'inu', { x: 760, ms: 1700, ease: 'cubic-bezier(.3,.5,.4,1)' }], ['hop', 'inu', { h: 40, ms: 340, n: 5 }], ['rock', 'jii', { r: 1.6, ms: 1100, at: 1900 }], ['rock', 'inu', { r: 1.6, ms: 1100, at: 1900 }], ['wave', 'jii', { deg: 6, ms: 700, at: 1900 }], ['nod', 'jii', { n: 0, deg: 5, ms: 2200 }], ['hop', 'baa', { at: 2200, n: 2, h: 18 }], ['nod', 'baa', { at: 3800, n: 3, deg: -6 }]] },

  { label: 'よるの もちつき うすから おたから', text: 'にわの おおきな きで うすを つくり\nぺったん ぺったん おもちを つくと…\nうすから おたからが あふれだしました！', draw() { // 8
    let g = L.sky('night', { seed: 17, stars: 90, moon: [1330, 220, 92] }) + mts(22, '#44528c', '#7a86b8').split(B.light('#44528c', 0.4)).join('#5c6ca4') + S.woods(694, { pal: T.LEAF.nightfar, mist: '#5f6ea4', seed: 7 }) + S.meadow(FAR, { pal: 'night', k: 900 }) + at(240, 860, 0.98, L.night(T.houseArt({ evening: true, seed: 4 }), 0.6)) + S.meadow(near, { pal: 'night', seed: 19, k: 2800 }) + soft(ell(800, 1080, 560, 130), '#ffd98a', 0.5, 60) + S.vignette('#0c1434', 0.42);
    g += L.chochin(620, 420, 1.1) + L.chochin(1010, 380, 1.1) + L.rays(800, 960, 620, 14, '#fff3b0', 50) + L.glow(800, 880, 380);
    g += e('takaraA', 800, 950, 1, {}, A.takara(4, 14, 250, 420)) + e('takaraB', 800, 950, 1, {}, A.takara(11, 12, 180, 300));
    g += `<g>${A.usu(800, 1130, 1.24, { in: solid('M-76 -172C-60 -202 -20 -196 0 -204C26 -210 62 -196 76 -172Q0 -146 -76 -172Z', '#fdfaf0', { s: 9, lo: '#b4b0c4' }) })}</g>`;
    g += jii(480, 1140, 1.34, { arms: [16, -122], front: true, heldR: `<g transform="rotate(166)">${A.kine()}</g>`, expr: 'happy', look: 3, tap: true }) + baa(1120, 1140, 1.26, { arms: [62, -34], expr: 'happy', tap: true }) + shiro(1420, 1140, 1.12, { pose: 'sit', expr: 'happy', flip: true, tap: true });
    return g + sparkles([[660, 560, 28], [960, 600, 28], [800, 470, 24], [1080, 720, 20], [560, 720, 20]]) + L.twinkles([[340, 140], [780, 110, 12], [1080, 160]]);
  }, story: [['wave', 'jii', { deg: 16, ms: 520 }], ['wave', 'baa', { part: '.p-armL', deg: 9, ms: 520 }], ['path', 'takaraA', { ms: 1700, n: 0, pts: [[0, 0, 170, 0, 0.3, 0], [0.4, 0, -30, 4, 1, 1], [0.75, 0, 0, -4, 1.12, 1], [1, 0, 190, 0, 1.2, 0]] }], ['path', 'takaraB', { ms: 1700, at: 850, n: 0, pts: [[0, 0, 170, 0, 0.3, 0], [0.4, 0, -50, -5, 1, 1], [0.75, 0, 0, 5, 1.2, 1], [1, 0, 190, 0, 1.3, 0]] }], ['hop', 'baa', { n: 0, h: 20, ms: 1040 }], ['hop', 'inu', { n: 0, h: 34, ms: 700 }]] },

  { label: 'たきびで もえる うす', text: 'いじわるじいさんが うすを かりて ついても\nでてくるのは どろんこ ばかり。\nおこって うすを もやして しまいました。', draw() { // 9
    let g = L.sky('dusk', { seed: 19 }) + mts(25, '#6f6a9c', '#c89aac') + S.woods(694, { pal: T.LEAF.duskfar, mist: '#b894a8', seed: 7 }) + S.meadow(FAR, { pal: 'dusk', k: 900 }) + at(1330, 850, 0.96, L.dusk(T.houseArt({ evening: true, seed: 9 }), 0.55)) + S.meadow(near, { pal: 'dusk', seed: 22, k: 2800 }) + soft(ell(820, 1120, 480, 90), '#ffb060', 0.5, 60) + S.vignette('#241c44', 0.42);
    const R = rng(4), mud = '#6a4a38'; for (let i = 0; i < 16; i++) { const x = 220 + R() * 1240, y = 1060 + R() * 120, r = R.in(14, 40); g += solid(B.blob(x, y, r * 1.5, r * 0.5, R, 0.2), mud, { s: 7, hi: '#b89478' }); }
    g += cloud(420, 180, 0.9, { seed: 6, tint: ['#e8c8d0', '#b49ac0', '#7468a0'] });
    g += T.smoke(850, 730, 1.7) + `<g transform="rotate(14 820 1100)">${L.tone(A.usu(820, 1100, 1.16), '#a05a3c', 0.5)}</g>` + L.fire(820, 1140, 2.1);
    const sp = (x, y) => pv('x-fly', x, y, `<g data-paint="raw">${soft(ell(x, y, 11), '#ffb050', 0.8, 5)}${P(ell(x, y, 4), '#fff0b0')}</g>`); g += [[720, 760], [900, 700], [800, 640], [960, 800], [680, 860]].map(q => sp(...q)).join('');
    g += iji(420, 1140, 1.42, { pose: 'hips', expr: 'grumpy', tap: true, torso: [[-50, -180], [44, -90], [-30, -60], [60, -200], [10, -120]].map(q => P(B.blob(q[0], q[1], 15, 12, R, 0.3), mud, op(0.8))).join('') }) + jii(1260, 1100, 1.1, { expr: 'sorry', pose: 'pray', tap: true });
    return g;
  }, story: [['shake', 'iji', { deg: 0.9, ms: 120, n: 0 }], ['nod', 'iji', { n: 0, deg: 7, ms: 700 }], ['hop', 'iji', { h: 14, n: 0, ms: 560 }], ['from', 'jii', { x: 240, ms: 2400 }], ['nod', 'jii', { n: 0, deg: -7, ms: 2400, at: 2400 }]] },

  { label: 'ふゆの かれきに はなが ひらく', text: 'おじいさんは のこった はいを\nざるに いれて もちかえりました。\nかぜで はいが かれきに かかると…\nぽっ！ さくらの はなが ひらきました。', draw() { // 10
    let g = L.sky('snow', { seed: 21 }) + mts(28, '#93a2c0', '#ece8ea') + S.woods(700, { pal: T.LEAF.snowfar, mist: '#f0eef0', seed: 7 }) + L.snowfield([[-60, 730], [400, 712], [900, 734], [1660, 716]], { seed: 14 }) + at(280, 860, 0.8, L.snowhouse({ evening: true, seed: 5 })) + S.vignette('#3a4a6a', 0.24);
    const tr = L.baretree(5, { snow: true }), K = 1.72, X = 1080, Y = 1090;
    g += at(X, Y, K, tr.svg) + soft(ell(X - 130, 480, 330, 260), '#ffe4ea', 0.4, 60);
    g += jii(480, 1140, 1.36, { arms: [-20, -76], front: true, frontProp: A.zaru(), expr: 'surprised', look: 3, tap: true }) + spot('x-float', 830, 760, A.haiPuff(30, 120), 1, 'raw') + spot('x-float', 700, 860, A.haiPuff(16, 70), 1, 'raw');
    const tips = tr.tips.map(t => [X + t[0] * K, Y + t[1] * K]).filter(t => t[1] < 820).sort((a, b) => a[0] - b[0]); let b = '', i = 0;
    for (const t of tips) { if (i++ % 2) continue; b += `<g class="e e-hana" transform="translate(${Math.round(t[0])} ${Math.round(t[1])})"><g class="in">${bloom(0, 0, 40 + (i % 3) * 7, i + 2)}</g></g>`; }
    g += b + shiro(1390, 1140, 1.12, { pose: 'sit', expr: 'surprised', flip: true, tap: true });
    return g + petals(14, 8, 640, 420, 700, 460) + sparkles([[900, 520, 24], [1140, 400, 26], [1280, 560, 22], [760, 640, 18], [1040, 660, 18]]);
  }, story: [['pop', 'hana' + Array.from({ length: 14 }, (_, i) => ',hana#' + (i + 1)).join(''), { at: 900, gap: 190, ms: 650 }], ['hop', 'jii', { at: 1500, h: 30, n: 2 }], ['wave', 'jii', { deg: 7, ms: 620 }], ['hop', 'inu', { at: 1800, n: 5, h: 34 }], ['nod', 'jii', { at: 3400, n: 4, deg: -6 }]] },

  { label: 'きの うえで はいを まく おじいさんと まんかいの さくら', text: 'おじいさんは きに のぼって いいました。\n「かれきに はなを さかせましょう！」\nぱあっ！ いちめん まんかいの さくら。', draw() { // 11
    let g = L.sky('day', { sun: [200, 170, 54], seed: 23 }) + mts(31) + S.woods(694, { pal: ['#c88ca4', '#dca4b8', '#eabccb', '#f4d2da', '#fdeaea'], mist: '#fbeae4' }) + S.meadow(FAR, { pal: 'far', k: 900 }) + tree(120, 860, 1.05, 4) + tree(420, 790, 0.6, 7) + tree(700, 770, 0.46, 9) + S.meadow(near, { seed: 24, k: 3000 }) + tree(1500, 960, 1.2, 12) + S.specks(110, 0, 1600, 860, 1190, 12) + A.miki(1080, 1120, 1.18);
    g += T.foliage([[640, 480, 120], [780, 370, 130], [920, 220, 130], [1080, 120, 140], [1240, 170, 140], [1400, 300, 130], [1520, 420, 120], [1290, 330, 90], [1000, 60, 130], [1220, 40, 130], [560, 560, 80], [1450, 180, 110], [800, 220, 100]], T.LEAF.sakura, 12, { size: 13 }) + S.vignette();
    g += cloud(420, 170, 0.85, { seed: 5 });
    g += jii(850, 780, 1.12, { sit: true, shadow: false, arms: [-24, -146], front: true, frontProp: at(0, 20, 0.86, A.zaru()), expr: 'happy', tap: true }) + spot('x-float', 1060, 480, A.haiPuff(22, 80), 1, 'raw');
    g += shiro(500, 1130, 1.3, { pose: 'stand', expr: 'happy', tap: true });
    return g + front(60, 1540) + petals(9, 14, 60, 420, 760, 560) + petals(21, 10, 820, 640, 700, 380) + sparkles([[720, 300, 24], [1180, 260, 26], [980, 420, 18], [560, 700, 18]]);
  }, story: [['wave', 'jii', { deg: 15, ms: 460 }], ['hop', 'jii', { n: 3, at: 1600, h: 14 }], ['hop', 'inu', { n: 0, h: 50, ms: 700 }], ['circle', 'inu', { x: 70, y: 0, ms: 5200 }]] },

  { label: 'とのさまが さくらを ほめる', text: 'そこへ とのさまが とおりかかりました。\n「なんと みごとな さくらじゃ！」\nおじいさんは ごほうびを もらいました。', draw() { // 12
    let g = L.sky('day', { sun: [760, 150, 48], seed: 25 }) + mts(34) + S.woods(694, { pal: ['#c88ca4', '#dca4b8', '#eabccb', '#f4d2da', '#fdeaea'], mist: '#fbeae4' }) + A.castle(1040, 700, 0.6) + S.meadow(FAR, { pal: 'far', k: 900 }) + tree(620, 780, 0.5, 9) + S.meadow(near, { seed: 26, k: 3000 }) + S.specks(90, 0, 1600, 860, 1190, 14) + S.pathway([[850, 806], [800, 900], [700, 1020], [560, 1220]], [[930, 806], [980, 900], [1040, 1020], [1120, 1220]]) + tree(140, 980, 1.6, 4, 'sakura', { size: 8 }) + tree(1500, 940, 1.36, 12, 'sakura', { size: 8 }) + S.vignette();
    g += cloud(560, 190, 0.75, { seed: 6 });
    const hako = at(0, -104, 0.96, solid(box(-58, -34, 116, 68), '#5f4a94', { s: 10, in: P(box(-10, -40, 20, 80), '#f0c654') + P(box(-60, -9, 120, 18), '#f0c654') }) + [-1, 1].map(k => solid(`M0 -34C${k * 12} -60 ${k * 40} -62 ${k * 42} -46C${k * 40} -34 ${k * 16} -32 0 -34Z`, '#f0c654', { s: 5 })).join(''));
    g += e('kasa', 1340, 1100, 1, {}, A.kasa(-40, -560, 1.05)) + kosho(1390, 1110, 1.16, { arms: [40, -14], tap: true }) + tono(1090, 1130, 1.34, { arms: [-30, -120], front: true, heldR: `<g transform="rotate(120)">${A.sensu()}</g>`, tap: true });
    g += jii(560, 1140, 1.3, { pose: 'hold', frontProp: hako, expr: 'happy', tap: true }) + shiro(250, 1144, 1.1, { pose: 'sit', expr: 'happy', tap: true });
    return g + petals(17, 14, 80, 300, 1440, 620) + sparkles([[560, 940, 18], [480, 820, 16], [660, 860, 16]]);
  }, story: [['from', 'tono,kosho,kasa', { x: 520, ms: 3000 }], ['rock', 'tono,kosho,kasa', { y: 6, ms: 360, n: 8 }], ['wave', 'tono', { deg: 10, ms: 560, at: 3000 }], ['bow', 'jii', { at: 3400, deg: 7, n: 2 }], ['nod', 'tono', { at: 3400, n: 4, deg: -5 }], ['hop', 'inu', { at: 4600, n: 4, h: 30 }], ['nod', 'kosho', { at: 4000, n: 3 }]] },

  { label: 'みんなで なかよく おはなみ', text: 'いじわるじいさんも「ごめんなさい」。\nみんなで なかよく おはなみを しました。\nめでたし、めでたし。おしまい。', draw() { // 13
    let g = L.sky('morning', { sun: [1080, 330, 58], seed: 27 }) + mts(37, '#a49cc4', '#fbe2d0') + S.woods(694, { pal: ['#c88ca4', '#dca4b8', '#eabccb', '#f4d2da', '#fdeaea'], mist: '#fbeae4' }) + S.meadow(FAR, { pal: 'far', k: 900 }) + tree(860, 780, 0.5, 9) + tree(1160, 790, 0.58, 7) + S.meadow(near, { seed: 28, k: 3000 }) + S.specks(90, 0, 1600, 860, 1190, 16) + tree(230, 960, 1.84, 4, 'sakura', { size: 7 }) + tree(1480, 930, 1.5, 12, 'sakura', { size: 8 }) + A.goza(170, 1010, 1240, 170) + S.vignette();
    g += cloud(760, 170, 0.85, { seed: 6, tint: ['#fff6e6', '#f6e0dc', '#c8b4cc'] }) + L.chochin(560, 420, 0.95) + L.chochin(1200, 400, 0.95);
    g += baa(330, 1130, 1.12, { sit: true, pose: 'hold', expr: 'happy', tap: true }) + jii(640, 1134, 1.16, { sit: true, arms: [20, -66], expr: 'happy', tap: true }) + iji(1120, 1136, 1.18, { sit: true, pose: 'hold', expr: 'joytears', tap: true }) + shiro(1390, 1150, 1.0, { pose: 'sit', expr: 'happy', flip: true, tap: true });
    g += e('gochiso', 880, 1160, 1, {}, A.jubako(-56, 0, 0.86) + A.sanshoku(74, 18, 0.86));
    return g + petals(19, 18, 60, 240, 1480, 680) + sparkles([[880, 900, 18], [500, 760, 16], [1260, 760, 16]]);
  }, story: [['bow', 'iji', { at: 500, deg: 8, n: 2, ms: 2200 }], ['wave', 'jii', { deg: 9, ms: 620 }], ['nod', 'jii', { n: 0, ms: 1500, deg: 6 }], ['nod', 'baa', { n: 0, ms: 1700, deg: 6 }], ['hop', 'iji', { at: 5200, n: 2, h: 18 }], ['hop', 'jii,baa', { at: 5400, n: 2, h: 18, gap: 160 }], ['hop', 'inu', { n: 0, h: 26, ms: 800, at: 1500 }]] },
] };

// おむすびころりん — 13ページの 場面・文章・うごき（うごかない物を先に、うごく部品をあとに書く）
'use strict';
const B = require('../../../tools/paint/base'), L = require('../../../tools/paint/land'), F = require('../../../tools/paint/folk'), A = require('./art');
const { P, LN, ell, box, taper, soft, op, bl, at, pv, rg, lg, solid, ground, S, T, e, rng } = B;
const { jii, baa, yoku, nezumi, ana, anaFront, tsuchi, mado, door } = A;
const { cloud, grass, flower, petals, sparkles } = T;
const FAR = [[-60, 706], [300, 690], [700, 714], [1100, 692], [1660, 708]], near = [[-60, 810], [400, 788], [900, 802], [1660, 790]];
const mts = (seed, c, mist) => S.range([[-60, 630], [130, 540], [320, 480], [520, 580], [720, 560], [920, 500], [1130, 440], [1330, 540], [1660, 620]], 706, c || '#8fa4c0', { seed, mist });
const tree = (x, y, s, seed, kind) => T.tree(x, y, s, { still: true, seed, kind });
const land = (seed, o = {}) => L.sky(o.sky || 'day', { sun: o.sun || [1380, 180, 54], seed, disc: o.disc }) + mts(seed + 1, o.mt, o.mist) + S.woods(694, { seed: seed + 4, pal: o.woods, mist: o.wm }) + S.meadow(FAR, { pal: o.far || 'far', k: 900 });
const EVE = { sky: 'eve', mt: '#a08ab0', mist: '#fbd9a8', woods: T.LEAF.eve, wm: '#fbe0ae', far: 'eve' }, EP = ['#5a5a36', '#85803f', '#b39d4e', '#dcc06c'];
const front = (l, r, pal) => grass(l, 1206, 1.4, { seed: 4, pal }) + flower(l + 80, 1202, 1.1) + grass(r, 1206, 1.4, { seed: 7, pal }) + flower(r - 80, 1204, 1.1, { color: '#c6b0de' });
const omu = (x, y, s, r = 0, o = {}) => e('omusubi', x, y, 1, o, `<g transform="rotate(${r})">${at(0, 60 * s, s, L.onigiri(0, 0, 1, { shadow: false }))}</g>`);
const both = (who, q) => [['wave', who, { ...q }], ['wave', who, { ...q, part: '.p-armL' }]];
// ねずみの くに
const kuni = (seed, o = {}) => tsuchi({ seed, ...o }) + mado(180, 400, 62, o.lit) + mado(1420, 400, 62, o.lit) + mado(520, 330, 46, o.lit) + mado(1090, 330, 46, o.lit) + door(330, 770, 1, o.lit) + door(1290, 770, 1, o.lit) + (o.lit === false ? '' : soft(ell(800, 950, 700, 260), '#ffd080', 0.34, 60)) + L.gloom(800, 760, '#1c0f0c', 0.62);
const lamps = l => l.map(q => L.chochin(q[0], q[1], q[2] || 1.1)).join('');

module.exports = { title: 'おむすびころりん', pages: [
  { label: 'おむすびと おじいさんと あなから かおを だす ねずみ', text: 'おむすびころりん', draw() { // 1
    let g = land(3, { sun: [300, 180, 54] }) + S.meadow(near, { seed: 9, k: 3000 }) + S.specks(120, 0, 1600, 860, 1190, 4) + tree(1360, 1020, 1.9, 4) + ana(1180, 1080, 1.3) + S.vignette();
    g += cloud(640, 150, 0.95, { seed: 2 }) + cloud(1010, 230, 0.65, { seed: 7 });
    g += nezumi(1180, 1130, 1.24, { c: 'red', pose: 'cheer', expr: 'happy', shadow: false, tap: true }) + `<g>${anaFront(1180, 1080, 1.3)}</g>`;
    g += jii(330, 1120, 1.4, { arms: [34, -84], expr: 'surprised', look: 3, tap: true }) + omu(800, 1010, 1.5, 14, { tap: true });
    return g + front(60, 1550) + sparkles([[690, 820, 20], [940, 860, 18], [1080, 820, 16]]);
  }, story: [['path', 'omusubi', { ms: 2600, pts: [[0, -330, -90, -400, 1], [0.4, -180, 10, -230, 1], [0.6, -100, -50, -140, 1], [0.8, -30, 0, -40, 1], [1, 0, 0, 0, 1]] }], ['rock', 'omusubi', { r: 7, ms: 900, at: 2600 }], ['from', 'nezumi', { y: 190, ms: 900, at: 2300 }], ...both('nezumi', { deg: 13, ms: 360, at: 3000 }), ['wave', 'jii', { deg: 9, ms: 420 }], ['hop', 'jii', { at: 900, n: 3, h: 26 }]] },

  { label: 'あさ、おばあさんから おべんとうを うけとる おじいさん', text: 'むかしむかし、やまの ふもとに\nやさしい おじいさんと おばあさんが いました。\n「はい、おべんとうの おむすびですよ」\n「ありがとう。いってきます」', draw() { // 2
    let g = land(6, { sky: 'morning', sun: [1240, 330, 56], mt: '#9aa4c8', mist: '#fbe2cc' }) + tree(1500, 850, 1.1, 9) + S.meadow(near, { seed: 12, k: 3000 }) + S.specks(80, 0, 1600, 860, 1190, 6) + S.pathway([[480, 850], [560, 930], [640, 1050], [620, 1220]], [[610, 850], [740, 930], [890, 1050], [980, 1220]]) + at(400, 860, 1.04, T.houseArt()) + S.vignette();
    g += [[1420, 520], [1480, 460], [1540, 540], [1560, 640], [1440, 620]].map(q => solid(ell(q[0], q[1], 17, 16), '#ec8436', { s: 7, hi: '#ffd890' })).join('');
    const W = ['#fff6e6', '#f6dcd4', '#c8b0cc']; g += cloud(660, 160, 0.9, { seed: 3, tint: W }) + cloud(1080, 150, 0.85, { seed: 8, tint: W }) + T.smoke(540, 340, 0.8) + S.birds([[840, 330, 1], [910, 300, 0.8]]);
    g += baa(820, 1120, 1.26, { arms: [10, -58], expr: 'happy', tap: true }) + jii(1220, 1120, 1.3, { arms: [58, -10], expr: 'happy', tap: true });
    g += e('bento', 1022, 960, 1.1, { tap: true }, solid('M-62 -10C-70 40 -40 54 0 54C40 54 70 40 62 -10C40 -34 -40 -34 -62 -10Z', '#5f9a7c', { s: 14, in: [[-34, 6], [-8, 24], [22, 8], [38, 30], [-24, 38], [4, -8]].map(q => P(ell(q[0], q[1], 5), '#f3f0d8', op(0.9))).join('') }) + [-1, 1].map(k => solid(`M0 -20C${k * 20} -62 ${k * 62} -58 ${k * 58} -36C${k * 50} -20 ${k * 20} -14 0 -20Z`, '#5f9a7c', { s: 8 })).join('') + solid(ell(0, -22, 13, 11), '#5f9a7c', { s: 5 }));
    return g + front(60, 1550);
  }, story: [['from', 'bento', { x: -70, y: 6, ms: 2200, at: 700 }], ['rock', 'bento', { y: 5, ms: 900 }], ['wave', 'baa', { deg: 5, ms: 900 }], ['wave', 'jii', { part: '.p-armL', deg: 5, ms: 900 }], ['nod', 'baa', { at: 600, n: 4, deg: 7 }], ['bow', 'jii', { at: 3000, deg: -7 }], ['hop', 'jii', { at: 5400, n: 2, h: 24 }]] },

  { label: 'やまで おべんとうを ひらく おじいさん', text: 'おじいさんは やまで しばかり。\nよいしょ、よいしょ、いっしょうけんめい。\n「さあ、おひるに しよう」', draw() { // 3
    let g = land(9, { sun: [1290, 180, 54] }) + S.meadow(near, { seed: 15, k: 3000 }) + S.specks(140, 0, 1600, 860, 1190, 9) + tree(260, 1040, 2.0, 11) + tree(1500, 800, 0.7, 5) + A.shiba(1290, 1090, 1.3) + S.vignette();
    g += cloud(760, 150, 0.95, { seed: 4 }) + cloud(1470, 260, 0.6, { seed: 9 });
    g += [[1120, 620, '#f6d678'], [980, 560, '#ffffff']].map(q => pv('x-fly', q[0], q[1], at(q[0], q[1], 1, [-1, 1].map(k => solid(`M0 0C${k * 8} -34 ${k * 44} -38 ${k * 40} -10C${k * 46} 14 ${k * 14} 24 0 4Z`, q[2], { s: 6 })).join('') + P(taper([[0, -14], [0, 2], [0, 18]], 6), '#5a4438')))).join('');
    g += jii(740, 1140, 1.62, { sit: true, expr: 'happy', arms: [-26, 26], frontProp: at(0, -118, 1, A.bento(0, 24, 1.1) + L.onigiri(-44, 12, 0.62, { shadow: false }) + L.onigiri(44, 12, 0.62, { shadow: false })), tap: true });
    return g + front(60, 1550) + sparkles([[620, 860, 16], [870, 860, 16]]);
  }, story: [['nod', 'jii', { n: 0, deg: 6, ms: 1600 }], ['rock', 'jii', { r: 1.4, ms: 1300 }], ['hop', 'jii', { at: 1500, n: 2, h: 14 }]] },

  { label: 'さかみちを ころがる おむすび', text: 'つつみを ひらいた そのとき、\nおむすびが ころん！\nころころ ころりん、さかみちを ころがります。', draw() { // 4
    const hill = [[-60, 640], [300, 670], [620, 760], [1000, 900], [1660, 1120]];
    let g = L.sky('day', { sun: [1300, 200, 56], seed: 12 }) + mts(13) + S.woods(694, { seed: 9 }) + S.meadow([[-60, 730], [800, 716], [1660, 726]], { pal: 'far', k: 1600, seed: 5 }) + tree(1430, 860, 0.7, 6) + tree(1250, 800, 0.44, 5) + tree(120, 700, 0.95, 11) + S.meadow(hill, { seed: 22, k: 3400 }) + S.specks(60, 0, 1600, 1120, 1190, 14);
    // さかみち
    const pth = 'M330 690C560 740 800 830 1010 930C1240 1040 1440 1110 1660 1180L1660 1250C1400 1210 1160 1130 940 1020C740 920 540 820 300 730Z'; const R = rng(4); g += soft(pth, '#6b7a40', 0.5, 5) + B.clip(pth, P(pth, '#e0c698') + Array.from({ length: 90 }, () => { const u = R(), x = 320 + u * 1300, y = 700 + u * 480 + R.pm(50); return soft(taper([[x, y], [x + 40, y + 16], [x + 90, y + 40]], R.in(4, 11)), R.pick(['#c4a576', '#f3e0b6', '#b8986c']), 0.5, 1); }).join('')) + S.rock(900, 1030, 30, 20, 4) + S.rock(1310, 1150, 36, 24, 6) + S.vignette();
    g += cloud(560, 160, 1, { seed: 6 }) + cloud(1010, 230, 0.7, { seed: 3 });
    g += jii(420, 790, 1.12, { arms: [40, -88], expr: 'surprised', look: 3, tap: true }) + omu(1100, 900, 1.2, 40, { tap: true });
    g += e('korokoro', 940, 850, 1, {}, [[0, 0, 60], [-60, -46, 44], [-116, -86, 32]].map(q => LN(`M${q[0] - q[2] * 0.4} ${q[1] - q[2]}q${q[2] * 0.7} ${q[2] * 0.3} ${q[2] * 0.6} ${q[2]}`, '#fffaf0', 9, op(0.8))).join(''));
    return g + grass(60, 1206, 1.4) + flower(170, 1204, 1.1) + flower(420, 1206, 1.0, { color: '#f6d678' }) + grass(600, 1212, 1.1, { seed: 8 });
  }, story: [['path', 'omusubi', { ms: 5200, n: 0, pts: [[0, -580, -290, -760, 0.8], [0.2, -400, -240, -560, 0.86], [0.3, -310, -170, -440, 0.9], [0.5, -120, -110, -200, 0.96], [0.6, -20, -20, -60, 1], [0.8, 180, 40, 220, 1.06], [1, 560, 230, 640, 1.16]] }], ['fade', 'korokoro', { a: 0.2, b: 1, ms: 700 }], ['hop', 'jii', { n: 0, h: 26, ms: 640 }], ['wave', 'jii', { deg: 11, ms: 320 }]] },

  { label: 'きの ねもとの あなに おちる おむすび', text: '「まてまて、おむすび！」\nころころ ころりん……すっとん！\nおむすびは、きの ねもとの あなに おちました。', draw() { // 5
    let g = land(15, { sun: [220, 180, 54] }) + S.meadow(near, { seed: 24, k: 3000 }) + S.specks(120, 0, 1600, 860, 1190, 16) + tree(1290, 1010, 2.2, 6) + ana(1000, 1090, 1.5) + S.vignette();
    g += cloud(540, 160, 1, { seed: 5 }) + cloud(860, 260, 0.6, { seed: 8 });
    g += omu(1000, 960, 1.16, 24, { tap: true }) + `<g>${anaFront(1000, 1090, 1.5)}</g>`;
    g += jii(390, 1120, 1.42, { arms: [50, -96], expr: 'open', look: 3, tilt: 5, tap: true });
    return g + front(60, 1550) + sparkles([[860, 960, 18], [1150, 960, 18]]);
  }, story: [['path', 'omusubi', { ms: 3000, n: 0, pts: [[0, -760, 40, -720, 1, 1], [0.24, -420, -60, -400, 1, 1], [0.34, -300, 40, -290, 1, 1], [0.5, -80, -110, -90, 1, 1], [0.66, 0, 60, 60, 0.9, 1], [0.76, 0, 200, 120, 0.7, 0], [1, 0, 200, 120, 0.7, 0]] }], ['from', 'jii', { x: -420, ms: 2200 }], ['rock', 'jii', { y: 9, r: 1.6, ms: 240, n: 9 }], ['hop', 'jii', { at: 2500, n: 1, h: 40 }], ['wave', 'jii', { deg: 10, ms: 380 }]] },

  { label: 'あなの なかから きこえる うたごえに みみを すます おじいさん', text: 'すると、あなの なかから\n「おむすび ころりん すっとんとん」\nかわいい うたごえが きこえてきます。\n「おや、たのしい うただねえ」', draw() { // 6
    let g = land(18, { sun: [300, 190, 54] }) + S.meadow(near, { seed: 27, k: 3000 }) + S.specks(120, 0, 1600, 860, 1190, 18) + tree(1330, 1000, 2.2, 6) + ana(1030, 1100, 1.5, { lit: true }) + soft(ell(1030, 1060, 260, 130), '#ffd98a', 0.32, 34) + S.vignette();
    g += cloud(620, 160, 0.95, { seed: 7 });
    g += jii(570, 1150, 1.5, { sit: true, front: true, arms: [14, -128], expr: 'happy', tilt: 9, tap: true });
    // うたごえ（おんぷ）
    const onpu = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="x-bub">` + LN('M22 0V-74', c, 8) + solid(ell(6, 2, 20, 15), c, { s: 6 }) + solid('M20 -78C40 -64 58 -56 54 -28C46 -46 34 -48 22 -48Z', c, { s: 4 }) + '</g></g>';
    return g + onpu(960, 900, 1.0, '#e8788a') + onpu(1080, 820, 0.86, '#f0a83c') + onpu(890, 760, 0.8, '#5fb0a4') + onpu(1010, 660, 0.7, '#7f8fd8') + front(60, 1550) + sparkles([[940, 1000, 18], [1130, 990, 18]]);
  }, story: [['nod', 'jii', { n: 0, deg: 7, ms: 1200 }], ['rock', 'jii', { r: 1.8, x: 6, ms: 1200 }], ['wave', 'jii', { deg: 4, ms: 600 }]] },

  { label: 'あなの なかへ ころがりおちる おじいさん', text: 'もっと ききたくて のぞきこむと……\nすってん ころりん！\nおじいさんも あなの なかへ ころころ ころりん。', draw() { // 7
    let g = tsuchi({ seed: 21, floor: false, roots: false }), R = rng(5);
    const tn = 'M-60 -60L420 -60C560 200 700 420 940 600C1180 780 1420 880 1680 940L1680 1260L1100 1260C860 1140 620 960 440 740C240 500 60 260 -60 120Z';
    g += soft(tn, '#1c0f0a', 0.6, 20) + B.clip(tn, P(tn, lg([[0, '#f3dca4'], [0.4, '#c89a62'], [1, '#d8a866']])) + Array.from({ length: 130 }, () => { const u = R(), x = 60 + u * 1450 + R.pm(170), y = 20 + u * 1080 + R.pm(130), l = R.in(60, 190); return soft(taper([[x, y], [x + l * 0.5, y + l * 0.44], [x + l, y + l * 0.8]], R.in(7, 26), { a: 0.1, b: 0.1 }), R.pick(['#b07c48', '#ecc88e', '#9a6a3c', '#f6dcae']), R.in(0.25, 0.5), 3); }).join('') + soft('M-60 -60L420 -60L900 620L500 760Z', '#fff6cc', 0.5, 60) + soft(ell(1500, 1130, 330, 190), '#ffcf70', 0.75, 60)) + L.gloom(800, 620, '#160b08', 0.55);
    // からだの まんなかを 中心に ころがす
    g += e('korori', 560, 560, 1, {}, `<g transform="rotate(-58)">${jii(0, 260, 1.24, { shadow: false, pose: 'cheer', expr: 'surprised', tap: true })}</g>`) + omu(1180, 960, 0.9, 60) + e('kaze', 0, 0, 1, {}, [[260, 220, 0], [420, 160, 1], [330, 420, 2], [980, 700, 3], [900, 880, 4]].map(q => P(taper([[q[0], q[1]], [q[0] + 70, q[1] + 66], [q[0] + 150, q[1] + 132]], 11), '#fffaf0', op(0.75))).join(''));
    return g + sparkles([[420, 240, 24], [760, 360, 20], [1080, 700, 20], [1330, 960, 22], [620, 980, 18]]);
  }, story: [['path', 'korori', { ms: 3600, n: 0, pts: [[0, -480, -560, -50, 0.8], [0.35, -160, -170, 80, 0.94], [0.7, 210, 130, 200, 1.04], [1, 900, 470, 330, 1.14]] }], ['path', 'omusubi', { ms: 3600, n: 0, pts: [[0, -760, -700, -360, 0.8], [0.35, -320, -330, 0, 0.94], [0.7, 60, 30, 360, 1.04], [1, 560, 210, 720, 1.14]] }], ['rock', 'kaze', { x: 18, y: 16, ms: 240 }], ...both('jii', { deg: 15, ms: 240 })] },

  { label: 'ねずみの くにで ねずみたちに むかえられる おじいさん', text: 'そこは ねずみの くに。\n「おいしい おむすびを ありがとう！」\nねずみたちが にこにこ でむかえて くれました。', draw() { // 8
    let g = kuni(24) + A.goza(420, 1020, 900, 150);
    g += lamps([[380, 170], [690, 120], [980, 120], [1240, 170]]);
    g += nezumi(1130, 900, 0.8, { c: 'green', pose: 'cheer', expr: 'happy', tap: true }) + nezumi(1350, 910, 0.82, { c: 'blue', pose: 'wave', expr: 'happy', tap: true });
    g += jii(500, 1140, 1.4, { sit: true, expr: 'happy', arms: [30, -60], tap: true });
    g += nezumi(860, 1140, 1.5, { c: 'purple', pose: 'hold', expr: 'happy', band: false, tap: true, front2: at(0, -42, 0.5, L.onigiri(0, 0, 1, { shadow: false })) }) + nezumi(1110, 1150, 1.3, { c: 'teal', pose: 'cheer', expr: 'happy', tap: true }) + nezumi(1370, 1140, 1.36, { c: 'yellow', pose: 'cheer', expr: 'happy', tap: true }) + nezumi(180, 1140, 1.24, { c: 'red', pose: 'cheer', expr: 'happy', tap: true });
    return g + sparkles([[700, 760, 18], [1000, 780, 18], [1240, 820, 16]]);
  }, story: [['from', 'jii', { y: -760, r: 50, ms: 900, ease: 'cubic-bezier(.4,.1,.7,1)' }], ['shake', 'jii', { deg: 2, at: 900, n: 5 }], ['from', 'nezumi,nezumi#1,nezumi#2,nezumi#3,nezumi#4,nezumi#5', { x: 40, y: 60, s: 0.2, o: 0, ms: 700, at: 1200, gap: 180 }], ['bow', 'nezumi#2', { at: 2900, n: 2, deg: 9 }], ['hop', 'nezumi,nezumi#1,nezumi#3,nezumi#4,nezumi#5', { n: 0, h: 30, ms: 620, at: 2400, gap: 90 }], ...both('nezumi#3', { deg: 13, ms: 330 }), ...both('nezumi#4', { deg: 13, ms: 330 }), ...both('nezumi#5', { deg: 13, ms: 330 }), ['nod', 'jii', { at: 3400, n: 5 }]] },

  { label: 'ねずみたちの もちつきと おどり', text: 'ぺったん、ぺったん、おもちつき。\nねずみたちは うたって おどって、\nおじいさんを おもてなし。', draw() { // 9
    let g = kuni(27);
    g += lamps([[300, 160], [560, 120], [1040, 120], [1300, 160]]);
    g += nezumi(620, 880, 0.8, { c: 'blue', pose: 'cheer', expr: 'happy', tap: true }) + nezumi(1390, 900, 0.86, { c: 'green', pose: 'cheer', expr: 'happy', tap: true }) + nezumi(1000, 860, 0.74, { c: 'purple', pose: 'cheer', expr: 'happy', tap: true });
    g += jii(300, 1140, 1.34, { sit: true, expr: 'happy', pose: 'pray', tap: true });
    g += T.smoke(930, 890, 0.8) + `<g>${A.usu(930, 1110, 1.5)}</g>` + nezumi(710, 1130, 1.46, { c: 'red', pose: 'hammer', arms: [24, -116], heldR: A.kine(), expr: 'happy', tap: true }) + nezumi(1150, 1130, 1.46, { c: 'teal', arms: [76, -30], expr: 'happy', tap: true }) + nezumi(1420, 1160, 1.2, { c: 'yellow', pose: 'cheer', expr: 'happy', tap: true });
    return g + sparkles([[840, 760, 20], [1030, 740, 20], [930, 660, 16]]);
  }, story: [['wave', 'nezumi#3', { deg: 22, ms: 520 }], ['wave', 'nezumi#4', { part: '.p-armL', deg: 14, ms: 520 }], ['hop', 'nezumi#3', { n: 0, h: 14, ms: 1040 }], ['hop', 'nezumi,nezumi#1,nezumi#2,nezumi#5', { n: 0, h: 34, ms: 620, gap: 150 }], ['rock', 'nezumi,nezumi#1,nezumi#2,nezumi#5', { r: 7, x: 14, ms: 620 }], ...both('nezumi#5', { deg: 13, ms: 310 }), ...both('nezumi#1', { deg: 13, ms: 310 }), ['nod', 'jii', { n: 0, deg: 7, ms: 1040 }], ['rock', 'jii', { r: 1.6, ms: 1040 }]] },

  { label: 'おおきい つづらと ちいさい つづら', text: '「おみやげを どうぞ」\nおおきい つづらと、ちいさい つづら。\n「わたしは ちいさいので じゅうぶんですよ」', draw() { // 10
    let g = kuni(30);
    g += lamps([[380, 170], [690, 120], [980, 120], [1240, 170]]);
    g += A.tsuzura(1290, 1060, 1.36, { name: 'ookii', tap: true }) + nezumi(1130, 890, 0.8, { c: 'green', pose: 'wave', expr: 'smile', tap: true });
    g += jii(420, 1130, 1.44, { sit: true, arms: [16, -62], expr: 'happy', look: 2, tap: true }) + soft(ell(780, 1090, 190, 90), '#fff0a8', 0.6, 34) + A.tsuzura(780, 1130, 0.72, { name: 'chiisai', tap: true });
    g += nezumi(1010, 1150, 1.46, { c: 'purple', arms: [72, -72], band: false, expr: 'open', tap: true }) + nezumi(1470, 1160, 1.2, { c: 'red', pose: 'cheer', expr: 'happy', tap: true }) + nezumi(150, 1150, 1.06, { c: 'blue', pose: 'wave', expr: 'happy', tap: true });
    return g + sparkles([[700, 960, 20], [870, 980, 20], [780, 900, 16]]);
  }, story: [['wave', 'nezumi#1', { deg: 9, ms: 600 }], ['wave', 'nezumi#1', { part: '.p-armL', deg: 9, ms: 600 }], ['hop', 'ookii', { at: 900, h: 20, n: 1 }], ['hop', 'chiisai', { at: 1700, h: 40, n: 2 }], ['wave', 'jii', { deg: 7, ms: 520, at: 2400 }], ['nod', 'jii', { n: 4, at: 2400 }], ['bow', 'nezumi#1', { at: 5200, n: 2 }], ['hop', 'nezumi#2,nezumi#3,nezumi', { n: 0, h: 26, ms: 680, gap: 120 }]] },

  { label: 'つづらの なかの こばんに よろこぶ おじいさんと おばあさん', text: 'いえに かえって ふたを あけると……\nきらきら きらきら、こばんが いっぱい！\nおばあさんも にっこり、おおよろこび。', draw() { // 11
    const out = L.sky('night', { seed: 6, stars: 50, moon: [900, 420, 160] });
    let g = L.room({ wall: ['#6a4c38', '#a87e56', '#94704a'], floor: ['#54392a', '#8a6242', '#6f4c34'], wood: '#54392a', glow: [800, 940, 480] }) + L.windowBox(1090, 230, 280, 270, out, { wood: '#54392a', bars: 3 }) + L.andon(170, 1000, 1.2) + L.gloom(800, 860, '#1a1022', 0.52);
    g += L.rays(800, 960, 640, 14, '#fff3b0', 50) + L.glow(800, 950, 400);
    g += A.tsuzura(800, 1140, 1.24, { name: 'tsuzura', open: true, inn: A.kobans(34, 118), tap: true }) + e('kobanA', 800, 1000, 1, {}, [[-110, -170, -20], [40, -230, 30], [130, -140, 10], [-40, -120, 40]].map(q => L.koban(q[0], q[1], 30, q[2])).join('')) + [[600, 1166, 10], [1010, 1160, -14], [1060, 1180, 20]].map(q => L.koban(q[0], q[1], 30, q[2])).join('');
    g += jii(400, 1140, 1.46, { sit: true, pose: 'open', arms: [40, -98], expr: 'happy', tap: true, front: true, heldR: `<g transform="translate(0 26)">${L.koban(0, 0, 30, 100)}</g>` }) + baa(1200, 1140, 1.42, { sit: true, pose: 'cheer', expr: 'happy', tap: true });
    return g + sparkles([[680, 760, 28], [930, 740, 30], [800, 640, 24], [620, 940, 20], [990, 920, 22], [800, 860, 18]]);
  }, story: [['path', 'kobanA', { ms: 1600, n: 0, pts: [[0, 0, 140, 0, 0.4, 0], [0.4, 0, -20, 6, 1, 1], [0.75, 0, 10, -6, 1.05, 1], [1, 0, 130, 0, 0.8, 0]] }], ['pop', 'tsuzura', { ms: 700 }], ['hop', 'jii', { n: 0, h: 22, ms: 760, at: 700 }], ['wave', 'jii', { deg: 8, ms: 380 }], ['hop', 'baa', { n: 0, h: 26, ms: 700, at: 900 }], ...both('baa', { deg: 11, ms: 350 })] },

  { label: 'ねこの まねを する よくばりじいさんと びっくりする ねずみたち', text: 'となりの よくばりじいさんも、\nまねを して あなへ ころりん。\n「にゃあお！」と ねこの まねを したら、\nねずみは びっくり。あかりが ふっと きえました。', draw() { // 12
    const D = s => L.tone(s, '#6a6ab4', 0.5);
    let g = D(kuni(33, { lit: false })) + soft(ell(620, 900, 420, 380), '#a8b0f0', 0.22, 60) + P(box(0, 0, 1600, 1200), '#140f30', op(0.24));
    // きえた ちょうちん
    const off = (x, y, s) => B.sway(x, y, s, LN('M0 0V24', '#3a3440', 4) + solid('M-23 26C-42 48 -42 74 -23 92L23 92C42 74 42 48 23 26Z', '#6a5a80', { s: 11, in: [38, 50, 62, 74].map(v => P(taper([[-40, v], [0, v + 5], [40, v]], 3), '#4a3e60', op(0.7))).join('') }) + P(box(-20, 20, 40, 8), '#2a2434') + P(box(-20, 90, 40, 8), '#2a2434'));
    g += off(380, 170, 1.1) + off(690, 120, 1.1) + off(980, 120, 1.1) + off(1240, 170, 1.1);
    g += L.tone(yoku(540, 1140, 1.56, { arms: [124, -124], expr: 'open', crown: A.neko(), tap: true }), '#a0a4e8', 0.36);
    const Z = s => L.tone(s, '#9094e0', 0.4);
    g += Z(nezumi(960, 1130, 1.36, { c: 'red', pose: 'cheer', expr: 'surprised', tap: true }) + nezumi(1190, 1160, 1.3, { c: 'teal', pose: 'both', expr: 'surprised', tap: true }) + nezumi(1420, 1120, 1.3, { c: 'yellow', pose: 'cheer', expr: 'surprised', tap: true }) + nezumi(1090, 910, 0.8, { c: 'green', pose: 'cheer', expr: 'surprised', tap: true }));
    // びっくりの しるし
    return g + [[960, 830], [1190, 880], [1420, 820]].map(q => `<g class="x-glow" style="transform-origin:${q[0]}px ${q[1]}px">${[-0.6, 0, 0.6].map(a => P(taper([[q[0] + Math.sin(a) * 26, q[1] - Math.cos(a) * 26], [q[0] + Math.sin(a) * 46, q[1] - Math.cos(a) * 46], [q[0] + Math.sin(a) * 66, q[1] - Math.cos(a) * 66]], 11), '#fff6c8', op(0.9))).join('')}</g>`).join('');
  }, story: [...both('yoku', { deg: 12, ms: 420 }), ['hop', 'yoku', { n: 0, h: 18, ms: 840 }], ['nod', 'yoku', { n: 0, deg: 8, ms: 840 }], ['shake', 'nezumi,nezumi#1,nezumi#2,nezumi#3', { deg: 2.4, n: 0, ms: 110, at: 600 }], ['hop', 'nezumi,nezumi#1,nezumi#2,nezumi#3', { h: 66, n: 2, ms: 480, at: 500, gap: 60 }], ['to', 'nezumi,nezumi#1,nezumi#2,nezumi#3', { x: 80, ms: 2600, at: 2400 }]] },

  { label: 'ゆうやけの なか、みんなで おむすびを たべる', text: '「ごめんなさい」と よくばりじいさん。\nみんなで おむすびを わけあって、なかよしに。\nおむすび ころりん すっとんとん。おしまい。', draw() { // 13
    let g = land(36, { ...EVE, sun: [900, 470, 64] }) + at(230, 830, 0.72, T.houseArt({ evening: true, seed: 4 })) + S.meadow(near, { seed: 38, k: 3000, pal: 'eve' }) + S.specks(90, 0, 1600, 860, 1190, 22, ['#ffe3d0', '#f6b0a8', '#f7cf6e', '#e2a8c0']) + tree(1490, 950, 1.5, 6, 'eve') + A.goza(190, 1030, 1210, 150) + S.vignette('#5a2f3a', 0.3);
    const W = ['#ffe3bd', '#f2b7a0', '#a9789a']; g += cloud(560, 180, 0.95, { seed: 5, tint: W }) + cloud(1210, 170, 0.8, { seed: 8, tint: W });
    const og = s => at(0, 0, s, L.onigiri(0, 0, 1, { shadow: false }));
    g += baa(250, 1120, 1.14, { sit: true, expr: 'happy', frontProp: at(0, -168, 1, og(0.5)), arms: [-30, 30], tap: true }) + jii(540, 1130, 1.2, { sit: true, expr: 'happy', arms: [16, -66], tap: true }) + yoku(1120, 1130, 1.24, { sit: true, expr: 'joytears', pose: 'hold', frontProp: at(0, -166, 1, og(0.52)), tap: true });
    g += e('sara', 800, 1120, 1, {}, solid(ell(0, 0, 130, 24), '#f3ece0', { s: 8 }) + L.onigiri(-54, -4, 0.7, { shadow: false }) + L.onigiri(54, -4, 0.7, { shadow: false }) + L.onigiri(0, 8, 0.76, { shadow: false }));
    g += nezumi(700, 1176, 0.98, { c: 'purple', band: false, pose: 'cheer', expr: 'happy', tap: true }) + nezumi(930, 1176, 0.98, { c: 'red', pose: 'hold', front2: at(0, -46, 0.42, L.onigiri(0, 0, 1, { shadow: false })), expr: 'happy', tap: true }) + nezumi(1340, 1170, 1.0, { c: 'teal', pose: 'cheer', expr: 'happy', tap: true }) + nezumi(1500, 1180, 0.92, { c: 'yellow', pose: 'wave', expr: 'happy', tap: true });
    return g + sparkles([[800, 900, 20], [480, 720, 16], [1000, 780, 18], [1260, 860, 16]]) + grass(60, 1206, 1.4, { seed: 4, pal: EP });
  }, story: [['bow', 'yoku', { at: 500, n: 2, deg: 8, ms: 2200 }], ['nod', 'jii', { n: 0, deg: 6, ms: 1300 }], ['wave', 'jii', { deg: 8, ms: 650 }], ['nod', 'baa', { n: 0, deg: 5, ms: 1500 }], ['hop', 'nezumi,nezumi#1,nezumi#2,nezumi#3', { n: 0, h: 30, ms: 640, gap: 130 }], ...both('nezumi', { deg: 13, ms: 320 }), ...both('nezumi#2', { deg: 13, ms: 320 }), ['hop', 'yoku', { at: 5200, n: 2, h: 16 }]] },
] };

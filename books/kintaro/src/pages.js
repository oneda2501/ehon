// きんたろう — 13ページの 場面・文章・うごき（うごかない物を先に、うごく部品をあとに書く）
'use strict';
const B = require('../../../tools/paint/base'), L = require('../../../tools/paint/land'), F = require('../../../tools/paint/folk'), A = require('./art');
const { P, LN, ell, box, taper, soft, op, bl, at, pv, rg, lg, solid, S, T, e, rng } = B;
const { kintaro, kuma, usagi, shika, saru, okaa, samurai } = A;
const { cloud, grass, flower, petals, sparkles } = T;
const FAR = [[-60, 706], [300, 690], [700, 714], [1100, 692], [1660, 708]], near = [[-60, 810], [400, 788], [900, 802], [1660, 790]];
const mts = (seed, c, mist) => S.range([[-60, 620], [140, 520], [300, 470], [480, 580], [700, 540], [900, 600], [1160, 520], [1380, 450], [1660, 580]], 706, c || '#8fa2c4', { seed, mist });
const fuji = (x, seed, c, mist) => S.range(S.FUJI(x, 696, 480, 320), 706, c || '#8099bd', { snow: true, seed, amp: 13, mist });
const tree = (x, y, s, seed, kind) => T.tree(x, y, s, { still: true, seed, kind });
const sugi = l => l.map(q => at(q[0], q[1], q[2], pineArt(q[3], q[4]))).join('');
const pineArt = (seed, f) => { const s = L.snowpine(seed, {}).replace(/#fbfaf8|#ffffff|#dfe6f0|#b4c2da/g, m => ({ '#fbfaf8': '#5a9068', '#ffffff': '#8cb884', '#dfe6f0': '#4b8060', '#b4c2da': '#2f5f50' })[m]); return f ? f(s) : s; };
const EVE = { sky: 'eve', mt: '#a08ab0', mist: '#fbd9a8', woods: T.LEAF.eve, wm: '#fbe0ae', far: 'eve' }, EP = ['#5a5a36', '#85803f', '#b39d4e', '#dcc06c'];
const land = (seed, o = {}) => L.sky(o.sky || 'day', { sun: o.sun || [1380, 180, 54], seed, disc: o.disc, stars: o.stars, moon: o.moon }) + mts(seed + 1, o.mt, o.mist) + (o.fuji ? fuji(o.fuji, seed + 2, o.fc, o.mist) : '') + S.woods(694, { seed: seed + 4, pal: o.woods, mist: o.wm }) + S.meadow(FAR, { pal: o.far || 'far', k: 900 });
const front = (l, r, pal) => grass(l, 1206, 1.4, { seed: 4, pal }) + flower(l + 80, 1202, 1.1) + flower(l + 160, 1206, 0.9, { color: '#f6d678' }) + grass(r, 1206, 1.4, { seed: 7, pal }) + flower(r - 80, 1204, 1.1, { color: '#c6b0de' });
const cho = l => l.map(q => pv('x-fly', q[0], q[1], at(q[0], q[1], q[3] || 1, [-1, 1].map(k => solid(`M0 0C${k * 8} -34 ${k * 44} -38 ${k * 40} -10C${k * 46} 14 ${k * 14} 24 0 4Z`, q[2], { s: 6 })).join('') + P(taper([[0, -14], [0, 2], [0, 18]], 6), '#5a4438')))).join('');
const bothArms = (who, q) => [['wave', who, { ...q }], ['wave', who, { ...q, part: '.p-armL' }]];

module.exports = { title: 'きんたろう', pages: [
  { label: 'くまに のった きんたろうと やまの ともだち', text: 'きんたろう', draw() { // 1
    let g = land(3, { sun: [330, 190, 54], fuji: 1130 }) + tree(90, 850, 1.15, 4) + tree(1530, 850, 1.05, 9) + S.meadow([[-60, 880], [300, 850], [800, 836], [1300, 850], [1660, 880]], { seed: 9, k: 3000 }) + S.specks(110, 0, 1600, 880, 1190, 4) + S.vignette();
    g += cloud(640, 150, 0.95, { seed: 2 }) + cloud(1300, 130, 0.8, { seed: 7 }) + cho([[420, 640, '#f6d678', 1], [1240, 600, '#ffffff', 0.9]]);
    g += shika(1200, 1040, 1.1, { expr: 'happy', flip: true, tap: true });
    g += kuma(730, 1130, 1.42, { pose: 'four', expr: 'happy', tap: true, rider: `<g transform="translate(-30 -222)">${kintaro(0, 0, 0.98, { pose: 'ride', expr: 'happy', shadow: false })}</g>` });
    g += saru(270, 1140, 1.24, { pose: 'cheer', expr: 'happy', tap: true }) + usagi(1300, 1150, 1.34, { pose: 'wave', expr: 'happy', tap: true });
    return g + front(60, 1540) + sparkles([[560, 420, 18], [860, 380, 18]]);
  }, story: [['from', 'kuma', { x: -260, ms: 3000 }], ['walk', 'kuma', { ms: 520 }], ['wave', 'kintaro', { deg: 13, ms: 420 }], ['hop', 'saru', { n: 0, h: 34, ms: 720 }], ...bothArms('saru', { deg: 12, ms: 360 }), ['hop', 'usagi', { n: 0, h: 60, ms: 760 }], ['nod', 'shika', { n: 0, ms: 1500, deg: 6 }]] },

  { label: 'あさやけの やまの いえで、あかちゃんを だく おかあさん', text: 'むかし むかし、あしがらやまの やまおくに、\nきんたろうという げんきな あかちゃんが\nおかあさんと くらしていました。', draw() { // 2
    let g = land(6, { sky: 'morning', sun: [1330, 380, 58], mt: '#9aa4c8', mist: '#fbe2cc' }) + sugi([[110, 830, 1.1, 3], [270, 790, 0.7, 5], [1500, 840, 1.2, 7], [1340, 790, 0.66, 9]]) + S.meadow(near, { seed: 12, k: 3000 }) + S.specks(70, 0, 1600, 860, 1190, 6) + S.pathway([[540, 850], [590, 930], [590, 1050], [500, 1220]], [[660, 850], [770, 930], [860, 1050], [890, 1220]]) + at(570, 880, 1.14, T.houseArt({ evening: true })) + S.vignette();
    const W = ['#fff6e6', '#f6dcd4', '#c8b0cc']; g += cloud(420, 160, 0.95, { seed: 3, tint: W }) + cloud(1060, 150, 0.9, { seed: 8, tint: W }) + T.smoke(720, 330, 0.8);
    const akachan = `<g transform="rotate(-20)">` + solid('M-96 -20C-104 -66 -60 -82 -20 -78C40 -74 104 -50 112 -14C108 26 40 38 -20 36C-66 34 -92 16 -96 -20Z', '#d8443a', { s: 14, in: P(taper([[-30, -80], [-12, -20], [-28, 36]], 9, { a: 0.9, b: 0.9 }), '#eab93e') + solid(ell(40, -20, 21), '#eab93e', { s: 7, hi: '#fff4b8' }) }) + '</g>' + at(-66, -4, 0.54, F.head({ hair: 'okappa', knot: '#d8443a', expr: 'happy', skin: '#f6c8a2', cheek: '#ee6a58' }, 'child'));
    g += okaa(1130, 1130, 1.44, { arms: [-34, 34], frontProp: at(6, -176, 1.02, akachan), expr: 'gentle', tap: true });
    return g + front(60, 1540) + sparkles([[960, 760, 18], [1290, 720, 18], [1140, 560, 14]]);
  }, story: [['rock', 'okaa', { r: 2.2, ms: 1500 }], ['nod', 'okaa', { n: 0, deg: -6, ms: 2800 }]] },

  { label: 'まさかりを かついで はしる きんたろう', text: 'きんたろうは とっても ちからもち。\nおおきな まさかりを かついで、\nやまを どんどこ かけまわります。', draw() { // 3
    let g = land(9, { sun: [220, 180, 54], fuji: 980 }) + tree(1480, 850, 1.2, 6) + tree(1230, 780, 0.5, 5) + sugi([[140, 800, 0.7, 3], [250, 780, 0.5, 5]]) + S.meadow(near, { seed: 15, k: 3000 }) + S.specks(110, 0, 1600, 860, 1190, 9) + S.vignette();
    g += cloud(560, 160, 1, { seed: 4 }) + cloud(1180, 140, 0.8, { seed: 9 }) + cho([[430, 660, '#ffffff', 0.9], [1120, 600, '#f6d678', 1]]);
    g += usagi(1330, 1120, 1.3, { pose: 'cheer', expr: 'happy', tap: true });
    g += e('kemuri', 420, 1130, 1, { paint: 'wash' }, [[-60, 0, 44], [10, -10, 54], [70, 4, 40], [-120, 8, 28]].map(q => soft(ell(q[0], q[1], q[2], q[2] * 0.62), '#f3e8cc', 0.8, 8)).join(''));
    return g + kintaro(740, 1130, 1.86, { pose: 'run', arms: [44, -126], heldBack: A.masakari(), expr: 'happy', tap: true }) + front(60, 1550);
  }, story: [['from', 'kintaro', { x: -900, ms: 2600, ease: 'cubic-bezier(.25,.6,.4,1)' }], ['walk', 'kintaro', { ms: 260 }], ['path', 'kemuri', { ms: 900, n: 0, pts: [[0, 60, 0, 0, 0.5, 0], [0.3, 0, 0, 0, 1, 0.9], [1, -90, -20, 0, 1.4, 0]] }], ['hop', 'usagi', { n: 0, h: 60, ms: 700 }], ...bothArms('usagi', { deg: 12, ms: 340 })] },

  { label: 'はなの さく のはらで あつまる きんたろうと どうぶつたち', text: 'やまの ともだちは、くまに うさぎ、\nさるに しか。\nみんな きんたろうが だいすきです。', draw() { // 4
    let g = land(12, { sun: [1180, 170, 52] }) + tree(1480, 880, 1.36, 13) + tree(80, 800, 0.8, 6) + S.meadow(near, { seed: 19, k: 3000 }) + S.specks(200, 0, 1600, 850, 1190, 12) + S.vignette();
    g += cloud(340, 160, 1, { seed: 6 }) + cloud(880, 130, 0.75, { seed: 3 }) + cho([[640, 560, '#f2a9b8', 1], [990, 520, '#f6d678', 0.9], [160, 620, '#ffffff', 0.9]]);
    g += kuma(370, 1110, 1.34, { pose: 'wave', expr: 'happy', tap: true }) + shika(1230, 1080, 1.3, { expr: 'happy', flip: true, tap: true });
    g += kintaro(800, 1136, 1.62, { pose: 'cheer', expr: 'happy', tap: true }) + usagi(570, 1156, 1.26, { pose: 'wave', expr: 'happy', tap: true }) + saru(1050, 1156, 1.24, { pose: 'wave', expr: 'happy', tap: true });
    return g + front(60, 1550) + petals(9, 8, 60, 300, 1440, 560);
  }, story: [['hop', 'kintaro', { n: 0, h: 44, ms: 760 }], ...bothArms('kintaro', { deg: 11, ms: 380 }), ['wave', 'kuma', { deg: 13, ms: 480 }], ['hop', 'kuma', { n: 3, at: 800, h: 20 }], ['hop', 'usagi', { n: 0, h: 60, ms: 680 }], ['hop', 'saru', { n: 0, h: 36, ms: 740 }], ['wave', 'saru', { ms: 380 }], ['nod', 'shika', { n: 0, ms: 1400 }]] },

  { label: 'さると すもうを とる きんたろう', text: '「みんなで すもうを とろう！」\nはっけよい、のこった、のこった！\nうさぎも さるも、ころりん ころりん。', draw() { // 5
    let g = land(15, { sun: [1330, 180, 54] }) + tree(110, 850, 1.2, 9) + tree(1500, 850, 1.05, 4) + S.meadow(near, { seed: 22, k: 3000 }) + S.specks(90, 0, 1600, 860, 1190, 14) + A.dohyo(800, 1060, 540, 112) + S.vignette();
    g += cloud(420, 160, 0.95, { seed: 5 }) + cloud(960, 140, 0.8, { seed: 8 });
    g += kuma(330, 950, 0.98, { pose: 'cheer', expr: 'happy', tap: true }) + shika(1330, 950, 0.96, { expr: 'happy', flip: true, tap: true });
    g += saru(960, 1100, 1.4, { pose: 'reach', expr: 'open', flip: true, tap: true }) + kintaro(720, 1110, 1.56, { pose: 'push', expr: 'brave', tap: true });
    g += `<g transform="translate(400 1160) rotate(-66)">${usagi(0, 0, 1.16, { pose: 'cheer', expr: 'happy', shadow: false, tap: true })}</g>`;
    return g + front(60, 1550);
  }, story: [['rock', 'kintaro', { x: 16, r: 1.4, ms: 420 }], ['rock', 'saru', { x: 16, r: 3, ms: 420 }], ['path', 'saru', { ms: 5200, at: 1800, n: 0, add: 1, pts: [[0, 0, 0, 0], [0.4, 0, 0, 0], [0.55, 120, -40, 180], [0.7, 210, 0, 360], [0.85, 210, 0, 360], [1, 0, 0, 360]] }], ['shake', 'usagi', { deg: 6, ms: 260, n: 0 }], ['hop', 'kuma', { n: 0, h: 18, ms: 700 }], ...bothArms('kuma', { deg: 10, ms: 350 }), ['nod', 'shika', { n: 0, ms: 1100 }]] },

  { label: 'おおきな まるたを もちあげて はこぶ きんたろう', text: 'あるひ、かわへ いくと、はしが ながされて\nむこうへ わたれません。\n「まかせて！」 きんたろうは おおきな まるたを\nよいしょ、よいしょと はこびました。', draw() { // 6
    let g = land(18, { sun: [260, 180, 54] }) + S.meadow([[-60, 740], [800, 726], [1660, 742]], { seed: 24, k: 900, pal: 'far' }) + S.water('M0 780H1600V950H0Z', 780, 950, { seed: 6, k: 500 }) + S.meadow([[-60, 930], [400, 906], [900, 920], [1660, 900]], { seed: 25, k: 2400 }) + tree(1500, 960, 1.3, 6) + S.specks(90, 0, 1600, 960, 1190, 16) + S.vignette();
    // こわれた はしの くい
    g += [[900, 900], [960, 906]].map(q => L.beam(q[0], q[1] - 70, 22, 80, '#7a5a44', 3)).join('') + [[900, 780], [960, 780]].map(q => L.beam(q[0], q[1] - 40, 16, 46, '#7a5a44', 3)).join('');
    g += cloud(640, 160, 0.95, { seed: 7 }) + cloud(1180, 150, 0.8, { seed: 4 }) + S.glints(8, 60, 1540, 800, 890, 6);
    g += e('maruta', 600, 412, 1.1, { tap: true }, A.maruta(900, 62));
    g += kintaro(600, 1130, 1.6, { pose: 'lift', L: 196, arms: [168, -168], expr: 'brave', tap: true }) + saru(1090, 1130, 1.24, { pose: 'cheer', expr: 'happy', tap: true }) + usagi(1300, 1150, 1.24, { pose: 'cheer', expr: 'happy', tap: true });
    return g + front(60, 1550) + sparkles([[330, 620, 16], [880, 620, 16]]);
  }, story: [['from', 'kintaro,maruta', { x: -420, ms: 5200, ease: 'linear' }], ['walk', 'kintaro', { ms: 480 }], ['rock', 'maruta', { y: 7, r: 1.2, ms: 480 }], ['hop', 'saru', { n: 0, h: 36, ms: 700 }], ...bothArms('saru', { deg: 12, ms: 350 }), ['hop', 'usagi', { n: 0, h: 50, ms: 640 }], ...bothArms('usagi', { deg: 12, ms: 320 })] },

  { label: 'まるたの はしを わたる どうぶつたち', text: 'どしん！ まるたの はしの できあがり。\nさあ、みんなで わたろう。\nそろり、そろり。', draw() { // 7
    let g = land(21, { sun: [1380, 170, 52] }) + S.water('M0 760H1600V1220H0Z', 760, 1220, { seed: 8, k: 1100 });
    const bankL = 'M-60 850C120 850 300 880 400 960C470 1030 440 1130 400 1230L-60 1230Z', bankR = 'M1660 780C1460 780 1250 800 1190 870C1150 930 1260 990 1420 1020C1520 1036 1600 1040 1660 1040Z';
    const bank = (d, sd) => soft(d, '#24485a', 0.5, 12) + B.clip(d, S.meadow([[-60, 780], [800, 770], [1660, 780]], { seed: sd, k: 3000 }));
    g += bank(bankR, 4) + tree(1530, 880, 0.9, 6) + bank(bankL, 6) + S.rock(420, 1040, 60, 44, 3) + S.rock(1210, 930, 50, 36, 5) + S.rock(450, 1130, 70, 50, 7) + S.vignette();
    g += cloud(300, 160, 1, { seed: 8 }) + cloud(900, 130, 0.75, { seed: 5 }) + S.glints(12, 520, 1540, 1000, 1180, 7);
    g += `<g><g transform="translate(790 960) rotate(-7)">${soft(ell(0, 70, 470, 24), '#1f4a66', 0.5, 12)}${A.maruta(960, 46)}</g></g>`;
    g += kintaro(1330, 940, 1.14, { pose: 'cheer', expr: 'happy', tap: true }) + shika(1030, 888, 0.92, { expr: 'smile', tap: true }) + usagi(790, 920, 0.94, { pose: 'cheer', expr: 'smile', tap: true }) + saru(570, 950, 0.98, { pose: 'cheer', expr: 'open', tap: true }) + kuma(240, 1130, 1.24, { pose: 'wave', expr: 'happy', tap: true });
    return g + grass(60, 1206, 1.4, { seed: 4 }) + flower(340, 1204, 1.0);
  }, story: [['from', 'shika,usagi,saru', { x: -90, y: 11, ms: 9000, ease: 'linear' }], ['rock', 'shika', { y: 4, r: 1.2, ms: 700 }], ['rock', 'usagi', { y: 7, r: 4, ms: 620 }], ['rock', 'saru', { y: 6, r: 4, ms: 680 }], ...bothArms('usagi', { deg: 9, ms: 310 }), ...bothArms('saru', { deg: 9, ms: 340 }), ...bothArms('kintaro', { deg: 11, ms: 400 }), ['hop', 'kintaro', { n: 0, h: 24, ms: 800 }], ['wave', 'kuma', { deg: 12, ms: 500 }]] },

  { label: 'まるたから すべった うさぎに てを のばす きんたろう', text: 'あっ！ うさぎさんが すべって、\nかわに おちそう！\nきんたろうは さっと てを のばして、\nたすけました。', draw() { // 8
    let g = L.sky('day', { seed: 24, sun: [1400, 150, 50] }) + mts(25) + S.woods(560, { seed: 7 }).replace(/$/, '') + S.water('M0 580H1600V1220H0Z', 580, 1220, { seed: 10, k: 1300 }) + S.vignette();
    g += cloud(360, 150, 0.95, { seed: 6 }) + cloud(1020, 120, 0.7, { seed: 3 }) + S.glints(16, 60, 1540, 960, 1180, 8);
    g += `<g><g transform="translate(800 830) rotate(-6)">${soft(ell(0, 130, 900, 40), '#1f4a66', 0.45, 20)}${A.maruta(1900, 96)}</g></g>`;
    g += kintaro(640, 790, 1.7, { pose: 'reach', arms: [70, -64], expr: 'surprised', look: 4, tilt: 5, tap: true });
    g += `<g transform="translate(1010 1010) rotate(20)">${usagi(0, 0, 1.5, { arms: [142, -60], expr: 'surprised', shadow: false, ear: 20, tap: true })}</g>`;
    // しぶき
    g += e('shibuki', 1000, 1100, 1, {}, [[-90, -30, 15], [-60, -66, 11], [90, -40, 15], [60, -76, 10], [-120, 0, 10], [124, -8, 11], [0, -20, 9]].map(q => solid(`M${q[0]} ${q[1] - q[2] * 1.5}C${q[0] + q[2]} ${q[1]} ${q[0] + q[2] * 0.7} ${q[1] + q[2]} ${q[0]} ${q[1] + q[2]}C${q[0] - q[2] * 0.7} ${q[1] + q[2]} ${q[0] - q[2]} ${q[1]} ${q[0]} ${q[1] - q[2] * 1.5}Z`, '#bfe6f4', { s: 5, hi: '#fff' })).join('') + LN('M-130 20Q0 60 130 20', '#fbfdf6', 9, op(0.8) + bl(1)) + LN('M-180 26Q0 90 180 26', '#fbfdf6', 6, op(0.5) + bl(1)));
    return g;
  }, story: [['path', 'usagi', { ms: 2600, pts: [[0, -40, -330, -40, 1], [0.3, 0, -160, 10, 1], [0.6, 0, 40, 14, 1], [0.8, 0, 10, -4, 1], [1, 0, 0, 0, 1]] }], ['rock', 'usagi', { r: 5, x: 5, ms: 520, at: 2600 }], ['from', 'kintaro', { x: -520, ms: 1500, at: 200 }], ['rock', 'kintaro', { r: 1.6, x: 5, ms: 520, at: 2600 }], ['path', 'shibuki', { ms: 1500, n: 0, pts: [[0, 0, 30, 0, 0.7, 0], [0.35, 0, -14, 0, 1.05, 1], [1, 0, 26, 0, 1.15, 0]] }]] },

  { label: 'くまと すもうを とる きんたろう', text: '「ありがとう、きんたろう！」\nこんどは くまさんと すもうです。\nはっけよい……どすこい、どすこい！', draw() { // 9
    let g = land(27, { sun: [1290, 190, 54], fuji: 760 }) + tree(90, 830, 1.0, 9) + tree(1540, 830, 1.0, 4) + S.meadow(near, { seed: 28, k: 3000 }) + S.specks(80, 0, 1600, 860, 1190, 18) + A.dohyo(800, 1070, 590, 118) + S.vignette();
    g += cloud(330, 160, 0.95, { seed: 7 }) + cloud(960, 130, 0.8, { seed: 5 });
    g += usagi(200, 990, 0.98, { pose: 'cheer', expr: 'happy', tap: true }) + saru(1210, 960, 0.94, { pose: 'cheer', expr: 'happy', tap: true }) + shika(1420, 960, 0.9, { expr: 'happy', flip: true, tap: true });
    g += kuma(930, 1120, 1.4, { pose: 'push', expr: 'effort', tap: true }) + kintaro(640, 1130, 1.62, { pose: 'push', expr: 'brave', tap: true });
    return g + front(60, 1550) + e('ase', 780, 560, 1, {}, [[-46, 0, -30], [0, -20, 0], [46, 0, 30]].map(q => `<g transform="translate(${q[0]} ${q[1]}) rotate(${q[2]})">${solid('M0 -22C13 0 9 16 0 16C-9 16 -13 0 0 -22Z', '#a8d8ef', { s: 5, hi: '#fff' })}</g>`).join(''));
  }, story: [['rock', 'kuma', { x: 18, r: 1.6, ms: 520 }], ['rock', 'kintaro', { x: 18, r: 1.6, ms: 520 }], ['path', 'ase', { ms: 900, n: 0, pts: [[0, 0, 30, 0, 0.6, 0], [0.4, 0, 0, 0, 1, 1], [1, 0, -30, 0, 1.2, 0]] }], ['hop', 'usagi', { n: 0, h: 44, ms: 620 }], ...bothArms('usagi', { deg: 12, ms: 310 }), ['hop', 'saru', { n: 0, h: 30, ms: 680 }], ...bothArms('saru', { deg: 12, ms: 340 }), ['nod', 'shika', { n: 0, ms: 1000 }]] },

  { label: 'よろこぶ きんたろうと しりもちを ついて わらう くま', text: 'ぐぐぐっと ふんばって、えいっ！\nきんたろうの かち！\nくまさんも 「つよいなあ」と にっこり。', draw() { // 10
    let g = land(30, { ...EVE, sun: [1150, 480, 62] }) + S.meadow(near, { seed: 31, k: 3000, pal: 'eve' }) + S.specks(80, 0, 1600, 860, 1190, 20, ['#ffe3d0', '#f6b0a8', '#f7cf6e', '#e2a8c0']) + A.dohyo(800, 1070, 590, 118) + S.vignette('#5a2f3a', 0.3);
    const W = ['#ffe3bd', '#f2b7a0', '#a9789a']; g += cloud(360, 180, 0.95, { seed: 5, tint: W }) + cloud(1290, 170, 0.8, { seed: 8, tint: W });
    g += shika(230, 970, 0.94, { expr: 'happy', tap: true }) + usagi(300, 1130, 1.1, { pose: 'cheer', expr: 'happy', tap: true }) + saru(1420, 1110, 1.16, { pose: 'cheer', expr: 'happy', tap: true });
    g += kuma(1090, 1120, 1.3, { pose: 'sit', expr: 'happy', tap: true }) + kintaro(650, 1130, 1.7, { pose: 'cheer', expr: 'happy', tap: true });
    const R = rng(8); let c = ''; for (let i = 0; i < 16; i++) { const x = Math.round(140 + R() * 1320), y = Math.round(230 + R() * 420); c += pv('pet', x, y, `<g transform="translate(${x} ${y}) rotate(${i * 40})">${solid(box(-10, -7, 20, 14), ['#e8685c', '#f2cf58', '#8fc06a', '#8fc3d8', '#f2a9b8'][i % 5], { s: 4, e: 0.2 })}</g>`); }
    return g + c + front(60, 1550, EP) + sparkles([[470, 560, 24], [840, 540, 24], [650, 430, 20]]);
  }, story: [['hop', 'kintaro', { n: 0, h: 66, ms: 760 }], ...bothArms('kintaro', { deg: 12, ms: 380 }), ['from', 'kuma', { x: -200, y: -60, r: -20, ms: 900 }], ['rock', 'kuma', { r: 1.8, ms: 900, at: 1000 }], ['wave', 'kuma', { deg: 12, ms: 480 }], ['hop', 'usagi', { n: 0, h: 60, ms: 640 }], ['hop', 'saru', { n: 0, h: 40, ms: 700 }], ...bothArms('saru', { deg: 12, ms: 350 }), ['nod', 'shika', { n: 0, ms: 1100 }]] },

  { label: 'ゆうやけの みちに あらわれた おさむらいさま', text: 'そこへ、みやこの おさむらいさまが\nとおりかかりました。\n「なんと ちからもちで、やさしい こだろう」', draw() { // 11
    let g = land(33, { ...EVE, sun: [620, 470, 60], fuji: 1100, fc: '#9a83aa' }) + tree(1540, 860, 1.1, 8, 'eve') + S.meadow(near, { seed: 34, k: 3000, pal: 'eve' }) + S.specks(80, 0, 1600, 860, 1190, 22, ['#ffe3d0', '#f6b0a8', '#f7cf6e', '#e2a8c0']) + S.pathway([[1420, 800], [1300, 880], [1080, 1000], [900, 1220]], [[1500, 800], [1480, 880], [1450, 1000], [1430, 1220]], { c: '#d8b080', pal: 'eve' }) + S.vignette('#5a2f3a', 0.3);
    const W = ['#ffe3bd', '#f2b7a0', '#a9789a']; g += cloud(320, 180, 0.95, { seed: 6, tint: W }) + cloud(1280, 170, 0.8, { seed: 3, tint: W });
    g += kuma(230, 1090, 1.12, { expr: 'smile', tap: true }) + shika(480, 1020, 0.98, { expr: 'smile', tap: true });
    g += samurai(1210, 1120, 1.5, { pose: 'offerL', arms: [66, -12], expr: 'open', tap: true }) + kintaro(700, 1140, 1.46, { pose: 'hips', expr: 'smile', look: 3, tap: true }) + usagi(460, 1166, 1.12, { expr: 'smile', tap: true }) + saru(910, 1166, 1.06, { expr: 'smile', tap: true });
    return g + front(60, 1550, EP);
  }, story: [['from', 'samurai', { x: 560, ms: 3200 }], ['rock', 'samurai', { y: 6, ms: 380, n: 8 }], ['wave', 'samurai', { part: '.p-armL', deg: 7, ms: 700, at: 3200 }], ['nod', 'samurai', { at: 3400, n: 4, deg: -6 }], ['hop', 'kintaro', { at: 4200, n: 2, h: 30 }], ['nod', 'kuma', { at: 2600, n: 3, deg: 6 }], ['hop', 'usagi', { at: 4600, n: 3, h: 40 }], ['nod', 'saru', { at: 3000, n: 3 }]] },

  { label: 'ゆうぐれに きんたろうを だきしめる おかあさん', text: '「みやこで みんなを まもる、\nつよい さむらいに ならないか」\nおかあさんは にっこり わらって、\nきんたろうを ぎゅっと だきしめました。', draw() { // 12
    let g = land(36, { sky: 'dusk', stars: 26, disc: false, sun: [330, 640, 40], mt: '#7a6c9c', mist: '#e8a8a4', woods: T.LEAF.duskfar, wm: '#d8a8b0', far: 'dusk' }) + sugi([[90, 850, 1.1, 3, s => L.dusk(s)], [1530, 840, 1.0, 7, s => L.dusk(s)]]) + S.meadow(near, { seed: 37, k: 2800, pal: 'dusk' }) + at(420, 880, 1.12, L.dusk(T.houseArt({ evening: true }), 0.4)) + soft(ell(800, 1120, 520, 80), '#ffe0a0', 0.4, 34) + S.vignette('#241c44', 0.42);
    const W = ['#e8c8d0', '#b49ac0', '#7468a0']; g += cloud(960, 180, 0.9, { seed: 5, tint: W }) + T.smoke(560, 340, 0.8);
    g += samurai(1340, 1110, 1.3, { pose: 'hold', expr: 'smile', tap: true });
    // おかあさんは ひざを ついて、うでを きんたろうの せなかに まわす（うでが てまえ）
    g += kintaro(640, 1136, 1.36, { arms: [14, -62], expr: 'happy', tilt: 7, tap: true }) + okaa(900, 1150, 1.66, { sit: true, front: true, arms: [68, 34], expr: 'joytears', tilt: -7, tap: true });
    return g + sparkles([[560, 480, 18], [1100, 620, 18], [790, 520, 16]]) + L.twinkles([[1240, 160], [560, 140, 12], [1430, 300, 12]]);
  }, story: [['from', 'kintaro', { x: -160, ms: 1400 }], ['rock', 'okaa,kintaro', { r: 1.1, ms: 1500 }], ['nod', 'okaa', { n: 0, deg: -5, ms: 3000 }], ['nod', 'kintaro', { n: 0, deg: 5, ms: 3000 }], ['nod', 'samurai', { at: 1600, n: 4, ms: 1400 }]] },

  { label: 'てを ふって みやこへ たびだつ きんたろう', text: 'きんたろうは みんなに てを ふって、\nげんきに たびだちました。\nやがて りっぱな おさむらいに なりましたとさ。\nおしまい。', draw() { // 13
    let g = land(39, { sun: [1060, 180, 54], fuji: 1230 }) + tree(90, 850, 1.2, 9) + S.meadow(near, { seed: 40, k: 3000 }) + S.specks(120, 0, 1600, 850, 1190, 24) + S.pathway([[1130, 796], [1010, 870], [820, 990], [560, 1220]], [[1190, 796], [1170, 870], [1090, 990], [980, 1220]]) + S.vignette();
    g += cloud(420, 160, 1, { seed: 6 }) + cloud(1420, 160, 0.75, { seed: 3 }) + S.birds([[760, 330, 1], [830, 300, 0.8], [890, 350, 0.7]]);
    g += samurai(1185, 950, 0.72, { expr: 'smile' }) + kintaro(1050, 980, 0.92, { pose: 'wave', expr: 'happy', tap: true });
    g += okaa(290, 1120, 1.3, { pose: 'wave', expr: 'joytears', tap: true }) + kuma(560, 1140, 1.22, { pose: 'wave', expr: 'happy', tap: true }) + usagi(780, 1166, 1.12, { pose: 'cheer', expr: 'happy', tap: true }) + saru(1240, 1170, 1.0, { pose: 'cheer', expr: 'happy', tap: true }) + shika(1500, 1150, 0.94, { expr: 'happy', flip: true, tap: true });
    return g + front(60, 1560) + petals(17, 10, 80, 300, 1440, 480);
  }, story: [['to', 'kintaro,samurai', { x: 70, y: -70, s: 0.76, ms: 16000, ease: 'linear' }], ['rock', 'kintaro,samurai', { y: 5, ms: 380 }], ['wave', 'kintaro', { ms: 400 }], ['wave', 'okaa', { ms: 460 }], ['wave', 'kuma', { ms: 500, deg: 13 }], ['hop', 'usagi', { n: 0, h: 60, ms: 700 }], ...bothArms('usagi', { deg: 12, ms: 340 }), ['hop', 'saru', { n: 0, h: 40, ms: 740 }], ...bothArms('saru', { deg: 12, ms: 370 }), ['nod', 'shika', { n: 0, ms: 1300 }], ['nod', 'okaa', { n: 0, deg: 5, ms: 2400 }]] },
] };

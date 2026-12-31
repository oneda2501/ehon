// 雪女 — 13ページの 場面・文章・うごき
'use strict';
const B = require('../../../tools/paint/base'), L = require('../../../tools/paint/land'), F = require('../../../tools/paint/folk'), C = require('../../../tools/paint/cast'), W = require('../../../tools/paint/town'), A = require('./art'), KK = require('../../kachikachi/src/art');
const { P, LN, ell, box, taper, soft, op, bl, at, pv, rg, lg, solid, ground, clip, S, T, e, rng } = B;
const { yuki, oyuki, mino, mosaku, kid, yukino, pines, kesshoF } = A, { land, clouds, corners, tree, both, held } = C, { sparkles } = T;
// こやの なか：よるの つめたい あおい ひかり
const koya = (seed, o = {}) => L.tone(L.room({ wall: ['#5f4a40', '#94745a', '#7f6248'], floor: ['#4a382e', '#7a5c48', '#5f4636'], wood: '#4a382e', seed, posts: o.posts || [130, 1420] }), '#7f94d8', 0.6);
const samui = (s, k = 0.34) => L.tone(s, '#a0b4f4', k);
const FUTON = '#7f8fc8';

module.exports = { title: 'ゆきおんな', grain: 0.16, pages: [
  { label: 'つきよの ゆきのはらに たつ ゆきおんな', text: 'ゆきおんな', draw() { // 1
    let g = yukino('night', 3, { moon: [800, 330, 180] }) + pines([[180, 960, 1.5, 4], [1430, 960, 1.6, 7], [420, 830, 0.8, 5], [1190, 830, 0.8, 9], [40, 1090, 1.9, 6], [1570, 1090, 1.9, 3]], 'night') + soft(ell(800, 1120, 560, 90), '#eaf2ff', 0.6, 34) + S.vignette('#0c1438', 0.46);
    g += L.glow(800, 700, 520, ['#f0f6ff', '#c4d8ff', '#a4bcf4']);
    g += yuki(800, 1150, 1.9, { arms: [46, -46], expr: 'gentle', tap: true });
    return g + L.snowfall(15, 5) + kesshoF(470, 560, 34, 10) + kesshoF(1150, 520, 38, 24) + kesshoF(560, 300, 24, 5) + kesshoF(1090, 260, 22, 40) + kesshoF(400, 860, 26, 16) + kesshoF(1230, 840, 28, 30) + sparkles([[620, 700, 20], [990, 690, 20]]);
  }, story: [['from', 'yuki', { y: -120, o: 0, ms: 2800 }], ['rock', 'yuki', { y: 10, ms: 2600 }], ...both('yuki', { deg: 6, ms: 2100 }), ['nod', 'yuki', { n: 0, deg: 3, ms: 4200 }]] },

  { label: 'ゆきの やまへ しばかりに いく ふたり', text: 'むかしむかし、ゆきの ふかい むらに\nみのきちという わかものが いました。\nあるひ、おじいさんの もさくと ふたりで\nやまへ しばかりに でかけました。', draw() { // 2
    let g = yukino('day', 6, { sun: [1230, 230, 50] }) + at(330, 850, 0.9, L.snowhouse({ seed: 5 })) + pines([[1270, 860, 0.9, 5], [1450, 920, 1.3, 7], [90, 940, 1.1, 4], [1130, 830, 0.6, 9]]) + A.ashiato([[560, 1120], [500, 1090], [450, 1060], [410, 1024, 12], [380, 990, 11], [370, 960, 10]]) + S.vignette('#4a5a84', 0.3);
    g += clouds('day', []) + T.cloud(620, 170, 0.95, { seed: 4 }) + T.cloud(980, 260, 0.6, { seed: 8 }) + T.smoke(430, 400, 0.8);
    g += mosaku(720, 1120, 1.44, { behind: A.minogasa(), crown: A.kasaB(), arms: [30, -30], expr: 'happy', tap: true }) + mino(1080, 1140, 1.56, { behind: A.minogasa(), arms: [20, -118], expr: 'happy', tap: true });
    return g + L.snowfall(8, 7);
  }, story: [['from', 'mosaku,mino', { x: -300, ms: 3400 }], ['walk', 'mosaku', { ms: 520 }], ['walk', 'mino', { ms: 480 }], ['wave', 'mino', { deg: 9, ms: 500 }], ['nod', 'mosaku', { n: 0, deg: 5, ms: 1500 }]] },

  { label: 'ふぶきの なか やまごやを みつける', text: 'ところが、かえりみち。\nびゅうう、びゅうう！\nものすごい ふぶきに なりました。\n「あそこに こやが あるぞ！」', draw() { // 3
    let g = yukino('dusk', 9, { stars: 0 }) + pines([[180, 930, 1.2, 4], [420, 850, 0.8, 7], [1480, 960, 1.6, 6]], 'dusk') + L.tone(at(1130, 890, 0.86, L.snowhouse({ evening: true, seed: 7, snow: 'dusk' })), '#b0a8d8', 0.4) + P(box(0, 0, 1600, 1200), '#8a94c0', op(0.3)) + soft(ell(800, 500, 900, 300), '#dfe4f4', 0.34, 60) + S.vignette('#2a2a54', 0.42);
    g += samui(mosaku(320, 1130, 1.44, { behind: A.minogasa(), crown: A.kasaB(), arms: [70, -90], expr: 'sorry', look: 3, tilt: 7, tap: true }) + mino(690, 1140, 1.56, { behind: A.minogasa(), arms: [40, -118], expr: 'open', look: 4, tilt: 6, tap: true }), 0.36);
    return g + A.fubuki(34, 5) + L.snowfall(10, 9);
  }, story: [['rock', 'mosaku', { r: 3, x: 10, ms: 700 }], ['rock', 'mino', { r: 3, x: 10, ms: 620 }], ['from', 'mosaku,mino', { x: -220, ms: 4200 }], ['wave', 'mino', { deg: 6, ms: 520 }], ['shake', 'mosaku', { deg: 0.8, n: 0, ms: 130 }]] },

  { label: 'こやの とぐちに たつ しろい ひと', text: 'その よなか。\nみのきちが ふと めを さますと、\nしろい ひかりの なかに、\nゆきのように きれいな ひとが たっていました。', draw() { // 4
    const f = KK.futon(420, 1140, 700, FUTON);
    let g = koya(12, { posts: [40, 760] }) + clip(box(900, 170, 520, 700), yukino('night', 5, { stars: 60 }) + pines([[960, 850, 0.8, 5], [1390, 850, 0.9, 7]], 'night')) + soft(ell(1160, 640, 340, 420), '#e8f2ff', 0.7, 60) + [[872, 150, 32, 740], [1416, 150, 32, 740], [860, 140, 600, 30]].map(q => L.beam(q[0], q[1], q[2], q[3], '#4a4258', 4)).join('') + solid('M880 900C960 850 1080 876 1160 862C1260 850 1370 868 1440 900Q1160 950 880 900Z', '#e4ecfa', { s: 12, lo: '#8fa4d4' }) + soft('M900 880L1420 880L1560 1220L700 1220Z', '#d4e4ff', 0.5, 34) + L.gloom(1100, 660, '#0c1030', 0.66);
    g += `<g>${samui(f.shiki)}</g>` + samui(e('mosakuN c-live', 160, 1040, 1, { tap: true }, `<g transform="rotate(-74) scale(1.2)">${pv('p-head', 0, 74, F.head({ hair: 'tufts', beard: 'full', expr: 'calm' }, 'old'))}</g>`), 0.4) + `<g>${samui(f.kake, 0.4)}</g>`;
    g += samui(mino(650, 1150, 1.4, { sit: true, arms: [20, -20], expr: 'surprised', look: 5, tap: true }), 0.4);
    g += yuki(1160, 930, 1.42, { arms: [30, -30], expr: 'calm', shadow: false, tap: true });
    return g + L.snowfall(6, 3) + kesshoF(960, 420, 28, 10) + kesshoF(1370, 400, 30, 24) + kesshoF(1010, 720, 20, 5) + sparkles([[1330, 640, 20], [990, 560, 18]]);
  }, story: [['from', 'yuki', { o: 0, y: -40, ms: 3000, at: 600 }], ['rock', 'yuki', { y: 8, ms: 2400 }], ['shake', 'mino', { deg: 0.8, at: 1200, n: 0, ms: 140 }], ['rock', 'mosakuN', { y: 3, ms: 1900 }]] },

  { label: 'みのきちに やくそくを させる ゆきおんな', text: '「わたしは ゆきおんな。やさしい ひとね。\nこんやの ことは、だれにも はなさないで。\nやくそくですよ」\nふうっと、しろい いきが ひかりました。', draw() { // 5
    let g = koya(15, { posts: [90, 1460] }) + L.windowBox(620, 180, 360, 300, yukino('night', 5, { moon: [800, 420, 160] }), { wood: '#4a4258', bars: 2 }) + soft(ell(980, 760, 560, 420), '#cfe0ff', 0.4, 60) + `<g>${A.tsurara(150, 136, 1300, 24)}</g>` + L.gloom(900, 760, '#0c1030', 0.6);
    g += L.glow(1080, 700, 460, ['#f0f6ff', '#c4d8ff', '#a4bcf4']);
    g += samui(mino(420, 1150, 1.7, { sit: true, arms: [30, -30], expr: 'surprised', look: 5, tilt: 5, tap: true }), 0.34);
    g += yuki(1090, 1150, 1.74, { arms: [84, -30], expr: 'gentle', tilt: -7, tap: true });
    g += A.toiki(890, 560, 1.0, 172);
    return g + kesshoF(700, 700, 32, 10) + kesshoF(780, 900, 26, 24) + kesshoF(1370, 460, 34, 5) + kesshoF(1420, 800, 26, 15) + sparkles([[620, 560, 20], [860, 420, 20]]) + L.snowfall(5, 11);
  }, story: [['path', 'toiki', { n: 0, ms: 3400, pts: [[0, 40, 0, 0, 0.4, 0], [0.3, 0, 0, 0, 0.9, 1], [0.75, -40, 6, 0, 1.1, 0.8], [1, -90, 10, 0, 1.2, 0]] }], ['rock', 'yuki', { y: 8, ms: 2400 }], ['wave', 'yuki', { part: '.p-armL', deg: 5, ms: 1600 }], ['nod', 'mino', { at: 2600, n: 3, deg: 7 }]] },

  { label: 'ゆきの なかへ きえていく ゆきおんな', text: 'ゆきおんなは、ひらり、ひらり。\nふぶきの なかへ、すうっと\nきえていきました。\nまるで ゆめを みていたようです。', draw() { // 6
    let g = yukino('night', 18, { moon: [1180, 230, 90] }) + at(170, 900, 1.24, L.tone(L.snowhouse({ evening: true, seed: 6, snow: 'night' }), '#a0a8e0', 0.3)) + pines([[1480, 940, 1.5, 7], [1290, 850, 0.8, 5], [760, 830, 0.7, 9], [900, 836, 0.8, 4]], 'night') + soft(ell(1020, 700, 460, 420), '#dfeaff', 0.42, 60) + S.vignette('#0c1438', 0.46);
    g += A.uzu(1020, 640, 1.0) + yuki(1020, 960, 1.3, { arms: [100, -100], expr: 'calm', shadow: false, tap: true });
    g += samui(mino(440, 1150, 1.6, { arms: [20, -80], expr: 'surprised', look: 5, tap: true }), 0.3);
    return g + L.snowfall(15, 13) + kesshoF(740, 420, 34, 10) + kesshoF(1330, 520, 36, 24) + kesshoF(1240, 960, 26, 5) + kesshoF(800, 900, 26, 15);
  }, story: [['rock', 'uzu', { r: 16, ms: 3000 }], ['path', 'yuki', { ms: 9000, pts: [[0, -190, 90, 0, 1, 1], [0.3, 0, 0, 3, 1, 1], [0.65, 80, -120, -3, 0.94, 0.85], [1, 220, -380, 4, 0.8, 0.12]] }], ['wave', 'mino', { deg: 6, ms: 900 }], ['nod', 'mino', { n: 0, deg: -4, ms: 2200 }]] },

  { label: 'うめの したで おゆきに であう', text: 'つぎの とし。\nうめの はなが さく みちで、\nみのきちは むすめさんに であいました。\nなまえは おゆき。ゆきのように しろい ひとです。', draw() { // 7
    let g = land('spring', 21, { ridge: 'twin', snow: true, sun: [330, 200, 54], flowers: 60 }) + tree(1380, 850, 1.7, 8, 'sakura') + tree(210, 800, 1.0, 5, 'sakura') + tree(620, 770, 0.6, 7, 'sakura') + C.yokomichi(990, 1170, { pal: 'fresh' }) + [[180, 880, 130, 22], [560, 910, 100, 16], [1020, 890, 120, 20], [1450, 960, 150, 24], [300, 1186, 160, 22], [1200, 1190, 170, 22]].map(q => solid(B.blob(q[0], q[1], q[2], q[3], rng(q[0]), 0.1, 12), '#f8f8fa', { s: 9, lo: '#b4c4e0', e: 0.1 })).join('') + `<g>${A.ume(60, 200, 1.1)}</g>` + S.vignette('#5a4a5a', 0.26);
    g += clouds('spring', [[760, 170, 0.9, 4], [1080, 260, 0.55, 9]]);
    g += mino(560, 1140, 1.66, { arms: [20, -56], expr: 'surprised', look: 4, cheek: '#f06a60', tap: true }) + oyuki(1020, 1140, 1.62, { pose: 'both', expr: 'smile', look: -3, tap: true });
    return g + T.petals(6, 14, 200, 120, 1300, 800) + sparkles([[800, 720, 22], [890, 560, 18], [1190, 680, 20]]) + corners('spring', 60, 1550, { flower: false });
  }, story: [['from', 'oyuki', { x: 320, ms: 3000 }], ['bow', 'oyuki', { at: 3200, n: 2, deg: -6 }], ['bow', 'mino', { at: 3500, n: 2, deg: 6 }], ['hop', 'mino', { at: 8000, n: 2, h: 22 }], ['nod', 'oyuki', { n: 0, deg: -4, ms: 1900 }]] },

  { label: 'けっこんして あかちゃんを だく ふたり', text: 'ふたりは すぐに なかよくなって、\nけっこんしました。\nかわいい こどもたちも うまれて、\nいえの なかは、いつも にこにこ。', draw() { // 8
    const out = land('spring', 5, { sun: [500, 200, 60] }) + tree(1050, 930, 2.0, 5, 'sakura');
    let g = L.room({ wall: ['#94704c', '#dcb080', '#c09468'], floor: ['#8f8a54', '#bcb474', '#a49c5c'], tatami: true, wood: '#6a4834', seed: 24, glow: [800, 740, 500] }) + L.windowBox(560, 200, 480, 330, out, { wood: '#6a4834', bars: 1 }) + C.goza(330, 1040, 940, 130, '#c8685c', '#f3dcae') + L.gloom(800, 800, '#3a2418', 0.36);
    g += mino(340, 1130, 1.5, { sit: true, arms: [20, -56], expr: 'happy', tap: true });
    const bb = `<g transform="translate(0 -170) rotate(-24)">` + solid('M-96 -20C-104 -66 -60 -82 -20 -78C40 -74 104 -50 112 -14C108 26 40 38 -20 36C-66 34 -92 16 -96 -20Z', '#f6d890', { s: 14, in: F.pattern('yuki', '#fffdf0', -90, 110, -70, 30, 4, 40) }) + `<g transform="translate(-58 -24) rotate(20) scale(0.5)">${pv('p-head', 0, 60, F.head({ hair: 'okappa', knot: '#d8504a', expr: 'calm', hairc: '#34303c' }, 'child'))}</g></g>`;
    g += oyuki(1240, 1130, 1.5, { sit: true, front: true, arms: [-26, 26], expr: 'gentle', propUnder: true, frontProp: bb, tap: true });
    g += kid(0, 640, 1150, 1.1, { pose: 'cheer', tap: true }) + kid(1, 860, 1160, 1.02, { pose: 'wave', tap: true });
    return g + sparkles([[1080, 720, 20], [1400, 760, 20], [750, 680, 18]]);
  }, story: [['rock', 'oyuki', { r: 2, ms: 1700 }], ['nod', 'oyuki', { n: 0, deg: 5, ms: 1700 }], ['hop', 'kid0', { n: 0, h: 34, ms: 620 }], ...both('kid0', { deg: 13, ms: 310 }), ['hop', 'kid1', { n: 0, h: 28, ms: 680, at: 200 }], ['wave', 'kid1', { deg: 14, ms: 340 }], ['nod', 'mino', { n: 0, deg: 6, ms: 1300 }]] },

  { label: 'こどもたちと ゆきあそび', text: 'ふゆに なると、みんなで ゆきあそび。\nおおきな ゆきだるまが できました。\nふしぎなことに、おゆきは\nいつまでも わかく、きれいな ままでした。', draw() { // 9
    let g = yukino('day', 27, { sun: [330, 200, 54] }) + pines([[1500, 900, 1.3, 7], [1370, 850, 0.8, 5], [80, 930, 1.3, 4]]) + at(480, 850, 0.7, L.snowhouse({ seed: 8 })) + A.kamakura(1200, 940, 0.9) + S.vignette('#4a5a84', 0.28);
    g += T.cloud(700, 170, 0.95, { seed: 4 }) + T.cloud(1130, 230, 0.7, { seed: 8 }) + T.smoke(560, 500, 0.6);
    g += A.daruma(790, 1120, 1.44);
    g += oyuki(320, 1130, 1.54, { arms: [16, -66], expr: 'happy', tap: true }) + mino(1300, 1140, 1.5, { arms: [66, -130], expr: 'happy', tap: true });
    g += kid(0, 560, 1160, 1.14, { pose: 'cheer', tap: true }) + kid(1, 1040, 1160, 1.14, { arms: [120, -40], tap: true }) + kid(2, 1500, 1170, 0.94, { pose: 'cheer', tap: true });
    return g + e('yukidama', 1130, 800, 1, {}, solid(ell(0, 0, 26), '#fdfcfa', { s: 9, lo: '#a4b4d8' }) + solid(ell(-70, 40, 20), '#fdfcfa', { s: 7, lo: '#a4b4d8' })) + L.snowfall(10, 7) + sparkles([[790, 700, 22], [640, 800, 16], [960, 800, 16]]);
  }, story: [['hop', 'kid0,kid1,kid2', { n: 0, h: 36, ms: 620, gap: 160 }], ...both('kid0', { deg: 13, ms: 310 }), ...both('kid2', { deg: 13, ms: 310 }), ['wave', 'kid1', { part: '.p-armL', deg: 14, ms: 340 }], ['path', 'yukidama', { n: 0, ms: 2000, pts: [[0, 160, 90, 0, 1, 0], [0.1, 150, 60, 0, 1, 1], [0.45, 0, -90, 60, 1, 1], [0.85, -170, 120, 120, 1, 1], [1, -180, 140, 130, 0.6, 0]] }], ['wave', 'mino', { deg: 14, ms: 500 }], ['nod', 'oyuki', { n: 0, deg: 5, ms: 1500 }], ['pop', 'daruma', { at: 300 }]] },

  { label: 'あかりの したで むかしばなしを する みのきち', text: 'ある ゆきの よる。\nみのきちは つい、はなしてしまいました。\n「むかし、おまえに そっくりな\nゆきおんなに あった ことが あるんだよ」', draw() { // 10
    const f = KK.futon(1400, 970, 440, '#d8909c');
    let g = L.room({ wall: ['#7a5c44', '#b8906a', '#a07a58'], floor: ['#5f4634', '#947050', '#7a5a40'], wood: '#54392a', seed: 30, glow: [700, 780, 420] }) + L.windowBox(600, 190, 340, 290, yukino('night', 8, { stars: 40 }) + pines([[600, 900, 1.4, 5], [1080, 900, 1.6, 7]], 'night'), { wood: '#54392a', bars: 2 }) + L.irori(690, 1080, 0.8) + L.gloom(740, 840, '#141030', 0.56);
    g += `<g>${f.shiki}</g>` + [0, 1].map(i => e('neru' + i + ' c-live', 1262 + i * 40, 904 - i * 34, 1, {}, `<g transform="rotate(-70) scale(0.62)">${pv('p-head', 0, 74, F.head({ hair: i ? 'topknot' : 'okappa', expr: 'calm', hairc: '#34303c' }, 'child'))}</g>`)).join('') + `<g>${f.kake}</g>`;
    g += L.fire(690, 1060, 0.86) + L.andon(130, 1000, 1.2);
    g += mino(370, 1140, 1.5, { sit: true, arms: [20, -38], expr: 'happy', look: 3, tap: true });
    const nu = solid('M-110 -30C-60 -58 60 -58 112 -30C118 6 60 24 0 22C-60 24 -118 6 -110 -30Z', '#d8848c', { s: 13, in: F.pattern('sakura', '#fff0f0', -100, 110, -44, 16, 4, 52) });
    g += oyuki(1000, 1150, 1.5, { sit: true, front: true, arms: [-26, 26], expr: 'surprised', propUnder: true, frontProp: at(0, -110, 1, nu), tap: true });
    return g + `<g>${C.ochawan(640, 1176, 1.2)}</g>` + T.smoke(690, 860, 0.7);
  }, story: [['wave', 'mino', { deg: 7, ms: 700 }], ['nod', 'mino', { n: 0, deg: 5, ms: 1400 }], ['shake', 'oyuki', { deg: 0.8, at: 3000, n: 20 }], ['nod', 'oyuki', { at: 3400, n: 2, deg: 8, ms: 2600 }], ['rock', 'neru0,neru1', { y: 3, ms: 1800 }]] },

  { label: 'ゆきおんなの すがたに もどる おゆき', text: '「それは……わたしです」\nおゆきは ゆきおんなに もどってしまいました。\n「やくそくを やぶったら、\nもう いっしょには いられないのです」', draw() { // 11
    let g = koya(33, { posts: [90, 1460] }) + L.windowBox(200, 190, 330, 300, yukino('night', 8, { stars: 40 }), { wood: '#4a4258', bars: 2 }) + soft(ell(960, 620, 640, 520), '#dfeaff', 0.55, 60) + L.gloom(960, 700, '#0c1030', 0.58);
    g += L.rays(960, 640, 760, 16, '#eaf2ff', 60) + L.glow(960, 680, 520, ['#f6faff', '#cfe0ff', '#a4bcf4']) + A.uzu(960, 640, 1.16);
    g += yuki(960, 1130, 1.74, { arms: [60, -60], expr: 'weep', tap: true });
    g += samui(mino(390, 1150, 1.6, { sit: true, arms: [30, -96], expr: 'sorry', look: 5, tilt: 4, tap: true }), 0.3);
    return g + kesshoF(640, 420, 36, 10) + kesshoF(1300, 400, 40, 24) + kesshoF(1340, 860, 30, 5) + kesshoF(620, 760, 26, 15) + kesshoF(1180, 230, 26, 40) + L.snowfall(8, 5);
  }, story: [['path', 'yuki', { ms: 2600, pts: [[0, 0, 0, 0, 0.92, 0], [0.5, 0, -30, 0, 1.04, 1], [1, 0, 0, 0, 1, 1]] }], ['rock', 'yuki', { y: 9, ms: 2400, at: 2600 }], ...both('yuki', { deg: 5, ms: 1900 }), ['rock', 'uzu', { r: 18, ms: 2800 }], ['wave', 'mino', { deg: 7, ms: 700 }], ['shake', 'mino', { deg: 0.8, at: 800, n: 20 }]] },

  { label: 'つきよの そらへ かえっていく ゆきおんな', text: '「こどもたちを たいせつに してね。\nわたしは ふゆに なったら、\nゆきに なって あいに きます」\nゆきおんなは、よぞらへ のぼっていきました。', draw() { // 12
    let g = yukino('night', 36, { moon: [1080, 300, 150] }) + at(260, 890, 1.1, L.tone(L.snowhouse({ evening: true, seed: 9, snow: 'night' }), '#a0a8e0', 0.24)) + pines([[1500, 950, 1.5, 7], [1330, 860, 0.8, 5], [1180, 836, 0.6, 9]], 'night') + soft(ell(420, 930, 340, 60), '#ffcf80', 0.4, 34) + S.vignette('#0c1438', 0.46);
    g += L.glow(1080, 440, 420, ['#f6faff', '#cfe0ff', '#a4bcf4']);
    const obi2 = [-1, 1].map(k => soft(taper([[k * 40, -250], [k * 180, -310], [k * 230, -170], [k * 160, -40], [k * 250, 60]], 40, { a: 0.5, b: 0.2 }), '#f0f6ff', 0.6, 2) + P(taper([[k * 40, -256], [k * 176, -318], [k * 224, -172]], 8), '#ffffff', op(0.8))).join('');
    g += yuki(1080, 720, 1.2, { arms: [30, -140], expr: 'gentle', shadow: false, behind: obi2, tap: true });
    g += L.tone(mino(420, 1140, 1.46, { arms: [20, -140], expr: 'joytears', tap: true }) + kid(0, 680, 1160, 1.2, { pose: 'wave', expr: 'joytears', tap: true }) + kid(1, 200, 1160, 1.2, { pose: 'waveL', expr: 'joytears', tap: true }) + kid(2, 880, 1170, 1.0, { pose: 'cheer', expr: 'joytears', tap: true }), '#a8b0f0', 0.24);
    return g + L.snowfall(15, 9) + kesshoF(860, 480, 30, 10) + kesshoF(1320, 560, 32, 24) + kesshoF(1240, 780, 24, 5) + kesshoF(900, 820, 24, 15) + sparkles([[960, 260, 20], [1240, 240, 20]]);
  }, story: [['path', 'yuki', { ms: 9000, pts: [[0, -240, 330, 0, 1.2, 1], [0.4, -60, 60, 2, 1.06, 1], [1, 60, -110, -2, 0.86, 0.9]] }], ['wave', 'yuki', { deg: 8, ms: 900 }], ['wave', 'mino', { deg: 12, ms: 560 }], ['wave', 'kid0', { deg: 14, ms: 440 }], ['wave', 'kid1', { part: '.p-armL', deg: 14, ms: 460 }], ...both('kid2', { deg: 12, ms: 420 }), ['hop', 'kid0,kid1,kid2', { at: 1500, n: 0, h: 18, ms: 800, gap: 160 }]] },

  { label: 'ゆきの ふる あさ そらを みあげる かぞく', text: 'ことしも、ゆきが ふりました。\nふわり、ふわり、やさしい ゆき。\n「おかあさんが あいに きてくれたね」\nみんな にっこり、そらを みあげました。おしまい。', draw() { // 13
    let g = yukino('dawn', 39, { sun: [800, 500, 60] }) + pines([[130, 930, 1.4, 4], [330, 850, 0.8, 7], [1480, 930, 1.5, 6], [1290, 850, 0.8, 5]], 'dawn') + S.vignette('#5a4a74', 0.26);
    // そらに うっすら みえる おかあさん（そらの いろに とけこむ）
    g += `<g opacity="0.62">${L.glow(880, 340, 420, ['#ffffff', '#fff0f0', '#f4e4f4'], 'x-float')}</g>`;
    g += `<g class="e e-sora" transform="translate(880 610) scale(1)" opacity="0.7"><g class="in" data-paint="wash">${L.tone(F.person('omokage', 0, 0, 1.1, { build: 'lady', robe: '#fbf8ff', pat: 'yuki', patc: '#dfe4f8', gap: 76, trim: '#ffffff', layers: ['#f0e4f4'], obi: '#dcd4f0', hair: 'hime', hairc: '#a4a4cc', trail: true, wide: 1.5, skin: '#fdf4f2', expr: 'gentle', arms: [66, -66], shadow: false }).replace(/ class="[^"]*"/g, ''), '#ffffff', 0)}</g></g>`;
    g += A.daruma(1330, 1130, 0.94);
    g += mino(540, 1150, 1.5, { arms: [24, -124], expr: 'happy', tap: true }) + kid(2, 810, 1165, 1.1, { pose: 'cheer', tap: true }) + kid(0, 1060, 1160, 1.24, { pose: 'cheer', tap: true }) + kid(1, 270, 1160, 1.24, { arms: [140, -40], tap: true });
    return g + L.snowfall(15, 17) + kesshoF(470, 500, 32, 10) + kesshoF(1140, 480, 34, 24) + kesshoF(560, 260, 26, 5) + kesshoF(1060, 220, 26, 40) + kesshoF(330, 760, 24, 15) + kesshoF(1280, 720, 26, 30) + sparkles([[980, 700, 20], [520, 720, 18]]);
  }, story: [['fade', 'sora', { a: 0, b: 1, ms: 4200, at: 600 }], ['rock', 'sora', { y: 9, ms: 2600 }], ['hop', 'kid0,kid1,kid2', { n: 0, h: 32, ms: 680, gap: 170 }], ...both('kid0', { deg: 12, ms: 340 }), ...both('kid2', { deg: 12, ms: 340 }), ['wave', 'kid1', { part: '.p-armL', deg: 12, ms: 380 }], ['wave', 'mino', { deg: 6, ms: 900 }], ['nod', 'mino', { n: 0, deg: -5, ms: 1900 }]] },
] };

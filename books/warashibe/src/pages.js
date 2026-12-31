// わらしべ長者 — 13ページの 場面・文章・うごき
'use strict';
const B = require('../../../tools/paint/base'), L = require('../../../tools/paint/land'), F = require('../../../tools/paint/folk'), C = require('../../../tools/paint/cast'), W = require('../../../tools/paint/town'), A = require('./art');
const { P, LN, ell, box, taper, soft, op, bl, at, pv, rg, lg, solid, ground, clip, S, T, e, rng } = B;
const { waka, choja, okaa, bou, ojou, samurai, danna, uma } = A, { land, clouds, corners, tree, both, held } = C, { sparkles } = T;
const michi = (seed, o = {}) => S.pathway(o.l || [[720, 800], [660, 900], [540, 1040], [360, 1220]], o.r || [[830, 800], [900, 900], [1040, 1040], [1240, 1220]], { seed, ...o });

module.exports = { title: 'わらしべちょうじゃ', grain: 0.16, pages: [
  { label: 'あぶを つないだ わらを もつ わかもの', text: 'わらしべちょうじゃ', draw() { // 1
    let g = land('day', 3, { ridge: 'soft', fuji: [1130, 706, 460, 340], sun: [330, 180, 54] }) + tree(1430, 800, 1.1, 6) + tree(180, 780, 0.9, 4) + michi(3) + S.vignette();
    g += clouds('day', [[640, 140, 0.95, 3], [1400, 200, 0.65, 8]]);
    const a = [30, -140];
    g += waka(720, 1150, 1.7, { arms: a, expr: 'happy', look: 3, heldR: held(a[1], A.waraAbu(110), 30), tap: true });
    return g + corners('day') + sparkles([[1060, 330, 24], [1330, 480, 20], [480, 560, 18]]) + C.butterfly(420, 700, '#f6d678');
  }, story: [['wave', 'waka', { deg: 6, ms: 800 }], ['hop', 'waka', { at: 600, n: 2, h: 30 }], ['nod', 'waka', { n: 0, deg: 5, ms: 1500 }], ['walk', 'waka', { ms: 560, at: 2200 }]] },

  { label: 'かんのんさまに おねがいする わかもの', text: 'むかしむかし、びんぼうだけれど\nこころの やさしい わかものが いました。\n「かんのんさま、どうか わたしに\nしあわせを さずけてください」', draw() { // 2
    let g = L.room({ wall: ['#4a3428', '#8a5f40', '#7a5238'], floor: ['#4a3224', '#7a5438', '#5f402c'], wood: '#4a2f24', glow: [800, 560, 460], posts: [300, 1250], seed: 8 }) + [[330, 240], [1040, 240]].map(q => solid(box(q[0] + 40, q[1], 190, 420), '#a83c34', { s: 14, in: Array.from({ length: 5 }, (_, i) => P(taper([[q[0] + 60 + i * 36, q[1]], [q[0] + 64 + i * 36, q[1] + 200], [q[0] + 60 + i * 36, q[1] + 420]], 11), '#7a2424', op(0.6))).join('') })).join('');
    g += solid('M560 800L1040 800L1080 860H520Z', '#7a3a2c', { s: 11 }) + solid(box(560, 700, 480, 110), '#a8503c', { s: 12, in: P(box(540, 716, 520, 9), '#e6b548') + P(box(540, 784, 520, 9), '#e6b548') }) + A.kannon(800, 700, 1.14) + L.gloom(800, 640, '#120a10', 0.66);
    g += [[590, 700], [1010, 700]].map(q => at(q[0], q[1], 1, solid('M-14 0L-9 -60H9L14 0Z', '#e6b548', { s: 5 }) + solid(box(-6, -96, 12, 38), '#fbf6ec', { s: 3 }) + pv('x-flame', 0, -96, solid('M0 0C-14 -10 -8 -26 0 -42C8 -26 14 -10 0 0Z', '#ffcf60', { s: 4, hi: '#fffbe0', e: 0 })) + pv('p-glow', 0, -116, `<g data-paint="raw">${P(ell(0, -116, 110), rg([[0, '#ffd070', 0.6], [1, '#ff9c40', 0]]))}</g>`))).join('');
    g += waka(800, 1170, 1.5, { view: 'back', sit: true, front: false, arms: [22, -22], hairc: '#33241f', hair: 'topknot', tap: true });
    return g + sparkles([[640, 330, 20], [960, 340, 22], [800, 210, 24], [700, 520, 14], [910, 500, 14]]);
  }, story: [['bow', 'waka', { at: 600, n: 0, deg: 4, ms: 3000 }]] },

  { label: 'ころんで わらを つかむ わかもの', text: '「おてらを でて、はじめに さわった ものを\nたいせつに しなさい」\nわかものは そとへ でると、すってん！\nつかんだのは、いっぽんの わらでした。', draw() { // 3
    let g = land('morning', 9, { ridge: 'left', sun: [1240, 230, 54] }) + tree(120, 830, 1.5, 11) + W.tera(520, 850, 0.86) + tree(1480, 840, 1.4, 6) + michi(4, { l: [[520, 860], [560, 940], [620, 1060], [620, 1220]], r: [[650, 860], [800, 940], [1060, 1060], [1320, 1220]] }) + S.vignette();
    g += clouds('morning', [[900, 150, 0.9, 4], [220, 170, 0.6, 9]]) + `<g>${S.rock(610, 1170, 44, 30, 4)}</g>`;
    const a = [120, -112];
    g += e('koron', 900, 1010, 1, {}, `<g transform="rotate(58)">${waka(0, 190, 1.24, { shadow: false, arms: a, expr: 'surprised', heldR: held(a[1], A.wara(170), -50), tap: true })}</g>`);
    g += e('hokori', 690, 1160, 1, { paint: 'wash' }, [[0, 0, 40], [-54, 10, 30], [54, 12, 34], [100, 18, 22]].map(q => soft(ell(q[0], q[1], q[2], q[2] * 0.66), '#f3e4c4', 0.9, 5)).join(''));
    return g + corners('morning') + C.pikkuri(1230, 880, 1.1) + sparkles([[1290, 960, 26], [1350, 1060, 18], [1200, 1010, 16]]);
  }, story: [['path', 'koron', { ms: 1700, pts: [[0, -420, -190, -58, 1], [0.4, -200, -120, -50, 1], [0.62, -60, -60, -10, 1], [0.8, 0, 20, 4, 1], [0.9, 0, -14, -2, 1], [1, 0, 0, 0, 1]] }], ['fade', 'hokori', { a: 0, b: 1, ms: 300, at: 1300 }], ...both('waka', { deg: 7, ms: 400 })] },

  { label: 'わらの さきで ぶんぶん とぶ あぶ', text: 'ぶーん、ぶーん。\nあぶが かおの まわりを とびまわります。\nわかものは わらの さきに\nあぶを そっと むすびました。', draw() { // 4
    let g = land('day', 12, { ridge: 'twin', sun: [1340, 180, 54] }) + tree(1160, 780, 0.8, 5) + tree(140, 860, 1.6, 6) + C.yokomichi(980, 1170, {}) + S.vignette();
    g += clouds('day', [[560, 150, 0.95, 5], [1010, 240, 0.6, 9]]);
    const a = [30, -96];
    g += waka(620, 1150, 1.8, { arms: a, expr: 'happy', look: 5, heldR: held(a[1], A.wara(230), 20), tap: true });
    g += e('abu', 1200, 560, 2.0, { tap: true }, A.abu(1));
    g += e('bun', 1200, 560, 1, {}, [[-150, 60, 60], [-190, 10, 70], [130, 90, 60]].map(q => LN(`M${q[0]} ${q[1]}q${q[2] * 0.25} -22 ${q[2] * 0.5} 0t${q[2] * 0.5} 0`, '#fffaf0', 7, op(0.85))).join(''));
    return g + T.flower(1380, 1204, 1.3, { color: '#f6d678' }) + corners('day');
  }, story: [['rock', 'abu', { x: 18, y: 14, r: 8, ms: 420 }], ['fade', 'bun', { a: 0.2, b: 1, ms: 500 }], ['nod', 'waka', { n: 0, deg: 6, ms: 1100 }], ['wave', 'waka', { deg: 3, ms: 500 }]] },

  { label: 'わらと みかんを こうかんする', text: '「あの ぶんぶん、ほしいよう！」\nちいさな おとこのこが いいました。\n「はい、あげるよ」\nおかあさんは おれいに みかんを くれました。', draw() { // 5
    let g = land('spring', 15, { ridge: 'right', sun: [260, 180, 54] }) + tree(1480, 830, 1.6, 5, 'sakura') + tree(330, 760, 0.6, 7, 'sakura') + C.yokomichi(970, 1170, { pal: 'fresh' }) + S.vignette();
    g += clouds('spring', [[660, 150, 0.95, 4], [1060, 240, 0.6, 9]]);
    const a = [16, -92], b = [20, -150];
    g += waka(320, 1140, 1.56, { arms: [14, -56], expr: 'happy', look: 3, tap: true });
    g += bou(690, 1150, 1.5, { arms: b, expr: 'happy', heldR: held(b[1], A.waraAbu(96), 10), tap: true });
    g += okaa(1270, 1140, 1.5, { arms: [74, -14], expr: 'happy', tap: true });
    g += e('mikan', 1050, 960, 1, { tap: true }, A.mikan3(0, 0, 0.94));
    return g + corners('spring') + T.petals(5, 10, 100, 150, 1400, 700) + sparkles([[960, 860, 20], [1130, 850, 20]]);
  }, story: [['from', 'mikan', { x: 70, y: 10, ms: 1600, at: 2400 }], ['rock', 'mikan', { y: 5, ms: 900 }], ['hop', 'bou', { n: 0, h: 40, ms: 560 }], ['wave', 'bou', { deg: 10, ms: 300 }], ['nod', 'okaa', { n: 0, deg: -6, ms: 1500 }], ['bow', 'okaa', { at: 1500, n: 1, deg: -8 }], ['nod', 'waka', { n: 0, deg: 6, ms: 1300 }]] },

  { label: 'のどの かわいた むすめに みかんを あげる', text: 'すこし いくと、むすめさんが\nのどが からからで こまっていました。\n「この みかんを どうぞ」\n「おいしい！ おれいに きれいな ぬのを どうぞ」', draw() { // 6
    let g = land('day', 18, { ridge: 'low', sun: [1290, 180, 60] }) + tree(1190, 780, 0.7, 5) + tree(240, 980, 2.6, 6) + S.rock(560, 1130, 150, 60, 4) + S.vignette();
    g += clouds('day', [[760, 150, 0.8, 5]]) + S.beams([[640, 700, 120, 240, 1100]]);
    g += ojou(560, 1150, 1.56, { sit: true, pose: 'hold', expr: 'happy', frontProp: at(0, -176, 1, A.mikan(0, 0, 36)), tap: true });
    g += waka(1110, 1140, 1.6, { arms: [64, -20], expr: 'happy', look: -3, tap: true });
    g += e('tanmono', 830, 1040, 1, { tap: true }, A.tanmono(0, 0, 1)) + `<g>${A.mikan(720, 1160, 28)}</g>`;
    return g + corners('day') + sparkles([[740, 900, 22], [930, 910, 20], [830, 860, 16]]);
  }, story: [['nod', 'ojou', { n: 0, deg: 6, ms: 900 }], ['rock', 'ojou', { r: 1.4, ms: 900 }], ['pop', 'tanmono', { at: 1900 }], ['hop', 'tanmono', { at: 2800, n: 1, h: 26 }], ['wave', 'waka', { part: '.p-armL', deg: 6, ms: 700 }], ['hop', 'waka', { at: 3000, n: 2, h: 26 }]] },

  { label: 'たおれた うまと こまった さむらい', text: 'つぎに であったのは、こまった おさむらい。\n「うまが たおれて うごかない」\n「では、この ぬのと とりかえましょう」\nわかものは うまの そばに のこりました。', draw() { // 7
    let g = land('day', 21, { ridge: 'left', sun: [1220, 190, 56] }) + tree(1450, 800, 1.1, 6) + tree(120, 830, 1.4, 11) + C.yokomichi(960, 1180, {}) + S.vignette();
    g += clouds('day', [[560, 140, 0.9, 5], [900, 250, 0.6, 8]]);
    g += samurai(430, 1130, 1.5, { arms: [42, -18], expr: 'happy', heldL: held(42, `<g transform="rotate(-6)">${A.tan1(-10, -14, '#d8506a')}</g>`, 0, 0, 0), tap: true });
    g += uma(1130, 1130, 1.14, { pose: 'lie', expr: 'sleep', tap: true });
    g += waka(790, 1120, 1.44, { arms: [16, -58], expr: 'sorry', look: 4, tilt: 5, tap: true });
    return g + corners('day');
  }, story: [['hop', 'samurai', { at: 800, n: 2, h: 20 }], ['nod', 'samurai', { n: 0, deg: 6, ms: 1500 }], ['nod', 'waka', { n: 0, deg: 8, ms: 1600 }], ['wave', 'waka', { deg: 8, ms: 800 }], ['rock', 'uma', { y: 2, ms: 1700 }]] },

  { label: 'みずを のんで げんきに なった うま', text: '「さあ、つめたい みずだよ」\nやさしく せなかを なでると……\nひひーん！\nうまは すっかり げんきに なりました。', draw() { // 8
    let g = land('day', 24, { ridge: 'twin', sun: [330, 180, 54] }) + tree(1490, 830, 1.5, 6) + tree(620, 760, 0.6, 5) + C.yokomichi(960, 1180, {}) + S.vignette();
    g += clouds('day', [[760, 140, 0.95, 4], [1210, 220, 0.65, 9]]);
    g += uma(980, 1150, 1.4, { expr: 'happy', saddle: false, tap: true });
    g += waka(420, 1150, 1.6, { arms: [120, -84], expr: 'happy', tap: true });
    g += `<g>${at(1360, 1170, 1, ground(110, 16) + solid('M-96 -80L-80 0Q0 14 80 0L96 -80Z', '#b98656', { s: 13, in: P(taper([[-94, -56], [0, -42], [94, -56]], 9, { a: 1, b: 1 }), '#7a5438') + P(taper([[-86, -20], [0, -6], [86, -20]], 9, { a: 1, b: 1 }), '#7a5438') }) + solid(ell(0, -80, 96, 21), '#d0a06e', { s: 6 }) + solid(ell(0, -78, 84, 16), '#7fc0dc', { s: 8, hi: '#f0fbff' }))}</g>`;
    return g + corners('day') + sparkles([[1100, 400, 26], [1500, 640, 24], [760, 560, 20], [1190, 300, 18]]);
  }, story: [['hop', 'uma', { at: 700, n: 0, h: 34, ms: 760 }], ['nod', 'uma', { n: 0, deg: -9, ms: 760 }], ['hop', 'waka', { at: 1200, n: 0, h: 30, ms: 700 }], ...both('waka', { deg: 9, ms: 350 })] },

  { label: 'うまに のって すすむ わかもの', text: 'ぱっか、ぱっか、ぱっか。\nいっぽんの わらが みかんに なり、\nぬのに なり、うまに なりました。\n「かんのんさま、ありがとう！」', draw() { // 9
    let g = land('day', 27, { ridge: 'soft', fuji: [380, 706, 440, 330], sun: [1290, 180, 54], k: 2600 }) + [[1080, 770, 0.6, 5], [1210, 776, 0.7, 7], [1360, 790, 0.9, 6]].map(q => tree(...q)).join('') + at(870, 770, 0.34, T.houseArt()) + C.yokomichi(1000, 1180, {}) + S.vignette();
    g += clouds('day', [[660, 150, 0.95, 4], [1050, 260, 0.6, 9], [160, 210, 0.6, 7]]) + S.birds([[820, 360, 1], [890, 330, 0.8], [780, 320, 0.7]]);
    const a = [20, -40];
    g += uma(720, 1150, 1.46, { expr: 'happy', rider: waka(-10, -176, 1.0, { shadow: false, noFeet: true, legs: 'short', arms: [150, -36], expr: 'happy' }), tap: true });
    return g + corners('day') + sparkles([[420, 560, 20], [900, 380, 22]]) + e('hokori', 330, 1150, 1, { paint: 'wash' }, [[0, 0, 36], [-60, 8, 28], [-112, 12, 20]].map(q => soft(ell(q[0], q[1], q[2], q[2] * 0.66), '#f3e4c4', 0.9, 5)).join(''));
  }, story: [['from', 'uma', { x: -820, ms: 3800 }], ['from', 'hokori', { x: -820, ms: 3800 }], ['walk', 'uma', { ms: 320 }], ['nod', 'uma', { n: 0, deg: 5, ms: 640 }], ['wave', 'waka', { part: '.p-armL', deg: 12, ms: 380 }], ['to', 'uma,hokori', { x: 200, ms: 9000, at: 3800, ease: 'linear' }]] },

  { label: 'おやしきの しゅじんが うまを ほしがる', text: 'おおきな おやしきの まえで、\nしゅじんが いいました。\n「たびに でるので、うまを ください。\nかわりに この いえと たんぼを あげよう」', draw() { // 10
    let g = land('day', 30, { ridge: 'low', sun: [1300, 170, 54] }) + W.yashiki(680, 870, 1.16, { w: 860, open: true, inn: at(0, 0, 0.5, P(box(-240, -480, 480, 490), '#cfe0b4') + T.houseArt({ seed: 6 }) + '') }) + tree(1490, 880, 1.7, 6) + tree(120, 880, 1.6, 11) + S.pathway([[600, 880], [560, 960], [480, 1070], [380, 1220]], [[760, 880], [830, 960], [980, 1070], [1160, 1220]]) + S.vignette();
    g += clouds('day', [[560, 140, 0.8, 5], [980, 210, 0.6, 9]]);
    g += danna(400, 1140, 1.56, { arms: [130, -74], tap: true }) + uma(1200, 1150, 1.1, { flip: true, expr: 'happy', tap: true }) + waka(830, 1150, 1.5, { arms: [40, -40], expr: 'surprised', look: -3, tap: true });
    return g + corners('day') + C.pikkuri(830, 590, 1.1) + sparkles([[680, 540, 20], [560, 660, 16]]);
  }, story: [['wave', 'danna', { part: '.p-armL', deg: 10, ms: 520 }], ['nod', 'danna', { n: 0, deg: 7, ms: 1300 }], ['hop', 'waka', { at: 1300, n: 3, h: 36 }], ...both('waka', { deg: 14, ms: 320, at: 1300 }), ['nod', 'uma', { n: 0, deg: 6, ms: 1500 }]] },

  { label: 'たんぼで はたらく わかもの', text: 'わかものは まいにち\nあせを かいて はたらきました。\nなつには あおあお、あきには こがねいろ。\nいねは たっぷり みのりました。', draw() { // 11
    let g = land('autumn', 33, { ridge: 'right', sun: [330, 190, 56], nearPts: null, flowers: 0 }) + at(1040, 770, 0.6, T.houseArt()) + tree(1330, 780, 0.9, 5, 'fall') + tree(1510, 800, 1.1, 7, 'fallred') + tree(160, 780, 0.8, 9, 'ginkgo') + A.tanbo(790, { seed: 5 }) + S.vignette('#5a3c1c', 0.32);
    g += clouds('day', [[660, 150, 0.95, 4], [1120, 240, 0.6, 9]]);
    g += waka(760, 1150, 1.72, { front: true, arms: [-30, 30], expr: 'happy', crown: solid('M-92 -48C-50 -78 50 -78 92 -48L90 -28C50 -56 -50 -56 -90 -28Z', '#fbf6ec', { s: 6, lo: '#a8b4cc' }), frontProp: at(0, -90, 0.9, A.inaba(0, 0, 1).replace(ground(80, 12), '')), tap: true });
    g += `<g>${A.inaba(330, 1170, 1.3)}${A.inaba(200, 1190, 1.2)}${A.inaba(1290, 1180, 1.3)}</g>`;
    return g + [[430, 640], [1080, 560], [1180, 660]].map((q, i) => pv('x-fly', q[0], q[1], at(q[0], q[1], 0.42, [-1, 1].map(k => solid(taper([[0, -6], [k * 60, -30], [k * 130, -36]], 26, { a: 0.3, b: 0.6 }), '#e4f0f6', { s: 5 }) + solid(taper([[0, 6], [k * 56, 2], [k * 116, 14]], 24, { a: 0.3, b: 0.6 }), '#d4e6f0', { s: 5 })).join('') + solid(taper([[0, -14], [2, 50], [0, 132]], 19, { a: 0.9, b: 0.5 }), '#d8503f', { s: 5 }) + solid(ell(0, -10, 16, 17), '#c84436', { s: 5 })))).join('') + sparkles([[560, 860, 22], [980, 880, 22], [760, 540, 18]]);
  }, story: [['hop', 'waka', { n: 0, h: 20, ms: 900 }], ['rock', 'waka', { r: 2.4, ms: 900 }], ['nod', 'waka', { n: 0, deg: 5, ms: 1400 }]] },

  { label: 'おこめを みんなに わける ちょうじゃ', text: 'こうして わかものは、\nむらいちばんの ちょうじゃに なりました。\nそれでも やさしい こころは そのまま。\nおこめを みんなに わけてあげました。', draw() { // 12
    let g = land('autumn', 36, { ridge: 'soft', sun: [1330, 180, 54] }) + W.yashiki(800, 820, 0.84, { w: 1000 }) + tree(120, 900, 1.8, 6, 'fallred') + tree(1500, 900, 1.8, 7, 'fall') + C.goza(560, 1000, 480, 90) + S.vignette('#5a3c1c', 0.3);
    g += [[620, 1050, 0.9], [800, 1056, 0.9], [980, 1050, 0.9], [710, 990, 0.9], [890, 990, 0.9], [800, 926, 0.9]].map(q => L.tawara(q[0], q[1], q[2])).join('');
    g += clouds('day', [[600, 140, 0.8, 5], [1010, 200, 0.65, 9]]);
    g += choja(800, 1165, 1.44, { arms: [58, -58], tap: true });
    g += C.mura(1, 240, 1130, 1.16, { pose: 'pray', tap: true }) + C.ko(2, 470, 1160, 1.12, { pose: 'cheer', tap: true }) + C.mura(5, 1350, 1130, 1.16, { pose: 'cheer', tap: true }) + C.ko(1, 1130, 1160, 1.12, { pose: 'cheer', tap: true });
    g += e('nigiriL', 610, 960, 1, {}, L.onigiri(0, 0, 0.44, { shadow: false })) + e('nigiriR', 990, 960, 1, {}, L.onigiri(0, 0, 0.44, { shadow: false }));
    return g + corners('autumn') + C.leafFall(5, 8, 100, 100, 1400, 600) + sparkles([[800, 470, 24], [620, 760, 16], [980, 760, 16]]);
  }, story: [['hop', 'ko,ko#1', { n: 0, h: 34, ms: 620, gap: 200 }], ...both('ko', { deg: 13, ms: 310 }), ...both('ko#1', { deg: 13, ms: 310 }), ['bow', 'mura', { n: 0, deg: 6, ms: 2600 }], ...both('mura#1', { deg: 10, ms: 380 }), ['nod', 'waka', { n: 0, deg: 5, ms: 1500 }], ...both('waka', { deg: 5, ms: 800 }), ['rock', 'nigiriL,nigiriR', { y: 6, ms: 800 }]] },

  { label: 'いっぽんの わらを たいせつに かざる', text: 'いっぽんの わらを たいせつに した わかものは、\nむすめさんと けっこんして、\nいつまでも しあわせに くらしました。\nおしまい。', draw() { // 13
    let g = land('eve', 39, { ridge: 'twin', sun: [800, 470, 64], nearPts: null, flowers: 0 }) + tree(1290, 770, 0.7, 5, 'eve') + tree(330, 770, 0.8, 7, 'eve') + A.tanbo(780, { seed: 9 }).replace(/#e8c868/g, '#f0c070') + soft(ell(800, 800, 700, 60), '#fff0b8', 0.5, 34) + KEN();
    g += clouds('eve', [[430, 190, 0.9, 5], [1200, 180, 0.8, 8]]);
    g += choja(640, 1150, 1.46, { sit: true, arms: [16, -46], pants: undefined, expr: 'happy', tap: true }) + ojou(980, 1150, 1.4, { sit: true, expr: 'happy', tap: true });
    g += `<g>${at(1330, 1160, 1.24, ground(110, 14) + solid('M-86 -60L-70 0H70L86 -60Z', '#c99b68', { s: 9 }) + solid(box(-100, -74, 200, 16), '#e0b880', { s: 5 }) + soft(ell(0, -150, 100, 100), '#fff0a8', 0.5, 20) + solid('M-26 -74C-34 -110 -16 -124 -14 -146H14C16 -124 34 -110 26 -74Z', '#5a86b0', { s: 10, hi: '#e0f0fa' }) + `<g transform="translate(0 -150) rotate(8)">${A.wara(170)}</g>`)}</g>`;
    g += `<g>${at(290, 1160, 1, C.goza(-120, -30, 230, 44) + C.ochawan(-50, -14, 1.3) + A.mikan(30, -30, 30) + A.mikan(86, -26, 30, false) + A.mikan(58, -70, 30))}</g>`;
    return g + sparkles([[1330, 780, 26], [1420, 900, 18], [1240, 900, 18], [810, 640, 18]]) + [[500, 700], [1120, 660]].map(q => C.butterfly(q[0] - 60, q[1] - 60, '#ffe0b0')).join('');
    function KEN() { return require('../../kaguya/src/art').engawa(960, '#8a5c40') + L.beam(-20, -20, 1640, 90, '#5a3a2c', 7) + L.beam(40, -20, 54, 1010, '#5a3a2c', 9) + L.beam(1506, -20, 54, 1010, '#5a3a2c', 11); }
  }, story: [['nod', 'waka', { n: 0, deg: 6, ms: 1700 }], ['nod', 'ojou', { n: 0, deg: -6, ms: 1900 }], ['wave', 'waka', { deg: 4, ms: 900 }], ['rock', 'waka,ojou', { r: 1.2, ms: 1700 }]] },
] };

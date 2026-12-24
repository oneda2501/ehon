'use strict';
// p6 すくすく — はるの のはら。さくら、ちょうちょ。ぴょんぴょん はねる こどもの かぐやひめ。みまもる ふたり。
const L = require('../lib'), S = require('../scenery'), C = require('../chars');
const { rng, n1, n0, blob, path, circ, ell, g, tr, stroke, mix } = L;
const { butterfly } = require('./p02');
exports.text = 'かぐやひめは すくすく すくすく。\nはるも なつも にこにこ わらって、\nみるみる おおきく なりました。';
exports.build = function () {
  const P = new L.Page('p6', 'はるの のはらで あそぶ こどもの かぐやひめと、 みまもる おじいさんと おばあさん');
  const R = rng(606);
  let s = '';
  s += S.sky(P, [[0, '#8fc4e6'], [0.5, '#cfe6f0'], [0.7, '#f4f0e0'], [1, '#e6eec8']], [
    [400, 200, 420, 160, '#ffffff', 0.7], [1200, 140, 360, 130, '#ffffff', 0.6], [900, 520, 700, 120, '#fff6ea', 0.6], [200, 500, 300, 100, '#e9f1f6', 0.5]], { seed: 14 });
  s += g(S.cloud(P, 380, 200, 420, '#ffffff', 0.6, R) + S.cloud(P, 1180, 150, 320, '#ffffff', 0.5, R), { filter: P.F('soft7'), class: P.cls('cl') });
  P.style('.$cl{animation:$cld 40s linear infinite alternate}@keyframes $cld{0%{transform:translateX(-30px)}100%{transform:translateX(40px)}}');
  // 遠い 山と たけやま
  s += g(S.hills(P, 600, 120, '#b8cfd8', 0.9, R, { ph: 1.2 }) + S.hills(P, 660, 80, '#a8c4a6', 0.95, R, { ph: 3.1 }), { filter: P.F('wash3') });
  s += S.foliage(P, [[1350, 560, 260, 90], [1500, 520, 200, 100], [1200, 600, 200, 60]], ['#9cbc8a', '#88ae7a', '#b0cc98'], R, 'wash4');
  s += S.house(P, 1330, 700, 0.36, { seed: 2 });
  s += g(S.mist(P, 690, 50, '#fbf8ee', 0.6, R, { n: 6 }), { filter: P.F('soft10') });
  // のはら
  s += g(path('M-60 720 C300 680 700 700 1000 690 C1300 680 1450 700 1660 720 L1660 1240 L-60 1240Z', P.lg('fld', 0, 0, 0, 1, [[0, '#c4dc98'], [0.4, '#a8c87e'], [1, '#7ea25e']])), { filter: P.F('wcs6') });
  s += S.washLayer(P, 'fw', [[300, 1100, 600, 160, '#6a9450', 0.45], [1300, 1100, 500, 140, '#6a9450', 0.4], [800, 820, 600, 80, '#e9f0c0', 0.6], [500, 900, 300, 80, '#f2d6e0', 0.4]], 6);
  // さくら
  s += S.sakuraTree(P, 220, 840, 1.25, R);
  s += S.sakuraTree(P, 1500, 760, 0.8, R, { fs: 7 });
  // こみち
  s += g(path('M1260 705 C1200 760 1000 820 900 900 C820 980 860 1100 760 1240 L1060 1240 C1100 1100 1040 1000 1080 920 C1130 840 1260 760 1300 705Z', '#ead9a8', { opacity: 0.7 }), { filter: P.F('wash5') });
  s += g(S.tufts(P, 50, [-20, 720, 1620, 1000], 40, ['#86a85e', '#9cbc6c', '#6e9450'], R, { persp: true }), { filter: P.F('dry1') });
  // おじいさん と おばあさん（すこし おく）
  s += C.adult(P, 1130, 950, 0.82, { who: 'oji', arms: [20, 22], tap: true });
  s += C.adult(P, 1330, 960, 0.8, { who: 'oba', arms: [-34, -34], armsFront: true, tilt: -6, tap: true });
  // かぐやひめ（こども）
  s += C.child(P, 690, 1110, 1.55, { arms: [120, 130], hop: true, tap: true });
  // ちょうちょ
  s += butterfly(P, 430, 780, 2.4, '#fff3a8') + butterfly(P, 880, 690, 2, '#f8d0e0');
  // はな
  let fl = '';
  for (let i = 0; i < 40; i++) {
    const x = R() * 1600, y = 960 + R() * 240;
    if (x > 520 && x < 860 && y < 1150) continue;
    fl += C.flower5(x, y, 8 + R() * 8, ['#fff6f0', '#ffe28a', '#f6c0d0', '#d8c8f0'][i % 4], 0.95);
  }
  s += g(fl, { filter: P.F('wcs5') });
  s += g(S.tufts(P, 24, [-20, 1130, 1620, 1220], 70, ['#5f8c3c', '#76a04c', '#4a7a34'], R), { filter: P.F('dry2') });
  s += S.petals(P, 26, R, [0, 100, 1600, 800]);
  return P.out(s);
};

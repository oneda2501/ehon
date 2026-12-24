'use strict';
// p8 おおぜいの ひと — あきの ひるま。おくりものを もった 3にんの とのさまが ならぶ。かぐやひめは やさしく「ごめんなさい」。うしろに おじいさんと おばあさん。
const L = require('../lib'), S = require('../scenery'), C = require('../chars');
const { rng, n1, n0, blob, path, circ, ell, g, tr, stroke, mix } = L;
exports.text = 'うわさを きいて、 おおぜいの ひとが やってきました。\n「どうか わたしの およめさんに なってください」\nでも かぐやひめは 「ごめんなさい」。\nおじいさん、 おばあさんと いっしょに いたいのです。';
exports.build = function () {
  const P = new L.Page('p8', 'おくりものを もって やってきた ひとたちと、 やさしく ことわる かぐやひめ');
  const R = rng(808);
  let s = '';
  s += S.sky(P, [[0, '#86b8e0'], [0.5, '#cde2ec'], [0.75, '#f6ecd6'], [1, '#efe0c0']], [
    [400, 180, 420, 140, '#ffffff', 0.6], [1250, 220, 400, 140, '#fff6e6', 0.6], [800, 560, 800, 120, '#fbefd8', 0.6]], { seed: 31 });
  s += g(S.cloud(P, 420, 190, 380, '#ffffff', 0.55, R) + S.cloud(P, 1180, 230, 300, '#ffffff', 0.5, R), { filter: P.F('soft7') });
  s += g(S.hills(P, 640, 120, '#b4c4d4', 0.9, R, { ph: 0.8 }) + S.hills(P, 700, 80, '#c4b494', 0.9, R, { ph: 2.6 }), { filter: P.F('wash3') });
  s += S.foliage(P, [[150, 640, 260, 100], [500, 660, 260, 80], [900, 650, 300, 90]], ['#d8a060', '#c88a50', '#e0b070', '#b8a060'], R, 'wash4');
  // いえ（みぎ おく）
  s += S.house(P, 1300, 860, 0.95, { seed: 8 });
  s += g(S.mist(P, 760, 40, '#fbf4e6', 0.5, R, { n: 6 }), { filter: P.F('soft10') });
  // じめん
  s += g(path('M-60 840 C400 820 1200 830 1660 850 L1660 1240 L-60 1240Z', P.lg('gnd', 0, 0, 0, 1, [[0, '#c8c890'], [0.5, '#b0b070'], [1, '#8a8a58']])), { filter: P.F('wcs4') });
  s += S.washLayer(P, 'gw', [[300, 1150, 500, 100, '#6a7040', 0.45], [1300, 1150, 500, 100, '#6a7040', 0.45], [800, 950, 600, 80, '#f4e8c4', 0.5], [1100, 1000, 300, 80, '#d8a060', 0.35]], 9, 'wash5');
  // もみじ
  s += S.sakuraTree(P, 120, 900, 1.15, R, { colors: ['#e8784a', '#f09a50', '#d65a3a', '#f4b860'], bark: '#5a3e30' });
  s += g(S.tufts(P, 60, [-20, 840, 1620, 1100], 46, ['#a8a060', '#b8a868', '#909050'], R, { persp: true }), { filter: P.F('dry1') });
  // おじいさん・おばあさん（いえの まえ）
  s += C.adult(P, 1290, 960, 0.78, { who: 'oji', arms: [-24, -30], armsFront: true, tilt: 6 });
  s += C.adult(P, 1470, 975, 0.76, { who: 'oba', arms: [-34, -34], armsFront: true, tilt: -6 });
  // おくりもの
  const branch = g(stroke('M0 20 C-4 -10 -10 -40 -6 -80 M-4 -40 C-20 -56 -34 -60 -44 -76 M-6 -60 C10 -74 24 -80 34 -96', '#8a5a3a', 6) +
    circ(-44, -80, 10, '#fff4f0') + circ(34, -100, 10, '#ffd86a') + circ(-6, -86, 11, '#f6a8c0') + circ(-26, -64, 8, '#a8e0f0') + circ(18, -82, 8, '#fff4f0') + circ(-40, -96, 6, '#ffd86a'), { filter: P.F('wcs7') });
  const box = g(path('M-46 -40 L46 -40 L46 20 L-46 20Z', '#b8323a') + path('M-50 -52 L50 -52 L46 -36 L-46 -36Z', '#d24a4a') + stroke('M-46 -12H46M0 -52V20', '#f2cf6a', 6) + circ(0, -12, 9, '#f2cf6a'), { filter: P.F('wcs7') });
  const ball = circ(0, -20, 40, P.rg('jewel', 0.4, 0.35, 0.6, [[0, '#ffffff'], [0.4, '#b8e8f8'], [1, '#5aa0d8']])) + circ(-12, -34, 10, '#fff', { opacity: 0.8 }) + circ(0, -20, 70, P.rg('jg', 0.5, 0.5, 0.5, [[0, '#d8f4ff', 0.6], [1, '#d8f4ff', 0]]));
  s += C.adult(P, 230, 1130, 0.98, { who: 'noble', color: '#5a7ac0', arms: [-40, -40], armsFront: true, tilt: -4, gift: branch, fid: 5, tap: true });
  s += C.adult(P, 470, 1150, 1.0, { who: 'noble', color: '#5aa07a', arms: [-40, -40], armsFront: true, tilt: 3, gift: box, fid: 6, seed: 63, tap: true });
  s += C.adult(P, 710, 1160, 0.98, { who: 'noble', color: '#e08a4a', arms: [-40, -40], armsFront: true, tilt: -2, gift: ball, fid: 7, seed: 71, tap: true });
  // かぐやひめ
  s += C.hime(P, 1020, 1150, 1.2, { arms: [-28, -28], face: { eyes: 'smile', mouth: 'flat' }, tilt: -8, tap: true, light: { side: 1, color: '#fffbe8', op: 0.4 } });
  // おちば
  P.style('.$lf{animation:$lff 10s linear infinite}@keyframes $lff{0%{transform:translate(0,-60px) rotate(0);opacity:0}10%{opacity:1}90%{opacity:1}100%{transform:translate(160px,500px) rotate(360deg);opacity:0}}');
  let lf = '';
  for (let i = 0; i < 14; i++) lf += g(C.flower5(0, 0, 12, ['#e8784a', '#f4b860', '#d65a3a'][i % 3], 0.9), { transform: tr(R() * 900, 200 + R() * 500) }).replace('<g', '<g class="' + P.cls('lf') + '" style="animation-delay:-' + n1(R() * 10) + 's"><g') + '</g>';
  s += lf;
  s += g(S.tufts(P, 20, [-20, 1150, 1620, 1220], 60, ['#8a8a48', '#a09a58', '#787840'], R), { filter: P.F('dry2') });
  return P.out(s);
};

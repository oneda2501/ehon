'use strict';
// p7 うつくしい おひめさま — なつの ゆうぐれ。あかりの ともる いえの まえ、ひかりを まとって たつ かぐやひめ。ほたる、あじさい。
const L = require('../lib'), S = require('../scenery'), C = require('../chars');
const { rng, n1, n0, blob, path, circ, ell, g, tr, stroke, mix } = L;
exports.text = 'やがて かぐやひめは、 ひかりかがやくような\nうつくしい おひめさまに なりました。\nおうちの なかは いつも ぽかぽか あかるいのです。';
exports.build = function () {
  const P = new L.Page('p7', 'なつの ゆうぐれ、 ひかりを まとって たつ おひめさまの かぐやひめ');
  const R = rng(707);
  let s = '';
  s += S.sky(P, [[0, '#4a4f8a'], [0.35, '#9a7fae'], [0.6, '#f0b39a'], [0.8, '#fbd6a8'], [1, '#e8c098']], [
    [300, 200, 420, 180, '#6a5a9a', 0.5], [1250, 260, 460, 200, '#f4a0a0', 0.4], [800, 520, 800, 160, '#ffe0b0', 0.6]], { seed: 21 });
  s += S.stars(P, 14, [0, 0, 1600, 260], R);
  s += S.washLayer(P, 'cw', [[420, 330, 300, 60, '#f6b8a8', 0.6], [1150, 380, 360, 50, '#fbc8a0', 0.6]], 5, 'wash2');
  // たけやま（シルエット）
  s += g(S.hills(P, 700, 140, '#6a628e', 0.9, R, { ph: 0.3 }) + S.hills(P, 780, 90, '#58507a', 0.95, R, { ph: 2 }), { filter: P.F('wash3') });
  s += g(S.mist(P, 800, 50, '#f6c8b0', 0.5, R, { n: 6 }), { filter: P.F('soft10') });
  // いえ
  s += S.house(P, 800, 900, 1.25, { night: true, seed: 6 });
  s += ell(800, 720, 640, 260, P.rg('hglow', 0.5, 0.5, 0.5, [[0, '#ffe2a0', 0.35], [1, '#ffe2a0', 0]]));
  // にわ
  s += g(path('M-60 880 C400 870 1200 870 1660 880 L1660 1240 L-60 1240Z', P.lg('gnd', 0, 0, 0, 1, [[0, '#9a8a78'], [0.5, '#7a6a64'], [1, '#4a4058']])), { filter: P.F('wcs4') });
  s += S.washLayer(P, 'gw', [[800, 1060, 600, 120, '#f6dca8', 0.6], [200, 1150, 400, 100, '#3c3c4a', 0.5], [1400, 1150, 400, 100, '#3c3c4a', 0.5]], 7, 'wash4');
  // とびいし
  let st = '';
  for (const [x, y, w] of [[560, 1180, 110], [1040, 1170, 120]]) st += path(blob(x, y, w, w * 0.3, R, 0.12, 9), '#b8ae98') + path(blob(x - 6, y - 5, w * 0.8, w * 0.18, R, 0.1, 9), '#d8d0bc', { opacity: 0.7 });
  s += g(S.mist(P, 885, 30, '#c8a8b8', 0.6, R, { n: 8 }), { filter: P.F('soft8') });
  s += g(S.tufts(P, 30, [-20, 880, 1620, 960], 34, ['#6a6a58', '#7a7460', '#5a5a50'], R), { filter: P.F('dry1') });
  // ひかりの オーラ
  s += ell(800, 820, 420, 500, P.rg('aura', 0.5, 0.5, 0.5, [[0, '#fff8e0', 0.85], [0.35, '#ffefc0', 0.5], [0.7, '#ffe2a0', 0.12], [1, '#ffe2a0', 0]]), { class: P.cls('aura') });
  P.style('.$aura{transform-box:fill-box;transform-origin:center;animation:$au 4s ease-in-out infinite}@keyframes $au{0%,100%{opacity:.85;transform:scale(1)}50%{opacity:1;transform:scale(1.05)}}');
  // おじいさん・おばあさん
  s += C.adult(P, 330, 1130, 1.0, { who: 'oji', arms: [-24, -30], armsFront: true, tilt: 8, tap: true, light: { side: 1, color: '#ffe6b8', op: 0.6 } });
  s += C.adult(P, 1270, 1140, 0.98, { who: 'oba', arms: [-34, -34], armsFront: true, tilt: -8, tap: true, light: { side: -1, color: '#ffe6b8', op: 0.6 } });
  // かぐやひめ
  s += C.hime(P, 800, 1150, 1.3, { arms: [10, 10], tap: true, light: { side: 1, color: '#fffbe8', op: 0.4 } });
  s += S.sparkles(P, 9, [560, 420, 1040, 900], R, { r: 16 });
  // あじさい
  let aj = '';
  for (const [x, y, k] of [[90, 1080, 1.2], [210, 1160, 1], [1500, 1090, 1.2], [1390, 1170, 1]]) {
    aj += path(blob(x, y + 40, 120 * k, 60 * k, R, 0.2, 9), '#3e5a44', { opacity: 0.9 });
    for (let i = 0; i < 4; i++) aj += path(blob(x + (R() - 0.5) * 120 * k, y + (R() - 0.5) * 60 * k, 60 * k, 50 * k, R, 0.25, 9), ['#8a9ae0', '#a890d8', '#7ab0e0', '#c0a8e8'][i], { opacity: 0.75 });
    for (let i = 0; i < 18; i++) aj += C.flower5(x + (R() - 0.5) * 200 * k, y + (R() - 0.5) * 100 * k, 10 * k, ['#e6e8ff', '#d8c8f8', '#c8dcff'][i % 3], 0.7);
  }
  s += g(aj, { filter: P.F('wc6') });
  // ほたる
  s += S.motes(P, 26, [0, 500, 1600, 1150], R, { r: 9, c1: '#f8ffd0', c2: '#d8f080' });
  s += '<rect width="1600" height="1200" fill="' + P.rg('vig', 0.5, 0.55, 0.8, [[0, '#000', 0], [0.6, '#1a1030', 0.05], [1, '#1a1030', 0.45]]) + '"/>';
  return P.out(s);
};

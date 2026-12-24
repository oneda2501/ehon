'use strict';
// p13 おしまい — えんがわに ならんで すわり、まんまるの つきを みあげる おじいさんと おばあさん（うしろすがた）。あたたかい あかり。
const L = require('../lib'), S = require('../scenery'), C = require('../chars');
const { rng, n1, n0, blob, path, circ, ell, g, tr, stroke, mix } = L;
exports.text = 'おじいさんと おばあさんは、\nいまも まんまるの おつきさまを みあげます。\n「げんきかい、 かぐやひめ」 おつきさまが きらり。\nおしまい';
exports.build = function () {
  const P = new L.Page('p13', 'えんがわで ならんで まんまるの つきを みあげる おじいさんと おばあさん');
  const R = rng(1313);
  let s = '';
  s += S.sky(P, [[0, '#1e2458'], [0.45, '#3c4682'], [0.8, '#6a6898'], [1, '#3a3858']], [
    [1000, 360, 600, 420, '#a8a0c8', 0.55], [250, 250, 400, 300, '#141a44', 0.5]], { seed: 81 });
  s += S.stars(P, 60, [0, 0, 1600, 700], R, { avoid: (x, y) => Math.hypot(x - 1000, y - 330) < 330 });
  s += S.moon(P, 1000, 330, 230, { halo: 2.8, seed: 14, pulse: true });
  // つきが きらり
  P.style('.$kr{transform-box:fill-box;transform-origin:center;animation:$krr 4s ease-in-out infinite}@keyframes $krr{0%,60%,100%{opacity:0;transform:scale(.4) rotate(0)}75%{opacity:1;transform:scale(1) rotate(30deg)}}');
  s += S.sparkle(1080, 250, 46, '#ffffff', { class: P.cls('kr') });
  s += S.sparkles(P, 10, [740, 100, 1260, 560], R, { r: 16 });
  s += g(S.cloud(P, 600, 470, 360, '#5a5a88', 0.45, R), { filter: P.F('soft7'), class: P.cls('cl') });
  P.style('.$cl{animation:$cld 30s linear infinite alternate}@keyframes $cld{0%{transform:translateX(-40px)}100%{transform:translateX(50px)}}');
  s += g(S.hills(P, 780, 110, '#2a2c4e', 0.95, R, { ph: 1.1 }), { filter: P.F('wash3') });
  // にわ
  s += g(path('M-60 800 C400 780 1200 790 1660 810 L1660 1240 L-60 1240Z', P.lg('gnd', 0, 0, 0, 1, [[0, '#3a3c60'], [1, '#22243a']])), { filter: P.F('wcs3') });
  s += g(S.mist(P, 810, 30, '#6a6a98', 0.5, R, { n: 8 }), { filter: P.F('soft8') });
  // たけ（みぎの ふち）
  const gb = S.bambooGrad(P, 'bm', '#3e5a62', '#7e9ea0', '#1c2c36');
  let bm = '';
  for (const [x, w] of [[1460, 46], [1560, 64]]) { const b = S.bamboo(P, x, -80, 1000, w, { R, fill: gb, node: '#14202a', lean: (R() - 0.5) * 30, seg: 200 }); bm += b.s; for (const nd of b.nodes) if (nd[1] < 700 && R() < 0.7) bm += S.leafCluster(P, nd[0], nd[1], -1, 150, ['#2a4048', '#344c50', '#22343c'], R, 7); }
  s += g(bm, { filter: P.F('wc5') });
  let su = S.susuki(P, 1300, 1000, 300, R, { n: 6, lean: -0.15, plume: '#e8e2cc', stem: '#7a7a80', leaf: '#3a4258' }) + S.susuki(P, 220, 980, 260, R, { n: 5, lean: 0.2, plume: '#e8e2cc', stem: '#7a7a80', leaf: '#3a4258' });
  s += g(su, { filter: P.F('dry2'), class: P.cls('sway') });
  P.style('.$sway{transform-box:fill-box;transform-origin:50% 100%;animation:$sw 5s ease-in-out infinite alternate}@keyframes $sw{0%{transform:rotate(-1.5deg)}100%{transform:rotate(2deg)}}');
  // えんがわ（てまえ）
  s += g(path('M-60 990 L1660 990 L1660 1240 L-60 1240Z', P.lg('deck', 0, 0, 0, 1, [[0, '#7a5a44'], [1, '#3a2a22']])) + stroke('M-60 1060H1660M-60 1140H1660', '#2a1c16', 5, { opacity: 0.4 }) + stroke('M-60 993H1660', '#d8b898', 6, { opacity: 0.55 }), { filter: P.F('wcs4') });
  // へやの あかり（うしろから）
  s += ell(500, 1240, 900, 300, P.rg('lamp', 0.5, 0.5, 0.5, [[0, '#ffd890', 0.55], [0.5, '#ffc070', 0.2], [1, '#ffc070', 0]]), { class: P.cls('flk') });
  P.style('.$flk{transform-box:fill-box;transform-origin:center;animation:$fk 4s ease-in-out infinite}@keyframes $fk{0%,100%{opacity:1}50%{opacity:.85}}');
  // ふたり（うしろすがた）
  const wl = { side: 1, color: '#fff2d0', op: 0.35 };
  s += C.adult(P, 640, 1130, 1.5, { who: 'oji', view: 'back', seated: true, arms: [5, -20], tilt: -6, light: wl, tap: true });
  s += C.adult(P, 900, 1140, 1.45, { who: 'oba', view: 'back', seated: true, arms: [-20, 5], tilt: -14, light: wl, tap: true });
  // ひさし（うえの ふち）
  s += g(path('M-60 -20 L1660 -20 L1660 40 C1100 70 500 70 -60 50Z', '#1a1428', { opacity: 0.85 }) + stroke('M-60 52 C500 72 1100 72 1660 42', '#3a2e48', 6), { filter: P.F('wcs6') });
  s += S.motes(P, 12, [300, 500, 1400, 1000], R, { r: 8 });
  s += '<rect width="1600" height="1200" fill="' + P.rg('vig', 0.55, 0.4, 0.85, [[0, '#000', 0], [0.6, '#0a0c28', 0.05], [1, '#0a0c28', 0.45]]) + '"/>';
  return P.out(s);
};

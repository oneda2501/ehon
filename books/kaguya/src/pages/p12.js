'use strict';
// p12 おわかれ — はごろもを まとった かぐやひめが つきへ のぼっていく。てを ふる おじいさんと おばあさん。
const L = require('../lib'), S = require('../scenery'), C = require('../chars');
const { rng, n1, n0, blob, path, circ, ell, g, tr, stroke, mix } = L;
exports.text = '「おじいさん、 おばあさん、 ありがとう。 だいすきよ」\nかぐやひめは はごろもを ふわりと まとい、\nにっこり てを ふって、 つきへ かえっていきました。';
exports.build = function () {
  const P = new L.Page('p12', 'はごろもを まとい てを ふって つきへ のぼる かぐやひめと、 てを ふる おじいさんと おばあさん');
  const R = rng(1212);
  let s = '';
  s += S.sky(P, [[0, '#262c66'], [0.45, '#46508e'], [0.8, '#8a82a8'], [1, '#3a3858']], [
    [800, 320, 600, 420, '#c8c0e0', 0.55], [200, 300, 300, 300, '#1a1e48', 0.5], [1400, 300, 300, 300, '#1a1e48', 0.5]], { seed: 71 });
  s += S.stars(P, 50, [0, 0, 1600, 700], R, { avoid: (x, y) => Math.hypot(x - 800, y - 220) < 330 });
  s += S.moon(P, 800, 220, 200, { halo: 2.8, seed: 12, pulse: true });
  // ひかりの はしら
  s += g(path('M560 0 L1040 0 L960 1240 L640 1240Z', P.lg('pillar', 0, 0, 1, 0, [[0, '#fff8dc', 0], [0.5, '#fff8dc', 0.45], [1, '#fff8dc', 0]])), { filter: P.F('soft14') });
  // とおくで まつ くも
  s += g(S.glowCloud(P, 1290, 380, 320, 60, R, { filt: 'wcs8' }), { opacity: 0.9 });
  s += g(S.hills(P, 900, 100, '#2c2e50', 0.95, R, { ph: 0.7 }), { filter: P.F('wash3') });
  s += g(path('M-60 960 C400 940 1200 950 1660 960 L1660 1240 L-60 1240Z', P.lg('gnd', 0, 0, 0, 1, [[0, '#4a4c72'], [1, '#262842']])), { filter: P.F('wcs4') });
  s += S.washLayer(P, 'gw', [[800, 1060, 400, 100, '#e8e0c0', 0.5]], 3, 'wash5');
  // かぐやひめ（のぼる）
  const hime = C.hime(P, 800, 800, 1.0, { hagoromo: true, arms: [30, 150], wave: 'R', face: { eyes: 'smile', mouth: 'smile', tear: true }, noShadow: true, tap: true, light: { side: -1, color: '#fffbe8', op: 0.5 } });
  s += g(ell(800, 600, 300, 380, P.rg('aura', 0.5, 0.5, 0.5, [[0, '#fffbe8', 0.7], [0.5, '#fff2c8', 0.25], [1, '#fff2c8', 0]])) + hime, { class: P.cls('rise') });
  P.style('.$rise{animation:$rs 3s ease-out both,$fl 4s ease-in-out 3s infinite alternate}@keyframes $rs{0%{transform:translateY(200px)}100%{transform:translateY(0)}}@keyframes $fl{0%{transform:translateY(0)}100%{transform:translateY(-16px)}}');
  s += S.sparkles(P, 16, [560, 300, 1040, 900], R, { r: 18 });
  s += S.motes(P, 26, [500, 400, 1100, 1150], R, { r: 9 });
  // おじいさん・おばあさん（てを ふる）
  const ml = { side: 1, color: '#fff6dc', op: 0.55 };
  s += C.adult(P, 330, 1140, 1.0, { who: 'oji', arms: [16, 150], wave: 'R', face: { eyes: 'sad', mouth: 'smile' }, tilt: 10, tap: true, light: ml });
  s += C.adult(P, 1270, 1150, 0.98, { who: 'oba', arms: [150, 16], wave: 'L', face: { eyes: 'sad', mouth: 'smile' }, tilt: -10, tap: true, light: { side: -1, color: '#fff6dc', op: 0.55 } });
  let su = S.susuki(P, 1500, 1220, 340, R, { n: 6, lean: -0.2, plume: '#e8e2cc', stem: '#7a7a80', leaf: '#3a4258' }) + S.susuki(P, 100, 1220, 320, R, { n: 6, lean: 0.25, plume: '#e8e2cc', stem: '#7a7a80', leaf: '#3a4258' });
  s += g(su, { filter: P.F('dry2') });
  s += '<rect width="1600" height="1200" fill="' + P.rg('vig', 0.5, 0.4, 0.85, [[0, '#000', 0], [0.6, '#0a0c28', 0.05], [1, '#0a0c28', 0.45]]) + '"/>';
  return P.out(s);
};

'use strict';
// p9 つきを みて なみだ — あきの よる。えんがわの まえで つきを みあげる かぐやひめ。しんぱいする おじいさんと おばあさん。すすき。
const L = require('../lib'), S = require('../scenery'), C = require('../chars');
const { rng, n1, n0, blob, path, circ, ell, g, tr, stroke, mix } = L;
exports.text = 'ある あきの よる、 かぐやひめは つきを みて しくしく。\n「わたしは つきの みやこから きたの。\nこんどの じゅうごやに、 かえらなくては ならないの」';
exports.build = function () {
  const P = new L.Page('p9', 'あきの よる、 つきを みあげて なみだを こぼす かぐやひめと、 よりそう おじいさんと おばあさん');
  const R = rng(909);
  let s = '';
  s += S.sky(P, [[0, '#141a3e'], [0.45, '#2c3868'], [0.75, '#4a5482'], [1, '#2c3050']], [
    [1240, 280, 500, 360, '#5a6aa0', 0.6], [300, 250, 400, 260, '#0e1230', 0.5], [800, 640, 800, 140, '#5a6090', 0.4]], { seed: 41 });
  s += S.stars(P, 50, [0, 0, 1600, 700], R, { avoid: (x, y) => Math.hypot(x - 1240, y - 270) < 260 });
  s += S.moon(P, 1240, 270, 120, { halo: 3.4, seed: 4, pulse: true });
  P.style('.$cl{animation:$cld 30s linear infinite alternate}@keyframes $cld{0%{transform:translateX(-60px)}100%{transform:translateX(60px)}}');
  s += g(S.cloud(P, 1100, 330, 360, '#8a90c0', 0.45, R) + S.cloud(P, 400, 200, 400, '#3a4478', 0.5, R), { filter: P.F('soft6'), class: P.cls('cl') });
  s += g(S.hills(P, 760, 120, '#28304e', 0.95, R, { ph: 0.4 }), { filter: P.F('wash3') });
  // いえ（ひだり）
  s += S.house(P, 280, 900, 1.05, { night: true, seed: 5 });
  s += ell(280, 760, 420, 240, P.rg('hg', 0.5, 0.5, 0.5, [[0, '#ffd88a', 0.3], [1, '#ffd88a', 0]]));
  // にわ
  s += g(path('M-60 880 C400 860 1200 870 1660 890 L1660 1240 L-60 1240Z', P.lg('gnd', 0, 0, 0, 1, [[0, '#3c4262'], [1, '#1e2238']])), { filter: P.F('wcs4') });
  s += S.washLayer(P, 'gw', [[900, 1000, 600, 120, '#8890c0', 0.4], [300, 1150, 400, 90, '#101428', 0.5]], 9, 'wash5');
  s += g(S.mist(P, 890, 30, '#6a70a0', 0.5, R, { n: 8 }), { filter: P.F('soft8') });
  // 月の ひかりの みち
  s += path('M1180 330 L1260 330 L1000 1200 L620 1200Z', P.lg('beam', 0, 0, 0, 1, [[0, '#fff6d0', 0.25], [1, '#fff6d0', 0]]), { filter: P.F('soft10') });
  // ひとびと
  const ml = { side: 1, color: '#e8ecff', op: 0.45 };
  s += C.adult(P, 610, 1110, 0.95, { who: 'oji', arms: [-30, 30], face: { eyes: 'sad', mouth: 'flat' }, tilt: 10, tap: true, light: ml });
  s += C.adult(P, 1180, 1120, 0.95, { who: 'oba', arms: [40, -40], armsFront: true, face: { eyes: 'sad', mouth: 'flat' }, tilt: -10, tap: true, light: ml });
  s += C.hime(P, 900, 1130, 1.15, { arms: [-30, -30], face: { eyes: 'sad', mouth: 'flat', tear: true }, tilt: -12, tap: true, light: ml });
  // すすき
  let su = S.susuki(P, 120, 1210, 380, R, { n: 7, lean: 0.2, plume: '#d8d4c0', stem: '#6a6a70', leaf: '#3a4258' }) + S.susuki(P, 1480, 1220, 400, R, { n: 7, lean: -0.25, plume: '#d8d4c0', stem: '#6a6a70', leaf: '#3a4258' });
  s += g(su, { filter: P.F('dry2'), class: P.cls('sway') });
  P.style('.$sway{transform-box:fill-box;transform-origin:50% 100%;animation:$sw 5s ease-in-out infinite alternate}@keyframes $sw{0%{transform:rotate(-1.5deg)}100%{transform:rotate(2deg)}}');
  s += g(S.tufts(P, 30, [-20, 1120, 1620, 1220], 60, ['#2a3048', '#343c58', '#22283e'], R), { filter: P.F('dry1') });
  s += '<rect width="1600" height="1200" fill="' + P.rg('vig', 0.6, 0.45, 0.8, [[0, '#000', 0], [0.6, '#050820', 0.08], [1, '#050820', 0.5]]) + '"/>';
  return P.out(s);
};

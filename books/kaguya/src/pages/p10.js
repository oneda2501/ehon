'use strict';
// p10 じゅうごや — まんまるの おおきな つきが のぼる。おつきみの だんごと すすき。てを つなぐ 3にん。
const L = require('../lib'), S = require('../scenery'), C = require('../chars');
const { rng, n1, n0, blob, path, circ, ell, g, tr, stroke, mix } = L;
exports.text = 'そして、 じゅうごやの よる。\nまんまるの おおきな おつきさまが のぼりました。\nおじいさんと おばあさんは、 かぐやひめの てを ぎゅっ。';
exports.build = function () {
  const P = new L.Page('p10', 'じゅうごやの おおきな まんげつと、 てを つなぐ おじいさん、 かぐやひめ、 おばあさん');
  const R = rng(1010);
  let s = '';
  s += S.sky(P, [[0, '#1a2048'], [0.4, '#3a4078'], [0.7, '#7a6a8a'], [1, '#3a3450']], [
    [800, 480, 700, 500, '#b8a0a0', 0.55], [200, 200, 400, 260, '#121638', 0.5], [1400, 200, 400, 260, '#121638', 0.5]], { seed: 51 });
  s += S.stars(P, 40, [0, 0, 1600, 600], R, { avoid: (x, y) => Math.hypot(x - 800, y - 450) < 420 });
  s += S.moon(P, 800, 450, 300, { halo: 2.6, seed: 10, pulse: true, warm: ['#fffbea', '#ffeeb8', '#f6d282'] });
  s += g(S.cloud(P, 300, 700, 420, '#6a6488', 0.5, R) + S.cloud(P, 1300, 640, 360, '#7a7098', 0.45, R), { filter: P.F('soft7'), class: P.cls('cl') });
  P.style('.$cl{animation:$cld 30s linear infinite alternate}@keyframes $cld{0%{transform:translateX(-40px)}100%{transform:translateX(40px)}}');
  s += g(S.hills(P, 800, 110, '#2a2c4c', 0.95, R, { ph: 1.4 }), { filter: P.F('wash3') });
  // 竹（ふち）
  const gb = S.bambooGrad(P, 'bm', '#3e5a62', '#7e9ea0', '#1c2c36');
  let bm = '';
  for (const [x, w] of [[60, 60], [170, 40], [1440, 44], [1550, 62]]) { const b = S.bamboo(P, x, -80, 1240, w, { R, fill: gb, node: '#14202a', lean: (R() - 0.5) * 30, seg: 200 }); bm += b.s; for (const nd of b.nodes) if (nd[1] < 600 && R() < 0.6) bm += S.leafCluster(P, nd[0], nd[1], x < 800 ? 1 : -1, 140, ['#2a4048', '#344c50', '#22343c'], R, 7); }
  s += g(path('M-60 820 C400 800 1200 810 1660 830 L1660 1240 L-60 1240Z', P.lg('gnd', 0, 0, 0, 1, [[0, '#3a3a5a'], [1, '#24243a']])), { filter: P.F('wcs3') });
  s += g(S.tufts(P, 40, [-20, 830, 1620, 1010], 40, ['#3a4058', '#444a62', '#30364c'], R), { filter: P.F('dry1') });
  // えんがわ
  s += g(path('M-60 1010 L1660 1010 L1660 1240 L-60 1240Z', P.lg('deck', 0, 0, 0, 1, [[0, '#6a5040'], [1, '#3a2a24']])) + stroke('M-60 1070H1660M-60 1150H1660', '#2a1c16', 5, { opacity: 0.4 }) + stroke('M-60 1013H1660', '#c8a888', 5, { opacity: 0.5 }), { filter: P.F('wcs4') });
  s += ell(800, 960, 700, 90, P.rg('dl', 0.5, 0.5, 0.5, [[0, '#ffe8b0', 0.35], [1, '#ffe8b0', 0]]));
  // おつきみ だんご
  let dg = path('M-70 0 L70 0 L60 -30 L-60 -30Z', '#a87a50') + path('M-80 -30 L80 -30 L80 -44 L-80 -44Z', '#c89a68');
  const dball = P.rg('dango', 0.4, 0.35, 0.6, [[0, '#ffffff'], [0.7, '#f6f0e0'], [1, '#d8ccb0']]);
  for (const [x, y] of [[-42, -62], [0, -62], [42, -62], [-21, -96], [21, -96], [0, -130]]) dg += circ(x, y, 22, dball);
  s += g(g(dg, { transform: tr(1300, 1120, 1.2) }), { filter: P.F('wcs6') });
  // すすきの かびん
  let vs = path('M-40 0 C-60 -40 -50 -90 -24 -110 L24 -110 C50 -90 60 -40 40 0Z', '#5a6a8a') + ell(0, -110, 26, 8, '#3a4660');
  s += g(g(vs, { transform: tr(1460, 1150, 1.1) }), { filter: P.F('wcs6') });
  s += g(S.susuki(P, 1460, 1030, 300, R, { n: 5, lean: -0.1, plume: '#eadcb8', stem: '#8a8260', leaf: '#5a6448' }), { filter: P.F('dry2') });
  // 3にん（てを つなぐ）
  const ml = { side: 1, color: '#fff2d0', op: 0.45 };
  s += C.adult(P, 520, 1130, 1.0, { who: 'oji', arms: [10, 62], tilt: 6, face: { eyes: 'sad', mouth: 'smile' }, tap: true, light: ml });
  s += C.adult(P, 1080, 1140, 0.98, { who: 'oba', arms: [62, 10], tilt: -6, face: { eyes: 'sad', mouth: 'smile' }, tap: true, light: ml });
  s += C.hime(P, 800, 1150, 1.15, { arms: [58, 58], face: { eyes: 'big', mouth: 'smile' }, tap: true, light: ml });
  s += g(bm, { filter: P.F('wc5') });
  s += S.motes(P, 14, [300, 300, 1300, 900], R, { r: 9 });
  s += '<rect width="1600" height="1200" fill="' + P.rg('vig', 0.5, 0.45, 0.8, [[0, '#000', 0], [0.6, '#080a24', 0.06], [1, '#080a24', 0.5]]) + '"/>';
  return P.out(s);
};

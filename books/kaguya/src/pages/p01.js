'use strict';
// p1 表紙 — よるの たけやぶ。おおきな まんげつを せに、かぐやひめが まんなかに たつ。
// 表紙は 3:4 に きりぬかれるので 主役は x 350〜1250。上 1/4 は タイトル用に しずかに。
const L = require('../lib'), S = require('../scenery'), C = require('../chars');
const { rng, n1, blob, path, circ, ell, g, tr, stroke, mix } = L;
exports.text = 'かぐやひめ';
exports.build = function () {
  const P = new L.Page('p1', 'かぐやひめ — まんげつを せに たつ おひめさま');
  const R = rng(101);
  let s = '';
  s += S.sky(P, [[0, '#1d2350'], [0.35, '#34407a'], [0.7, '#5a5a8e'], [1, '#2c3458']], [
    [800, 560, 640, 460, '#8d88c0', 0.7], [800, 600, 400, 300, '#c9b8c8', 0.4], [250, 250, 380, 260, '#15193d', 0.55], [1350, 220, 400, 260, '#1b2048', 0.5], [800, 900, 700, 200, '#3c4a72', 0.5]], { seed: 4 });
  s += S.stars(P, 60, [0, 0, 1600, 760], R, { avoid: (x, y) => Math.hypot(x - 800, y - 560) < 420 });
  s += S.moon(P, 800, 560, 270, { pulse: true, halo: 2.4, seed: 8 });
  // 遠い たけ（シルエット・月明かり）
  const far = S.bambooLayer(P, { R, n: 18, x0: -40, x1: 1640, y0: -60, y1: 960, wMin: 10, wMax: 18, fill: '#3e4f72', node: '#2c3a58', lean: 40, seg: 130, detail: false, leaves: true, leafSize: 46, leafColors: ['#3c4d70', '#34446a'], leafBelow: 480, leafSkip: 0.65, skip: x => Math.abs(x - 800) < 330 });
  s += g(far.stalks + far.leaves, { opacity: 0.7, filter: P.F('soft2') });
  s += g(S.mist(P, 930, 90, '#a6acd6', 0.35, R, { n: 7 }), { filter: P.F('soft12') });
  // 中景の たけ（左右）
  const gb = S.bambooGrad(P, 'bmid', '#4c6f78', '#9cc0b8', '#223848');
  let mid = '';
  for (const [x, w, ln] of [[250, 44, -20], [380, 34, 30], [1220, 38, -30], [1350, 48, 20], [120, 56, 10], [1490, 58, -14]]) {
    const b = S.bamboo(P, x, -80, 1120, w, { R, fill: gb, node: '#1d2e3c', ring: '#c8e0dc', lean: ln, seg: 190 });
    mid += b.s;
    for (const nd of b.nodes) if (nd[1] < 520 && R() < 0.6) mid += S.leafCluster(P, nd[0], nd[1], x < 800 ? 1 : -1, 120 + R() * 60, ['#3a5a66', '#46706c', '#2f4a58'], R, 7);
  }
  s += g(mid, { filter: P.F('wc5') });
  // 地面
  s += S.ground(P, 1030, [[0, '#3f4a6a'], [1, '#1e2440']], R, { amp: 10, name: 'gnd' });
  s += ell(800, 1080, 420, 70, P.rg('gl', 0.5, 0.5, 0.5, [[0, '#d8d4ff', 0.5], [1, '#d8d4ff', 0]]));
  // すすき
  let su = '';
  su += S.susuki(P, 340, 1140, 330, R, { n: 6, lean: 0.25, plume: '#e9e2c8', stem: '#8d8a78', leaf: '#5d6a6a' });
  su += S.susuki(P, 1260, 1150, 340, R, { n: 6, lean: -0.15, plume: '#e9e2c8', stem: '#8d8a78', leaf: '#5d6a6a' });
  s += g(su, { filter: P.F('dry2'), class: P.cls('sway') });
  P.style('.$sway{transform-box:fill-box;transform-origin:50% 100%;animation:$sw 5s ease-in-out infinite alternate}@keyframes $sw{0%{transform:rotate(-1.5deg)}100%{transform:rotate(1.5deg)}}');
  // かぐやひめ
  s += ell(800, 900, 300, 380, P.rg('aura', 0.5, 0.5, 0.5, [[0, '#fff6e0', 0.55], [0.5, '#f8e0f0', 0.2], [1, '#f8e0f0', 0]]));
  s += C.hime(P, 800, 1160, 1.22, { arms: [14, 14], tap: true, light: { side: 1, color: '#fff6d8', op: 0.4 } });
  s += S.motes(P, 22, [380, 520, 1220, 1100], R, { r: 9, c2: '#fff1b0' });
  s += S.sparkles(P, 8, [420, 420, 1180, 980], R, { r: 16 });
  s += g(S.tufts(P, 14, [180, 1110, 560, 1200], 60, ['#3a4668', '#4a5878', '#2c3656'], R) + S.tufts(P, 14, [1040, 1110, 1420, 1200], 60, ['#3a4668', '#4a5878', '#2c3656'], R), { filter: P.F('dry1') });
  s += '<rect width="1600" height="1200" fill="' + P.rg('vig', 0.5, 0.55, 0.75, [[0, '#000', 0], [0.65, '#0c1030', 0.05], [1, '#0c1030', 0.5]]) + '"/>';
  return P.out(s);
};

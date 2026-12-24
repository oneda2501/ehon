'use strict';
// p3 ひかる たけ — ゆうぐれの たけやぶ。まんなか みぎの 1本が きんいろに ひかる。ひだりに おじいさん
const L = require('../lib'), S = require('../scenery'), C = require('../chars');
const { rng, n1, blob, path, circ, ell, g, tr, stroke, mix } = L;
exports.text = 'ある ひ、 たけやぶの おくで\nぴかぴか ひかる たけを みつけました。\n「おや、 なんと ふしぎな たけじゃろう」';
exports.build = function () {
  const P = new L.Page('p3', 'ゆうぐれの たけやぶで、 きんいろに ひかる たけを みつけた おじいさん');
  const R = rng(303);
  const GX = 1010, GY = 760; // ひかる たけの ふし
  let s = '';
  s += S.sky(P, [[0, '#3d5d6e'], [0.45, '#6f8f86'], [0.75, '#c7b98a'], [1, '#8a8a5c']], [
    [1000, 600, 520, 380, '#ffe6a0', 0.55], [300, 300, 420, 260, '#2f4c5e', 0.5], [1400, 250, 380, 260, '#3b5a66', 0.45], [800, 200, 300, 200, '#9fb6a0', 0.35]]);
  // 遠景の竹（あおく うすく ぼかす）
  const far = S.bambooLayer(P, { R, n: 26, x0: -40, x1: 1640, y0: -60, y1: 900, wMin: 10, wMax: 20, fill: '#6d8f8c', node: '#4f6e6e', ring: '#a9c2b4', lean: 30, seg: 120, detail: false, leaves: true, leafSize: 50, leafColors: ['#6f9488', '#5f8276', '#7ea496'], leafBelow: 500, leafOp: 0.7, leafSkip: 0.7 });
  s += g(far.stalks + far.leaves, { opacity: 0.55, filter: P.F('soft3') });
  s += g(S.mist(P, 760, 160, '#e8e2bf', 0.3, R, { n: 6 }), { filter: P.F('soft14') });
  // 光の にじみ（ひかる たけの まわり）
  const glow = P.rg('glow', 0.5, 0.5, 0.5, [[0, '#fff6c8', 0.95], [0.18, '#ffe48a', 0.65], [0.5, '#f8c85a', 0.22], [1, '#f8c85a', 0]]);
  s += ell(GX, GY - 80, 560, 640, glow) + ell(GX, GY - 40, 200, 380, glow);
  s += g(S.rays(P, GX, GY - 40, [-150, -125, -100, -80, -55, -30, -10, 10, 200, 160], 760, '#fff1b8', 0.5, 56), { class: P.cls('ray'), filter: P.F('soft6') });
  P.style('.$ray{transform-box:fill-box;transform-origin:50% 50%;animation:$ry 5s ease-in-out infinite}@keyframes $ry{0%,100%{opacity:.75}50%{opacity:1}}');
  // 中景の竹
  const gmid = S.bambooGrad(P, 'bmid', '#5e8a5a', '#9cc28a', '#33553a');
  const mid = S.bambooLayer(P, { R, n: 9, x0: -60, x1: 1660, y0: -80, y1: 960, wMin: 26, wMax: 40, fill: gmid, node: '#2f4a30', lean: 50, seg: 170, leaves: true, leafSize: 90, leafColors: ['#4d7a4a', '#5f8f55', '#3d6a42', '#7aa060'], leafBelow: 520, skip: x => Math.abs(x - GX) < 160 || Math.abs(x - 330) < 120 });
  s += g(mid.stalks + mid.leaves, { filter: P.F('wc7') });
  // 地面
  s += S.ground(P, 930, [[0, '#7d7a4c'], [0.4, '#5f6a3e'], [1, '#3c4a2e']], R, { amp: 10 });
  s += S.washLayer(P, 'gw', [[300, 1100, 500, 140, '#2e3c26', 0.6], [1300, 1120, 500, 120, '#2e3c26', 0.5], [700, 980, 400, 60, '#a2a060', 0.5], [GX, 1000, 300, 80, '#e8d890', 0.6]], 5);
  s += g(S.mist(P, 925, 50, '#d9d3a6', 0.55, R, { n: 7 }), { filter: P.F('soft10') });
  s += ell(GX, 960, 360, 60, P.rg('gglow', 0.5, 0.5, 0.5, [[0, '#ffe9a0', 0.7], [1, '#ffe9a0', 0]]));
  s += g(S.tufts(P, 70, [-20, 925, 1620, 1150], 70, ['#5f7a40', '#6b8048', '#4d6634', '#8a9a58'], R, { persp: true }), { filter: P.F('dry1') });
  // ひかる たけ
  const gg = S.bambooGrad(P, 'bgold', '#cfe39a', '#fffbe0', '#8fb060');
  const gb = S.bamboo(P, GX, -60, 990, 46, { R, fill: gg, node: '#9cae5a', ring: '#fffbe0', lean: -14, seg: 190 });
  s += g(gb.s, { filter: P.F('wc8') });
  // ひかる ふし（いちばん まぶしい ところ）
  const core = P.rg('core', 0.5, 0.5, 0.5, [[0, '#ffffff', 1], [0.3, '#fffbd8', 0.95], [0.6, '#ffe792', 0.5], [1, '#ffd25a', 0]]);
  s += g(ell(GX, GY, 70, 120, core), { class: P.cls('pulse') });
  P.style('.$pulse{transform-box:fill-box;transform-origin:center;animation:$pl 2.4s ease-in-out infinite}@keyframes $pl{0%,100%{opacity:.85;transform:scale(1)}50%{opacity:1;transform:scale(1.12)}}');
  s += g(S.sparkles(P, 14, [GX - 160, GY - 300, GX + 160, GY + 140], R, { r: 18, color: '#fffbe6' }), {});
  s += S.motes(P, 18, [GX - 280, GY - 200, GX + 280, GY + 200], R, { r: 9 });
  // ちかくの竹（左右のふち）
  const gnear = S.bambooGrad(P, 'bnear', '#46703f', '#7fa86a', '#203a24');
  let near = '';
  near += S.bamboo(P, 70, -80, 1240, 92, { R, fill: gnear, node: '#1d3320', lean: 10, seg: 230 }).s;
  near += S.bamboo(P, 1530, -80, 1240, 104, { R, fill: gnear, node: '#1d3320', lean: -12, seg: 240 }).s;
  near += S.leafCluster(P, 110, 260, 1, 220, ['#3f6a3c', '#2f5532', '#56804a'], R, 8);
  near += S.leafCluster(P, 1490, 180, -1, 240, ['#3f6a3c', '#2f5532', '#56804a'], R, 9);
  // おじいさん
  s += C.adult(P, 420, 1060, 1.12, { who: 'oji', arms: [24, 130], face: { eyes: 'dot', mouth: 'o' }, tilt: 6, tap: true, light: { side: 1, color: '#fff4d6', op: 0.45 } });
  s += g(near, { filter: P.F('wc9') });
  s += g(S.sasa(P, 230, 1260, 260, 1, ['#1d3220', '#243d26', '#2f4a2c'], R, 12) + S.sasa(P, 1380, 1270, 280, -1, ['#1d3220', '#243d26', '#2f4a2c'], R, 12), { filter: P.F('soft4') });
  // ゆうがたの いろの うわぬり（周辺を くらく）
  s += '<rect width="1600" height="1200" fill="' + P.rg('vig', 0.62, 0.6, 0.75, [[0, '#000', 0], [0.6, '#10202a', 0.05], [1, '#10202a', 0.45]]) + '"/>';
  return P.out(s);
};

'use strict';
// p4 ちいさな おんなのこ — ひかる たけの きりかぶの なかに ちょこんと すわる かぐやひめ。ひだりに びっくり にっこりの おじいさん。
const L = require('../lib'), S = require('../scenery'), C = require('../chars');
const { rng, n1, n0, blob, path, circ, ell, g, tr, stroke, mix } = L;
exports.text = 'そっと のぞいてみると……\nなかに ちいさな ちいさな おんなのこ！\nてのひらに のるくらいの、 かわいい こでした。';
exports.build = function () {
  const P = new L.Page('p4', 'ひかる たけの なかに すわる ちいさな おんなのこと、 よろこぶ おじいさん');
  const R = rng(404);
  const X = 900, TY = 600, RW = 150;
  let s = '';
  s += S.sky(P, [[0, '#24383f'], [0.5, '#3e5a52'], [1, '#2a3a30']], [
    [X, 560, 600, 500, '#c8b46a', 0.6], [200, 300, 300, 300, '#1a2a30', 0.5], [1400, 400, 300, 360, '#1c2c30', 0.5]], { seed: 12 });
  // ぼけた 竹（奥）
  const far = S.bambooLayer(P, { R, n: 12, x0: -40, x1: 1640, y0: -80, y1: 1240, wMin: 40, wMax: 80, fill: '#4b6a5c', node: '#33493f', lean: 20, seg: 200, detail: false, skip: x => Math.abs(x - X) < 260 });
  s += g(far.stalks, { opacity: 0.6, filter: P.F('soft9') });
  // 光のぼけ
  let bok = '';
  const bg = P.rg('bok', 0.5, 0.5, 0.5, [[0, '#fff2b0', 0.55], [0.7, '#ffe48a', 0.35], [1, '#ffe48a', 0]]);
  for (let i = 0; i < 26; i++) bok += circ(R() * 1600, R() * 900, 14 + R() * 40, bg, { opacity: n1(0.3 + R() * 0.6) });
  s += bok;
  // 大きな ひかり
  s += ell(X, TY - 40, 620, 560, P.rg('glow', 0.5, 0.5, 0.5, [[0, '#fffbe0', 0.95], [0.2, '#ffeaa0', 0.7], [0.5, '#f6cc6a', 0.25], [1, '#f6cc6a', 0]]), { class: P.cls('pulse') });
  P.style('.$pulse{transform-box:fill-box;transform-origin:center;animation:$pl 3s ease-in-out infinite}@keyframes $pl{0%,100%{opacity:.85;transform:scale(1)}50%{opacity:1;transform:scale(1.06)}}');
  s += g(S.rays(P, X, TY - 20, [-170, -150, -130, -112, -95, -78, -60, -40, -20, -5], 900, '#fff4c8', 0.45, 70), { filter: P.F('soft8'), class: P.cls('ray') });
  P.style('.$ray{animation:$ry 6s ease-in-out infinite}@keyframes $ry{0%,100%{opacity:.7}50%{opacity:1}}');
  // 地面
  s += S.washLayer(P, 'gw', [[800, 1180, 900, 160, '#3a4a2c', 0.8], [X, 1110, 400, 70, '#c8b468', 0.5]], 3);
  // きりかぶ: おく（なかの ひかり）
  const inner = P.rg('inner', 0.5, 0.6, 0.6, [[0, '#ffffff'], [0.4, '#fff8d0'], [1, '#f2d77a']]);
  s += ell(X, TY, RW, 44, '#b8c870');
  s += ell(X, TY + 2, RW - 16, 34, inner);
  // かぐやひめ
  s += C.tiny(P, X, TY + 36, 1.3, { tap: true });
  // きりかぶの まえ
  const gg = S.bambooGrad(P, 'bgold', '#e2e8a8', '#fffde8', '#a8b868');
  const front = 'M' + (X - RW) + ' ' + TY + 'A' + RW + ' 44 0 0 0 ' + (X + RW) + ' ' + TY + 'L' + (X + RW + 6) + ' 1240L' + (X - RW - 6) + ' 1240Z';
  let st = path(front, gg);
  st += ell(X, 880, RW + 4, 14, '#8a9a4a', { opacity: 0.6 }) + ell(X - 10, 898, RW - 20, 5, '#fffbe0', { opacity: 0.5 });
  st += stroke('M' + (X - RW) + ' ' + TY + 'A' + RW + ' 44 0 0 0 ' + (X + RW) + ' ' + TY, '#fffbe6', 8, { opacity: 0.8 });
  for (let i = 0; i < 4; i++) { const fx = X - RW * 0.6 + R() * RW * 1.2; st += stroke('M' + n0(fx) + ' ' + (TY + 60) + 'L' + n0(fx + 4) + ' 1240', R() < 0.5 ? '#ffffff' : '#9cb064', 3, { opacity: 0.25 }); }
  s += g(st, { filter: P.F('wcs3') });
  // 切りかぶの 上で ひかる へり
  s += ell(X, TY + 14, RW + 20, 26, P.rg('rimg', 0.5, 0.5, 0.5, [[0, '#ffffff', 0.7], [1, '#fff3b0', 0]]));
  // とげの ない たけの 葉（足もと）
  s += g(S.sasa(P, X - 200, 1240, 200, -1, ['#4d7a44', '#5f8a50', '#3d6a3a'], R, 8) + S.sasa(P, X + 220, 1240, 220, 1, ['#4d7a44', '#5f8a50', '#3d6a3a'], R, 8), { filter: P.F('wc5') });
  // おじいさん（おおきく ちかく）
  s += C.adult(P, 330, 1420, 1.75, { who: 'oji', arms: [-20, 70], face: { eyes: 'dot', mouth: 'open' }, tilt: 8, tap: true, light: { side: 1, color: '#fff3c8', op: 0.6 } });
  // きらきら
  s += S.sparkles(P, 16, [X - 280, TY - 360, X + 280, TY + 60], R, { r: 22, color: '#fffbe8' });
  s += S.motes(P, 22, [X - 400, TY - 200, X + 400, TY + 300], R, { r: 10 });
  s += '<rect width="1600" height="1200" fill="' + P.rg('vig', 0.56, 0.5, 0.75, [[0, '#000', 0], [0.6, '#0a1810', 0.05], [1, '#0a1810', 0.5]]) + '"/>';
  return P.out(s);
};

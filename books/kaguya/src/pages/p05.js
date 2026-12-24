'use strict';
// p5 おうちで — よるの へや。あんどんの あかり。おばあさんが あかちゃんを だき、おじいさんが にこにこ。まるまどに みかづき。
const L = require('../lib'), S = require('../scenery'), C = require('../chars');
const { rng, n1, n0, blob, path, circ, ell, g, tr, stroke, mix } = L;
exports.text = 'おじいさんは おんなのこを だいじに つれてかえりました。\n「まあ、 なんて かわいい こ」 おばあさんも おおよろこび。\nふたりは 「かぐやひめ」と なまえを つけました。';
exports.build = function () {
  const P = new L.Page('p5', 'よるの へやで あかちゃんを だく おばあさんと おじいさん');
  const R = rng(505);
  let s = '';
  // かべ
  s += '<rect width="1600" height="1200" fill="' + P.lg('wall', 0, 0, 0, 1, [[0, '#6a4a3a'], [0.5, '#a07a58'], [0.72, '#c49a6a']]) + '"/>';
  s += S.washLayer(P, 'ww', [[300, 400, 500, 400, '#ffcf88', 0.55], [1200, 300, 500, 300, '#5a3e34', 0.5], [800, 600, 700, 200, '#e0aa70', 0.4]], 4, 'wash1');
  // まるまど（そとは つきよの たけ）
  const MX = 1180, MY = 380, MR = 210;
  let win = circ(MX, MY, MR, P.rg('night', 0.5, 0.4, 0.7, [[0, '#4a5a8e'], [1, '#232a52']]));
  win += S.moon(P, MX + 70, MY - 70, 50, { halo: 3, seed: 3, warm: ['#fffbe9', '#fff0bd', '#f0d690'] });
  let bb = '';
  for (let i = 0; i < 6; i++) { const x = MX - 190 + i * 70 + R() * 30; bb += path('M' + n0(x) + ' 600L' + n0(x + 10) + ' 140L' + n0(x + 22) + ' 140L' + n0(x + 14) + ' 600Z', '#1c2440', { opacity: 0.8 }); bb += S.leafCluster(P, x + 14, 220 + R() * 160, i % 2 ? 1 : -1, 70, ['#1c2440', '#232c4c'], R, 5); }
  win += g(bb, { filter: P.F('soft2') });
  P.def('<clipPath id="' + P.k + 'win"><circle cx="' + MX + '" cy="' + MY + '" r="' + MR + '"/></clipPath>');
  s += g(win, { 'clip-path': 'url(#' + P.k + 'win)' });
  s += g(circ(MX, MY, MR + 10, 'none', { stroke: '#5a3a26', 'stroke-width': 22 }) + circ(MX, MY, MR - 4, 'none', { stroke: '#8a6040', 'stroke-width': 6, opacity: 0.6 }), { filter: P.F('wc2') });
  // はしら と なげし
  let wood = path('M-20 120 L1620 120 L1620 156 L-20 156Z', '#5a3a26') + path('M120 0 L156 0 L160 900 L118 900Z', '#5e3e28') + path('M1500 0 L1536 0 L1540 900 L1498 900Z', '#5e3e28');
  s += g(wood, { filter: P.F('wc3') });
  // たたみ（おくゆき）
  const floor = 'M-20 820 L1620 820 L1620 1220 L-20 1220Z';
  s += g(path(floor, P.lg('tatami', 0, 0, 0, 1, [[0, '#c8b070'], [1, '#a08848']])) + stroke('M-20 820H1620M800 820L800 1220M300 820L-200 1220M1300 820L1800 1220M-20 990H1620', '#6a5a2e', 6, { opacity: 0.35 }), { filter: P.F('wcs4') });
  s += ell(330, 840, 360, 90, P.rg('lfl', 0.5, 0.5, 0.5, [[0, '#fff0b8', 0.6], [1, '#fff0b8', 0]]));
  s += path('M-20 812 L1620 812 L1620 830 L-20 830Z', '#4a3020', { opacity: 0.6 });
  // あんどん（あかり）
  const AX = 330, AY = 820;
  s += circ(AX, AY - 200, 620, P.rg('lamp', 0.5, 0.5, 0.5, [[0, '#fff1c0', 0.8], [0.2, '#ffd88a', 0.45], [0.55, '#f0a860', 0.15], [1, '#f0a860', 0]]), { class: P.cls('flk') });
  P.style('.$flk{transform-box:fill-box;transform-origin:center;animation:$fk 3.2s ease-in-out infinite}@keyframes $fk{0%,100%{opacity:1;transform:scale(1)}30%{opacity:.88;transform:scale(.98)}60%{opacity:.96;transform:scale(1.02)}}');
  let an = path('M' + (AX - 60) + ' ' + (AY - 340) + ' L' + (AX + 60) + ' ' + (AY - 340) + ' L' + (AX + 66) + ' ' + (AY - 110) + ' L' + (AX - 66) + ' ' + (AY - 110) + 'Z', P.lg('andon', 0, 0, 0, 1, [[0, '#fff8e0'], [1, '#ffd890']]));
  an += stroke('M' + (AX - 60) + ' ' + (AY - 340) + 'L' + (AX - 66) + ' ' + (AY - 110) + 'M' + (AX + 60) + ' ' + (AY - 340) + 'L' + (AX + 66) + ' ' + (AY - 110) + 'M' + AX + ' ' + (AY - 340) + 'V' + (AY - 110) + 'M' + (AX - 63) + ' ' + (AY - 225) + 'H' + (AX + 63), '#6a4428', 7);
  an += path('M' + (AX - 50) + ' ' + (AY - 110) + 'L' + (AX - 56) + ' ' + AY + 'L' + (AX - 40) + ' ' + AY + 'L' + (AX - 36) + ' ' + (AY - 110) + 'ZM' + (AX + 50) + ' ' + (AY - 110) + 'L' + (AX + 56) + ' ' + AY + 'L' + (AX + 40) + ' ' + AY + 'L' + (AX + 36) + ' ' + (AY - 110) + 'Z', '#6a4428');
  s += g(an, { filter: P.F('wc5') });
  s += ell(AX, AY - 230, 40, 70, P.rg('flame', 0.5, 0.5, 0.5, [[0, '#ffffff', 0.9], [1, '#ffe6a0', 0]]), { class: P.cls('flk') });
  // ふたり（すわって）
  const warm = { side: -1, color: '#ffe2a8', op: 0.55 };
  s += C.adult(P, 590, 1150, 1.62, { who: 'oji', seated: true, arms: [-25, -35], armsFront: true, tilt: 6, tap: true, light: warm });
  s += C.adult(P, 1030, 1160, 1.66, { who: 'oba', seated: true, arms: [-55, -50], armsFront: true, tilt: -8, light: warm, extra: '' });
  // あかちゃん
  s += C.baby(P, 1060, 975, 1.35, { tap: true, rot: -8 });
  // しあわせの きらきら
  s += S.sparkles(P, 7, [860, 640, 1300, 900], R, { r: 14, color: '#fff6d0' });
  s += S.motes(P, 10, [500, 500, 1300, 900], R, { r: 7 });
  s += '<rect width="1600" height="1200" fill="' + P.rg('vig', 0.4, 0.5, 0.8, [[0, '#000', 0], [0.6, '#2a1408', 0.08], [1, '#2a1408', 0.55]]) + '"/>';
  return P.out(s);
};

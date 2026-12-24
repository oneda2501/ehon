'use strict';
const Ctx = require('../ctx');
const S = require('../scene');
const L = require('../lib');
const C = require('../chars');
exports.text = 'ある さむい ゆきの ひ。\nまちへ いく とちゅうで、おじいさんは\nわなに かかった つるを みつけました。';
exports.build = function () {
  const c = new Ctx('tsuru-p3-', 303);
  const r = c.r;
  let b = '';
  b += S.sky(c, 'snowday');
  b += L.g(S.skyStrokes(c, 0, 520, 20, ['#c3c9d8', '#e9e6ea', '#aab3c8'], 0.45), { filter: c.f('wc') });
  b += S.mountains2(c, { y1: 520, y2: 610, far: [[0, '#b7bdd0', 0.9], [1, '#dcdde6', 0]], mid: [[0, '#a3abc3', 0.9], [1, '#d2d4e0', 0]] });
  b += S.forest(c, -40, 1640, 690, 120, { colors: ['#8c96ae', '#9aa3b9', '#7f8aa5'], op: 0.85 });
  b += S.mist(c, 680, 120, 0.6, '#eceef3');
  b += S.snowField(c, 690, { amp: 18 });
  // はだかの木
  b += S.bareTree(c, 160, 860, 520, { color: '#5e5450', snow: true });
  b += S.bareTree(c, 1460, 760, 330, { color: '#7d7680', snow: true, op: 0.75 });
  // 足あと
  let fp = '';
  for (let i = 0; i < 9; i++) {
    const t = i / 8;
    const x = -20 + t * 420, y = 1120 - t * 110 + (i % 2 ? 14 : -6);
    fp += L.path(L.blob(x, y, 20 - t * 6, 7 - t * 2, r, { jit: 0.2 }), '#a9aecb', { opacity: 0.6 });
  }
  b += L.g(fp, { filter: c.f('wc') });
  // かれ草
  b += S.dryGrass(c, 1300, 1000, 10) + S.dryGrass(c, 860, 1010, 6);
  // まきの たば（せなか）
  let wood = '';
  for (let i = 0; i < 9; i++) {
    const x0 = -96 + i * 10 + r.pm(4);
    wood += L.path(L.brush([[x0, -170 + r.pm(8)], [x0 - 30 + r.pm(6), -440 + r.pm(10)]], r.range(12, 18), r, { start: 1, end: 0.8 }), r.pick(['#7a5638', '#8d6644', '#6b4a30']));
  }
  wood += L.path(L.brush([[-120, -350], [-30, -342]], 10, r, { start: 1, end: 1 }), '#b08f5a');
  wood += L.path(L.brush([[-110, -250], [-20, -244]], 10, r, { start: 1, end: 1 }), '#b08f5a');
  b += C.person(c, 'oji', 420, 1030, 1.1, { mouth: 'oh', behind: wood, arms: { l: [-40, -100], r: [110, -150] }, armFront: { r: true } });
  // つる
  const wc = c.anim('wing', 'from{transform:rotate(-4deg)}to{transform:rotate(7deg)}', 0.9, { box: 'view-box', origin: '' });
  const wc2 = c.anim('wing2', 'from{transform:rotate(5deg)}to{transform:rotate(-6deg)}', 0.9, { box: 'view-box', origin: '' });
  b += L.g(L.path(L.brush([[762, 1012], [758, 912]], 18, r, { start: 1, end: 0.7 }), '#6b4f36') + L.ell(760, 1014, 30, 8, '#c3c6da'), { filter: c.f('wco') });
  b += L.g(C.crane(c, 1090, 1000, 1.0, { pose: 'trap', flip: true, head: [215, -430, 0.2], wingCls: wc, wingCls2: wc2, seed: 31 }), { class: 'tap' });
  b += S.dryGrass(c, 60, 1190, 12, { spread: 120, h: 120 });
  b += S.dryGrass(c, 1520, 1190, 10, { spread: 100, h: 110 });
  const sn = L.snowfall(c.P, r, { n: 36, size: [3, 10] });
  c.defs.push(sn.defs); c.addCss(sn.css);
  b += sn.svg;
  return c.page('わなに かかった つると おじいさん', b);
};

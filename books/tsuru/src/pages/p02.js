'use strict';
const Ctx = require('../ctx');
const S = require('../scene');
const L = require('../lib');
exports.text = 'むかしむかし、ゆきの ふる やまの むらに、\nやさしい おじいさんと おばあさんが\nすんで いました。';
exports.build = function () {
  const c = new Ctx('tsuru-p2-', 202);
  const r = c.r;
  let b = '';
  b += S.sky(c, 'dusk');
  b += L.g(S.skyStrokes(c, 60, 560, 22, ['#c3b2cc', '#f0c6b6', '#8f97bd', '#e7d0d4'], 0.35), { filter: c.f('wc') });
  b += S.mountains2(c);
  b += S.forest(c, -40, 1640, 735, 110);
  b += S.mist(c, 720, 120, 0.6, '#efe2e2');
  b += S.snowField(c, 730, { warm: [[905, 930, 320, 90]] });
  b += S.sugi(c, 90, 900, 300, { dark: '#5d6b80', mid: '#6c7a8e', snowSh: '#b8bed2' });
  b += S.sugi(c, 380, 880, 240, { dark: '#66748a', mid: '#75839a', snowSh: '#bec4d6' });
  b += S.house(c, 820, 900, 0.95, { doorOpen: true });
  // けむり
  b += L.g(L.path(L.brush([[820, 360], [806, 300], [830, 240], [860, 180]], 70, r, { start: 0.4, end: 0.2 }), '#e9e4ec', { opacity: 0.4 }), { class: c.anim('smoke', 'from{transform:translate(0,0) scale(1);opacity:.4}to{transform:translate(18px,-26px) scale(1.15);opacity:.9}', 4), filter: c.f('b6') });
  b += require('../chars').person(c, 'oji', 700, 912, 0.42, { mouth: 'smile', cls: c.breathe(3) });
  b += require('../chars').person(c, 'oba', 600, 916, 0.4, { mouth: 'smile', cls: c.breathe(2.6, 0.5) });
  b += S.sugi(c, 230, 1010, 460);
  b += S.sugi(c, 1400, 980, 400);
  const sn = L.snowfall(c.P, r);
  c.defs.push(sn.defs); c.addCss(sn.css);
  b += sn.svg;
  return c.page('ゆきの むらの いえ', b);
};

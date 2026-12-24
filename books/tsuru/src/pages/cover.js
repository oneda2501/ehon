'use strict';
const Ctx = require('../ctx');
const S = require('../scene');
const I = require('../interior');
const L = require('../lib');
const C = require('../chars');
exports.build = function (P) {
  const c = new Ctx(P || 'tsuru-cv-', 1001);
  const r = c.r;
  let b = '';
  b += S.sky(c, 'dawn');
  b += L.circ(800, 640, 560, c.rg('sunG', 0.5, 0.5, 0.5, [[0, '#fff8e4', 1], [0.3, '#ffe9cc', 0.7], [1, '#f6d2bc', 0]]), { class: c.anim('sg', 'from{opacity:.8}to{opacity:1}', 3) });
  b += L.g(S.skyStrokes(c, 320, 760, 16, ['#c4b6d8', '#f4c9bd', '#fbe1c4', '#a9b1d6'], 0.38), { filter: c.f('wc') });
  b += S.mountains2(c, { y1: 860, y2: 930, peaks1: [[350, 160, 200], [1250, 190, 200]], peaks2: [[800, 80, 280]], far: [[0, '#b0a8c8', 0.95], [1, '#ecd4d0', 0]], mid: [[0, '#9a94b8', 0.95], [1, '#e4cfd2', 0]] });
  b += S.forest(c, -40, 1640, 990, 90, { colors: ['#8a86a6', '#97929f', '#7e7b9c'], snowc: '#f6eef0', op: 0.9 });
  b += S.snowField(c, 1000, { amp: 12, stops: [[0, '#f8eef0'], [1, '#ebe2ec']], shadows: 8 });
  b += S.house(c, 800, 1120, 0.34, {});
  // つる（中央、大きく）
  const bob = c.anim('bob', 'from{transform:translateY(-14px)}to{transform:translateY(14px)}', 2.6);
  const w1 = c.anim('w1', 'from{transform:rotate(-8deg)}to{transform:rotate(22deg) scaleY(.85)}', 1.3, { box: 'view-box', origin: '' });
  const w2 = c.anim('w2', 'from{transform:rotate(-6deg)}to{transform:rotate(18deg) scaleY(.85)}', 1.3, { box: 'view-box', origin: '' });
  b += L.g(L.g(C.crane(c, 0, 0, 1.25, { pose: 'fly', wingCls: w1, wingCls2: w2, seed: 77 }), { transform: 'translate(770 700) rotate(-8)' }), { class: bob + ' tap' });
  const tw = c.anim('tw', 'from{opacity:.1;transform:scale(.4)}to{opacity:1;transform:scale(1)}', 1.5);
  for (let i = 0; i < 12; i++) b += I.sparkle(c, r.range(380, 1220), r.range(420, 980), r.range(8, 16), tw, Math.round(r() * 15) / 10);
  const sn = L.snowfall(c.P, r, { n: 22, size: [3, 8], op: 0.8 });
  c.defs.push(sn.defs); c.addCss(sn.css);
  b += sn.svg;
  return c.page('つるの おんがえし', b);
};

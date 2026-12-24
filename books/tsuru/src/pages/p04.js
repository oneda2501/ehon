'use strict';
const Ctx = require('../ctx');
const S = require('../scene');
const I = require('../interior');
const L = require('../lib');
const C = require('../chars');
exports.text = '「おお、かわいそうに。いま はずして あげようね」\nおじいさんは そっと、\nわなを ほどいて あげました。';
exports.build = function () {
  const c = new Ctx('tsuru-p4-', 404);
  const r = c.r;
  let b = '';
  b += S.sky(c, 'snowday');
  b += L.g(S.skyStrokes(c, 0, 520, 18, ['#d9d6de', '#f3e9dc', '#b9c1d3'], 0.45), { filter: c.f('wc') });
  // 雲の すきまから 光
  b += L.circ(330, 60, 380, c.rg('sunG', 0.5, 0.5, 0.5, [[0, '#fff7df', 0.9], [0.4, '#fbe9c8', 0.4], [1, '#f4dcc0', 0]]));
  b += I.rays(c, 330, 40, 6, 1100, '#fff4d8', c.anim('ray', 'from{opacity:.55}to{opacity:1}', 4));
  b += S.forest(c, -40, 1640, 600, 110, { colors: ['#a4abc0', '#b0b6c8', '#979fb6'], op: 0.8 });
  b += S.mist(c, 600, 120, 0.7, '#f2efee');
  b += S.snowField(c, 610, { amp: 14, warm: [[480, 900, 600, 200, '#fff0cc', 0.8]] });
  b += S.dryGrass(c, 160, 960, 10, { spread: 90, h: 110 }) + S.dryGrass(c, 1480, 900, 9, { spread: 80 });
  // ほどけた なわ
  b += L.g(L.path(L.brush([[560, 1030], [650, 1050], [760, 1040], [840, 1060], [930, 1048]], 8, r, { start: 1, end: 1, jit: 0.05 }), '#b39360'), { filter: c.f('wco') });
  // つる（左、右むき＝おじいさんを みる）
  b += L.g(C.crane(c, 560, 1010, 1.05, { pose: 'stand', head: [190, -505, 0.2], bend: 18, seed: 41, cls: c.breathe(3.2) }), { class: 'tap' });
  // おじいさん（右、左むき）
  b += L.g(C.person(c, 'oji', 1120, 1080, 1.25, { pose: 'sit', flip: true, headTilt: 6, eyes: 'open', mouth: 'smile', blink: c.blink(5), arms: { l: [150, -70], r: [178, -96] }, armFront: { l: true, r: true }, dropL: 40, dropR: 40, cls: c.breathe(2.8, 0.5) }), { class: 'tap' });
  // あたたかい 光の つぶ
  let sp = '';
  const tw = c.anim('tw', 'from{opacity:0;transform:scale(.6)}to{opacity:1;transform:scale(1)}', 1.6);
  for (let i = 0; i < 9; i++) sp += I.sparkle(c, r.range(620, 1000), r.range(620, 900), r.range(8, 16), tw, n1(r.range(0, 1.6)));
  b += sp;
  const sn = L.snowfall(c.P, r, { n: 22, size: [3, 8], op: 0.7 });
  c.defs.push(sn.defs); c.addCss(sn.css);
  b += sn.svg;
  return c.page('おじいさんが つるの わなを ほどく', b);
};
function n1(v) { return Math.round(v * 10) / 10; }

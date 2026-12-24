'use strict';
const Ctx = require('../ctx');
const S = require('../scene');
const I = require('../interior');
const L = require('../lib');
const C = require('../chars');
exports.text = 'その よる、とん とん、と とを たたく おと。\n「みちに まよって しまいました。\nひとばん とめて くださいな」\nそこには、うつくしい むすめが たって いました。';
exports.build = function () {
  const c = new Ctx('tsuru-p6-', 606);
  const r = c.r;
  let b = '';
  b += S.sky(c, 'night');
  // 星
  let st = '';
  for (let i = 0; i < 40; i++) st += S.glowDot(c, r.range(0, 1600), r.range(0, 520), r.range(3, 8), '#fff6d8', Math.round(r.range(0.3, 0.9) * 10) / 10);
  b += L.g(st, { class: c.anim('stars', 'from{opacity:.6}to{opacity:1}', 3) });
  b += L.g(S.skyStrokes(c, 80, 600, 16, ['#3d4a78', '#56628f', '#2a3560'], 0.45), { filter: c.f('wc') });
  b += I.moon(c, 300, 190, 70);
  b += S.mountains2(c, { y1: 600, y2: 680, far: [[0, '#4a5684', 0.95], [1, '#6c7598', 0]], mid: [[0, '#3c4672', 0.95], [1, '#5c6690', 0]], peaks1: [[200, 160, 200], [800, 120, 250]], peaks2: [[500, 80, 260], [1300, 100, 220]] });
  b += S.forest(c, -40, 1640, 735, 110, { colors: ['#2f3a5e', '#38446a', '#27304f'], snowc: '#c9d0e8', op: 0.95 });
  b += S.snowField(c, 740, { amp: 16, stops: [[0, '#aab3d6'], [0.5, '#c3c9e3'], [1, '#9aa3c9']], shade: ['#6d77a5', '#7f86b2', '#5e6898'], warm: [[1000, 1010, 380, 120, '#ffc27a', 0.75]] });
  // いえ（右、戸が あいて 光が もれる）
  b += S.house(c, 1240, 1000, 1.5, { doorOpen: true });
  // 月あかりで 青く
  b += L.rect(-20, -20, 1640, 1240, '#28305a', { opacity: 0.18 });
  // 戸口の 光
  b += L.ell(1110, 900, 260, 300, c.rg('doorG', 0.5, 0.5, 0.5, [[0, '#ffd88a', 0.55], [0.5, '#ffb860', 0.18], [1, '#ffa050', 0]]), { class: c.anim('dg', 'from{opacity:.8}to{opacity:1}', 1.8) });
  // おじいさんと おばあさん（戸口）
  b += C.person(c, 'oba', 1165, 1000, 0.82, { flip: true, mouth: 'smile', blink: c.blink(4.2), cls: c.breathe(2.6) });
  b += C.person(c, 'oji', 1045, 1006, 0.84, { flip: true, mouth: 'oh', blink: c.blink(5, 1), cls: c.breathe(3, 0.4) });
  // 足あと
  let fp = '';
  for (let i = 0; i < 8; i++) { const t = i / 7; fp += L.path(L.blob(60 + t * 520, 1160 - t * 110 + (i % 2 ? 12 : -8), 22 - t * 6, 8 - t * 2, r, { jit: 0.2 }), '#6e77a6', { opacity: 0.5 }); }
  b += L.g(fp, { filter: c.f('wc') });
  // むすめ（左、右むき）。かみに ゆき
  let snowHair = '';
  for (let i = 0; i < 7; i++) snowHair += L.circ(r.range(-50, 60), -378 + r.range(-6, 30) - 10, r.range(3, 6), '#ffffff', { opacity: 0.9 });
  b += L.g(C.person(c, 'musume', 700, 1050, 0.9, { blink: c.blink(3.6), look: 3, extra: snowHair, cls: c.breathe(2.4) }), { class: 'tap' });
  // 雪あかり
  const sn = L.snowfall(c.P, r, { n: 40, size: [3, 10], op: 0.9 });
  c.defs.push(sn.defs); c.addCss(sn.css);
  b += sn.svg;
  b += I.vignette(c, '#121833', 0.55);
  return c.page('よるに たずねて きた むすめ', b);
};

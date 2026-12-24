'use strict';
const Ctx = require('../ctx');
const I = require('../interior');
const S = require('../scene');
const L = require('../lib');
const C = require('../chars');
exports.text = 'すると……\nはたを おって いたのは、いちわの つる。\nじぶんの やわらかな はねで、\nぬのを おって いたのです。';
exports.build = function () {
  const c = new Ctx('tsuru-p11-', 1111);
  const r = c.r;
  let b = '';
  b += I.room(c, { night: true, floorY: 900, pillars: [40, 1570], beamY: 90, lights: [[700, 520, 700, 560, '#ffd28a', 0.45]] });
  // あんどん（奥）
  b += I.andon(c, 1340, 900, 0.9, { glowCls: c.anim('ag', 'from{opacity:.8}to{opacity:1}', 1.4) });
  // はた（左）
  b += L.ell(560, 760, 460, 360, c.rg('loomG', 0.5, 0.5, 0.5, [[0, '#fff4d8', 0.6], [1, '#fff0c8', 0]]), { class: c.anim('lg', 'from{opacity:.6}to{opacity:1}', 2.2) });
  b += I.loom(c, 300, 1080, 1.15, { glow: true, shuttleCls: c.anim('sh', 'from{transform:translateX(-40px)}to{transform:translateX(60px)}', 1.2) });
  // つる（右、左むき）。くびを のばして はたへ
  b += L.g(C.crane(c, 1010, 1090, 1.05, { pose: 'stand', flip: true, head: [210, -430, 0.45], bend: 40, seed: 111, cls: c.breathe(3.4) }), { class: 'tap' });
  // まう 羽
  const fall = c.anim('ff', '0%{transform:translate(0,-40px) rotate(-20deg);opacity:0}15%{opacity:1}100%{transform:translate(60px,360px) rotate(30deg);opacity:0}', 7, { alt: false, ease: 'ease-in-out' });
  for (let i = 0; i < 7; i++) b += I.feather(c, r.range(650, 1100), r.range(380, 650), r.range(28, 44), r.range(40, 140), fall, -n1(r() * 7));
  // ゆかに おちた 羽
  for (let i = 0; i < 4; i++) b += L.g(I.feather(c, r.range(700, 1000), r.range(1080, 1150), r.range(28, 40), r.range(-20, 20), '', 0));
  const tw = c.anim('tw', 'from{opacity:.1;transform:scale(.5)}to{opacity:1;transform:scale(1)}', 1.5);
  for (let i = 0; i < 8; i++) b += I.sparkle(c, r.range(420, 760), r.range(780, 980), r.range(8, 14), tw, n1(r() * 1.5));
  b += I.vignette(c, '#120b08', 0.6);
  return c.page('はたを おる つる', b);
};
function n1(v) { return Math.round(v * 10) / 10; }

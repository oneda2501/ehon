'use strict';
const Ctx = require('../ctx');
const I = require('../interior');
const L = require('../lib');
const C = require('../chars');
exports.text = 'とん からり、とん からり。\nむすめは みっか みばん、\nやすまずに はたを おりつづけました。';
exports.build = function () {
  const c = new Ctx('tsuru-p8-', 808);
  const r = c.r;
  let b = '';
  b += I.room(c, { night: true, floorY: 860, pillars: [70, 640, 1560], beamY: 110, lights: [[160, 700, 380, 340, '#ffcf80', 0.4]] });
  // 光る しょうじ と かげ絵
  const sh = '#b26a36';
  let shadow = '';
  // はたの かげ
  shadow += L.path(L.brush([[1000, 820], [1000, 330]], 18, r, { start: 1, end: 1 }), sh) + L.path(L.brush([[1300, 820], [1300, 330]], 18, r, { start: 1, end: 1 }), sh);
  shadow += L.path(L.brush([[980, 340], [1320, 340]], 18, r, { start: 1, end: 1 }), sh) + L.path(L.brush([[980, 600], [1320, 600]], 14, r, { start: 1, end: 1 }), sh);
  for (let i = 0; i < 12; i++) shadow += L.path(L.brush([[1020 + i * 24, 345], [1020 + i * 24, 600]], 3, r, { start: 1, end: 1 }), sh, { opacity: 0.6 });
  // すわる むすめの かげ（ふんわり）
  const hand = c.anim('hand', 'from{transform:translateX(-30px)}to{transform:translateX(40px)}', 0.9, { ease: 'ease-in-out' });
  shadow += L.path(L.smooth([[770, 830], [790, 740], [830, 640], [860, 590], [900, 576], [945, 592], [975, 650], [1000, 740], [1030, 830]], true), sh);
  shadow += L.circ(905, 520, 50, sh) + L.ell(870, 492, 22, 34, sh) + L.path(L.brush([[880, 540], [850, 640], [846, 720]], 26, r), sh);
  shadow += L.g(L.path(L.brush([[930, 620], [990, 640], [1060, 610]], 26, r, { start: 1, end: 0.7 }), sh), { class: hand });
  const shoji = I.shoji(c, 700, 200, 820, 660, { lit: true, cols: 6, rows: 6, inner: L.g(shadow, { filter: c.f('b6'), opacity: 0.55 }) });
  b += L.g(shoji, { class: c.anim('lit', 'from{opacity:.92}to{opacity:1}', 1.1) });
  b += L.ell(1110, 900, 600, 160, c.rg('flG', 0.5, 0.5, 0.5, [[0, '#ffc470', 0.45], [1, '#ffb060', 0]]));
  // あんどん（左）
  b += I.andon(c, 150, 1040, 1.0, { glowCls: c.anim('ag', 'from{opacity:.8}to{opacity:1}', 1.6) });
  // ふたり（左、しょうじを みる）
  b += C.person(c, 'oba', 330, 1120, 1.05, { pose: 'sit', mouth: 'flat', look: 5, blink: c.blink(4.4), cls: c.breathe(2.8) });
  b += C.person(c, 'oji', 540, 1140, 1.1, { pose: 'sit', mouth: 'oh', look: 5, blink: c.blink(5.2, 1), cls: c.breathe(3.1, 0.5) });
  // 光の つぶ（しょうじから）
  const mote = c.anim('mote', '0%{transform:translate(0,0);opacity:0}30%{opacity:.9}100%{transform:translate(-60px,-120px);opacity:0}', 4, { alt: false });
  for (let i = 0; i < 12; i++) b += '<g class="' + mote + '" style="animation-delay:-' + (r() * 4).toFixed(1) + 's">' + require('../scene').glowDot(c, r.range(700, 1450), r.range(500, 900), r.range(6, 12), '#fff0c0') + '</g>';
  // しょうじの 光が ふたりに あたる
  b += L.ell(560, 960, 260, 220, c.rg('rim', 0.5, 0.5, 0.5, [[0, '#ffc36e', 0.25], [1, '#ffc36e', 0]]));
  b += I.vignette(c, '#140d0a', 0.6);
  return c.page('よるに はたを おる おと', b);
};

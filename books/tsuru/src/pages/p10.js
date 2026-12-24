'use strict';
const Ctx = require('../ctx');
const I = require('../interior');
const L = require('../lib');
const C = require('../chars');
exports.text = 'むすめは また、はたを おりはじめました。\nふたりは どうしても きに なって、\nそっと しょうじを のぞいて しまいました。';
exports.build = function () {
  const c = new Ctx('tsuru-p10-', 1010);
  const r = c.r;
  let b = '';
  b += I.room(c, { night: true, floorY: 880, pillars: [60, 860], beamY: 100, lights: [[1100, 600, 500, 500, '#ffcf80', 0.35]] });
  // しょうじ（すこし あいている）。すきまから 光
  const gap = 1210;
  b += L.rect(gap - 4, 180, 40, 700, c.lg('gapL', 0, 0, 1, 0, [[0, '#fff2c0'], [0.5, '#ffffff'], [1, '#ffe2a0']]));
  b += I.shoji(c, 880, 180, 330, 700, { lit: true, cols: 3, rows: 7 });
  b += I.shoji(c, gap + 36, 180, 330, 700, { lit: true, cols: 3, rows: 7 });
  // すきまの 光の すじ（ゆかへ）
  b += L.path('M' + gap + ' 880L' + (gap + 36) + ' 880L' + (gap - 220) + ' 1200L' + (gap - 520) + ' 1200Z', c.lg('beam', 0, 0, 0, 1, [[0, '#fff0c0', 0.7], [1, '#fff0c0', 0]]), { class: c.anim('beam', 'from{opacity:.75}to{opacity:1}', 1.2) });
  b += L.ell(gap + 18, 520, 120, 420, c.rg('gapG', 0.5, 0.5, 0.5, [[0, '#fff6d0', 0.8], [1, '#ffe0a0', 0]]), { class: c.anim('gg', 'from{opacity:.7}to{opacity:1}', 0.9) });
  // ふたり（そっと のぞく）
  const lean = c.anim('lean', 'from{transform:rotate(0)}to{transform:rotate(7deg)}', 2.5, { once: true, origin: 'center bottom' });
  b += L.g(C.person(c, 'oji', 985, 1080, 1.18, { mouth: 'oh', look: 5, arms: { l: [-30, -140], r: [120, -250] }, armFront: { r: true }, dropR: 30, cls: c.breathe(3) }), { class: lean });
  b += L.g(C.person(c, 'oba', 1110, 1165, 1.0, { pose: 'sit', mouth: 'oh', look: 5, arms: { l: [40, -160], r: [118, -190] }, armFront: { l: true, r: true }, dropL: 20, dropR: 20, cls: c.breathe(2.6, 0.5) }), { class: lean });
  // かおに あたる 光
  b += L.ell(1110, 820, 220, 320, c.rg('faceL', 0.5, 0.5, 0.5, [[0, '#ffd890', 0.3], [1, '#ffd890', 0]]));
  // まるい まど（月と ゆきの えだ）
  b += L.circ(420, 470, 190, c.rg('mw', 0.5, 0.45, 0.6, [[0, '#9fb0d8'], [1, '#3e4a78']]));
  b += require('../interior').moon(c, 470, 410, 46);
  b += L.g(require('../scene').bareTree(c, 330, 680, 420, { color: '#2a2438', snow: true }), { 'clip-path': 'url(#tsuru-p10-mwc)' });
  c.defs.push('<clipPath id="tsuru-p10-mwc"><circle cx="420" cy="470" r="186"/></clipPath>');
  b += L.g(L.circ(420, 470, 196, 'none', { stroke: '#3a2a20', 'stroke-width': 22 }), { filter: c.f('edge') });
  // あんどん（左）
  b += I.andon(c, 300, 1060, 0.95, { glowCls: c.anim('ag', 'from{opacity:.75}to{opacity:1}', 1.5) });
  b += I.vignette(c, '#120b08', 0.65);
  return c.page('ふたりが そっと しょうじを のぞく', b);
};

'use strict';
const Ctx = require('../ctx');
const I = require('../interior');
const L = require('../lib');
const C = require('../chars');
exports.text = '「おじいさん、おばあさん、これを どうぞ」\nそれは ひかりかがやく、\nそれは それは うつくしい ぬのでした。';
exports.build = function () {
  const c = new Ctx('tsuru-p9-', 909);
  const r = c.r;
  let b = '';
  b += I.room(c, { night: true, floorY: 800, pillars: [80, 1540], beamY: 110, lights: [[1000, 700, 820, 520, '#fff1d0', 0.55]] });
  b += L.g(I.shoji(c, 300, 200, 340, 600, { cols: 3, rows: 6, frame: '#3e2c22' }) + I.shoji(c, 640, 200, 340, 600, { cols: 3, rows: 6, frame: '#3e2c22' }) + I.shoji(c, 980, 200, 340, 600, { cols: 3, rows: 6, frame: '#3e2c22' }), { opacity: 0.55 });
  b += L.rect(300, 200, 1020, 600, '#5a6a9a', { opacity: 0.35 });
  // ぬのの 光（うしろ）
  b += L.circ(1030, 960, 560, c.rg('bigG', 0.5, 0.5, 0.5, [[0, '#fffaf0', 0.95], [0.25, '#fff0d0', 0.6], [0.6, '#ffe0a8', 0.2], [1, '#ffd890', 0]]), { class: c.anim('bg', 'from{opacity:.75}to{opacity:1}', 2.2) });
  // ふたり（左、びっくり・うれしい）
  b += C.person(c, 'oji', 240, 1140, 1.25, { pose: 'sit', eyes: 'open', mouth: 'open', blink: c.blink(5), cls: c.breathe(3) });
  b += C.person(c, 'oba', 510, 1180, 1.2, { pose: 'sit', mouth: 'oh', blink: c.blink(4.2, 1), arms: { l: [40, -170], r: [80, -176] }, armFront: { l: true, r: true }, dropL: 26, dropR: 26, cls: c.breathe(2.7, 0.4) });
  // むすめ（右、左むき）。ぬのを さしだす
  b += C.person(c, 'musume', 1300, 1160, 1.3, { pose: 'sit', flip: true, eyes: 'close', mouth: 'smile', arms: { l: [150, -120], r: [176, -130] }, armFront: { l: true, r: true }, dropL: 24, dropR: 24, cls: c.breathe(2.5) });
  // ぬのの 光
  b += L.ell(1020, 980, 420, 300, c.rg('clG', 0.5, 0.5, 0.5, [[0, '#ffffff', 0.85], [0.4, '#fff6dc', 0.4], [1, '#fff0c8', 0]]), { class: c.anim('clg', 'from{opacity:.7;transform:scale(.96)}to{opacity:1;transform:scale(1.04)}', 2) });
  b += L.g(I.clothFolded(c, 1040, 990, 270, { sheenCls: c.anim('sheen', 'from{opacity:.15}to{opacity:1}', 1.8) }), { class: 'tap' });
  const tw = c.anim('tw', 'from{opacity:0;transform:scale(.4) rotate(0)}to{opacity:1;transform:scale(1) rotate(45deg)}', 1.2);
  for (let i = 0; i < 14; i++) b += I.sparkle(c, r.range(800, 1240), r.range(780, 1120), r.range(10, 22), tw, Math.round(r() * 12) / 10);
  b += I.rays(c, 1040, 990, 9, -700, '#fff6dc', c.anim('ray', 'from{opacity:.4}to{opacity:.9}', 2.6));
  b += L.circ(1040, 990, 300, c.rg('bloom', 0.5, 0.5, 0.5, [[0, '#ffffff', 0.7], [0.4, '#fff6e0', 0.3], [1, '#fff0d0', 0]]), { class: c.anim('bl2', 'from{opacity:.6}to{opacity:1}', 1.7) });
  // 光が かおに あたる
  b += L.ell(560, 900, 420, 300, c.rg('faceG', 0.5, 0.5, 0.5, [[0, '#fff0c8', 0.35], [1, '#fff0c8', 0]]));
  b += I.vignette(c, '#1a100a', 0.6);
  return c.page('むすめが ひかる ぬのを わたす', b);
};

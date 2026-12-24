'use strict';
const Ctx = require('../ctx');
const I = require('../interior');
const L = require('../lib');
const C = require('../chars');
exports.text = 'むすめは、ふたりの こどもに なりました。\nある ひ、むすめは いいました。\n「はたを おらせて ください。\nでも、けっして のぞかないで くださいね」';
exports.build = function () {
  const c = new Ctx('tsuru-p7-', 707);
  const r = c.r;
  let b = '';
  b += I.room(c, { floorY: 820, pillars: [90, 1530], beamY: 120, lights: [[700, 700, 700, 380, '#ffd9a0', 0.55], [420, 420, 300, 260, '#f4f6ff', 0.5]] });
  // 奥の しょうじ（はたを おる へや）
  b += I.shoji(c, 860, 170, 300, 650, { cols: 3, rows: 7 });
  b += I.shoji(c, 1160, 170, 300, 650, { cols: 3, rows: 7 });
  // 左の まど（ゆき げしき）
  b += L.g(L.rect(230, 260, 380, 300, c.lg('win', 0, 0, 0, 1, [[0, '#c9d6ea'], [1, '#eef1f6']])) + L.path(L.blob(420, 560, 260, 60, r), '#ffffff', { opacity: 0.9 }), { filter: c.f('wco') });
  b += L.g(L.path(L.brush([[230, 260], [610, 260]], 18, r, { start: 1, end: 1 }), '#5c4130') + L.path(L.brush([[230, 560], [610, 560]], 22, r, { start: 1, end: 1 }), '#5c4130') + L.path(L.brush([[230, 260], [230, 560]], 16, r, { start: 1, end: 1 }), '#5c4130') + L.path(L.brush([[610, 260], [610, 560]], 16, r, { start: 1, end: 1 }), '#5c4130') + L.path(L.brush([[420, 260], [420, 560]], 10, r, { start: 1, end: 1 }), '#5c4130'), { filter: c.f('wco') });
  const sn = L.snowfall(c.P, r, { n: 10, x0: 240, x1: 600, h: 330, size: [3, 6] });
  c.defs.push(sn.defs); c.addCss(sn.css);
  b += '<svg x="230" y="260" width="380" height="300" viewBox="230 230 380 300" overflow="hidden">' + sn.svg + '</svg>';
  // いろり
  b += I.irori(c, 790, 1090, 1.25, { flameCls: c.anim('fl', '0%{transform:scale(1,1)}50%{transform:scale(1.06,.92)}100%{transform:scale(.95,1.08)}', 0.9, { origin: 'center bottom' }), glowCls: c.anim('glow', 'from{opacity:.75}to{opacity:1}', 1.3) });
  // ふたり（左）
  b += C.person(c, 'oji', 250, 1140, 1.25, { pose: 'sit', eyes: 'open', mouth: 'smile', blink: c.blink(5), cls: c.breathe(3) });
  b += C.person(c, 'oba', 520, 1180, 1.2, { pose: 'sit', mouth: 'smile', blink: c.blink(4.4, 1.2), cls: c.breathe(2.7, 0.6) });
  // むすめ（右、左むき）。手を ひざに そろえる
  b += L.g(C.person(c, 'musume', 1290, 1160, 1.3, { pose: 'sit', flip: true, blink: c.blink(3.8), mouth: 'smile', arms: { l: [10, -52], r: [52, -50] }, armFront: { l: true, r: true }, dropL: 20, dropR: 20, cls: c.breathe(2.5) }), { class: 'tap' });
  // 火の あかりを みんなに
  b += L.ell(790, 1020, 800, 360, c.rg('warmAll', 0.5, 0.5, 0.5, [[0, '#ffb35a', 0.28], [1, '#ffb35a', 0]]), { class: c.anim('wa', 'from{opacity:.7}to{opacity:1}', 1.3) });
  b += I.vignette(c, '#3a2418', 0.45);
  return c.page('むすめが はたを おらせて と たのむ', b);
};

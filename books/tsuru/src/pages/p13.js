'use strict';
const Ctx = require('../ctx');
const S = require('../scene');
const I = require('../interior');
const L = require('../lib');
const C = require('../chars');
exports.text = 'つるは、ふたりの うえを くるりと まわって、\nとおい そらへ かえって いきました。\nふたりは いつまでも、てを ふりました。\nおしまい';
exports.build = function () {
  const c = new Ctx('tsuru-p13-', 1313);
  const r = c.r;
  let b = '';
  b += S.sky(c, 'morning');
  b += L.circ(420, 260, 560, c.rg('sunG', 0.5, 0.5, 0.5, [[0, '#fffbea', 1], [0.25, '#fff1cc', 0.65], [1, '#f6e4c8', 0]]));
  b += I.rays(c, 420, 240, 8, 1200, '#fff8e2', c.anim('ray', 'from{opacity:.45}to{opacity:.95}', 5));
  b += L.g(S.skyStrokes(c, 60, 640, 20, ['#a9c2e0', '#f2eee8', '#fae6cc', '#c7d6ea'], 0.4), { filter: c.f('wc') });
  b += S.mountains2(c, { y1: 700, y2: 780, far: [[0, '#aebfd8', 0.9], [1, '#e6ebf0', 0]], mid: [[0, '#98abc8', 0.9], [1, '#dfe6ee', 0]] });
  b += S.forest(c, -40, 1640, 830, 100, { colors: ['#8798b4', '#94a3bc', '#7b8cab'], op: 0.85 });
  b += S.mist(c, 830, 110, 0.6, '#f4f2ee');
  b += S.snowField(c, 840, { amp: 14, warm: [[700, 960, 800, 180, '#fff0d0', 0.7]] });
  b += S.house(c, 1420, 940, 0.62, {});
  b += S.sugi(c, 1180, 950, 300);
  // とおくの つる（ゆっくり まわる）
  const loop = c.anim('loop', '0%{transform:translate(0,0)}25%{transform:translate(60px,-30px)}50%{transform:translate(0,-60px)}75%{transform:translate(-60px,-30px)}100%{transform:translate(0,0)}', 9, { alt: false, ease: 'linear' });
  const w1 = c.anim('w1', 'from{transform:rotate(-14deg)}to{transform:rotate(32deg) scaleY(.75)}', 0.8, { box: 'view-box', origin: '' });
  const w2 = c.anim('w2', 'from{transform:rotate(-10deg)}to{transform:rotate(28deg) scaleY(.75)}', 0.8, { box: 'view-box', origin: '' });
  b += L.g(L.g(C.crane(c, 0, 0, 0.42, { pose: 'fly', flip: true, wingCls: w1, wingCls2: w2, seed: 131 }), { transform: 'translate(620 330) rotate(8)' }), { class: loop + ' tap' });
  // ふたり（右下、ひだりうえを みあげて 手を ふる）
  const wave1 = c.anim('wave1', 'from{transform:rotate(-12deg)}to{transform:rotate(14deg)}', 0.8, { box: 'view-box', origin: '' });
  const wave2 = c.anim('wave2', 'from{transform:rotate(10deg)}to{transform:rotate(-14deg)}', 0.9, { box: 'view-box', origin: '' });
  b += L.g(C.person(c, 'oba', 1050, 1130, 1.0, { flip: true, up: true, mouth: 'smile', headTilt: -6, arms: { l: [-60, -110], r: [110, -420] }, armFront: { r: true }, armCls: wave2, dropR: 28, cls: c.breathe(2.6) }), { class: 'tap' });
  b += L.g(C.person(c, 'oji', 820, 1120, 1.05, { flip: true, up: true, mouth: 'open', headTilt: -6, arms: { l: [-60, -110], r: [110, -430] }, armFront: { r: true }, armCls: wave1, dropR: 28, cls: c.breathe(3, 0.3) }), { class: 'tap' });
  // ゆきの きらきら
  const tw = c.anim('tw', 'from{opacity:0;transform:scale(.3)}to{opacity:1;transform:scale(1)}', 1.3);
  for (let i = 0; i < 14; i++) b += I.sparkle(c, r.range(0, 1600), r.range(880, 1180), r.range(6, 12), tw, Math.round(r() * 13) / 10);
  // まう 羽 ひとつ
  b += I.feather(c, 700, 560, 40, 60, c.anim('ff', '0%{transform:translate(0,0) rotate(0)}100%{transform:translate(120px,380px) rotate(40deg)}', 8, { alt: false }), 0);
  return c.page('そらを みあげて 手を ふる おじいさんと おばあさん', b);
};

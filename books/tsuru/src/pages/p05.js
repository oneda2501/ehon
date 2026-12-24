'use strict';
const Ctx = require('../ctx');
const S = require('../scene');
const I = require('../interior');
const L = require('../lib');
const C = require('../chars');
exports.text = 'つるは「こう、こう」と うれしそうに ないて、\nそらへ たかく とんで いきました。';
exports.build = function () {
  const c = new Ctx('tsuru-p5-', 505);
  const r = c.r;
  let b = '';
  b += S.sky(c, 'morning');
  b += L.circ(1250, 180, 520, c.rg('sunG', 0.5, 0.5, 0.5, [[0, '#fffbe8', 1], [0.25, '#fff0c8', 0.6], [1, '#f6e2c4', 0]]));
  b += L.g(S.skyStrokes(c, 80, 700, 22, ['#a9c2e0', '#e9eef3', '#f9e9d2', '#c7d6ea'], 0.4), { filter: c.f('wc') });
  b += I.rays(c, 1250, 180, 7, 1100, '#fff8e0', c.anim('ray', 'from{opacity:.5}to{opacity:1}', 5));
  b += S.mountains2(c, { y1: 900, y2: 960, peaks1: [[300, 180, 200], [1100, 120, 260]], peaks2: [[700, 70, 260], [1500, 90, 200]], far: [[0, '#b2c0d8', 0.9], [1, '#dde4ee', 0]], mid: [[0, '#9eb0cc', 0.9], [1, '#d9e1ec', 0]] });
  b += S.forest(c, -40, 1640, 1010, 90, { colors: ['#8798b4', '#94a3bc'], op: 0.8 });
  b += S.snowField(c, 1010, { amp: 16 });
  // おじいさん（ちいさく、手を ふる）
  const wave = c.anim('wave', 'from{transform:rotate(-10deg)}to{transform:rotate(12deg)}', 0.8, { box: 'view-box', origin: '' });
  b += L.g(C.person(c, 'oji', 330, 1150, 0.62, { up: true, mouth: 'open', headTilt: -6, arms: { l: [-60, -100], r: [120, -430] }, armFront: { r: true }, armCls: wave, dropR: 30, cls: c.breathe() }), { class: 'tap' });
  // つる（ななめ上へ）
  const fl = c.anim('fly', '0%{transform:translate(-260px,260px) scale(.8)}100%{transform:translate(0,0) scale(1)}', 3, { once: true, ease: 'cubic-bezier(.3,.6,.4,1)' });
  const bob = c.anim('bob', 'from{transform:translateY(-12px)}to{transform:translateY(12px)}', 2.2);
  const w1 = c.anim('w1', 'from{transform:rotate(-14deg)}to{transform:rotate(34deg) scaleY(.75)}', 0.7, { box: 'view-box', origin: '' });
  const w2 = c.anim('w2', 'from{transform:rotate(-10deg)}to{transform:rotate(30deg) scaleY(.75)}', 0.7, { box: 'view-box', origin: '' });
  b += L.g(L.g(L.g(C.crane(c, 0, 0, 1.0, { pose: 'fly', wingCls: w1, wingCls2: w2, seed: 51 }), { transform: 'translate(900 430) rotate(-16)' }), { class: bob }), { class: fl + ' tap' });
  // まう 羽・光
  const tw = c.anim('tw', 'from{opacity:.1;transform:scale(.5)}to{opacity:1;transform:scale(1)}', 1.4);
  for (let i = 0; i < 10; i++) b += I.sparkle(c, r.range(500, 1300), r.range(250, 800), r.range(8, 18), tw, Math.round(r() * 14) / 10);
  return c.page('そらへ とんで いく つる', b);
};

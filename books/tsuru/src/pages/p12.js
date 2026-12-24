'use strict';
const Ctx = require('../ctx');
const S = require('../scene');
const I = require('../interior');
const L = require('../lib');
const C = require('../chars');
exports.text = '「わたしは、あのとき\nたすけて もらった つるです。\nほんとうに ありがとう ございました。\nでも、もう いかなくては なりません」';
exports.build = function () {
  const c = new Ctx('tsuru-p12-', 1212);
  const r = c.r;
  let b = '';
  b += S.sky(c, 'dawn');
  b += L.circ(1150, 760, 520, c.rg('sunG', 0.5, 0.5, 0.5, [[0, '#fff6da', 1], [0.3, '#ffe3c0', 0.6], [1, '#f8cdb8', 0]]));
  b += L.g(S.skyStrokes(c, 60, 700, 20, ['#c4b6d8', '#f4c9bd', '#fbe1c4', '#9fa9d0'], 0.4), { filter: c.f('wc') });
  b += S.mountains2(c, { y1: 640, y2: 720, far: [[0, '#b0a8c8', 0.95], [1, '#ecd4d0', 0]], mid: [[0, '#9a94b8', 0.95], [1, '#e4cfd2', 0]] });
  b += S.forest(c, -40, 1640, 770, 110, { colors: ['#8a86a6', '#97929f', '#7e7b9c'], snowc: '#f6eef0', op: 0.9 });
  b += S.mist(c, 770, 120, 0.6, '#fbe6dc');
  b += S.snowField(c, 780, { amp: 16, stops: [[0, '#f8eef0'], [0.5, '#fbf4f2'], [1, '#e9e0ea']], warm: [[1150, 860, 700, 140, '#ffd9b0', 0.6]] });
  // いえ（左）
  b += S.house(c, 120, 980, 1.25, { doorOpen: true, light: false });
  // ふたり（いえの まえ、右むき）
  b += C.person(c, 'oba', 220, 1080, 0.88, { mouth: 'flat', eyes: 'sad', cls: c.breathe(2.6), arms: { l: [-40, -150], r: [60, -200] }, armFront: { r: true } });
  b += C.person(c, 'oji', 380, 1090, 0.92, { mouth: 'flat', blink: c.blink(5), cls: c.breathe(3, 0.4) });
  // つる（右、左むき＝ふたりを みる）。つばさを ひろげる
  const w1 = c.anim('w1', '0%{transform:rotate(40deg) scaleY(.5)}100%{transform:rotate(0) scaleY(1)}', 2.4, { once: true, box: 'view-box', origin: '' });
  const w2 = c.anim('w2', '0%{transform:rotate(-30deg) scaleY(.5)}100%{transform:rotate(0) scaleY(1)}', 2.4, { once: true, box: 'view-box', origin: '' });
  b += L.g(C.crane(c, 1000, 1080, 1.0, { pose: 'open', flip: true, head: [170, -530, 0.05], wingCls: w1, wingCls2: w2, seed: 121, cls: c.breathe(3.2) }), { class: 'tap' });
  // 光の つぶ
  const tw = c.anim('tw', 'from{opacity:.1;transform:scale(.5)}to{opacity:1;transform:scale(1)}', 1.6);
  for (let i = 0; i < 12; i++) b += I.sparkle(c, r.range(700, 1400), r.range(400, 1000), r.range(8, 16), tw, Math.round(r() * 16) / 10);
  return c.page('つるが おわかれを いう', b);
};

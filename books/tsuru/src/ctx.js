'use strict';
const L = require('./lib');

// ページごとの 描画コンテキスト（id 接頭辞・defs・css をまとめる）
class Ctx {
  constructor(P, seed) {
    this.P = P;
    this.r = L.rng(seed);
    this.defs = [];
    this.css = [];
    this.ids = new Set();
  }
  _def(name, mk) {
    const id = this.P + name;
    if (!this.ids.has(id)) { this.ids.add(id); this.defs.push(mk(id)); }
    return 'url(#' + id + ')';
  }
  lg(name, x1, y1, x2, y2, st, o) { return this._def(name, (id) => L.lg(id, x1, y1, x2, y2, st, o)); }
  rg(name, cx, cy, r, st, o) { return this._def(name, (id) => L.rg(id, cx, cy, r, st, o)); }
  raw(name, mk) { return this._def(name, mk); }
  f(name) { return 'url(#' + this.P + name + ')'; }
  cls(name) { return this.P + name; }
  addCss(s) { this.css.push(s); }
  // 小さなループアニメ
  anim(name, keyframes, dur, o) {
    o = o || {};
    const c = this.P + name;
    this.css.push('.' + c + '{animation:' + c + 'k ' + dur + 's ' + (o.ease || 'ease-in-out') + ' ' + (o.delay || 0) + 's ' + (o.once ? '1 both' : 'infinite' + (o.alt === false ? '' : ' alternate')) + ';transform-box:' + (o.box || 'fill-box') + ';transform-origin:' + (o.origin || 'center') + '}' +
      '@keyframes ' + c + 'k{' + keyframes + '}');
    return c;
  }
  page(label, body) { return L.page(this.P, label, this.defs.join(''), body, this.css.join('')); }
}
module.exports = Ctx;

// よく使う アニメ
Ctx.prototype.breathe = function (dur, delay) {
  const name = 'br' + (this._br = (this._br || 0) + 1);
  return this.anim(name, 'from{transform:scale(1,1)}to{transform:scale(1.012,1.022)}', dur || 2.6, { origin: 'center bottom', delay: delay || 0 });
};
Ctx.prototype.blink = function (dur, delay) {
  const name = 'bl' + (this._bl = (this._bl || 0) + 1);
  return this.anim(name, '0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(0.1)}', dur || 4.5, { alt: false, delay: delay || 0 });
};

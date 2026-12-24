// きんたろう えほん（じどう せいせい: books/kintaro/src/build.js）。ちょくせつ へんしゅう しないで ください。
(function(){
// きんたろう えほん — すいさい ふう SVG を つくる きほん どうぐ
// （ビルドで book.js / cover.js に そのまま くみこまれる。ブラウザでも node でも うごく）
var K = (function () {
  function rng(seed) {
    var s = (seed >>> 0) || 1;
    return function () {
      s = (s + 0x6D2B79F5) >>> 0; var t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function f(n) { return Math.round(n); }
  function f0(n) { return Math.round(n); }
  // ---- いろ ----
  function hx(c) { c = c.replace('#', ''); if (c.length === 3) c = c[0] + c[0] + c[1] + c[1] + c[2] + c[2]; return [parseInt(c.substr(0, 2), 16), parseInt(c.substr(2, 2), 16), parseInt(c.substr(4, 2), 16)]; }
  function toHex(a) { return '#' + a.map(function (v) { v = Math.max(0, Math.min(255, Math.round(v))); return (v < 16 ? '0' : '') + v.toString(16); }).join(''); }
  function mix(a, b, t) { var x = hx(a), y = hx(b); return toHex([x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t]); }
  function dk(c, t) { return mix(c, '#3a2433', t == null ? 0.3 : t); }
  function lt(c, t) { return mix(c, '#fffaf0', t == null ? 0.3 : t); }
  function jit(c, r, a) { return mix(c, r() < 0.5 ? '#fff6e6' : '#4a3040', r() * (a || 0.12)); }

  // ---- かたち ----
  // catmull-rom → bezier
  function smooth(pts, closed) {
    var n = pts.length; if (n < 2) return '';
    function g(i) { return closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]; }
    var d = 'M' + f(pts[0][0]) + ' ' + f(pts[0][1]);
    var m = closed ? n : n - 1;
    for (var i = 0; i < m; i++) {
      var p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
      d += 'C' + f(p1[0] + (p2[0] - p0[0]) / 6) + ' ' + f(p1[1] + (p2[1] - p0[1]) / 6) + ' ' +
        f(p2[0] - (p3[0] - p1[0]) / 6) + ' ' + f(p2[1] - (p3[1] - p1[1]) / 6) + ' ' + f(p2[0]) + ' ' + f(p2[1]);
    }
    return d + (closed ? 'Z' : '');
  }
  function poly(pts, closed) { return 'M' + pts.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join('L') + (closed ? 'Z' : ''); }
  // ゆがんだ だえん
  function blobPts(cx, cy, rx, ry, r, irr, n, rot) {
    n = n || 9; irr = irr == null ? 0.08 : irr; rot = rot || 0;
    var pts = [], ph = r ? r() * 6.283 : 0, cr = Math.cos(rot), sr = Math.sin(rot);
    for (var i = 0; i < n; i++) {
      var a = ph + i / n * 6.283, k = 1 + (r ? (r() - 0.5) * 2 * irr : 0);
      var x = Math.cos(a) * rx * k, y = Math.sin(a) * ry * k;
      pts.push([cx + x * cr - y * sr, cy + x * sr + y * cr]);
    }
    return pts;
  }
  function blob(cx, cy, rx, ry, r, irr, n, rot) { return smooth(blobPts(cx, cy, rx, ry, r, irr, n, rot), true); }
  // 点列を こまかく して ゆらす（てがき の ゆれ）
  function wob(pts, r, amt, step, closed) {
    var out = [], n = pts.length, m = closed ? n : n - 1;
    step = step || 40;
    for (var i = 0; i < m; i++) {
      var a = pts[i], b = pts[(i + 1) % n];
      var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy) || 1;
      var k = Math.max(1, Math.round(L / step));
      for (var j = 0; j < k; j++) {
        var t = j / k, e = (j === 0 ? 0.3 : 1) * (r() - 0.5) * 2 * amt;
        out.push([a[0] + dx * t - dy / L * e, a[1] + dy * t + dx / L * e]);
      }
    }
    if (!closed) out.push(pts[n - 1]);
    return out;
  }
  // 太さが かわる 手足（2次ベジェの しんに そって）
  function limb(p0, pc, p1, w0, w1, steps) {
    steps = steps || 7; var L = [], R = [];
    for (var i = 0; i <= steps; i++) {
      var t = i / steps, u = 1 - t;
      var x = u * u * p0[0] + 2 * u * t * pc[0] + t * t * p1[0];
      var y = u * u * p0[1] + 2 * u * t * pc[1] + t * t * p1[1];
      var tx = 2 * u * (pc[0] - p0[0]) + 2 * t * (p1[0] - pc[0]);
      var ty = 2 * u * (pc[1] - p0[1]) + 2 * t * (p1[1] - pc[1]);
      var l = Math.sqrt(tx * tx + ty * ty) || 1, w = (w0 + (w1 - w0) * t) / 2;
      L.push([x - ty / l * w, y + tx / l * w]); R.unshift([x + ty / l * w, y - tx / l * w]);
    }
    // はしを まるく
    var e1 = p1, e0 = p0, out = L.slice();
    out.push([e1[0] + (p1[0] - pc[0]) * 0.0001, e1[1]]);
    return smooth(L.concat(capPts(p1, pc, w1 / 2, 1)).concat(R).concat(capPts(p0, pc, w0 / 2, 0)), true);
  }
  function capPts(p, from, w, end) {
    var dx = p[0] - from[0], dy = p[1] - from[1], l = Math.sqrt(dx * dx + dy * dy) || 1;
    if (!end) { dx = -dx; dy = -dy; }
    dx /= l; dy /= l;
    return [[p[0] + dx * w * 0.75 - dy * w * 0.6, p[1] + dy * w * 0.75 + dx * w * 0.6], [p[0] + dx * w * 0.75 + dy * w * 0.6, p[1] + dy * w * 0.75 - dx * w * 0.6]];
  }
  function circ(cx, cy, r) { return 'M' + f(cx - r) + ' ' + f(cy) + 'a' + f(r) + ' ' + f(r) + ' 0 1 0 ' + f(2 * r) + ' 0a' + f(r) + ' ' + f(r) + ' 0 1 0 ' + f(-2 * r) + ' 0Z'; }
  function ell(cx, cy, rx, ry) { return 'M' + f(cx - rx) + ' ' + f(cy) + 'a' + f(rx) + ' ' + f(ry) + ' 0 1 0 ' + f(2 * rx) + ' 0a' + f(rx) + ' ' + f(ry) + ' 0 1 0 ' + f(-2 * rx) + ' 0Z'; }

  // ---- ページの こんてきすと ----
  function Ctx(prefix, seed, lite) {
    this.p = prefix; this.lite = !!lite; this.defs = []; this.memo = {}; this.n = 0; this.r = rng(seed || 1); this.css = '';
  }
  Ctx.prototype.id = function (k) { return this.p + k; };
  Ctx.prototype.u = function (k) { return 'url(#' + this.p + k + ')'; };
  function stopsStr(st) {
    return st.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] != null && s[2] < 1 ? ' stop-opacity="' + s[2] + '"' : '') + '/>'; }).join('');
  }
  Ctx.prototype.lg = function (st, x1, y1, x2, y2, us) {
    var key = 'l' + JSON.stringify([st, x1, y1, x2, y2, us]);
    if (this.memo[key]) return this.memo[key];
    var id = this.p + 'g' + (this.n++);
    this.defs.push('<linearGradient id="' + id + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"' + (us ? ' gradientUnits="userSpaceOnUse"' : '') + '>' + stopsStr(st) + '</linearGradient>');
    return (this.memo[key] = 'url(#' + id + ')');
  };
  Ctx.prototype.rg = function (st, cx, cy, r, fx, fy, us) {
    var key = 'r' + JSON.stringify([st, cx, cy, r, fx, fy, us]);
    if (this.memo[key]) return this.memo[key];
    var id = this.p + 'g' + (this.n++);
    this.defs.push('<radialGradient id="' + id + '" cx="' + cx + '" cy="' + cy + '" r="' + r + '"' + (fx != null ? ' fx="' + fx + '" fy="' + fy + '"' : '') + (us ? ' gradientUnits="userSpaceOnUse"' : '') + '>' + stopsStr(st) + '</radialGradient>');
    return (this.memo[key] = 'url(#' + id + ')');
  };
  // ふわっと した まるい ひかり／かげ（フィルター なし）
  Ctx.prototype.glow = function (col, op) {
    return this.rg([[0, col, op == null ? 1 : op], [0.55, col, (op == null ? 1 : op) * 0.45], [1, col, 0]], 0.5, 0.5, 0.5);
  };
  // フィルター（lite のときは つかわない）
  //  paint : えの具の ふち（ゆれ＋ふちの こい いろ）  scale は ゆれの おおきさ
  //  edge  : ふちの こい いろ だけ（ゆれ なし・かるめ）
  //  blur  : ぼかし
  Ctx.prototype.filt = function (kind, a, b) {
    var key = 'f' + kind + a + '_' + b;
    if (this.lite && kind !== 'blur') return '';
    if (!this.memo[key]) {
      var id = this.p + 'f' + (this.n++), s;
      if (kind === 'paint') {
        var sc = a || 5, fr = b || 0.03;
        s = '<filter id="' + id + '" x="-4%" y="-4%" width="108%" height="108%" color-interpolation-filters="sRGB">' +
          '<feTurbulence type="fractalNoise" baseFrequency="' + fr + '" numOctaves="1" seed="' + (this.n * 7 % 97) + '" result="n"/>' +
          '<feDisplacementMap in="SourceGraphic" in2="n" scale="' + sc + '" xChannelSelector="R" yChannelSelector="G" result="d"/>' +
          '<feGaussianBlur in="d" stdDeviation="' + (sc > 6 ? 2.6 : 1.8) + '" result="b"/>' +
          '<feComposite in="d" in2="b" operator="out" result="e"/>' +
          '<feColorMatrix in="e" type="matrix" values=".62 0 0 0 0 0 .55 0 0 0 0 0 .6 0 0 0 0 0 .75 0" result="ed"/>' +
          '<feColorMatrix in="n" type="matrix" values="0 0 .4 0 .81 0 0 .4 0 .8 0 0 .4 0 .79 0 0 0 0 1" result="m"/>' +
          '<feBlend in="d" in2="m" mode="multiply" result="dm"/><feComposite in="dm" in2="d" operator="in" result="d2"/>' +
          '<feMerge><feMergeNode in="d2"/><feMergeNode in="ed"/></feMerge></filter>';
      } else if (kind === 'edge') {
        s = '<filter id="' + id + '" x="-2%" y="-2%" width="104%" height="104%" color-interpolation-filters="sRGB">' +
          '<feGaussianBlur in="SourceGraphic" stdDeviation="' + (a || 2) + '" result="b"/>' +
          '<feComposite in="SourceGraphic" in2="b" operator="out" result="e"/>' +
          '<feColorMatrix in="e" type="matrix" values=".6 0 0 0 0 0 .55 0 0 0 0 0 .6 0 0 0 0 0 .7 0" result="ed"/>' +
          '<feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="ed"/></feMerge></filter>';
      } else if (kind === 'blur') {
        s = '<filter id="' + id + '" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="' + (a || 4) + '"/></filter>';
      } else if (kind === 'grain') {
        // かみの でこぼこ（ひかりで うきだす）＋ こまかい ざらざら ＋ すいさいの むら と しみの ふち
        s = '<filter id="' + id + '" x="0" y="0" width="1600" height="1200" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">' +
          '<feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="4" seed="2" result="t"/>' +
          '<feDiffuseLighting in="t" surfaceScale="2.2" diffuseConstant="1" lighting-color="#fff" result="l"><feDistantLight azimuth="225" elevation="52"/></feDiffuseLighting>' +
          '<feColorMatrix in="l" type="matrix" values="0 0 0 0 .36 0 0 0 0 .28 0 0 0 0 .22 -1.25 0 0 0 .97" result="ls"/>' +
          '<feColorMatrix in="l" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 .97 1.6 0 0 0 -1.32" result="lh"/>' +
          '<feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="1" seed="4" result="g"/>' +
          '<feColorMatrix in="g" type="matrix" values="0 0 0 0 .42 0 0 0 0 .32 0 0 0 0 .24 -1.4 0 0 0 .8" result="gs"/>' +
          '<feTurbulence type="fractalNoise" baseFrequency=".0045 .006" numOctaves="3" seed="' + (b || 9) + '" result="m"/>' +
          '<feColorMatrix in="m" type="matrix" values="0 0 0 0 1 0 0 0 0 .99 0 0 0 0 .95 0 0 -1.3 0 .66" result="ms"/>' +
          '<feMerge><feMergeNode in="ms"/><feMergeNode in="ls"/><feMergeNode in="lh"/><feMergeNode in="gs"/></feMerge></filter>';
      }
      this.defs.push(s);
      this.memo[key] = id;
    }
    return ' filter="url(#' + this.memo[key] + ')"';
  };
  // えの具で ぬった かたち：した に こい いろ を ずらして かさね、ふちに いろだまり を つくる
  //  o: {sh:[dx,dy] かげの ずれ, shc:かげ色, op, hi:ハイライト色, edge:ふちせん色, ew}
  Ctx.prototype.pt = function (d, col, o) {
    o = o || {};
    var s = '', sh = o.sh === 0 ? null : (o.sh || [2.5, 3.5]);
    var shc = o.shc || dk(typeof col === 'string' && col[0] === '#' ? col : (o.base || '#999999'), 0.32);
    if (sh && d.length > 60) {
      var id = this.p + 'q' + (this.n++);
      s += '<g fill="' + shc + '" opacity="' + (o.sho || 0.75) + '" transform="translate(' + sh[0] + ' ' + sh[1] + ')"><path id="' + id + '" d="' + d + '"/></g>';
      s += '<use href="#' + id + '" fill="' + col + '"' + (o.op != null ? ' opacity="' + o.op + '"' : '') + '/>';
    } else {
      if (sh) s += '<path d="' + d + '" fill="' + shc + '" opacity="' + (o.sho || 0.75) + '" transform="translate(' + sh[0] + ' ' + sh[1] + ')"/>';
      s += '<path d="' + d + '" fill="' + col + '"' + (o.op != null ? ' opacity="' + o.op + '"' : '') + '/>';
    }
    if (o.edge) s += '<path d="' + d + '" fill="none" stroke="' + o.edge + '" stroke-width="' + (o.ew || 2) + '" opacity="' + (o.eo || 0.35) + '" stroke-linejoin="round"/>';
    return s;
  };
  // ブラシの すじ（かわく まえの かすれ）を まとめて 1本の path に
  Ctx.prototype.strokes = function (list, col, w, op) {
    if (!list.length) return '';
    return '<path d="' + list.join('') + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" opacity="' + op + '"/>';
  };
  Ctx.prototype.anim = function (css) { this.css += css; };
  Ctx.prototype.wrap = function (inner, label, opts) {
    opts = opts || {};
    var grain = '';
    if (!this.lite) {
      grain = '<rect width="1600" height="1200" fill="#fff" pointer-events="none"' + this.filt('grain', 0, opts.gseed || 9) + ' opacity="' + (opts.grain || 0.55) + '"/>';
    }
    var vign = '<rect width="1600" height="1200" pointer-events="none" fill="' + this.rg([[0, '#ffffff', 0], [0.62, '#ffffff', 0], [1, opts.vig || '#6a4a3a', opts.vigo || 0.32]], 0.5, 0.5, 0.75) + '"/>';
    var used = this.css.split('@keyframes ').filter(function (r) { if (!r) return false; var n = r.slice(0, r.indexOf('{')); return inner.indexOf(n + '"') >= 0 || inner.indexOf(n + ' ') >= 0; });
    var css = '<style>' + (used.length ? '@keyframes ' + used.join('@keyframes ') : '') + '@media (prefers-reduced-motion: reduce){.' + this.p + 'root *{animation:none!important}}</style>';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1200" role="img" class="' + this.p + 'root" aria-label="' + label + '">' + css +
      '<defs>' + this.defs.join('') + '</defs>' + inner + vign + grain + '</svg>';
  };
  return { rng: rng, f: f, f0: f0, mix: mix, dk: dk, lt: lt, jit: jit, smooth: smooth, poly: poly, blob: blob, blobPts: blobPts, wob: wob, limb: limb, circ: circ, ell: ell, Ctx: Ctx };
})();

// とうじょう じんぶつ。すべて あしもと(0,0) が きじゅん、うえが マイナス。
var CH = (function () {
  var f = K.f, mix = K.mix, dk = K.dk, lt = K.lt;
  var COL = {
    skin: '#f6c7a0', skinD: '#dc9474', skinL: '#fde3c8', cheek: '#ff8a80',
    hair: '#2d2427', hairL: '#655b6e', ink: '#2a1c1a',
    red: '#d9463b', redD: '#9e2c2c', redL: '#f07a5c', gold: '#f1bf4c', goldD: '#c98b2a',
    bear: '#6a4533', bearD: '#3f281f', bearL: '#9a6a4e', muzzle: '#e8c9a0',
    usa: '#fbf6ee', usaD: '#cfc4c8', pink: '#f7a6b2',
    saru: '#b4744a', saruD: '#7a4a30', saruFace: '#f2b5a0',
    shika: '#c98a52', shikaD: '#8e5a34', shikaL: '#ecc08a',
    mom: '#7f8fc4', momD: '#4f5c94', momL: '#b9c4e6', obi: '#f0c7a0',
    sam: '#4f8a78', samD: '#2f5e52', samL: '#86b9a4', hakama: '#e9e1d0'
  };
  function g(inner, o, extra) {
    var t = 'translate(' + f(o.x || 0) + ' ' + f(o.y || 0) + ')' + (o.s && o.s !== 1 ? ' scale(' + (o.flip ? -o.s : o.s) + ' ' + o.s + ')' : (o.flip ? ' scale(-1 1)' : ''));
    return '<g transform="' + t + '"' + (extra || '') + '>' + inner + '</g>';
  }
  function cls(c, n) { return n ? ' class="' + c.p + n + '"' : ''; }
  // ---- かお の ぱーつ ----
  function eyes(c, x1, x2, y, o) {
    o = o || {}; var rx = o.rx || 7.5, ry = o.ry || 9, ink = o.ink || COL.ink, s = '';
    var lx = (o.look || [0, 0])[0], ly = (o.look || [0, 0])[1];
    if (o.kind === 'happy') {
      [x1, x2].forEach(function (x) {
        s += '<path d="M' + f(x - rx * 1.25) + ' ' + f(y + 2) + 'Q' + f(x) + ' ' + f(y - ry * 1.4) + ' ' + f(x + rx * 1.25) + ' ' + f(y + 2) + '" fill="none" stroke="' + ink + '" stroke-width="' + f(rx * 0.62) + '" stroke-linecap="round" opacity=".9"/>';
      });
      return s;
    }
    if (o.kind === 'shut') {
      [x1, x2].forEach(function (x) {
        s += '<path d="M' + f(x - rx * 1.2) + ' ' + f(y) + 'Q' + f(x) + ' ' + f(y + ry * 0.9) + ' ' + f(x + rx * 1.2) + ' ' + f(y) + '" fill="none" stroke="' + ink + '" stroke-width="' + f(rx * 0.55) + '" stroke-linecap="round" opacity=".85"/>';
      });
      return s;
    }
    var inner = '';
    [x1, x2].forEach(function (x) {
      inner += '<ellipse cx="' + f(x + lx) + '" cy="' + f(y + ly) + '" rx="' + rx + '" ry="' + ry + '" fill="' + ink + '"/>' +
        '<ellipse cx="' + f(x + lx - rx * 0.3) + '" cy="' + f(y + ly - ry * 0.38) + '" rx="' + f(rx * 0.36) + '" ry="' + f(ry * 0.3) + '" fill="#fffaf2"/>' +
        '<circle cx="' + f(x + lx + rx * 0.35) + '" cy="' + f(y + ly + ry * 0.4) + '" r="' + f(rx * 0.16) + '" fill="#fffaf2" opacity=".7"/>';
    });
    return '<g' + cls(c, 'blink') + (o.delay ? ' style="animation-delay:' + o.delay + 's"' : '') + '>' + inner + '</g>';
  }
  function cheeks(c, x1, x2, y, r, col) {
    var gl = c.glow(col || COL.cheek, 0.75);
    return '<ellipse cx="' + f(x1) + '" cy="' + f(y) + '" rx="' + f(r) + '" ry="' + f(r * 0.68) + '" fill="' + gl + '"/>' +
      '<ellipse cx="' + f(x2) + '" cy="' + f(y) + '" rx="' + f(r) + '" ry="' + f(r * 0.68) + '" fill="' + gl + '"/>';
  }
  function mouth(c, x, y, w, kind, col) {
    col = col || '#8a3a34';
    if (kind === 'open' || kind === 'shout') {
      var h = kind === 'shout' ? w * 0.85 : w * 0.6;
      var d = 'M' + f(x - w / 2) + ' ' + f(y) + 'Q' + f(x) + ' ' + f(y - h * 0.12) + ' ' + f(x + w / 2) + ' ' + f(y) + 'Q' + f(x + w * 0.38) + ' ' + f(y + h) + ' ' + f(x) + ' ' + f(y + h) + 'Q' + f(x - w * 0.38) + ' ' + f(y + h) + ' ' + f(x - w / 2) + ' ' + f(y) + 'Z';
      return '<path d="' + d + '" fill="' + col + '"/>' + '<ellipse cx="' + f(x) + '" cy="' + f(y + h * 0.7) + '" rx="' + f(w * 0.24) + '" ry="' + f(h * 0.22) + '" fill="#f08a84"/>';
    }
    if (kind === 'o') return '<ellipse cx="' + f(x) + '" cy="' + f(y + w * 0.2) + '" rx="' + f(w * 0.2) + '" ry="' + f(w * 0.26) + '" fill="' + col + '"/>';
    if (kind === 'effort') return '<path d="M' + f(x - w / 2) + ' ' + f(y + 3) + 'Q' + f(x) + ' ' + f(y - 4) + ' ' + f(x + w / 2) + ' ' + f(y + 3) + '" fill="none" stroke="' + col + '" stroke-width="' + f(w * 0.14) + '" stroke-linecap="round"/>';
    return '<path d="M' + f(x - w / 2) + ' ' + f(y) + 'Q' + f(x) + ' ' + f(y + w * 0.5) + ' ' + f(x + w / 2) + ' ' + f(y) + '" fill="none" stroke="' + col + '" stroke-width="' + f(w * 0.13) + '" stroke-linecap="round"/>';
  }
  // ぬりの ひかり（ひだりうえ から）
  function ball(c, base, lift, sink) {
    return c.rg([[0, lt(base, lift == null ? 0.38 : lift)], [0.55, base], [1, dk(base, sink == null ? 0.22 : sink)]], 0.42, 0.38, 0.68, 0.34, 0.28);
  }
  function skinLimb(c, p0, pc, p1, w0, w1, col) {
    col = col || COL.skin;
    var d = K.limb(p0, pc, p1, w0, w1);
    return c.pt(d, ball(c, col, 0.25, 0.18), { shc: dk(col, 0.28), sh: [2, 3] });
  }
  function hand(c, p, r, col) {
    col = col || COL.skin;
    return c.pt(K.blob(p[0], p[1], r, r * 0.92, null), ball(c, col, 0.3, 0.15), { shc: dk(col, 0.3), sh: [1.5, 2.5] });
  }

  // =================== きんたろう ===================
  //  o.arms: {l:[ex,ey,hx,hy], r:[...]}  かたからの ひじ・て の いち（ローカル）
  //  o.legs: 'stand' | 'run' | 'wide' | 'sit' | 'step'
  //  o.face: 'smile' | 'open' | 'effort' | 'o' ; o.eyes: 'open' | 'happy' | 'shut'
  function kin(c, o) {
    o = o || {};
    var s = '', r = K.rng(o.seed || 11);
    var arms = o.arms || {};
    var L = arms.l || [-70, -120, -78, -82], R = arms.r || [70, -120, 78, -82];
    var legs = o.legs || 'stand';
    var hx = (o.head || [0, 0])[0], hy = -232 + (o.head || [0, 0])[1];
    // あし
    var lg = {
      stand: [[-24, -70], [-28, -36], [-30, -12], [24, -70], [28, -36], [30, -12]],
      wide: [[-26, -70], [-50, -40], [-62, -12], [26, -70], [50, -40], [62, -12]],
      run: [[-22, -70], [-52, -50], [-74, -30], [22, -70], [26, -36], [34, -10]],
      step: [[-22, -70], [-36, -36], [-44, -10], [22, -70], [30, -38], [26, -12]],
      ride: [[-28, -70], [-58, -40], [-50, 26], [28, -70], [58, -40], [50, 26]],
      sit: [[-26, -70], [-56, -56], [-80, -40], [26, -70], [56, -56], [80, -40]]
    }[legs];
    var legS = '';
    for (var i = 0; i < 2; i++) {
      var a = lg[i * 3], b = lg[i * 3 + 1], e = lg[i * 3 + 2];
      legS += skinLimb(c, a, b, e, 40, 27);
      var fx = e[0] + (i ? 6 : -6);
      legS += c.pt(K.blob(fx, e[1] + 2, 21, 12, r, 0.05), ball(c, COL.skin, 0.25, 0.2), { shc: COL.skinD });
    }
    // うしろの うで（て が からだの うしろ のとき）
    function arm(side, A) {
      var sx = side * 48, sy = -154;
      return skinLimb(c, [sx, sy], [A[0], A[1]], [A[2], A[3]], 30, 22) + hand(c, [A[2], A[3]], 15);
    }
    // どう
    var torso = K.smooth([[-30, -184], [30, -184], [56, -166], [64, -126], [58, -84], [34, -58], [-34, -58], [-58, -84], [-64, -126], [-56, -166]], true);
    var body = c.pt(torso, ball(c, COL.skin, 0.3, 0.2), { shc: COL.skinD, sh: [3, 4] });
    // おしり の まるみ
    body += '<path d="M-40 -70Q0 -52 40 -70" fill="none" stroke="' + COL.skinD + '" stroke-width="5" stroke-linecap="round" opacity=".25"/>';
    // はらがけ（あかい まえかけ）
    var apron = K.smooth([[-30, -170], [0, -168], [30, -170], [46, -140], [52, -104], [40, -68], [0, -48], [-40, -68], [-52, -104], [-46, -140]], true);
    var ap = '<path d="M-28 -168L-18 -196M28 -168L18 -196" fill="none" stroke="' + COL.redD + '" stroke-width="7" stroke-linecap="round"/>';
    ap += c.pt(apron, c.rg([[0, COL.redL], [0.5, COL.red], [1, COL.redD]], 0.4, 0.3, 0.8, 0.35, 0.22), { shc: dk(COL.redD, 0.25), sh: [2.5, 4] });
    // ぬのの ふち と しわ（ふでの かすれ）
    ap += '<path d="M-40 -150Q-20 -140 -6 -158M30 -84Q14 -76 6 -60M-52 -96Q-46 -80 -36 -72" fill="none" stroke="' + COL.redD + '" stroke-width="3.5" stroke-linecap="round" opacity=".45"/>';
    ap += '<path d="M-44 -142Q-40 -160 -22 -168" fill="none" stroke="#ffb08a" stroke-width="5" stroke-linecap="round" opacity=".5"/>';
    // きんの もん
    ap += '<circle cx="1" cy="-114" r="24" fill="' + COL.goldD + '" opacity=".7"/>' +
      '<circle cx="0" cy="-116" r="23" fill="' + c.rg([[0, '#fff0b0'], [0.6, COL.gold], [1, COL.goldD]], 0.38, 0.32, 0.7) + '"/>' +
      '<circle cx="0" cy="-116" r="15" fill="none" stroke="' + COL.goldD + '" stroke-width="3" opacity=".6"/>' +
      '<path d="M0 -126L5 -116L0 -106L-5 -116Z" fill="' + COL.goldD + '" opacity=".55"/>' +
      '<path d="M-10 -116L0 -120L10 -116L0 -112Z" fill="' + COL.goldD + '" opacity=".45"/>';
    // あたま
    var head = '';
    var hr = K.rng(o.seed ? o.seed + 3 : 7);
    // みみ
    head += c.pt(K.blob(hx - 66, hy + 8, 14, 17, null), COL.skin, { shc: COL.skinD }) + c.pt(K.blob(hx + 66, hy + 8, 14, 17, null), COL.skin, { shc: COL.skinD });
    head += '<path d="M' + (hx - 68) + ' ' + (hy + 2) + 'q5 6 0 14M' + (hx + 68) + ' ' + (hy + 2) + 'q-5 6 0 14" fill="none" stroke="' + COL.skinD + '" stroke-width="3" opacity=".5"/>';
    // かお
    var face = K.blob(hx, hy, 68, 63, hr, 0.025, 12);
    head += c.pt(face, c.rg([[0, '#fde0c4'], [0.5, COL.skin], [0.85, '#eeae88'], [1, '#e0977a']], 0.42, 0.42, 0.62, 0.38, 0.36), { shc: COL.skinD, sh: [3, 4] });
    // かみ（おかっぱ）
    var hp = [[hx - 72, hy + 4], [hx - 74, hy - 24], [hx - 62, hy - 52], [hx - 34, hy - 70], [hx, hy - 76], [hx + 34, hy - 70], [hx + 62, hy - 52], [hx + 74, hy - 24], [hx + 72, hy + 4],
      [hx + 62, hy + 2], [hx + 58, hy - 22], [hx + 46, hy - 30], [hx + 40, hy - 26], [hx + 30, hy - 33], [hx + 18, hy - 28], [hx + 6, hy - 35], [hx - 6, hy - 29], [hx - 18, hy - 35], [hx - 30, hy - 28], [hx - 42, hy - 33], [hx - 50, hy - 24], [hx - 60, hy - 20], [hx - 62, hy + 2]];
    var hairD = K.smooth(hp, true);
    head += c.pt(hairD, c.rg([[0, COL.hairL], [0.5, COL.hair], [1, '#1a1416']], 0.36, 0.2, 0.75), { shc: '#140e10', sh: [2, 3] });
    // かみの つや（ふで）
    var hs = [];
    for (var k = 0; k < 7; k++) {
      var ax = hx - 50 + k * 14 + hr() * 6;
      hs.push('M' + f(ax) + ' ' + f(hy - 62 + Math.abs(ax - hx) * 0.15) + 'q' + f(4 + hr() * 4) + ' ' + f(14 + hr() * 8) + ' ' + f(2 + hr() * 3) + ' ' + f(26 + hr() * 6));
    }
    head += c.strokes(hs, '#8a8296', 3, 0.35);
    head += '<path d="M' + (hx - 44) + ' ' + (hy - 56) + 'Q' + (hx - 20) + ' ' + (hy - 72) + ' ' + (hx + 8) + ' ' + (hy - 68) + '" fill="none" stroke="#9c94aa" stroke-width="7" stroke-linecap="round" opacity=".4"/>';
    // ちょんまげ ふう の ちいさな ふさ
    head += c.pt(K.blob(hx + 2, hy - 80, 17, 12, null), COL.hair, { shc: '#140e10' }) + '<path d="M' + (hx - 14) + ' ' + (hy - 74) + 'h30" stroke="' + COL.red + '" stroke-width="5" stroke-linecap="round"/>';
    // まゆ
    var face2 = '';
    var ey = hy + 2, ex = 25;
    var br = o.brow || 0;
    face2 += '<path d="M' + (hx - ex - 10) + ' ' + (ey - 20 + br) + 'q10 -6 19 -1M' + (hx + ex + 10) + ' ' + (ey - 20 + br) + 'q-10 -6 -19 -1" fill="none" stroke="' + COL.ink + '" stroke-width="5.5" stroke-linecap="round" opacity=".8"/>';
    face2 += cheeks(c, hx - 42, hx + 42, hy + 22, 19);
    face2 += eyes(c, hx - ex, hx + ex, ey, { kind: o.eyes, look: o.look, delay: o.blink || 0 });
    face2 += '<path d="M' + (hx - 2) + ' ' + (hy + 14) + 'q4 3 1 6" fill="none" stroke="' + COL.skinD + '" stroke-width="3" stroke-linecap="round" opacity=".7"/>';
    face2 += mouth(c, hx, hy + 30, o.face === 'open' ? 26 : o.face === 'shout' ? 26 : 20, o.face || 'smile');
    // ほっぺの ひかり
    face2 += '<ellipse cx="' + (hx - 30) + '" cy="' + (hy - 20) + '" rx="16" ry="9" fill="#fff" opacity=".22" transform="rotate(-20 ' + (hx - 30) + ' ' + (hy - 20) + ')"/>';
    var tilt = o.tilt ? ' transform="rotate(' + o.tilt + ' ' + hx + ' ' + (hy + 40) + ')"' : '';
    var headG = '<g' + tilt + '>' + head + face2 + '</g>';

    var back = '', front = '';
    var side = '';
    if (o.backL) back += arm(-1, L); else if (o.frontL) front += arm(-1, L); else side += arm(-1, L);
    if (o.backR) back += arm(1, R); else if (o.frontR) front += arm(1, R); else side += arm(1, R);
    var prop = o.prop || '';
    var all = (o.propBack || '') + back + legS + body + side + ap + headG + (o.propMid || '') + front + prop;
    var inner = '<g' + cls(c, o.anim || 'breath') + (o.delay != null ? ' style="animation-delay:' + o.delay + 's"' : '') + '>' + all + '</g>';
    var filt = o.nofilt ? '' : c.filt('paint', 3.2, 0.05);
    return g('<g' + filt + '>' + inner + '</g>', o, o.tap ? '' : '');
  }

  return { COL: COL, kin: kin, eyes: eyes, cheeks: cheeks, mouth: mouth, ball: ball, skinLimb: skinLimb, hand: hand, g: g, cls: cls };
})();

// どうぶつ と おとな たち
(function () {
  var f = K.f, dk = K.dk, lt = K.lt, mix = K.mix, COL = CH.COL, ball = CH.ball, g = CH.g, cls = CH.cls;
  function fur(c, d, col, o) { o = o || {}; return c.pt(d, ball(c, col, o.lift == null ? 0.3 : o.lift, o.sink == null ? 0.22 : o.sink), { shc: o.shc || dk(col, 0.35), sh: o.sh || [3, 4] }); }
  function limbP(c, p0, pc, p1, w0, w1, col) { return fur(c, K.limb(p0, pc, p1, w0, w1), col, { sh: [2, 3] }); }
  function paw(c, p, rx, ry, col) { return fur(c, K.blob(p[0], p[1], rx, ry || rx * 0.85, null), col, { sh: [1.5, 2.5] }); }
  // けの すじ（ドライブラシ）
  function hairs(c, r, cx, cy, rx, ry, n, col, w, op, len) {
    var a = [];
    for (var i = 0; i < n; i++) {
      var t = r() * 6.283, k = Math.sqrt(r());
      var x = cx + Math.cos(t) * rx * k, y = cy + Math.sin(t) * ry * k, l = (len || 10) * (0.6 + r() * 0.8), an = -1.2 + r() * 0.5 + (x - cx) / rx * 0.6;
      a.push('M' + f(x) + ' ' + f(y) + 'l' + f(Math.cos(an + 1.57) * l * 0.3) + ' ' + f(Math.sin(an + 1.57) * l));
    }
    return c.strokes(a, col, w || 2.5, op || 0.3);
  }
  function wrapChar(c, inner, o, anim) {
    return g('<g' + (o.nofilt ? '' : c.filt('paint', 3.2, 0.05)) + '><g' + cls(c, o.anim || anim || 'breath') + (o.delay != null ? ' style="animation-delay:' + o.delay + 's"' : '') + '>' + inner + '</g></g>', o);
  }

  // =================== くま（たって いる） ===================
  function bear(c, o) {
    o = o || {}; var r = K.rng(o.seed || 21), s = '', C = COL.bear;
    var A = o.arms || {}, L = A.l || [-110, -170, -116, -120], R = A.r || [110, -170, 116, -120];
    var legs = o.legs || 'stand';
    var lg = legs === 'sit' ? [[-50, -70], [-90, -60], [-120, -30], [50, -70], [90, -60], [120, -30]] :
      legs === 'wide' ? [[-50, -80], [-70, -46], [-84, -16], [50, -80], [70, -46], [84, -16]] :
        [[-46, -80], [-52, -44], [-54, -16], [46, -80], [52, -44], [54, -16]];
    var hx = (o.head || [0, 0])[0], hy = -318 + (o.head || [0, 0])[1];
    for (var i = 0; i < 2; i++) {
      s += limbP(c, lg[i * 3], lg[i * 3 + 1], lg[i * 3 + 2], 62, 50, C);
      var e = lg[i * 3 + 2];
      s += paw(c, [e[0] + (i ? 8 : -8), e[1] + 4], 34, 20, C);
      s += '<ellipse cx="' + f(e[0] + (i ? 8 : -8)) + '" cy="' + f(e[1] + 2) + '" rx="18" ry="9" fill="' + COL.bearL + '" opacity=".5"/>';
    }
    function arm(side, P) {
      var sx = side * 76, sy = -214;
      return limbP(c, [sx, sy], [P[0], P[1]], [P[2], P[3]], 52, 40, C) + paw(c, [P[2], P[3]], 26, 24, C) +
        '<ellipse cx="' + f(P[2]) + '" cy="' + f(P[3] + 4) + '" rx="12" ry="9" fill="' + COL.bearL + '" opacity=".55"/>';
    }
    var body = K.blob(0, -170, 104, 118, r, 0.04, 11);
    var bs = fur(c, body, C, { lift: 0.25 });
    bs += '<path d="' + K.blob(0, -150, 66, 80, r, 0.05) + '" fill="' + COL.bearL + '" opacity=".55"/>';
    // つきのわ
    bs += '<path d="M-52 -228Q0 -196 52 -228Q40 -204 0 -196Q-40 -204 -52 -228Z" fill="#f6ecd8" opacity=".92"/>';
    bs += hairs(c, r, 0, -160, 96, 104, 40, COL.bearD, 3, 0.35, 12);
    bs += hairs(c, r, -30, -200, 50, 60, 14, COL.bearL, 2.5, 0.35, 10);
    var side = '', front = '';
    if (o.frontL) front += arm(-1, L); else side += arm(-1, L);
    if (o.frontR) front += arm(1, R); else side += arm(1, R);
    // あたま
    var h = '';
    [-1, 1].forEach(function (sd) {
      h += fur(c, K.blob(hx + sd * 58, hy - 52, 27, 25, null), C) + '<ellipse cx="' + (hx + sd * 58) + '" cy="' + (hy - 50) + '" rx="13" ry="12" fill="#c58f72" opacity=".75"/>';
    });
    h += fur(c, K.blob(hx, hy, 80, 72, r, 0.03, 11), C, { lift: 0.3 });
    h += hairs(c, r, hx, hy - 10, 70, 50, 22, COL.bearD, 2.5, 0.3, 9);
    h += c.pt(K.blob(hx, hy + 26, 40, 30, null), ball(c, COL.muzzle, 0.3, 0.1), { shc: '#b98d6a', sh: [1.5, 2.5] });
    h += '<path d="' + K.blob(hx, hy + 12, 14, 10, null) + '" fill="#2a1a17"/><ellipse cx="' + (hx - 4) + '" cy="' + (hy + 9) + '" rx="5" ry="3" fill="#fff" opacity=".5"/>';
    h += CH.eyes(c, hx - 32, hx + 32, hy - 14, { kind: o.eyes, rx: 7, ry: 8.5, delay: o.blink || 1.3, look: o.look });
    h += CH.cheeks(c, hx - 50, hx + 50, hy + 16, 16, '#f2877e');
    h += CH.mouth(c, hx, hy + 32, o.face === 'open' ? 22 : 16, o.face || 'smile', '#5a2a24');
    var tilt = o.tilt ? ' transform="rotate(' + o.tilt + ' ' + hx + ' ' + (hy + 60) + ')"' : '';
    return wrapChar(c, (o.back || '') + s + bs + side + '<g' + tilt + '>' + h + '</g>' + front, o);
  }

  // =================== くま（よつあし・よこむき 右むき） ===================
  function bear4(c, o) {
    o = o || {}; var r = K.rng(o.seed || 23), s = '', C = COL.bear;
    var step = o.step || 0;
    var legsX = [[-96, -6], [-56, 6], [62, -4], [100, 6]];
    // おくの あし
    [legsX[1], legsX[3]].forEach(function (p) {
      s += limbP(c, [p[0], -110], [p[0] + 4, -60], [p[0] + p[1], -14], 52, 44, dk(C, 0.18)) + paw(c, [p[0] + p[1] + 6, -10], 30, 15, dk(C, 0.18));
    });
    s += fur(c, K.blob(0, -128, 150, 84, r, 0.035, 12), C, { lift: 0.25 });
    s += hairs(c, r, 0, -130, 140, 70, 46, COL.bearD, 3, 0.32, 12);
    s += '<path d="M-120 -170Q-20 -214 90 -176" fill="none" stroke="' + COL.bearL + '" stroke-width="16" stroke-linecap="round" opacity=".35"/>';
    // しっぽ
    s += fur(c, K.blob(-150, -150, 18, 16, null), C);
    [legsX[0], legsX[2]].forEach(function (p) {
      s += limbP(c, [p[0], -100], [p[0] - 2, -56], [p[0] + p[1], -14], 58, 48, C) + paw(c, [p[0] + p[1] + 6, -10], 32, 16, C);
    });
    // あたま（こちらを むく）
    var hx = 150 + (o.head || [0, 0])[0], hy = -168 + (o.head || [0, 0])[1], h = '';
    [-1, 1].forEach(function (sd) {
      h += fur(c, K.blob(hx + sd * 50, hy - 50, 24, 22, null), C) + '<ellipse cx="' + (hx + sd * 50) + '" cy="' + (hy - 48) + '" rx="12" ry="11" fill="#c58f72" opacity=".75"/>';
    });
    h += fur(c, K.blob(hx, hy, 72, 64, r, 0.03, 11), C, { lift: 0.3 });
    h += hairs(c, r, hx, hy - 10, 60, 44, 16, COL.bearD, 2.5, 0.3, 8);
    h += c.pt(K.blob(hx + 4, hy + 24, 36, 27, null), ball(c, COL.muzzle, 0.3, 0.1), { shc: '#b98d6a', sh: [1.5, 2.5] });
    h += '<path d="' + K.blob(hx + 4, hy + 11, 13, 9, null) + '" fill="#2a1a17"/><ellipse cx="' + (hx) + '" cy="' + (hy + 8) + '" rx="4.5" ry="2.6" fill="#fff" opacity=".5"/>';
    h += CH.eyes(c, hx - 26, hx + 30, hy - 12, { kind: o.eyes, rx: 6.5, ry: 8, delay: o.blink || 2.1 });
    h += CH.cheeks(c, hx - 44, hx + 48, hy + 14, 14, '#f2877e');
    h += CH.mouth(c, hx + 4, hy + 30, 15, o.face || 'smile', '#5a2a24');
    s += '<g' + cls(c, o.headAnim || 'nod') + '>' + h + '</g>';
    return wrapChar(c, (o.back || '') + s + (o.front || ''), o, 'breath');
  }

  // =================== うさぎ ===================
  function usagi(c, o) {
    o = o || {}; var r = K.rng(o.seed || 31), s = '', C = COL.usa;
    var A = o.arms || {}, L = A.l || [-36, -70, -40, -50], R = A.r || [36, -70, 40, -50];
    var hx = (o.head || [0, 0])[0], hy = -128 + (o.head || [0, 0])[1];
    var legs = o.legs || 'stand';
    var fe = legs === 'run' ? [[-36, -10], [30, -22]] : legs === 'up' ? [[-30, -30], [30, -30]] : [[-22, -6], [22, -6]];
    fe.forEach(function (p) { s += fur(c, K.blob(p[0], p[1], 26, 12, null), C, { shc: COL.usaD }); });
    s += fur(c, K.blob(0, -56, 44, 52, r, 0.04, 10), C, { shc: COL.usaD, lift: 0.4, sink: 0.12 });
    s += '<path d="' + K.blob(2, -46, 26, 32, r, 0.05) + '" fill="#fff" opacity=".7"/>';
    s += hairs(c, r, 0, -56, 40, 46, 14, '#c9b9c2', 2, 0.35, 7);
    function arm(sd, P) { return limbP(c, [sd * 26, -84], [P[0], P[1]], [P[2], P[3]], 20, 16, C) + paw(c, [P[2], P[3]], 11, 10, C); }
    var arms = arm(-1, L) + arm(1, R);
    var h = '';
    var ea = o.ears || [-12, 10];
    [-1, 1].forEach(function (sd, i) {
      var ex = hx + sd * 16, ey = hy - 30, an = ea[i] * Math.PI / 180;
      var tx = ex + Math.sin(an) * 82, ty = ey - Math.cos(an) * 82;
      var d = K.limb([ex, ey], [(ex + tx) / 2 + sd * 6, (ey + ty) / 2], [tx, ty], 26, 18, 6);
      var di = K.limb([ex, ey - 6], [(ex + tx) / 2 + sd * 4, (ey + ty) / 2], [tx - Math.sin(an) * 10, ty + Math.cos(an) * 10], 12, 8, 6);
      h += '<g' + cls(c, i ? 'earR' : 'earL') + '>' + fur(c, d, C, { shc: COL.usaD }) + '<path d="' + di + '" fill="' + COL.pink + '" opacity=".75"/></g>';
    });
    h += fur(c, K.blob(hx, hy, 46, 40, r, 0.03, 10), C, { shc: COL.usaD, lift: 0.45, sink: 0.12 });
    h += CH.eyes(c, hx - 18, hx + 18, hy - 2, { kind: o.eyes, rx: 6, ry: 7.5, delay: o.blink || 0.7, look: o.look });
    h += CH.cheeks(c, hx - 28, hx + 28, hy + 12, 12, '#ff9aa6');
    h += '<path d="M' + (hx - 5) + ' ' + (hy + 8) + 'h10l-5 5z" fill="#ee7f92"/>';
    h += o.face === 'open' ? CH.mouth(c, hx, hy + 16, 14, 'open', '#a04a5a') : o.face === 'o' ? CH.mouth(c, hx, hy + 15, 14, 'o', '#a04a5a') : '<path d="M' + (hx - 8) + ' ' + (hy + 16) + 'q4 5 8 0q4 5 8 0" fill="none" stroke="#a04a5a" stroke-width="2.5" stroke-linecap="round"/>';
    var tilt = o.tilt ? ' transform="rotate(' + o.tilt + ' ' + hx + ' ' + (hy + 30) + ')"' : '';
    return wrapChar(c, s + arms + '<g' + tilt + '>' + h + '</g>', o);
  }

  // =================== さる ===================
  function saru(c, o) {
    o = o || {}; var r = K.rng(o.seed || 41), s = '', C = COL.saru;
    var A = o.arms || {}, L = A.l || [-60, -110, -64, -70], R = A.r || [60, -110, 64, -70];
    var hx = (o.head || [0, 0])[0], hy = -178 + (o.head || [0, 0])[1];
    var legs = o.legs || 'stand';
    var lg = legs === 'wide' ? [[-20, -50], [-48, -36], [-50, -8], [20, -50], [48, -36], [50, -8]] : legs === 'sit' ? [[-20, -40], [-50, -40], [-60, -14], [20, -40], [50, -40], [60, -14]] : [[-18, -50], [-28, -28], [-26, -8], [18, -50], [28, -28], [26, -8]];
    // しっぽ
    s += '<path d="M30 -60Q90 -60 92 -110Q94 -150 66 -146" fill="none" stroke="' + dk(C, 0.2) + '" stroke-width="14" stroke-linecap="round"/>' +
      '<path d="M30 -62Q86 -62 88 -110" fill="none" stroke="' + lt(C, 0.15) + '" stroke-width="5" stroke-linecap="round" opacity=".5"/>';
    for (var i = 0; i < 2; i++) {
      s += limbP(c, lg[i * 3], lg[i * 3 + 1], lg[i * 3 + 2], 26, 20, C);
      var e = lg[i * 3 + 2];
      s += paw(c, [e[0] + (i ? 6 : -6), e[1] + 2], 17, 9, COL.saruFace);
    }
    s += fur(c, K.blob(0, -86, 46, 50, r, 0.04, 10), C);
    s += '<path d="' + K.blob(0, -78, 28, 32, r, 0.05) + '" fill="' + lt(C, 0.4) + '" opacity=".6"/>';
    s += hairs(c, r, 0, -86, 40, 44, 18, COL.saruD, 2.5, 0.35, 8);
    function arm(sd, P) { return limbP(c, [sd * 34, -116], [P[0], P[1]], [P[2], P[3]], 22, 17, C) + paw(c, [P[2], P[3]], 12, 11, COL.saruFace); }
    var side = '', front = '';
    if (o.frontL) front += arm(-1, L); else side += arm(-1, L);
    if (o.frontR) front += arm(1, R); else side += arm(1, R);
    var h = '';
    [-1, 1].forEach(function (sd) { h += fur(c, K.blob(hx + sd * 50, hy + 2, 15, 17, null), COL.saruFace) + '<ellipse cx="' + (hx + sd * 50) + '" cy="' + (hy + 3) + '" rx="7" ry="9" fill="#d98a7c" opacity=".6"/>'; });
    h += fur(c, K.blob(hx, hy, 52, 48, r, 0.03, 11), C);
    h += hairs(c, r, hx, hy - 26, 44, 18, 14, COL.saruD, 2.5, 0.4, 8);
    // かおの ハート
    var fd = 'M' + hx + ' ' + (hy - 20) + 'C' + (hx - 14) + ' ' + (hy - 40) + ' ' + (hx - 46) + ' ' + (hy - 30) + ' ' + (hx - 40) + ' ' + (hy) + 'C' + (hx - 36) + ' ' + (hy + 30) + ' ' + (hx - 16) + ' ' + (hy + 40) + ' ' + hx + ' ' + (hy + 40) + 'C' + (hx + 16) + ' ' + (hy + 40) + ' ' + (hx + 36) + ' ' + (hy + 30) + ' ' + (hx + 40) + ' ' + hy + 'C' + (hx + 46) + ' ' + (hy - 30) + ' ' + (hx + 14) + ' ' + (hy - 40) + ' ' + hx + ' ' + (hy - 20) + 'Z';
    h += c.pt(fd, ball(c, COL.saruFace, 0.3, 0.12), { shc: '#cf8a76', sh: [1.5, 2] });
    h += CH.eyes(c, hx - 17, hx + 17, hy - 4, { kind: o.eyes, rx: 5.5, ry: 7, delay: o.blink || 2.6, look: o.look });
    h += CH.cheeks(c, hx - 26, hx + 26, hy + 14, 11, '#ff7f86');
    h += '<path d="M' + (hx - 4) + ' ' + (hy + 10) + 'h8" stroke="#b56a5c" stroke-width="3" stroke-linecap="round"/>';
    h += CH.mouth(c, hx, hy + 22, o.face === 'open' ? 18 : 14, o.face || 'smile', '#8a3a34');
    var tilt = o.tilt ? ' transform="rotate(' + o.tilt + ' ' + hx + ' ' + (hy + 30) + ')"' : '';
    return wrapChar(c, s + side + '<g' + tilt + '>' + h + '</g>' + front, o);
  }

  // =================== しか（よつあし・右むき） ===================
  function shika(c, o) {
    o = o || {}; var r = K.rng(o.seed || 51), s = '', C = COL.shika;
    var legs = [[-62, 0], [-40, 6], [48, -2], [68, 8]];
    var bend = o.walk ? 14 : 0;
    function leg(p, col, far) {
      var x = p[0], b = far ? -bend : bend;
      return limbP(c, [x, -150], [x + b * 0.6, -80], [x + p[1] + b, -12], 26, 13, col) +
        '<path d="' + K.blob(x + p[1] + b + 2, -8, 9, 8, null) + '" fill="#4a3226"/>';
    }
    s += leg(legs[1], dk(C, 0.15), 1) + leg(legs[3], dk(C, 0.15), 1);
    s += '<path d="M-96 -186q-18 -10 -14 -26q12 -2 22 12z" fill="#fffaf0"/>';
    s += fur(c, K.blob(0, -170, 100, 52, r, 0.03, 11), C, { lift: 0.3 });
    s += '<path d="' + K.blob(0, -142, 80, 18, r, 0.06) + '" fill="#f6e2c4" opacity=".7"/>';
    // せなかの もよう
    var sp = '';
    for (var i = 0; i < 14; i++) { var x = -76 + i * 11 + r() * 6, y = -196 + r() * 22 + Math.abs(x) * 0.08; sp += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(4 + r() * 2.5) + '" ry="' + f(3 + r() * 2) + '" fill="#fff8ea" opacity="' + f(0.6 + r() * 0.3) + '"/>'; }
    s += sp;
    s += leg(legs[0], C) + leg(legs[2], C);
    // くび と あたま
    var hx = 104 + (o.head || [0, 0])[0], hy = -262 + (o.head || [0, 0])[1], h = '';
    h += fur(c, K.limb([62, -186], [88, -210], [hx - 6, hy + 20], 52, 36), C);
    h += '<path d="M76 -200Q92 -222 ' + (hx - 6) + ' ' + (hy + 32) + '" stroke="#f6e2c4" stroke-width="10" fill="none" opacity=".5" stroke-linecap="round"/>';
    // つの（まるい ちいさな つの）
    h += '<path d="M' + (hx - 20) + ' ' + (hy - 30) + 'q-6 -26 -20 -36M' + (hx - 18) + ' ' + (hy - 46) + 'q-16 -4 -22 4M' + (hx + 18) + ' ' + (hy - 30) + 'q6 -26 20 -36M' + (hx + 18) + ' ' + (hy - 46) + 'q16 -4 22 4" fill="none" stroke="#a9805a" stroke-width="7" stroke-linecap="round"/>';
    [-1, 1].forEach(function (sd) { h += fur(c, K.limb([hx + sd * 26, hy - 14], [hx + sd * 50, hy - 26], [hx + sd * 62, hy - 22], 20, 12), C) + '<path d="' + K.limb([hx + sd * 30, hy - 15], [hx + sd * 48, hy - 24], [hx + sd * 56, hy - 21], 8, 5) + '" fill="#f2b3a4" opacity=".7"/>'; });
    h += fur(c, K.blob(hx, hy, 34, 38, r, 0.03, 10), C, { lift: 0.35 });
    h += c.pt(K.blob(hx, hy + 22, 20, 15, null), ball(c, '#f6e2c4', 0.3, 0.1), { shc: '#c79a6c', sh: [1, 2] });
    h += '<ellipse cx="' + hx + '" cy="' + (hy + 14) + '" rx="8" ry="5.5" fill="#2a1a17"/>';
    h += CH.eyes(c, hx - 15, hx + 15, hy - 6, { kind: o.eyes, rx: 6, ry: 7.5, delay: o.blink || 3.1, look: o.look });
    h += CH.cheeks(c, hx - 24, hx + 24, hy + 10, 10, '#f78f8a');
    h += o.face === 'open' ? CH.mouth(c, hx, hy + 26, 12, 'open', '#7a3a30') : '<path d="M' + (hx - 6) + ' ' + (hy + 27) + 'q6 4 12 0" fill="none" stroke="#7a3a30" stroke-width="2.5" stroke-linecap="round"/>';
    s += '<g' + cls(c, o.headAnim || 'nod2') + '>' + h + '</g>';
    return wrapChar(c, s, o, 'breath');
  }

  // =================== おかあさん ===================
  //  pose: 'hold'（あかちゃんを だく） | 'hug'（きんたろうを だきしめる・しゃがむ） | 'wave'
  function mom(c, o) {
    o = o || {}; var r = K.rng(o.seed || 61), s = '', C = COL.mom, pose = o.pose || 'hold';
    var hx = 0, hy = -430;
    // ながい かみ（せなか）
    s += c.pt(K.smooth([[hx - 50, hy - 20], [hx - 60, hy + 60], [hx - 56, hy + 170], [hx - 30, hy + 230], [hx + 4, hy + 200], [hx + 30, hy + 120], [hx + 44, hy + 20]], true), c.lg([[0, '#3a2f35'], [1, '#231a1e']], 0, 0, 0, 1), { shc: '#120c0e' });
    // きもの
    var robe = K.smooth([[-58, -350], [58, -350], [86, -220], [100, -80], [112, -6], [0, 4], [-112, -6], [-100, -80], [-86, -220]], true);
    s += c.pt(robe, c.lg([[0, lt(C, 0.18)], [0.6, C], [1, COL.momD]], 0, 0, 0.3, 1), { shc: dk(COL.momD, 0.3), sh: [3, 5] });
    // きものの もよう（うすい はな）
    for (var i = 0; i < 9; i++) {
      var px = -80 + r() * 160, py = -300 + r() * 280;
      if (Math.abs(px) < 100 - (py + 300) * -0.0) s += '<path d="' + K.blob(px, py, 9, 9, r, 0.2, 5) + '" fill="#e5ecff" opacity=".35"/><circle cx="' + f(px) + '" cy="' + f(py) + '" r="2.5" fill="#f6d68a" opacity=".6"/>';
    }
    // まえの あわせ
    s += '<path d="M-30 -350L10 -230L8 0" fill="none" stroke="' + COL.momD + '" stroke-width="5" opacity=".5" stroke-linecap="round"/>';
    s += '<path d="M-30 -352L0 -300L30 -352" fill="none" stroke="#f4ead6" stroke-width="9" stroke-linejoin="round"/>';
    // おび
    s += c.pt('M-79 -252Q0 -246 79 -252L84 -204Q0 -198 -84 -204Z', c.lg([[0, '#f6d5b0'], [1, '#d9a878']], 0, 0, 0, 1), { shc: '#b9865a', sh: [1, 3] });
    s += '<path d="M-80 -228Q0 -222 80 -228" stroke="#c97a5a" stroke-width="4" opacity=".5"/>';
    var arms = '';
    if (pose === 'hold') {
      // そでで あかちゃんを かかえる
      arms += c.pt(K.smooth([[-60, -340], [-96, -270], [-90, -200], [-30, -210], [20, -236], [30, -260], [-20, -260], [-50, -300]], true), C, { shc: COL.momD });
      arms += c.pt(K.smooth([[60, -340], [96, -280], [88, -230], [40, -234], [-10, -250], [-12, -270], [30, -280]], true), lt(C, 0.08), { shc: COL.momD });
      arms += (o.mid || '') + CH.hand(c, [-14, -252], 15) + CH.hand(c, [24, -270], 14);
    } else if (pose === 'hug') {
      arms += c.pt(K.smooth([[-60, -340], [-112, -260], [-100, -150], [-40, -128], [40, -136], [52, -160], [-40, -170], [-66, -250]], true), C, { shc: COL.momD });
      arms += c.pt(K.smooth([[60, -340], [108, -250], [100, -170], [40, -150], [-30, -150], [-30, -176], [50, -190], [66, -260]], true), lt(C, 0.08), { shc: COL.momD });
      arms += CH.hand(c, [56, -150], 15) + CH.hand(c, [-34, -162], 15);
    } else {
      arms += c.pt(K.smooth([[-60, -340], [-100, -270], [-94, -190], [-66, -186], [-56, -250]], true), C, { shc: COL.momD });
      arms += c.pt(K.smooth([[56, -346], [110, -400], [130, -440], [110, -460], [80, -420], [40, -330]], true), lt(C, 0.08), { shc: COL.momD });
      arms += '<g' + cls(c, 'wave') + '>' + CH.hand(c, [124, -470], 17) + '</g>' + CH.hand(c, [-78, -186], 15);
    }
    // くび・かお
    var h = '';
    h += CH.skinLimb(c, [0, -380], [0, -366], [0, -346], 34, 38);
    h += c.pt(K.blob(hx, hy, 50, 58, r, 0.02, 11), c.rg([[0, '#fff1e2'], [0.5, COL.skin], [1, '#e7a684']], 0.42, 0.4, 0.62), { shc: COL.skinD, sh: [2, 3] });
    // まえがみ と ゆいがみ
    h += c.pt(K.smooth([[hx - 54, hy + 10], [hx - 56, hy - 40], [hx - 30, hy - 66], [hx + 10, hy - 70], [hx + 46, hy - 54], [hx + 56, hy - 10], [hx + 50, hy + 16], [hx + 40, hy - 20], [hx + 20, hy - 36], [hx - 4, hy - 30], [hx - 26, hy - 40], [hx - 42, hy - 20], [hx - 44, hy + 10]], true), c.rg([[0, '#5d5361'], [0.6, '#2f2529'], [1, '#1c1517']], 0.4, 0.2, 0.8), { shc: '#120c0e' });
    h += '<path d="M' + (hx - 30) + ' ' + (hy - 56) + 'Q' + hx + ' ' + (hy - 68) + ' ' + (hx + 30) + ' ' + (hy - 56) + '" stroke="#8d8396" stroke-width="5" fill="none" opacity=".45" stroke-linecap="round"/>';
    h += '<path d="M' + (hx + 34) + ' ' + (hy - 50) + 'h8" stroke="' + COL.red + '" stroke-width="0"/>';
    var ek = o.eyes || 'shut';
    h += CH.eyes(c, hx - 19, hx + 19, hy + 4, { kind: ek, rx: 6, ry: 7, delay: 1.9 });
    h += '<path d="M' + (hx - 26) + ' ' + (hy - 12) + 'q7 -4 13 -1M' + (hx + 26) + ' ' + (hy - 12) + 'q-7 -4 -13 -1" fill="none" stroke="#3a2a26" stroke-width="3" stroke-linecap="round" opacity=".6"/>';
    h += CH.cheeks(c, hx - 30, hx + 30, hy + 22, 14, '#ff9a8e');
    h += CH.mouth(c, hx, hy + 32, 14, o.face || 'smile', '#a24a44');
    var tilt = o.tilt ? ' transform="rotate(' + o.tilt + ' ' + hx + ' ' + (hy + 50) + ')"' : '';
    return wrapChar(c, s + (pose === 'hold' ? '' : (o.mid || '')) + '<g' + tilt + '>' + h + '</g>' + arms + (o.front || ''), o, 'breath');
  }

  // =================== あかちゃん きんたろう（おくるみ） ===================
  function baby(c, o) {
    o = o || {}; var r = K.rng(5), s = '';
    s += c.pt(K.blob(0, 0, 66, 40, r, 0.05, 10, -0.25), c.rg([[0, '#ffd2b8'], [0.5, COL.red], [1, COL.redD]], 0.4, 0.3, 0.8), { shc: COL.redD });
    s += '<path d="M-40 -10Q0 10 44 -20M-30 16Q10 30 50 0" fill="none" stroke="#ffb090" stroke-width="4" opacity=".5" stroke-linecap="round"/>';
    s += '<circle cx="8" cy="0" r="12" fill="' + COL.gold + '" opacity=".85"/>';
    var hx = -40, hy = -22;
    s += c.pt(K.blob(hx, hy, 36, 33, r, 0.02, 10), c.rg([[0, '#fff1e2'], [0.5, COL.skin], [1, '#e8a585']], 0.42, 0.4, 0.62), { shc: COL.skinD });
    s += '<path d="M' + (hx - 30) + ' ' + (hy - 14) + 'Q' + (hx - 10) + ' ' + (hy - 44) + ' ' + (hx + 26) + ' ' + (hy - 20) + 'Q' + (hx + 6) + ' ' + (hy - 30) + ' ' + (hx - 30) + ' ' + (hy - 14) + 'Z" fill="' + COL.hair + '"/>';
    s += '<path d="M' + (hx - 4) + ' ' + (hy - 34) + 'q4 -10 10 -6" stroke="' + COL.hair + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
    s += CH.eyes(c, hx - 12, hx + 12, hy + 2, { kind: 'happy', rx: 4.5, ry: 5 });
    s += CH.cheeks(c, hx - 20, hx + 20, hy + 10, 9);
    s += CH.mouth(c, hx, hy + 14, 10, 'open');
    s += '<g' + cls(c, 'wave') + '>' + CH.hand(c, [hx + 40, hy - 8], 10) + '</g>';
    return g(s, o);
  }

  // =================== おさむらいさま ===================
  function sam(c, o) {
    o = o || {}; var r = K.rng(o.seed || 71), s = '', C = COL.sam, pose = o.pose || 'stand';
    var hx = 0, hy = -472;
    // はかま
    s += c.pt(K.smooth([[-70, -260], [70, -260], [100, -120], [120, -4], [20, 0], [0, -60], [-20, 0], [-120, -4], [-100, -120]], true), c.lg([[0, '#f4eee0'], [1, '#cfc3a8']], 0, 0, 0, 1), { shc: '#a39578' });
    s += '<path d="M-40 -230L-60 -20M30 -230L50 -20M-4 -240L0 -70" stroke="#b8aa8c" stroke-width="4" opacity=".5" fill="none" stroke-linecap="round"/>';
    // うえの き（ひたたれ）
    s += c.pt(K.smooth([[-50, -400], [50, -400], [96, -330], [90, -250], [0, -236], [-90, -250], [-96, -330]], true), c.lg([[0, lt(C, 0.2)], [1, COL.samD]], 0, 0, 0.2, 1), { shc: dk(COL.samD, 0.3) });
    s += '<path d="M-30 -400L6 -300L34 -400" fill="none" stroke="#f4ead6" stroke-width="10" stroke-linejoin="round"/>';
    // もん
    s += '<circle cx="-50" cy="-330" r="11" fill="none" stroke="#e8f0e0" stroke-width="3" opacity=".6"/><circle cx="50" cy="-330" r="11" fill="none" stroke="#e8f0e0" stroke-width="3" opacity=".6"/>';
    var arms = '';
    if (pose === 'open') {
      // てを さしのべる
      arms += c.pt(K.smooth([[44, -396], [130, -350], [176, -300], [160, -250], [120, -270], [60, -300]], true), lt(C, 0.08), { shc: COL.samD });
      arms += CH.hand(c, [178, -290], 15);
      arms += c.pt(K.smooth([[-44, -396], [-104, -330], [-120, -230], [-84, -200], [-60, -270]], true), C, { shc: COL.samD });
      arms += CH.hand(c, [-92, -210], 14);
    } else {
      arms += c.pt(K.smooth([[-44, -396], [-110, -330], [-130, -240], [-60, -230], [-10, -260], [-30, -300]], true), C, { shc: COL.samD });
      arms += c.pt(K.smooth([[44, -396], [110, -330], [130, -240], [60, -230], [10, -260], [30, -300]], true), lt(C, 0.08), { shc: COL.samD });
      arms += CH.hand(c, [-6, -262], 14) + CH.hand(c, [8, -258], 14);
    }
    var h = '';
    h += CH.skinLimb(c, [0, -420], [0, -410], [0, -394], 36, 40);
    h += c.pt(K.blob(hx, hy, 50, 56, r, 0.02, 11), c.rg([[0, '#fff0de'], [0.5, '#f2c19a'], [1, '#d99670']], 0.42, 0.4, 0.62), { shc: '#c98a68' });
    // かみ と えぼし
    h += c.pt(K.smooth([[hx - 50, hy + 4], [hx - 52, hy - 30], [hx - 30, hy - 52], [hx + 30, hy - 52], [hx + 52, hy - 30], [hx + 50, hy + 4], [hx + 42, hy - 26], [hx, hy - 32], [hx - 42, hy - 26]], true), '#2b2224', { shc: '#120c0e' });
    h += c.pt(K.smooth([[hx - 40, hy - 40], [hx - 30, hy - 110], [hx + 10, hy - 140], [hx + 30, hy - 120], [hx + 40, hy - 40]], true), c.lg([[0, '#4a4248'], [1, '#1d1719']], 0, 0, 1, 1), { shc: '#0e0a0b' });
    h += '<path d="M' + (hx - 20) + ' ' + (hy - 100) + 'Q' + hx + ' ' + (hy - 126) + ' ' + (hx + 16) + ' ' + (hy - 122) + '" stroke="#7d7480" stroke-width="5" fill="none" opacity=".5" stroke-linecap="round"/>';
    h += '<path d="M' + (hx - 26) + ' ' + (hy - 16) + 'q8 -5 15 -1M' + (hx + 26) + ' ' + (hy - 16) + 'q-8 -5 -15 -1" fill="none" stroke="#2a1c1a" stroke-width="5" stroke-linecap="round" opacity=".75"/>';
    h += CH.eyes(c, hx - 18, hx + 18, hy + 2, { kind: o.eyes || 'open', rx: 5.5, ry: 6.5, delay: 2.4 });
    h += CH.cheeks(c, hx - 30, hx + 30, hy + 20, 13, '#f79a88');
    // ひげ（やさしい）
    h += '<path d="M' + (hx - 18) + ' ' + (hy + 26) + 'q9 -6 18 0q9 -6 18 0" fill="none" stroke="#3a2a26" stroke-width="4" stroke-linecap="round" opacity=".7"/>';
    h += CH.mouth(c, hx, hy + 34, 14, o.face || 'smile', '#8a3a34');
    return wrapChar(c, s + '<g>' + h + '</g>' + arms, o, 'breath');
  }

  CH.bear = bear; CH.bear4 = bear4; CH.usagi = usagi; CH.saru = saru; CH.shika = shika; CH.mom = mom; CH.baby = baby; CH.sam = sam; CH.fur = fur; CH.hairs = hairs;
})();

// はいけい の ぶひん（そら・くも・やま・くさ・き・かわ・いえ・まるた など）
var SC = (function () {
  var f = K.f, mix = K.mix, dk = K.dk, lt = K.lt;
  // そらの いろ（うえ→した）
  var SKY = {
    dawn: ['#9fb6e0', '#e6c3d6', '#fbd9c0', '#fff1dc'],
    morning: ['#8cc2ea', '#b9dcf2', '#e4f1f4', '#fbf5e4'],
    noon: ['#7db8e8', '#a9d3f1', '#d8edf6', '#f4f6ea'],
    after: ['#86b7e2', '#b8d6ea', '#ecebd8', '#fbe9c8'],
    sunset: ['#7f8fc8', '#d79fb6', '#f7bb8f', '#ffe2a8'],
    dusk: ['#3e4f86', '#7d6c9c', '#d9939a', '#f7c693'],
    night: ['#1c2650', '#2e3c72', '#51608f', '#7d84a8']
  };
  function sky(c, kind, h) {
    var p = SKY[kind] || SKY.morning; h = h || 1200;
    var s = '<rect width="1600" height="' + h + '" fill="' + c.lg([[0, p[0]], [0.4, p[1]], [0.75, p[2]], [1, p[3]]], 0, 0, 0, 1) + '"/>';
    // すいさいの むら（うすい いろの しみ）
    var r = K.rng(kind.length * 13 + 3);
    for (var i = 0; i < 7; i++) {
      var x = r() * 1600, y = r() * h * 0.6, w = 300 + r() * 500;
      s += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(w) + '" ry="' + f(w * 0.35) + '" fill="' + c.glow(i % 2 ? p[1] : lt(p[2], 0.3), 0.5) + '"/>';
    }
    return s;
  }
  function sun(c, x, y, rad, col, op) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + (rad * 4) + '" fill="' + c.glow(col, (op || 1) * 0.5) + '"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + (rad * 1.6) + '" fill="' + c.glow('#fffbe8', (op || 1) * 0.8) + '"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + f(rad * 1.15) + '" fill="' + c.rg([[0, '#fffef8'], [0.72, '#fffbea', 0.95], [1, '#fff6d8', 0]], 0.5, 0.5, 0.5) + '" opacity="' + (op || 0.95) + '"/>';
  }
  // ひかりの すじ
  function rays(c, x, y, n, len, col, op, a0, a1) {
    var s = '', r = K.rng(n * 7 + 1);
    var gr = c.rg([[0, col, 1], [0.15, col, 0.8], [1, col, 0]], x, y, len, null, null, 1);
    for (var i = 0; i < n; i++) {
      var a = a0 + (a1 - a0) * (i + 0.2 + r() * 0.6) / n, w = 0.025 + r() * 0.04, L = len * (0.8 + r() * 0.3);
      var p1 = [x + Math.cos(a - w) * L, y + Math.sin(a - w) * L], p2 = [x + Math.cos(a + w) * L, y + Math.sin(a + w) * L];
      s += '<path d="M' + x + ' ' + y + 'L' + f(p1[0]) + ' ' + f(p1[1]) + 'L' + f(p2[0]) + ' ' + f(p2[1]) + 'Z" fill="' + gr + '" opacity="' + f((op || 0.3) * (0.5 + r() * 0.5)) + '"/>';
    }
    return '<g' + c.filt('blur', 7) + '>' + s + '</g>';
  }
  function cloud(c, r, x, y, w, o) {
    o = o || {}; var col = o.col || '#fffdf8', sh = o.sh || '#c9cfe6', s = '';
    var n = 5 + Math.floor(r() * 3), d = '';
    for (var i = 0; i < n; i++) {
      var t = i / (n - 1), k = Math.sin(t * Math.PI), cx = x + (t - 0.5) * w * 0.8;
      var rr = w * (0.12 + k * 0.14) * (0.85 + r() * 0.3);
      d += K.blob(cx, y - rr * 0.5 - k * w * 0.05, rr, rr * 0.9, r, 0.08, 9);
    }
    d += K.blob(x, y, w * 0.5, w * 0.09, r, 0.05, 10);
    var fill = c.lg([[0, col], [0.6, mix(col, sh, 0.15)], [1, mix(col, sh, 0.6)]], 0, 0, 0, 1);
    s += '<ellipse cx="' + f(x) + '" cy="' + f(y - w * 0.08) + '" rx="' + f(w * 0.62) + '" ry="' + f(w * 0.26) + '" fill="' + c.glow(col, 0.35) + '"/>';
    s += '<g' + c.filt('blur', 2.5) + ' opacity="' + (o.op || 0.92) + '"><path d="' + d + '" fill="' + fill + '"/>' + '</g>';
    return '<g class="' + c.p + (o.cls || 'drift') + '" style="animation-delay:' + f(-r() * 40) + 's">' + s + '</g>';
  }
  // やまなみ：pts を ゆらし、うえ→したへ いろを うすく
  function ridge(c, r, y0, amp, peaks, col, o) {
    o = o || {};
    var pts = [[-40, 1260]], n = peaks.length;
    var step = 1680 / 40;
    for (var i = 0; i <= 40; i++) {
      var x = -40 + i * step, h = 0;
      peaks.forEach(function (p) { var d = (x - p[0]) / p[2]; h += p[1] * Math.exp(-d * d); });
      pts.push([x, y0 - h * amp + (r() - 0.5) * (o.rough || 8)]);
    }
    pts.push([1640, 1260]);
    var d = K.smooth(pts.slice(1, -1), false) + 'L1640 1260L-40 1260Z';
    var top = Math.min.apply(null, pts.map(function (p) { return p[1]; }));
    var fill = c.lg([[0, col], [o.mid || 0.5, o.col2 || col], [1, o.base || lt(col, 0.4)]], 0, top, 0, o.bot || 1200, 1);
    var s = '<path d="' + d + '" fill="' + fill + '"' + (o.op ? ' opacity="' + o.op + '"' : '') + '/>';
    if (o.rim) s += '<path d="' + K.smooth(pts.slice(1, -1), false) + '" fill="none" stroke="' + o.rim + '" stroke-width="' + (o.rw || 5) + '" opacity="' + (o.ro || 0.35) + '" stroke-linecap="round"/>';
    return { d: s, pts: pts.slice(1, -1) };
  }
  function heightAt(pts, x) {
    for (var i = 0; i < pts.length - 1; i++) if (pts[i][0] <= x && pts[i + 1][0] >= x) { var t = (x - pts[i][0]) / (pts[i + 1][0] - pts[i][0]); return pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t; }
    return pts[pts.length - 1][1];
  }
  // やまの もり（すぎ の かたちの ちいさな ふで あと）
  function forest(c, r, pts, n, cols, sz, depth, o) {
    o = o || {};
    var layers = cols.map(function () { return []; });
    for (var i = 0; i < n; i++) {
      var x = (o.x0 || 0) + r() * ((o.x1 || 1600) - (o.x0 || 0)), y = heightAt(pts, x) + 6 + Math.pow(r(), 1.3) * depth;
      var h = sz * (0.7 + r() * 0.6) * (1 + (y - heightAt(pts, x)) / depth * 0.4), w = h * (0.34 + r() * 0.12);
      var k = Math.floor(r() * cols.length);
      if (o.round || r() < 0.45) layers[k].push(K.blob(x, y - h * 0.3, w * 0.75, h * 0.32, r, 0.2, 7));
      else layers[k].push('M' + f(x) + ' ' + f(y - h) + 'Q' + f(x + w * 0.3) + ' ' + f(y - h * 0.5) + ' ' + f(x + w) + ' ' + f(y) + 'Q' + f(x) + ' ' + f(y + h * 0.08) + ' ' + f(x - w) + ' ' + f(y) + 'Q' + f(x - w * 0.3) + ' ' + f(y - h * 0.5) + ' ' + f(x) + ' ' + f(y - h) + 'Z');
    }
    return layers.map(function (l, i) { return '<path d="' + l.join('') + '" fill="' + cols[i] + '" opacity="' + (o.op || 0.8) + '"/>'; }).join('');
  }
  function fuji(c, x, y, w, h, op) {
    var d = 'M' + f(x - w) + ' ' + y + 'C' + f(x - w * 0.6) + ' ' + f(y - h * 0.2) + ' ' + f(x - w * 0.25) + ' ' + f(y - h * 0.8) + ' ' + f(x - w * 0.12) + ' ' + f(y - h) + 'L' + f(x + w * 0.12) + ' ' + f(y - h) + 'C' + f(x + w * 0.25) + ' ' + f(y - h * 0.8) + ' ' + f(x + w * 0.6) + ' ' + f(y - h * 0.2) + ' ' + f(x + w) + ' ' + y + 'Z';
    var snow = 'M' + f(x - w * 0.28) + ' ' + f(y - h * 0.66) + 'C' + f(x - w * 0.2) + ' ' + f(y - h * 0.86) + ' ' + f(x - w * 0.14) + ' ' + f(y - h * 0.98) + ' ' + f(x - w * 0.12) + ' ' + f(y - h) + 'L' + f(x + w * 0.12) + ' ' + f(y - h) + 'C' + f(x + w * 0.16) + ' ' + f(y - h * 0.92) + ' ' + f(x + w * 0.22) + ' ' + f(y - h * 0.8) + ' ' + f(x + w * 0.3) + ' ' + f(y - h * 0.64) +
      'L' + f(x + w * 0.2) + ' ' + f(y - h * 0.7) + 'L' + f(x + w * 0.12) + ' ' + f(y - h * 0.6) + 'L' + f(x + w * 0.02) + ' ' + f(y - h * 0.72) + 'L' + f(x - w * 0.08) + ' ' + f(y - h * 0.6) + 'L' + f(x - w * 0.18) + ' ' + f(y - h * 0.7) + 'Z';
    return '<g opacity="' + (op || 0.7) + '"><path d="' + d + '" fill="' + c.lg([[0, '#8ea6cf'], [1, '#c9d6ea', 0.2]], 0, 0, 0, 1) + '"/><path d="' + snow + '" fill="#f6f8ff" opacity=".85"/></g>';
  }
  // くさの ふで（いろちがいで まとめて）
  function grass(c, r, x0, x1, yf, n, cols, len, w, op) {
    var L = cols.map(function () { return []; });
    for (var i = 0; i < n; i++) {
      var x = x0 + r() * (x1 - x0), y = typeof yf === 'function' ? yf(x, r) : yf + r() * 40;
      var l = len * (0.5 + r() * 0.9), a = -1.57 + (r() - 0.5) * 0.9, bx = Math.cos(a) * l, by = Math.sin(a) * l;
      L[Math.floor(r() * cols.length)].push('M' + f(x) + ' ' + f(y) + 'q' + f(bx * 0.3 + (r() - 0.5) * 8) + ' ' + f(by * 0.6) + ' ' + f(bx) + ' ' + f(by));
    }
    return L.map(function (l, i) { return c.strokes(l, cols[i], w || 3, op || 0.6); }).join('');
  }
  // はなばな
  function flowers(c, r, pts, cols) {
    var L = cols.map(function () { return ''; }), ctr = '';
    pts.forEach(function (p) {
      var k = Math.floor(r() * cols.length), sz = (p[2] || 1) * (6 + r() * 4), d = '';
      for (var j = 0; j < 5; j++) { var a = j / 5 * 6.283 + r() * 0.5; d += K.circ(p[0] + Math.cos(a) * sz * 0.8, p[1] + Math.sin(a) * sz * 0.55, sz * 0.5); }
      L[k] += d; ctr += K.circ(p[0], p[1], Math.max(2, sz * 0.32));
    });
    return L.map(function (d, i) { return d ? '<path d="' + d + '" fill="' + cols[i] + '" opacity=".85"/>' : ''; }).join('') + '<path d="' + ctr + '" fill="#f6c444"/>';
  }
  // おおきな き（まるい はっぱの かたまり）
  function tree(c, r, x, y, sc, o) {
    o = o || {}; sc = sc || 1;
    var lv = o.cols || ['#3f7a4a', '#5b9a55', '#7cb862', '#a6cf78'], s = '';
    var tk = K.limb([x, y], [x + 10 * sc, y - 160 * sc], [x - 6 * sc, y - 300 * sc], 56 * sc, 30 * sc);
    s += c.pt(tk, c.lg([[0, '#8a5d40'], [0.5, '#6f4830'], [1, '#4c3122']], 0, 0, 1, 0), { shc: '#2f1f16', sh: [4, 2] });
    s += c.strokes(['M' + f(x - 10 * sc) + ' ' + f(y - 20 * sc) + 'q6 ' + f(-80 * sc) + ' -2 ' + f(-170 * sc), 'M' + f(x + 12 * sc) + ' ' + f(y - 40 * sc) + 'q-4 ' + f(-60 * sc) + ' 6 ' + f(-140 * sc)], '#a07a5a', 4 * sc, 0.4);
    s += '<path d="M' + f(x - 4 * sc) + ' ' + f(y - 220 * sc) + 'q' + f(-60 * sc) + ' ' + f(-30 * sc) + ' ' + f(-110 * sc) + ' ' + f(-100 * sc) + 'M' + f(x) + ' ' + f(y - 240 * sc) + 'q' + f(60 * sc) + ' ' + f(-40 * sc) + ' ' + f(120 * sc) + ' ' + f(-90 * sc) + '" fill="none" stroke="#5c3d2a" stroke-width="' + f(16 * sc) + '" stroke-linecap="round"/>';
    var cx = x, cy = y - 370 * sc, R = 200 * sc;
    var cl = [];
    for (var i = 0; i < 11; i++) {
      var a = i / 11 * 6.283 + r() * 0.4, q = i === 0 ? 0 : 0.55 + r() * 0.4;
      cl.push([cx + Math.cos(a) * R * q, cy + Math.sin(a) * R * q * 0.7, (70 + r() * 30) * sc]);
    }
    cl.sort(function (a, b) { return a[1] - b[1]; });
    var base = '', mid = '', light = '', hi = '', dab = [];
    cl.forEach(function (q) {
      base += K.blob(q[0] + q[2] * 0.12, q[1] + q[2] * 0.16, q[2] * 1.05, q[2] * 0.9, r, 0.14, 8);
    });
    var leaves = '<path d="' + base + '" fill="' + lv[0] + '"/>';
    cl.forEach(function (q, i) {
      var g1 = '<path d="' + K.blob(q[0], q[1], q[2] * 0.92, q[2] * 0.78, r, 0.16, 7) + '" fill="' + lv[1] + '" opacity=".9"/>';
      g1 += '<path d="' + K.blob(q[0] - q[2] * 0.22, q[1] - q[2] * 0.26, q[2] * 0.58, q[2] * 0.46, r, 0.2, 6) + '" fill="' + lv[2] + '" opacity=".85"/>';
      if (q[1] < cy + R * 0.2) g1 += '<path d="' + K.blob(q[0] - q[2] * 0.36, q[1] - q[2] * 0.42, q[2] * 0.28, q[2] * 0.2, r, 0.25, 5) + '" fill="' + lv[3] + '" opacity=".75"/>';
      leaves += g1;
      for (var k = 0; k < 4; k++) { var a = r() * 6.283, d = q[2] * (0.7 + r() * 0.35); dab.push(K.blob(q[0] + Math.cos(a) * d, q[1] + Math.sin(a) * d * 0.85, (9 + r() * 10) * sc, (7 + r() * 8) * sc, r, 0.3, 5)); }
    });
    leaves += '<path d="' + dab.slice(0, 24).join('') + '" fill="' + lv[1] + '" opacity=".8"/><path d="' + dab.slice(24).join('') + '" fill="' + lv[0] + '" opacity=".7"/>';
    s += '<g' + c.filt('paint', 8, 0.03) + '>' + leaves + '</g>';
    return s;
  }
  // すぎの き
  function cedar(c, r, x, y, h, col, op) {
    var s = '', w = h * 0.26, tiers = 6;
    s += '<path d="M' + f(x - 5) + ' ' + f(y) + 'L' + f(x - 3) + ' ' + f(y - h * 0.3) + 'L' + f(x + 3) + ' ' + f(y - h * 0.3) + 'L' + f(x + 5) + ' ' + f(y) + 'Z" fill="#5a4032" opacity="' + (op || 1) + '"/>';
    var d = '';
    for (var i = 0; i < tiers; i++) {
      var t = i / tiers, ty = y - h * 0.18 - t * h * 0.82, tw = w * (1 - t * 0.8) * (0.9 + r() * 0.2);
      d += 'M' + f(x) + ' ' + f(ty - h * 0.2) + 'Q' + f(x + tw * 0.4) + ' ' + f(ty - h * 0.08) + ' ' + f(x + tw) + ' ' + f(ty + 4) + 'Q' + f(x) + ' ' + f(ty - 4) + ' ' + f(x - tw) + ' ' + f(ty + 4) + 'Q' + f(x - tw * 0.4) + ' ' + f(ty - h * 0.08) + ' ' + f(x) + ' ' + f(ty - h * 0.2) + 'Z';
    }
    s += '<path d="' + d + '" fill="' + col + '" opacity="' + (op || 1) + '"/>';
    return s;
  }
  // ちょうちょ
  function butterfly(c, x, y, col, sc, k) {
    sc = sc || 1;
    var w = '<path d="M0 0C-14 -22 -30 -16 -24 -2C-30 8 -16 16 0 2Z" fill="' + col + '" opacity=".9"/><path d="M0 0C14 -22 30 -16 24 -2C30 8 16 16 0 2Z" fill="' + col + '" opacity=".9"/>';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')"><g class="' + c.p + 'fly' + (k || '') + '"><g class="' + c.p + 'flap">' + w + '<ellipse rx="2.5" ry="9" fill="#5a3a2a"/></g></g></g>';
  }
  function sparkles(c, r, n, x0, y0, x1, y1, col, sz) {
    var s = '';
    for (var i = 0; i < n; i++) {
      var x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), z = (sz || 10) * (0.5 + r());
      s += '<path class="' + c.p + 'twinkle" style="animation-delay:' + f(-r() * 3) + 's" d="M' + f(x) + ' ' + f(y - z) + 'Q' + f(x + z * 0.15) + ' ' + f(y - z * 0.15) + ' ' + f(x + z) + ' ' + f(y) + 'Q' + f(x + z * 0.15) + ' ' + f(y + z * 0.15) + ' ' + f(x) + ' ' + f(y + z) + 'Q' + f(x - z * 0.15) + ' ' + f(y + z * 0.15) + ' ' + f(x - z) + ' ' + f(y) + 'Q' + f(x - z * 0.15) + ' ' + f(y - z * 0.15) + ' ' + f(x) + ' ' + f(y - z) + 'Z" fill="' + (col || '#fffbe6') + '"/>';
    }
    return s;
  }
  // まるた（よこ）。x1,y1 → x2,y2、ふとさ w
  function log(c, x1, y1, x2, y2, w, o) {
    o = o || {}; var r = K.rng(o.seed || 81);
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), a = Math.atan2(dy, dx) * 57.2958;
    var s = '';
    var body = 'M0 ' + f(-w / 2) + 'L' + f(L) + ' ' + f(-w / 2) + 'L' + f(L) + ' ' + f(w / 2) + 'L0 ' + f(w / 2) + 'Z';
    s += '<path d="' + body + '" fill="' + c.lg([[0, '#c49064'], [0.35, '#a8744c'], [0.8, '#7d5235'], [1, '#5a3a26']], 0, 0, 0, 1) + '"/>';
    // きの はだ
    var st = [];
    for (var i = 0; i < 26; i++) { var x = r() * L, y = (r() - 0.5) * w * 0.8, l = 30 + r() * 80; st.push('M' + f(x) + ' ' + f(y) + 'q' + f(l / 2) + ' ' + f((r() - 0.5) * 6) + ' ' + f(l) + ' ' + f((r() - 0.5) * 4)); }
    s += c.strokes(st, '#5a3a26', 3, 0.35);
    s += c.strokes(st.slice(0, 9), '#e2b88a', 2.5, 0.35);
    // えだの あと
    s += '<ellipse cx="' + f(L * 0.4) + '" cy="' + f(-w * 0.1) + '" rx="10" ry="7" fill="#6a4630" opacity=".7"/>';
    // こぐち（きりくち）
    var ring = '';
    for (var k = 0; k < 4; k++) ring += '<ellipse cx="' + f(L) + '" cy="0" rx="' + f(w * 0.36 * (1 - k * 0.22)) + '" ry="' + f(w * 0.5 * (1 - k * 0.22)) + '" fill="none" stroke="#b98a5a" stroke-width="2.5" opacity=".6"/>';
    s += '<ellipse cx="' + f(L) + '" cy="0" rx="' + f(w * 0.36) + '" ry="' + f(w * 0.5) + '" fill="' + c.rg([[0, '#f6dcae'], [0.7, '#e2bb84'], [1, '#b07c4e']], 0.45, 0.45, 0.6) + '"/>' + ring;
    s += '<ellipse cx="0" cy="0" rx="' + f(w * 0.36) + '" ry="' + f(w * 0.5) + '" fill="#6a4630"/>';
    s += '<path d="M8 ' + f(-w * 0.36) + 'L' + f(L - 20) + ' ' + f(-w * 0.36) + '" stroke="#ecc497" stroke-width="5" opacity=".45" stroke-linecap="round"/>';
    return '<g transform="translate(' + f(x1) + ' ' + f(y1) + ') rotate(' + f(a) + ')"><g' + c.filt('paint', 4, 0.04) + '>' + s + '</g></g>';
  }
  // かやぶきの いえ
  function hut(c, r, x, y, sc, o) {
    o = o || {}; sc = sc || 1; var s = '';
    function P(a) { return a.map(function (p) { return [x + p[0] * sc, y + p[1] * sc]; }); }
    s += '<ellipse cx="' + x + '" cy="' + (y + 6) + '" rx="' + f(300 * sc) + '" ry="' + f(26 * sc) + '" fill="' + c.glow('#4a3a2a', 0.4) + '"/>';
    // かべ
    s += c.pt(K.smooth(P([[-200, 0], [-200, -170], [200, -170], [200, 0]]), true), c.lg([[0, '#d9b98c'], [1, '#b8915f']], 0, 0, 0, 1), { shc: '#7a5a3a', sh: [3, 3] });
    // はしら
    s += c.strokes([-196, -60, 60, 196].map(function (px) { return 'M' + f(x + px * sc) + ' ' + f(y) + 'V' + f(y - 172 * sc); }), '#6a4a30', 12 * sc, 0.85);
    // いりぐち（あかり）
    s += '<path d="' + K.poly(P([[-50, 0], [-50, -130], [50, -130], [50, 0]]), true) + '" fill="' + (o.lit ? c.lg([[0, '#ffe9a8'], [1, '#f6b45a']], 0, 0, 0, 1) : '#5a4030') + '"/>';
    s += '<path d="' + K.poly(P([[-170, -130], [-90, -130], [-90, -70], [-170, -70]]), true) + '" fill="' + (o.lit ? '#f7c870' : '#8a6a48') + '" opacity=".8"/>';
    s += c.strokes(['M' + f(x - 130 * sc) + ' ' + f(y - 130 * sc) + 'V' + f(y - 70 * sc)], '#6a4a30', 5 * sc, 0.8);
    // やね（かやぶき）
    var roof = K.smooth(P([[-260, -150], [-150, -300], [-40, -360], [40, -360], [150, -300], [260, -150], [230, -138], [0, -150], [-230, -138]]), true);
    s += c.pt(roof, c.lg([[0, '#d8b46e'], [0.6, '#b98d4c'], [1, '#8c6634']], 0, 0, 0, 1), { shc: '#5e4422', sh: [3, 6] });
    var st = [];
    for (var i = 0; i < 70; i++) { var t = r(), px = -240 + t * 480, py0 = -150 - (1 - Math.abs(t - 0.5) * 2) * 190 * r(); st.push('M' + f(x + px * sc) + ' ' + f(y + py0 * sc) + 'l' + f((px * 0.1) * sc) + ' ' + f(30 * sc + r() * 20 * sc)); }
    s += c.strokes(st, '#7a5a2a', 3 * sc, 0.4);
    s += c.strokes(st.slice(0, 30), '#f2d79a', 2.5 * sc, 0.4);
    s += '<path d="M' + f(x - 60 * sc) + ' ' + f(y - 364 * sc) + 'H' + f(x + 60 * sc) + '" stroke="#5e4422" stroke-width="' + f(14 * sc) + '" stroke-linecap="round"/>';
    return '<g' + c.filt('paint', 6, 0.03) + '>' + s + '</g>' + (o.lit ? '<ellipse cx="' + x + '" cy="' + f(y - 60 * sc) + '" rx="' + f(240 * sc) + '" ry="' + f(200 * sc) + '" fill="' + c.glow('#ffcf7a', 0.35) + '" class="' + c.p + 'flick"/>' : '');
  }
  // かわ（よこに ながれる）: 上のふち yTop(x), 下のふち yBot(x)
  function river(c, r, yT, yB, o) {
    o = o || {}; var s = '';
    var top = [], bot = [];
    for (var i = 0; i <= 16; i++) { var x = -40 + i * 105; top.push([x, yT(x) + (r() - 0.5) * 6]); bot.push([x, yB(x) + (r() - 0.5) * 6]); }
    var d = K.smooth(top, false) + 'L' + f(bot[16][0]) + ' ' + f(bot[16][1]) + K.smooth(bot.slice().reverse(), false).replace(/^M[^C]*/, '') + 'Z';
    var minY = Math.min.apply(null, top.map(function (p) { return p[1]; })), maxY = Math.max.apply(null, bot.map(function (p) { return p[1]; }));
    s += '<path d="' + d + '" fill="' + c.lg([[0, o.c0 || '#4f93bf'], [0.5, o.c1 || '#7cbbd8'], [1, o.c2 || '#a8d6e2']], 0, minY, 0, maxY, 1) + '"/>';
    // ながれの すじ
    var w1 = [], w2 = [];
    for (var j = 0; j < 46; j++) {
      var x = r() * 1640 - 20, t = r(), y = yT(x) + (yB(x) - yT(x)) * (0.08 + t * 0.86), l = 40 + r() * 120 * (0.5 + t);
      (r() < 0.6 ? w1 : w2).push('M' + f(x) + ' ' + f(y) + 'q' + f(l / 2) + ' ' + f(-4 - r() * 4) + ' ' + f(l) + ' 0');
    }
    s += c.strokes(w2, '#3a7aa6', 3.5, 0.35);
    s += '<path d="' + K.smooth(top, false) + '" fill="none" stroke="#2f6f97" stroke-width="7" opacity=".35"/>';
    return '<g' + c.filt('paint', 6, 0.025) + '>' + s + '</g><g class="' + c.p + 'flow">' + c.strokes(w1, '#eaf7fb', 4, 0.55) + '</g>';
  }
  function rock(c, r, x, y, w, h, col) {
    col = col || '#9a958a';
    return c.pt(K.blob(x, y - h * 0.5, w, h * 0.55, r, 0.12, 8), c.rg([[0, lt(col, 0.4)], [0.6, col], [1, dk(col, 0.35)]], 0.38, 0.3, 0.75), { shc: dk(col, 0.45), sh: [3, 4] }) +
      '<path d="M' + f(x - w * 0.6) + ' ' + f(y - h * 0.7) + 'q' + f(w * 0.3) + ' ' + f(-h * 0.3) + ' ' + f(w * 0.7) + ' ' + f(-h * 0.25) + '" stroke="#fff" stroke-width="5" opacity=".25" fill="none" stroke-linecap="round"/>';
  }
  // じめんの かげ
  function shadow(c, x, y, rx, ry, op, col) {
    return '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + c.glow(col || '#3a3a2a', op || 0.45) + '"/>';
  }
  // アニメの きほん CSS
  function css(c) {
    var p = c.p, A = function (n, kf, dur, ori, extra) {
      return '@keyframes ' + p + n + '{' + kf + '}.' + p + n + '{animation:' + p + n + ' ' + dur + ' ease-in-out infinite' + (extra || '') + ';transform-box:fill-box;transform-origin:' + (ori || 'center') + '}';
    };
    return A('breath', '0%,100%{transform:scale(1,1)}50%{transform:scale(1.012,.988)}', '3.4s', '50% 100%') +
      A('blink', '0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.1)}', '5s', 'center') +
      A('nod', '0%,100%{transform:rotate(0)}50%{transform:rotate(-3deg)}', '4s', '30% 90%') +
      A('nod2', '0%,100%{transform:rotate(0)}50%{transform:rotate(4deg)}', '5s', '20% 100%') +
      A('wave', '0%,100%{transform:rotate(-8deg)}50%{transform:rotate(14deg)}', '1.4s', '50% 100%') +
      A('earL', '0%,100%{transform:rotate(0)}50%{transform:rotate(-7deg)}', '3s', '50% 100%') +
      A('earR', '0%,100%{transform:rotate(0)}50%{transform:rotate(6deg)}', '3.6s', '50% 100%') +
      A('sway', '0%,100%{transform:rotate(-.6deg)}50%{transform:rotate(.6deg)}', '6s', '50% 100%') +
      A('drift', '0%,100%{transform:translateX(-30px)}50%{transform:translateX(30px)}', '40s', 'center') +
      A('ray', '0%,100%{opacity:.25}50%{opacity:1}', '6s', 'center') +
      A('twinkle', '0%,100%{opacity:0;transform:scale(.4)}50%{opacity:1;transform:scale(1)}', '2.6s', 'center') +
      A('flap', '0%,100%{transform:scaleX(1)}50%{transform:scaleX(.25)}', '.5s', 'center') +
      A('fly', '0%{transform:translate(0,0)}25%{transform:translate(40px,-30px)}50%{transform:translate(80px,0)}75%{transform:translate(40px,24px)}100%{transform:translate(0,0)}', '9s', 'center') +
      A('fly2', '0%{transform:translate(0,0)}33%{transform:translate(-50px,-20px)}66%{transform:translate(-20px,30px)}100%{transform:translate(0,0)}', '8s', 'center') +
      A('flow', '0%,100%{transform:translateX(0)}50%{transform:translateX(-26px)}', '5s', 'center') +
      A('flick', '0%,100%{opacity:.85}50%{opacity:1}', '2.2s', 'center') +
      A('bob', '0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}', '2.4s', 'center') +
      A('hop', '0%,100%{transform:translateY(0)}40%{transform:translateY(-26px)}60%{transform:translateY(-26px)}', '1.6s', '50% 100%') +
      A('roll', '0%,100%{transform:rotate(-6deg)}50%{transform:rotate(10deg)}', '1.8s', 'center') +
      A('dangle', '0%,100%{transform:rotate(-2deg)}50%{transform:rotate(3deg)}', '1.6s', '30% 0%') +
      A('puff', '0%,100%{opacity:.75;transform:scale(1)}50%{opacity:.45;transform:scale(1.15)}', '2s', 'center') +
      A('fall', '0%{transform:translate(0,-40px) rotate(0)}100%{transform:translate(30px,60px) rotate(220deg)}', '6s', 'center') +
      A('firefly', '0%,100%{opacity:.1;transform:translate(0,0)}50%{opacity:1;transform:translate(12px,-14px)}', '4s', 'center') +
      A('none', '', '1s', 'center');
  }
  return { sky: sky, sun: sun, rays: rays, cloud: cloud, ridge: ridge, heightAt: heightAt, forest: forest, fuji: fuji, grass: grass, flowers: flowers, tree: tree, cedar: cedar, butterfly: butterfly, sparkles: sparkles, log: log, hut: hut, river: river, rock: rock, shadow: shadow, css: css };
})();

// ページ ごとの え
var PG = (function () {
  var f = K.f, mix = K.mix, dk = K.dk, lt = K.lt;
  function tap(inner) { return '<g class="tap">' + inner + '</g>'; }
  // やまの けしき（とおく→ちかく）
  //  o: {sky, fuji:[x,y,w,h], far, mid, near, tint, groundY, hillCols}
  function land(c, r, o) {
    var s = SC.sky(c, o.sky || 'morning');
    if (o.sun) s += SC.sun(c, o.sun[0], o.sun[1], o.sun[2], o.sun[3] || '#ffe7a8', o.sun[4]);
    if (o.clouds) o.clouds.forEach(function (q) { s += SC.cloud(c, r, q[0], q[1], q[2], q[3]); });
    if (o.fuji) s += SC.fuji(c, o.fuji[0], o.fuji[1], o.fuji[2], o.fuji[3], o.fuji[4]);
    var haze = o.haze || '#dfe8ee';
    var far = SC.ridge(c, r, o.farY || 640, 1, o.farPeaks || [[200, 120, 260], [700, 70, 240], [1250, 150, 300]], o.farCol || '#9fb3cc', { base: haze, rough: 6 });
    s += '<g' + c.filt('edge', 3) + '>' + far.d + '</g>';
    var mid = SC.ridge(c, r, o.midY || 720, 1, o.midPeaks || [[0, 140, 260], [520, 90, 300], [1100, 120, 260], [1600, 160, 240]], o.midCol || '#7fa392', { base: lt(o.midCol || '#7fa392', 0.45), rough: 10, rim: dk(o.midCol || '#7fa392', 0.2), ro: 0.3 });
    var midF = SC.forest(c, r, mid.pts, o.midTrees || 80, o.midTreeCols || ['#5f8a78', '#6f9a84', '#86ab92', '#527a6c'], 34, 120, { op: 0.75 });
    s += '<g' + c.filt('paint', 5, 0.035) + '>' + mid.d + midF + '</g>';
    // うすい もや
    s += '<rect x="0" y="' + ((o.midY || 720) - 60) + '" width="1600" height="200" fill="' + c.lg([[0, haze, 0], [0.5, haze, o.mist || 0.3], [1, haze, 0]], 0, 0, 0, 1) + '"/>';
    return s;
  }
  // ちかくの じめん（ゆるい おか）
  function ground(c, r, y, cols, o) {
    o = o || {};
    var pts = [];
    for (var i = 0; i <= 12; i++) { var x = -40 + i * 140; pts.push([x, y + (o.wave ? Math.sin(i * 0.8 + (o.ph || 0)) * o.wave : 0) + (r() - 0.5) * 14 + (o.tilt || 0) * (x - 800) / 800]); }
    var d = K.smooth(pts, false) + 'L1640 1240L-40 1240Z';
    var s = '<path d="' + d + '" fill="' + c.lg([[0, cols[0]], [0.35, cols[1]], [1, cols[2]]], 0, y - 40, 0, 1200, 1) + '"/>';
    // ひかりの むら
    for (var k = 0; k < 6; k++) s += '<ellipse cx="' + f(r() * 1600) + '" cy="' + f(y + 60 + r() * 260) + '" rx="' + f(200 + r() * 260) + '" ry="' + f(40 + r() * 60) + '" fill="' + c.glow(k % 2 ? lt(cols[1], 0.35) : dk(cols[2], 0.15), 0.5) + '"/>';
    // ぬりの むら（にじみ）
    for (var j = 0; j < 8; j++) s += '<ellipse cx="' + f(r() * 1600) + '" cy="' + f(y + 80 + r() * (1150 - y)) + '" rx="' + f(160 + r() * 220) + '" ry="' + f(30 + r() * 50) + '" fill="' + c.glow(j % 3 === 0 ? mix(cols[1], '#f0dc80', 0.45) : j % 3 === 1 ? lt(cols[0], 0.4) : dk(cols[1], 0.2), 0.45) + '"/>';
    s += '<path d="' + K.smooth(pts, false) + '" fill="none" stroke="' + lt(cols[0], 0.3) + '" stroke-width="6" opacity=".5"/>';
    return { d: '<g' + c.filt('edge', 3) + '>' + s + '</g>', pts: pts };
  }

  // ===== p1 ひょうし =====
  function p1(c, r) {
    var s = land(c, r, {
      sky: 'morning', sun: [560, 380, 46, '#ffe2a0', 0.9],
      clouds: [[420, 230, 320], [1240, 300, 380], [900, 160, 260]],
      fuji: [980, 650, 360, 250, 0.75], farY: 660, midY: 760, midTrees: c.cover ? 50 : 80
    });
    s += SC.rays(c, 560, 380, 9, 1100, '#fff3c8', 0.35, 0.2, 1.3);
    var gr = ground(c, r, 840, ['#a9cf7a', '#86bb64', '#5f9a4e'], { wave: 16 });
    s += gr.d;
    s += SC.grass(c, r, 0, 1600, function (x, r) { return SC.heightAt(gr.pts, x) + 10 + r() * 340; }, 260, ['#4f8a44', '#6fa955', '#93c46c', '#3f7838'], 30, 3, 0.5);
    if (!c.cover) {
      s += SC.tree(c, r, 150, 980, 1.25, {});
      s += SC.tree(c, r, 1500, 960, 1.05, { cols: ['#47805a', '#609e62', '#86bb6c', '#b4d68a'] });
    } else {
      s += SC.tree(c, r, 260, 900, 0.9, {});
    }
    // どうぶつ たち
    s += SC.shadow(c, 1180, 900, 110, 18, 0.35);
    s += tap(CH.shika(c, { x: 1120, y: 905, s: 0.95, flip: true, look: [-2, 0] }));
    s += SC.shadow(c, 790, 1012, 250, 32, 0.45);
    var kin = CH.kin(c, { x: -10, y: -150, s: 0.82, legs: 'ride', eyes: 'happy', face: 'open', arms: { l: [-70, -140, -60, -86], r: [86, -200, 104, -262] }, seed: 3, nofilt: 1, anim: 'none' });
    s += tap(CH.bear4(c, { x: 760, y: 1010, s: 1.22, front: '<g>' + kin + '</g>' }));
    s += SC.shadow(c, 470, 1040, 80, 14, 0.4);
    s += tap(CH.saru(c, { x: 470, y: 1040, s: 0.95, eyes: 'happy', face: 'open', arms: { l: [-70, -150, -76, -196], r: [60, -110, 64, -72] } }));
    s += SC.shadow(c, 1160, 1080, 70, 12, 0.4);
    s += tap(CH.usagi(c, { x: 1160, y: 1080, s: 1.05, look: [-2, 0], arms: { l: [-40, -90, -50, -110], r: [36, -70, 40, -50] } }));
    s += SC.flowers(c, r, [[330, 1120], [380, 1150], [620, 1130], [960, 1150], [1010, 1120], [1260, 1140], [1310, 1110], [260, 1080], [1400, 1090]], ['#f7a6b8', '#fff4f0', '#f6d36b']);
    s += SC.grass(c, r, 0, 1600, function (x, r) { return 1110 + r() * 100; }, 140, ['#3f7838', '#5f9a4e', '#86bb64'], 44, 4, 0.7);
    s += SC.butterfly(c, 470, 620, '#ffd76a', 1) + SC.butterfly(c, 1060, 500, '#f9b0c4', 0.9, 2);
    return s;
  }


  // まさかり（はは みせない・まるい きの おもちゃ ふう）。きんたろうの ローカル ざひょう
  function masakari(c) {
    var s = '';
    s += '<path d="M26 -96L156 -300" stroke="#5e3e2a" stroke-width="17" stroke-linecap="round"/>' +
      '<path d="M22 -100L150 -300" stroke="#c99a6a" stroke-width="6" stroke-linecap="round" opacity=".7"/>';
    // あたま（おのの かたち を ひかえめに。はは まるく、ひからせない）
    var U = [0.54, -0.84], V = [0.84, 0.54], P0 = [146, -290];
    var hp = [[-14, -26], [14, -26], [20, 0], [44, 64], [34, 88], [0, 96], [-34, 88], [-44, 64], [-20, 0]].map(function (q) { return [P0[0] + q[0] * U[0] + q[1] * V[0], P0[1] + q[0] * U[1] + q[1] * V[1]]; });
    var hd = K.smooth(hp, true);
    s += c.pt(hd, c.rg([[0, '#d8cbb4'], [0.6, '#a5998a'], [1, '#6f665c']], 0.3, 0.3, 0.9), { shc: '#4a423a', sh: [3, 4] });
    s += '<circle cx="' + f(P0[0] + 30 * V[0]) + '" cy="' + f(P0[1] + 30 * V[1]) + '" r="10" fill="' + CH.COL.red + '" opacity=".9"/>';
    s += '<path d="M136 -270q-6 24 4 40M136 -270q8 22 -2 42" stroke="' + CH.COL.red + '" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>';
    return '<g' + c.filt('paint', 3, 0.05) + '>' + s + '</g>';
  }
  function puff(c, r, x, y, sz, n, col) {
    var d = '';
    for (var i = 0; i < (n || 5); i++) d += K.blob(x + (r() - 0.5) * sz * 2, y - r() * sz * 0.6, sz * (0.3 + r() * 0.4), sz * (0.25 + r() * 0.3), r, 0.2, 7);
    return '<path class="' + c.p + 'puff" d="' + d + '" fill="' + (col || '#e9d6b0') + '" opacity=".7"/>';
  }
  function meadow(c, r, y, o) {
    o = o || {};
    var gr = ground(c, r, y, o.cols || ['#a9cf7a', '#86bb64', '#5f9a4e'], { wave: o.wave || 14, ph: o.ph || 0 });
    var s = gr.d;
    s += SC.grass(c, r, 0, 1600, function (x, r) { return SC.heightAt(gr.pts, x) + 10 + r() * (1200 - y); }, o.n || 240, o.gcols || ['#4f8a44', '#6fa955', '#93c46c', '#3f7838'], 30, 3, 0.5);
    return { d: s, pts: gr.pts };
  }
  function fgGrass(c, r, y, cols) {
    return SC.grass(c, r, 0, 1600, function (x, r) { return y + r() * (1220 - y); }, 150, cols || ['#3f7838', '#5f9a4e', '#86bb64'], 46, 4, 0.7);
  }
  function scatterFlowers(c, r, n, y0, y1, cols, sz) {
    var pts = [];
    for (var i = 0; i < n; i++) pts.push([r() * 1600, y0 + r() * (y1 - y0), sz || 1.3]);
    return SC.flowers(c, r, pts, cols || ['#f7a6b8', '#fff4f0', '#f6d36b', '#c9b2f0']);
  }
  function dohyo(c, r, x, y, rx, ry) {
    var s = '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (rx + 30) + '" ry="' + (ry + 14) + '" fill="' + c.glow('#c9a46a', 0.6) + '"/>';
    s += '<path d="' + K.blob(x, y, rx, ry, r, 0.03, 14) + '" fill="' + c.rg([[0, '#f0d9a8'], [0.8, '#dcbc84'], [1, '#c8a06a']], 0.5, 0.45, 0.6) + '"/>';
    // わら の なわ
    var st = [];
    for (var i = 0; i < 60; i++) { var a = i / 60 * 6.283; st.push('M' + f(x + Math.cos(a) * rx) + ' ' + f(y + Math.sin(a) * ry) + 'l' + f(-Math.sin(a) * 14) + ' ' + f(Math.cos(a) * 5)); }
    s += '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="#b98d4c" stroke-width="16"/>' + c.strokes(st, '#f4dc9c', 4, 0.7);
    return '<g' + c.filt('paint', 6, 0.03) + '>' + s + '</g>';
  }
  function bank(c, r, pts, col) {
    return '<path d="' + K.smooth(pts, true) + '" fill="' + col + '"/>';
  }

  // ===== p2 うまれた =====
  function p2(c, r) {
    var s = land(c, r, {
      sky: 'dawn', sun: [1240, 640, 54, '#ffd2a0', 0.9],
      clouds: [[360, 240, 340, { col: '#fff1ec', sh: '#d9b9d6' }], [1100, 200, 300, { col: '#ffe9e0', sh: '#d6b4cf' }]],
      farY: 650, farCol: '#a7a8cc', haze: '#f3dcd4', midY: 760, midCol: '#8a9c9a', midTreeCols: ['#6d8584', '#7f9590', '#95a89e', '#5f7676'], mist: 0.55
    });
    var m = meadow(c, r, 860, { cols: ['#b9cf8a', '#93b872', '#6b9a58'] });
    s += m.d;
    s += SC.cedar(c, r, 90, 900, 420, '#4f6e5c') + SC.cedar(c, r, 200, 880, 330, '#5e7c66', 0.9);
    s += SC.hut(c, r, 560, 900, 1.15, { lit: 1 });
    s += SC.cedar(c, r, 1500, 930, 480, '#4a6a58');
    s += SC.shadow(c, 1000, 1080, 150, 24, 0.4);
    var bb = CH.baby(c, { x: 10, y: -276, s: 1.45 });
    s += tap(CH.mom(c, { x: 1000, y: 1080, s: 1.15, pose: 'hold', mid: bb, tilt: -6 }));
    s += scatterFlowers(c, r, 10, 1060, 1180, ['#fbd0d8', '#fff4f0', '#f6d36b']);
    s += fgGrass(c, r, 1100);
    s += SC.sparkles(c, r, 8, 1100, 380, 1500, 620, '#fff4d8', 9);
    return s;
  }

  // ===== p3 ちからもち、まさかり =====
  function p3(c, r) {
    var s = land(c, r, {
      sky: 'morning', sun: [260, 220, 50, '#fff1b8'],
      clouds: [[620, 200, 360], [1300, 260, 300], [200, 420, 240]],
      fuji: [1280, 640, 300, 210, 0.6], farY: 640, midY: 740
    });
    var m = meadow(c, r, 830, { wave: 30, ph: 1 });
    s += m.d;
    s += SC.tree(c, r, 1420, 960, 1.15);
    // ちいさな ともだち（とおく）
    s += tap(CH.usagi(c, { x: 1150, y: 920, s: 0.7, eyes: 'open', look: [-2, 0], arms: { l: [-40, -90, -46, -110], r: [36, -70, 40, -50] } }));
    // かぜの すじ
    s += c.strokes(['M260 760q80 -10 160 0', 'M200 820q100 -12 200 0', 'M300 880q70 -8 140 0'], '#fffaf0', 6, 0.6);
    s += SC.shadow(c, 760, 1060, 170, 26, 0.45);
    s += tap(CH.kin(c, {
      x: 760, y: 1060, s: 1.5, legs: 'run', face: 'open', eyes: 'open', look: [3, 0], brow: -2,
      arms: { l: [-80, -120, -104, -96], r: [100, -110, 74, -166] }, frontR: 1, propMid: masakari(c), anim: 'bob'
    }));
    s += puff(c, r, 600, 1050, 40, 5) + puff(c, r, 520, 1060, 28, 4);
    s += SC.flowers(c, r, [[200, 1120], [270, 1150], [1150, 1130], [1220, 1150], [980, 1160], [420, 1170]], ['#f7a6b8', '#fff4f0', '#f6d36b']);
    s += fgGrass(c, r, 1110);
    s += SC.butterfly(c, 1000, 600, '#ffd76a', 1.1) + SC.butterfly(c, 420, 640, '#bfe3ff', 0.9, 2);
    return s;
  }

  // ===== p4 ともだち =====
  function p4(c, r) {
    var s = land(c, r, {
      sky: 'noon', sun: [1380, 170, 46, '#fff4c4'],
      clouds: [[400, 230, 380], [1000, 170, 300]],
      farY: 620, midY: 720, farPeaks: [[300, 110, 280], [900, 60, 260], [1400, 130, 260]]
    });
    var m = meadow(c, r, 800, { cols: ['#b3d67c', '#8cc266', '#629e50'] });
    s += m.d;
    s += SC.tree(c, r, 1330, 900, 1.35, {});
    s += scatterFlowers(c, r, 26, 840, 1000, null, 1.1);
    s += SC.shadow(c, 420, 1010, 120, 20, 0.4);
    s += tap(CH.bear(c, { x: 420, y: 1010, s: 1.05, eyes: 'happy', face: 'open', arms: { l: [-120, -190, -150, -250], r: [110, -170, 116, -120] } }));
    s += SC.shadow(c, 1190, 960, 100, 16, 0.35);
    s += tap(CH.shika(c, { x: 1190, y: 960, s: 1.0, flip: true }));
    s += SC.shadow(c, 800, 1060, 110, 20, 0.45);
    s += tap(CH.kin(c, { x: 800, y: 1060, s: 1.2, legs: 'stand', eyes: 'happy', face: 'open', arms: { l: [-96, -190, -120, -236], r: [96, -190, 120, -236] } }));
    s += SC.shadow(c, 610, 1110, 60, 12, 0.4);
    s += tap(CH.usagi(c, { x: 610, y: 1110, s: 1.0, anim: 'hop', eyes: 'happy', face: 'open', arms: { l: [-40, -90, -50, -112], r: [40, -90, 50, -112] } }));
    s += SC.shadow(c, 1000, 1110, 70, 12, 0.4);
    s += tap(CH.saru(c, { x: 1000, y: 1110, s: 1.0, eyes: 'open', face: 'open', look: [-2, 0], arms: { l: [-60, -110, -64, -70], r: [70, -150, 80, -196] } }));
    s += SC.flowers(c, r, [[100, 1150], [180, 1120], [300, 1170], [1300, 1160], [1420, 1130], [1500, 1170], [760, 1180]], ['#f7a6b8', '#fff4f0', '#f6d36b', '#c9b2f0']);
    s += fgGrass(c, r, 1120);
    s += SC.butterfly(c, 700, 560, '#ffd76a', 1.1) + SC.butterfly(c, 960, 640, '#f9b0c4', 1, 2) + SC.butterfly(c, 240, 700, '#bfe3ff', 0.9);
    return s;
  }

  // ===== p5 すもう（ちいさな ともだち と） =====
  function p5(c, r) {
    var s = land(c, r, {
      sky: 'after', sun: [1360, 260, 46, '#fff0c0'],
      clouds: [[300, 200, 340], [900, 250, 280]],
      farY: 640, midY: 730
    });
    var m = meadow(c, r, 800, { cols: ['#b7d282', '#93c06a', '#6aa054'] });
    s += m.d;
    s += SC.tree(c, r, 150, 920, 1.2) + SC.tree(c, r, 1480, 900, 1.1, { cols: ['#47805a', '#609e62', '#86bb6c', '#b4d68a'] });
    s += dohyo(c, r, 800, 1000, 470, 120);
    // みている くま と しか
    s += tap(CH.bear(c, { x: 330, y: 930, s: 0.85, eyes: 'happy', face: 'open', arms: { l: [-120, -200, -110, -270], r: [120, -200, 110, -270] }, anim: 'bob' }));
    s += tap(CH.shika(c, { x: 1260, y: 920, s: 0.85, flip: true, face: 'open' }));
    // きんたろう と さる（おしあい）
    s += SC.shadow(c, 760, 1060, 110, 18, 0.4);
    s += tap(CH.kin(c, { x: 720, y: 1060, s: 1.2, legs: 'wide', eyes: 'open', face: 'smile', look: [3, 0], arms: { l: [-40, -130, 40, -150], r: [100, -150, 130, -160] }, frontL: 1 }));
    s += '<g transform="rotate(-10 930 1060)">' + tap(CH.saru(c, { x: 930, y: 1060, s: 1.15, flip: true, legs: 'wide', face: 'open', eyes: 'shut', arms: { l: [-60, -110, -80, -120], r: [60, -110, 80, -120] } })) + '</g>';
    // ころりん うさぎ
    s += '<g transform="translate(470 1090) rotate(-40)">' + '<g class="' + c.p + 'roll">' + CH.usagi(c, { x: 0, y: 70, s: 1.0, eyes: 'happy', face: 'open', arms: { l: [-40, -90, -50, -110], r: [40, -90, 50, -110] }, legs: 'up' }) + '</g></g>';
    s += puff(c, r, 540, 1100, 34, 5) + puff(c, r, 860, 1080, 26, 4);
    s += c.strokes(['M380 980q-20 -40 0 -80', 'M350 1010q-30 -50 -6 -110'], '#fffaf0', 5, 0.6);
    s += fgGrass(c, r, 1140);
    return s;
  }

  // ===== p6 まるたを はこぶ =====
  function p6(c, r) {
    var s = land(c, r, {
      sky: 'noon', sun: [300, 180, 44, '#fff4c4'],
      clouds: [[700, 200, 360], [1350, 240, 300]],
      farY: 600, midY: 690
    });
    // むこう ぎし
    s += '<path d="' + K.smooth([[-40, 720], [400, 700], [900, 720], [1300, 700], [1640, 715]], false) + 'L1640 800L-40 800Z" fill="' + c.lg([[0, '#9cc372'], [1, '#6f9f58']], 0, 0, 0, 1) + '"/>';
    s += SC.river(c, r, function (x) { return 770 + Math.sin(x / 300) * 8; }, function (x) { return 900 + Math.sin(x / 260 + 1) * 10; });
    // ながされた はし の くい
    s += '<g' + c.filt('paint', 3, 0.05) + '>' + [700, 770].map(function (x, i) { return '<path d="M' + x + ' ' + (820 + i * 10) + 'l6 -50l14 0l4 54z" fill="#6a4a34"/>'; }).join('') + '</g>';
    s += SC.sparkles(c, r, 14, 0, 780, 1600, 890, '#ffffff', 9);
    var m = meadow(c, r, 900, { cols: ['#a9cf7a', '#86bb64', '#5f9a4e'], wave: 10 });
    s += m.d;
    s += SC.tree(c, r, 1480, 1000, 1.0);
    s += tap(CH.usagi(c, { x: 1260, y: 1040, s: 0.85, flip: true, face: 'o', eyes: 'open', look: [-2, -2], arms: { l: [-36, -90, -46, -110], r: [36, -90, 46, -110] } }));
    s += tap(CH.saru(c, { x: 1120, y: 1000, s: 0.8, flip: true, face: 'open', eyes: 'open', look: [-2, -2], arms: { l: [-70, -150, -80, -190], r: [70, -150, 80, -190] } }));
    // きんたろうと まるた
    s += SC.shadow(c, 600, 1110, 300, 30, 0.45);
    var lg = SC.log(c, 230, -372, 980, -388, 92, { seed: 5 });
    var lgK = '<g transform="translate(-600 0)">' + lg + '</g>';
    s += tap(CH.kin(c, { x: 600, y: 1110, s: 1.15, legs: 'step', face: 'smile', eyes: 'happy', brow: -2, arms: { l: [-84, -240, -62, -336], r: [84, -240, 70, -340] }, frontL: 1, frontR: 1, propMid: lgK, anim: 'bob' }));
    s += c.strokes(['M240 760q-10 -24 4 -44', 'M990 760q10 -24 -4 -44'], '#fff', 5, 0.5);
    s += fgGrass(c, r, 1130);
    return s;
  }

  // ===== p7 はしの できあがり =====
  function p7(c, r) {
    var s = land(c, r, {
      sky: 'noon', sun: [1360, 160, 44, '#fff4c4'],
      clouds: [[400, 180, 340], [1000, 260, 260]],
      farY: 600, midY: 690
    });
    s += '<path d="' + K.smooth([[-40, 720], [400, 705], [900, 715], [1300, 700], [1640, 712]], false) + 'L1640 800L-40 800Z" fill="' + c.lg([[0, '#9cc372'], [1, '#6f9f58']], 0, 0, 0, 1) + '"/>';
    s += SC.river(c, r, function (x) { return 760 + Math.sin(x / 300) * 8; }, function (x) { return 1240; }, { c2: '#5d9cc4' });
    s += SC.sparkles(c, r, 22, 0, 780, 1600, 1180, '#ffffff', 10);
    // ちかくの きし（したの ひだり と みぎ）
    s += '<g' + c.filt('paint', 7, 0.02) + '>' + bank(c, r, [[-40, 960], [200, 940], [420, 980], [560, 1060], [600, 1240], [-40, 1240]], c.lg([[0, '#9cc774'], [1, '#5f9a4e']], 0, 0, 0, 1)) +
      bank(c, r, [[1640, 760], [1340, 780], [1180, 820], [1120, 900], [1240, 980], [1640, 1000]], c.lg([[0, '#a7cf7e'], [1, '#6aa058']], 0, 0, 0, 1)) + '</g>';
    s += SC.rock(c, r, 1150, 1010, 60, 40) + SC.rock(c, r, 520, 1100, 70, 50, '#a19a8c');
    // まるたの はし
    s += SC.shadow(c, 800, 1000, 380, 22, 0.3, '#1f4f6a');
    s += SC.log(c, 360, 990, 1230, 860, 70, { seed: 9 });
    // わたる どうぶつ
    s += tap(CH.shika(c, { x: 930, y: 925, s: 0.8, walk: 1 }));
    s += tap(CH.usagi(c, { x: 640, y: 960, s: 0.85, eyes: 'open', look: [3, 0], arms: { l: [-50, -70, -66, -80], r: [50, -70, 66, -80] } }));
    // まつ くま と さる
    s += tap(CH.bear(c, { x: 250, y: 1060, s: 0.9, eyes: 'open', face: 'smile', look: [3, -1], arms: { l: [-110, -170, -116, -120], r: [120, -230, 100, -300] }, back: '' }));
    s += tap(CH.saru(c, { x: 420, y: 1130, s: 0.9, eyes: 'happy', face: 'open', arms: { l: [-60, -110, -64, -70], r: [70, -150, 84, -196] } }));
    // むこうぎしの きんたろう
    s += tap(CH.kin(c, { x: 1380, y: 900, s: 0.95, legs: 'wide', eyes: 'happy', face: 'open', arms: { l: [-90, -200, -110, -250], r: [96, -170, 120, -200] } }));
    s += SC.grass(c, r, 0, 520, function (x, r) { return 1120 + r() * 100; }, 60, ['#3f7838', '#5f9a4e'], 44, 4, 0.7);
    return s;
  }

  // ===== p8 うさぎを たすける =====
  function p8(c, r) {
    var s = SC.sky(c, 'noon', 600);
    s += SC.cloud(c, r, 400, 160, 340) + SC.cloud(c, r, 1200, 120, 280);
    var far = SC.ridge(c, r, 420, 1, [[300, 120, 300], [1200, 140, 320]], '#9fb3cc', { base: '#dfe8ee' });
    s += far.d;
    s += SC.river(c, r, function (x) { return 470 + Math.sin(x / 300) * 6; }, function (x) { return 1240; }, { c0: '#5d9fc8', c1: '#7fbfdc', c2: '#4a8ab5' });
    // なみ
    var wv = [];
    for (var i = 0; i < 40; i++) { var x = r() * 1600, y = 560 + r() * 640, l = 60 + r() * 120; wv.push('M' + f(x) + ' ' + f(y) + 'q' + f(l / 4) + ' -14 ' + f(l / 2) + ' 0q' + f(l / 4) + ' 14 ' + f(l / 2) + ' 0'); }
    s += '<g class="' + c.p + 'flow">' + c.strokes(wv, '#e8f7fc', 5, 0.5) + '</g>';
    s += SC.sparkles(c, r, 16, 0, 520, 1600, 1150, '#ffffff', 12);
    // おおきく まるた（ななめ）
    s += SC.shadow(c, 800, 830, 700, 40, 0.3, '#1f4f6a');
    s += SC.log(c, -60, 820, 1660, 680, 150, { seed: 3 });
    // すべる うさぎ（まるたの ふちから ぶらさがる）
    s += '<g transform="rotate(-30 974 836)"><g class="' + c.p + 'dangle">' + tap(CH.usagi(c, { x: 974, y: 836, s: 1.3, face: 'o', eyes: 'open', look: [-3, -2], arms: { l: [-30, -120, -50, -150], r: [36, -80, 50, -60] }, legs: 'run' })) + '</g></g>';
    // きんたろう（まるたの うえ・てを のばす）
    s += SC.shadow(c, 620, 742, 110, 16, 0.4, '#3a2a1a');
    s += '<g transform="rotate(14 620 745)">' + tap(CH.kin(c, { x: 620, y: 745, s: 1.25, legs: 'wide', eyes: 'open', face: 'open', look: [4, 3], brow: -3, arms: { l: [-90, -150, -110, -110], r: [110, -120, 146, -74] }, frontR: 1 })) + '</g>';
    // しぶき
    var sp = '';
    for (var k = 0; k < 14; k++) { var a = -3 + r() * 2.4, d = 60 + r() * 90; sp += '<circle class="' + c.p + 'twinkle" style="animation-delay:' + f(-r() * 2) + 's" cx="' + f(990 + Math.cos(a) * d) + '" cy="' + f(900 + Math.sin(a) * d * 0.6) + '" r="' + f(5 + r() * 8) + '" fill="#f4fbff" opacity=".85"/>'; }
    s += '<path d="' + K.blob(990, 930, 120, 22, r, 0.15) + '" fill="#e8f7fc" opacity=".55"/>' + sp;
    return s;
  }

  // ===== p9 くまと すもう =====
  function p9(c, r) {
    var s = land(c, r, {
      sky: 'after', sun: [1300, 330, 60, '#ffd890'],
      clouds: [[400, 220, 360, { col: '#fff6e6', sh: '#e2c2b0' }], [1000, 160, 280, { col: '#fff6e6', sh: '#e2c2b0' }]],
      farY: 650, farCol: '#aaa9c4', haze: '#f2e2cc', midY: 740, midCol: '#8a9f84'
    });
    s += SC.rays(c, 1300, 330, 8, 1000, '#ffe9b0', 0.35, 1.9, 3.1);
    var m = meadow(c, r, 820, { cols: ['#c2cf7a', '#9cbc62', '#749c4e'] });
    s += m.d;
    s += dohyo(c, r, 800, 1010, 520, 130);
    s += tap(CH.usagi(c, { x: 230, y: 960, s: 0.8, eyes: 'open', face: 'open', anim: 'hop', look: [3, 0], arms: { l: [-40, -90, -54, -112], r: [40, -90, 54, -112] } }));
    s += tap(CH.saru(c, { x: 1220, y: 1010, s: 0.85, flip: true, eyes: 'open', face: 'open', anim: 'hop', look: [3, 0], arms: { l: [-70, -150, -80, -196], r: [70, -150, 80, -196] } }));
    s += tap(CH.shika(c, { x: 1400, y: 880, s: 0.75, flip: true }));
    s += SC.shadow(c, 800, 1080, 300, 30, 0.45);
    s += '<g transform="rotate(8 650 1080)">' + tap(CH.kin(c, { x: 640, y: 1080, s: 1.2, legs: 'wide', face: 'open', eyes: 'shut', brow: -3, arms: { l: [-20, -150, 100, -190], r: [100, -170, 150, -200] }, frontL: 1 })) + '</g>';
    s += '<g transform="rotate(-8 980 1080)">' + tap(CH.bear(c, { x: 980, y: 1080, s: 1.0, legs: 'wide', face: 'smile', eyes: 'shut', arms: { l: [-140, -230, -190, -250], r: [-40, -200, -150, -170] }, frontR: 1 })) + '</g>';
    s += puff(c, r, 560, 1100, 34, 5) + puff(c, r, 1080, 1100, 34, 5);
    s += c.strokes(['M770 640q20 -30 0 -60', 'M830 640q-20 -30 0 -60', 'M700 660q-30 -16 -50 -50', 'M900 660q30 -16 50 -50'], '#fff8e8', 6, 0.75);
    s += fgGrass(c, r, 1150, ['#5f7f38', '#7c9a48', '#9cb860']);
    return s;
  }

  // ===== p10 きんたろうの かち =====
  function p10(c, r) {
    var s = land(c, r, {
      sky: 'sunset', sun: [1200, 520, 64, '#ffc890'],
      clouds: [[360, 220, 360, { col: '#ffe8d8', sh: '#c9a0c0' }], [1050, 200, 300, { col: '#ffe8d8', sh: '#c9a0c0' }]],
      farY: 660, farCol: '#a69cbf', haze: '#f6d7bf', midY: 750, midCol: '#8f9478', midTreeCols: ['#7d7f68', '#8f8f72', '#a3a080', '#6d7060']
    });
    var m = meadow(c, r, 830, { cols: ['#c7c47a', '#a4b062', '#7c9050'] });
    s += m.d;
    s += dohyo(c, r, 800, 1010, 520, 130);
    s += SC.shadow(c, 1010, 1090, 200, 30, 0.45);
    s += '<g transform="rotate(-7 1010 1110)">' + tap(CH.bear(c, { x: 1010, y: 1120, s: 0.95, legs: 'sit', eyes: 'happy', face: 'open', tilt: -8, arms: { l: [-130, -200, -150, -150], r: [130, -230, 110, -310] } })) + '</g>' + puff(c, r, 1010, 1120, 50, 6);
    s += SC.shadow(c, 640, 1080, 100, 18, 0.45);
    s += tap(CH.kin(c, { x: 640, y: 1080, s: 1.25, legs: 'wide', eyes: 'happy', face: 'open', arms: { l: [-100, -200, -120, -268], r: [100, -200, 120, -268] }, anim: 'hop' }));
    s += tap(CH.usagi(c, { x: 260, y: 1060, s: 0.9, eyes: 'happy', face: 'open', anim: 'hop', delay: -0.5, arms: { l: [-40, -90, -54, -112], r: [40, -90, 54, -112] } }));
    s += tap(CH.saru(c, { x: 1370, y: 1080, s: 0.9, eyes: 'happy', face: 'open', anim: 'hop', delay: -0.9, arms: { l: [-70, -150, -80, -196], r: [70, -150, 80, -196] } }));
    s += tap(CH.shika(c, { x: 360, y: 900, s: 0.75, face: 'open', eyes: 'happy' }));
    // はなびら
    var pe = '';
    var cols = ['#ffd0dc', '#fff2b0', '#ffffff', '#ffc0a8'];
    for (var i = 0; i < 26; i++) { var x = 200 + r() * 1200, y = 300 + r() * 500; pe += '<g transform="translate(' + f(x) + ' ' + f(y) + ')"><path class="' + c.p + 'fall" style="animation-delay:' + f(-r() * 6) + 's" d="' + K.blob(0, 0, 9, 6, r, 0.2, 6) + '" fill="' + cols[i % 4] + '" opacity=".85"/></g>'; }
    s += pe;
    s += fgGrass(c, r, 1150, ['#6a7f3a', '#8c9a4a', '#a8b862']);
    return s;
  }

  // ===== p11 おさむらいさま =====
  function p11(c, r) {
    var s = land(c, r, {
      sky: 'sunset', sun: [1300, 560, 70, '#ffb880'],
      clouds: [[400, 200, 400, { col: '#ffdcc8', sh: '#b998c0' }], [1100, 280, 300, { col: '#ffdcc8', sh: '#b998c0' }]],
      farY: 650, farCol: '#9f94bc', haze: '#f6cdb4', midY: 740, midCol: '#857f7a', midTreeCols: ['#706a6e', '#7c7574', '#958a80', '#625e64'], fuji: [1000, 640, 300, 200, 0.55]
    });
    var m = meadow(c, r, 830, { cols: ['#c9b67a', '#a4a260', '#7a8650'] });
    s += m.d;
    // みち
    s += '<path d="M1600 860Q1300 870 1150 930Q1000 1000 1100 1080Q1180 1140 1000 1240L1300 1240Q1360 1120 1300 1060Q1240 990 1360 940Q1480 900 1600 900Z" fill="' + c.lg([[0, '#e6cfa0'], [1, '#c9a874']], 0, 0, 0, 1) + '" opacity=".9"/>';
    s += SC.tree(c, r, 1540, 930, 1.15, { cols: ['#4f6a48', '#6a8456', '#8c9e64', '#c4b478'] });
    // おさむらいさま
    s += SC.shadow(c, 1190, 990, 100, 20, 0.45);
    s += tap(CH.sam(c, { x: 1190, y: 990, s: 0.92, eyes: 'open', face: 'open', pose: 'open', flip: true }));
    // きんたろうと なかま（ひだり）
    s += tap(CH.bear(c, { x: 260, y: 1000, s: 0.9, eyes: 'open', look: [4, 0], arms: { l: [-110, -170, -116, -120], r: [110, -170, 116, -120] } }));
    s += tap(CH.shika(c, { x: 470, y: 960, s: 0.75, look: [3, 0] }));
    s += SC.shadow(c, 680, 1090, 100, 18, 0.45);
    s += tap(CH.kin(c, { x: 680, y: 1090, s: 1.15, legs: 'stand', eyes: 'open', face: 'smile', look: [4, 0], arms: { l: [-70, -120, -78, -82], r: [80, -150, 50, -180] }, frontR: 1 }));
    s += tap(CH.usagi(c, { x: 500, y: 1130, s: 0.85, eyes: 'open', look: [3, -1] }));
    s += tap(CH.saru(c, { x: 860, y: 1140, s: 0.85, eyes: 'open', look: [3, -1], face: 'o', arms: { l: [-60, -110, -64, -70], r: [60, -150, 30, -170] }, frontR: 1 }));
    s += fgGrass(c, r, 1160, ['#6a6a38', '#8a8248', '#a89a62']);
    return s;
  }

  // ===== p12 おかあさんと おわかれ =====
  function p12(c, r) {
    var s = SC.sky(c, 'dusk');
    s += SC.sun(c, 300, 680, 40, '#ffb078', 0.6);
    var st = '';
    for (var i = 0; i < 26; i++) { st += '<circle class="' + c.p + 'twinkle" style="animation-delay:' + f(-r() * 3) + 's" cx="' + f(r() * 1600) + '" cy="' + f(r() * 380) + '" r="' + f(1.5 + r() * 2.5) + '" fill="#fff8e0"/>'; }
    s += st;
    s += '<circle cx="1280" cy="200" r="46" fill="' + c.rg([[0, '#fffbe8'], [0.8, '#fff2c8'], [1, '#fff2c8', 0]], 0.5, 0.5, 0.5) + '"/>' + '<circle cx="1280" cy="200" r="160" fill="' + c.glow('#fff2c8', 0.35) + '"/>';
    var far = SC.ridge(c, r, 640, 1, [[200, 120, 260], [800, 70, 240], [1300, 150, 300]], '#6a6a9a', { base: '#d9a8a0' });
    s += '<g' + c.filt('edge', 3) + '>' + far.d + '</g>';
    var mid = SC.ridge(c, r, 740, 1, [[0, 140, 260], [600, 80, 300], [1200, 120, 260], [1600, 160, 240]], '#55607a', { base: '#9a8a90' });
    s += '<g' + c.filt('paint', 5, 0.035) + '>' + mid.d + SC.forest(c, r, mid.pts, 100, ['#4a5470', '#56607a', '#636a80'], 34, 120, { op: 0.7 }) + '</g>';
    var m = meadow(c, r, 840, { cols: ['#7d8a72', '#5f7462', '#465a50'], gcols: ['#3f5448', '#566a56', '#6e8064'] });
    s += m.d;
    s += SC.hut(c, r, 360, 930, 1.05, { lit: 1 });
    // ほたる
    for (var k = 0; k < 12; k++) s += '<circle class="' + c.p + 'firefly" style="animation-delay:' + f(-r() * 5) + 's" cx="' + f(100 + r() * 1400) + '" cy="' + f(780 + r() * 300) + '" r="5" fill="#fff6a0"/>';
    // あたたかい ひかり
    s += '<ellipse cx="880" cy="820" rx="420" ry="360" fill="' + c.glow('#ffd79a', 0.3) + '"/>';
    // おさむらいさま（すこし はなれて まつ）
    s += tap(CH.sam(c, { x: 1340, y: 990, s: 0.85, eyes: 'happy', face: 'smile' }));
    // だきしめる
    s += SC.shadow(c, 880, 1110, 180, 26, 0.5);
    var kin = CH.kin(c, { x: 0, y: 0, s: 1.0, legs: 'stand', eyes: 'happy', face: 'smile', nofilt: 1, anim: 'none', arms: { l: [-70, -120, -60, -86], r: [70, -120, 60, -86] } });
    s += tap(CH.mom(c, { x: 880, y: 1110, s: 1.2, pose: 'hug', tilt: 6, mid: kin, eyes: 'shut' }));
    s += '<g' + c.filt('blur', 2) + '>' + '<path d="M820 720q-14 -26 0 -40q14 14 0 40z" fill="#ff9aa8" opacity=".8" class="' + c.p + 'bob"/></g>';
    s += fgGrass(c, r, 1160, ['#34463c', '#465a4a', '#5a6e56']);
    return s;
  }

  // ===== p13 たびだち =====
  function p13(c, r) {
    var s = land(c, r, {
      sky: 'morning', sun: [1180, 330, 56, '#fff0b8'],
      clouds: [[400, 200, 360], [900, 140, 260], [1400, 220, 300]],
      fuji: [1180, 660, 360, 260, 0.7], farY: 660, midY: 760
    });
    s += SC.rays(c, 1180, 330, 9, 1100, '#fff3c8', 0.32, 1.6, 3.4);
    var m = meadow(c, r, 840, { cols: ['#addb7e', '#88c066', '#5f9c4e'] });
    s += m.d;
    // くねくね みち（とおくへ）
    s += '<path d="M600 1240Q640 1100 800 1040Q980 980 1000 930Q1010 890 1120 860L1150 862Q1060 900 1060 940Q1050 1000 880 1070Q740 1130 780 1240Z" fill="' + c.lg([[0, '#efdcae'], [1, '#d6b680']], 0, 0, 0, 1) + '" opacity=".9"/>';
    // とおくの きんたろう と おさむらい
    s += tap(CH.sam(c, { x: 1080, y: 905, s: 0.42, eyes: 'happy' }));
    s += tap(CH.kin(c, { x: 1010, y: 925, s: 0.5, legs: 'step', eyes: 'happy', face: 'open', arms: { l: [-90, -200, -110, -250], r: [70, -120, 78, -82] }, propBack: '' }));
    // てを ふる おかあさん と なかま（てまえ ひだり）
    s += SC.tree(c, r, 120, 1000, 1.2);
    s += SC.shadow(c, 380, 1110, 120, 22, 0.45);
    s += tap(CH.mom(c, { x: 380, y: 1110, s: 0.95, pose: 'wave', eyes: 'happy', face: 'smile' }));
    s += tap(CH.bear(c, { x: 640, y: 1150, s: 0.85, eyes: 'happy', face: 'open', arms: { l: [-110, -170, -116, -120], r: [120, -230, 140, -310] } }));
    s += tap(CH.saru(c, { x: 530, y: 1000, s: 0.58, eyes: 'happy', face: 'open', legs: 'sit', arms: { l: [-60, -110, -64, -70], r: [70, -150, 84, -200] } }));
    s += tap(CH.usagi(c, { x: 820, y: 1170, s: 0.85, eyes: 'happy', face: 'open', anim: 'hop', arms: { l: [-36, -70, -40, -50], r: [40, -90, 54, -114] } }));
    s += tap(CH.shika(c, { x: 1350, y: 1040, s: 0.8, flip: true, eyes: 'happy' }));
    s += scatterFlowers(c, r, 14, 1100, 1190);
    s += fgGrass(c, r, 1150);
    s += SC.butterfly(c, 860, 700, '#ffd76a', 1) + SC.butterfly(c, 560, 640, '#f9b0c4', 0.9, 2);
    // とり
    s += '<g class="' + c.p + 'fly"><path d="M700 300q14 -12 26 0q12 -12 26 0M780 260q10 -9 20 0q10 -9 20 0M640 250q10 -9 20 0q10 -9 20 0" fill="none" stroke="#6a6a80" stroke-width="4" stroke-linecap="round" opacity=".6"/></g>';
    return s;
  }

  var PAGES = [
    { text: 'きんたろう', label: 'くまに のった きんたろうと やまの ともだち', seed: 101, draw: p1 },
    { text: 'むかし むかし、あしがらやまの やまおくに、\nきんたろうという げんきな あかちゃんが\nおかあさんと くらしていました。', label: 'あさやけの やまの いえで、あかちゃんを だく おかあさん', seed: 102, draw: p2 },
    { text: 'きんたろうは とっても ちからもち。\nおおきな まさかりを かついで、\nやまを どんどこ かけまわります。', label: 'まさかりを かついで はしる きんたろう', seed: 103, draw: p3 },
    { text: 'やまの ともだちは、くまに うさぎ、\nさるに しか。\nみんな きんたろうが だいすきです。', label: 'はなの さく のはらで あつまる きんたろうと どうぶつたち', seed: 104, draw: p4 },
    { text: '「みんなで すもうを とろう！」\nはっけよい、のこった、のこった！\nうさぎも さるも、ころりん ころりん。', label: 'さると すもうを とる きんたろう', seed: 105, draw: p5 },
    { text: 'あるひ、かわへ いくと、はしが ながされて\nむこうへ わたれません。\n「まかせて！」 きんたろうは おおきな まるたを\nよいしょ、よいしょと はこびました。', label: 'おおきな まるたを もちあげて はこぶ きんたろう', seed: 106, draw: p6 },
    { text: 'どしん！ まるたの はしの できあがり。\nさあ、みんなで わたろう。\nそろり、そろり。', label: 'まるたの はしを わたる どうぶつたち', seed: 107, draw: p7 },
    { text: 'あっ！ うさぎさんが すべって、\nかわに おちそう！\nきんたろうは さっと てを のばして、\nたすけました。', label: 'まるたから すべった うさぎに てを のばす きんたろう', seed: 108, draw: p8 },
    { text: '「ありがとう、きんたろう！」\nこんどは くまさんと すもうです。\nはっけよい……どすこい、どすこい！', label: 'くまと すもうを とる きんたろう', seed: 109, draw: p9 },
    { text: 'ぐぐぐっと ふんばって、えいっ！\nきんたろうの かち！\nくまさんも 「つよいなあ」と にっこり。', label: 'よろこぶ きんたろうと しりもちを ついて わらう くま', seed: 110, draw: p10 },
    { text: 'そこへ、みやこの おさむらいさまが\nとおりかかりました。\n「なんと ちからもちで、やさしい こだろう」', label: 'ゆうやけの みちに あらわれた おさむらいさま', seed: 111, draw: p11 },
    { text: '「みやこで みんなを まもる、\nつよい さむらいに ならないか」\nおかあさんは にっこり わらって、\nきんたろうを ぎゅっと だきしめました。', label: 'ゆうぐれに きんたろうを だきしめる おかあさん', seed: 112, draw: p12 },
    { text: 'きんたろうは みんなに てを ふって、\nげんきに たびだちました。\nやがて りっぱな おさむらいに なりましたとさ。\nおしまい。', label: 'てを ふって みやこへ たびだつ きんたろう', seed: 113, draw: p13 }
  ];
  function render(i, prefix) {
    var P = PAGES[i];
    var c = new K.Ctx(prefix || ('kintaro-p' + (i + 1) + '-'), P.seed, typeof window !== 'undefined' && window.EHON_LITE === true);
    c.cover = !!prefix;
    c.anim(SC.css(c));
    var inner = P.draw(c, K.rng(P.seed));
    return c.wrap(inner, P.label, P.wrap);
  }
  return { PAGES: PAGES, render: render, land: land, ground: ground, tap: tap, p1: p1 };
})();

window.COVERS=window.COVERS||{};
window.COVERS['kintaro']=function(){return PG.render(0,'kintaro-cover-');};
})();

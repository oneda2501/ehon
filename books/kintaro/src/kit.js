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

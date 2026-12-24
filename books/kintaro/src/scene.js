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

// 絵の具エンジン（ビルド時に Chromium の中で動く。アプリは読まない）
//
//  1. flatten()  … もとの SVG を「うごく部品」ごとに分け、部品1つを1枚の絵として描き出す
//  2. paint()    … その絵を お手本にして、太い筆から細い筆へ 1本ずつ筆あとを重ねて塗りなおす
//  3. pack()     … 塗った部品を1枚のシートにまとめ、SVG には <image> だけを残す
//
// できあがる SVG は anim.js が使う class と transform をそのまま持つので、うごきは変わらない。
(function () {
  'use strict';

  // ---------------------------------------------------------------- 道具
  function rng(seed) {
    var a = seed >>> 0 || 1;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function canvas(w, h) {
    var c = document.createElement('canvas');
    c.width = w; c.height = h;
    return c;
  }
  function ctx2d(c) { return c.getContext('2d', { willReadFrequently: true }); }

  // 箱ぼかし3回 ≒ ガウスぼかし
  function blur(src, w, h, sigma) {
    var a = Float32Array.from(src), b = new Float32Array(src.length);
    var r = Math.max(1, Math.round((Math.sqrt(4 * sigma * sigma + 1) - 1) / 2));
    for (var k = 0; k < 3; k++) { boxH(a, b, w, h, r); boxV(b, a, w, h, r); }
    return a;
  }
  function boxH(s, d, w, h, r) {
    var n = 2 * r + 1;
    for (var y = 0; y < h; y++) {
      var o = y * w, sum = 0, x;
      for (x = -r; x <= r; x++) sum += s[o + Math.min(w - 1, Math.max(0, x))];
      for (x = 0; x < w; x++) {
        d[o + x] = sum / n;
        sum += s[o + Math.min(w - 1, x + r + 1)] - s[o + Math.max(0, x - r)];
      }
    }
  }
  function boxV(s, d, w, h, r) {
    var n = 2 * r + 1, sum = new Float32Array(w), x, y;
    for (y = -r; y <= r; y++) { var oy = Math.min(h - 1, Math.max(0, y)) * w; for (x = 0; x < w; x++) sum[x] += s[oy + x]; }
    for (y = 0; y < h; y++) {
      var o = y * w, add = Math.min(h - 1, y + r + 1) * w, sub = Math.max(0, y - r) * w;
      for (x = 0; x < w; x++) { d[o + x] = sum[x] / n; sum[x] += s[add + x] - s[sub + x]; }
    }
  }

  // なめらかなノイズ
  function noiseField(w, h, cell, seed) {
    var R = rng(seed), gw = Math.ceil(w / cell) + 3, gh = Math.ceil(h / cell) + 3, g = new Float32Array(gw * gh), i;
    for (i = 0; i < g.length; i++) g[i] = R() * 2 - 1;
    return function (x, y) {
      var fx = x / cell, fy = y / cell, ix = Math.floor(fx), iy = Math.floor(fy);
      fx -= ix; fy -= iy; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
      var o = iy * gw + ix;
      return (g[o] * (1 - fx) + g[o + 1] * fx) * (1 - fy) + (g[o + gw] * (1 - fx) + g[o + gw + 1] * fx) * fy;
    };
  }

  // ---------------------------------------------------------------- 塗る
  /* img: お手本の ImageData。o: {
   *   radii  : 筆の半径（太い順）        T      : 塗りなおす しきい値（小さいほど お手本に忠実）
   *   flow   : 形のない所の筆の向き(rad)  wander : その向きの ゆらぎ
   *   jit    : 筆ごとの色のゆれ           seed   : 乱数のたね
   *   edge   : 輪郭のざらつき(px)         } */
  function paint(img, o) {
    var w = img.width, h = img.height, N = w * h, d = img.data, R = rng(o.seed || 7), i, p;
    var alpha = new Float32Array(N), ch = [new Float32Array(N), new Float32Array(N), new Float32Array(N)], opaque = true;
    for (i = 0, p = 0; i < N; i++, p += 4) {
      var a = d[p + 3] / 255; alpha[i] = a;
      if (a < 0.99) opaque = false;
      ch[0][i] = d[p] * a; ch[1][i] = d[p + 1] * a; ch[2][i] = d[p + 2] * a;
    }
    // 透明な所にも ふちの色をのばしておく（ふちの筆あとに 背景の黒がまざらないように）
    if (!opaque) {
      var need = new Uint8Array(N), out = [ch[0].slice(), ch[1].slice(), ch[2].slice()];
      for (i = 0; i < N; i++) if (alpha[i] < 0.9) need[i] = 1; else for (p = 0; p < 3; p++) out[p][i] /= alpha[i];
      [2, 6, 18, 50].forEach(function (s, k, arr) {
        var ba = blur(alpha, w, h, s), bc = ch.map(function (c) { return blur(c, w, h, s); });
        for (i = 0; i < N; i++) if (need[i] && (ba[i] > 0.05 || k === arr.length - 1)) {
          var q = Math.max(ba[i], 1e-4);
          for (var c = 0; c < 3; c++) out[c][i] = bc[c][i] / q;
          need[i] = 0;
        }
      });
      ch = out;
    }
    // 筆の向き：明暗の流れにそう。形のない所は flow の向き
    var L = new Float32Array(N);
    for (i = 0; i < N; i++) L[i] = (ch[0][i] * 0.3 + ch[1][i] * 0.59 + ch[2][i] * 0.11) / 255;
    var bs = o.bs || 1, Lb = blur(L, w, h, 1.6 * bs), Jx = new Float32Array(N), Jy = new Float32Array(N), Jm = new Float32Array(N), x, y;
    for (y = 1; y < h - 1; y++) for (x = 1; x < w - 1; x++) {
      i = y * w + x;
      var gx = Lb[i + 1] - Lb[i - 1], gy = Lb[i + w] - Lb[i - w];
      Jx[i] = gx * gx; Jy[i] = gy * gy; Jm[i] = gx * gy;
    }
    Jx = blur(Jx, w, h, 5 * bs); Jy = blur(Jy, w, h, 5 * bs); Jm = blur(Jm, w, h, 5 * bs);
    var nf = noiseField(w, h, 190 * bs, (o.seed || 7) + 5), eps = 1.2e-6;
    var dirX = new Float32Array(N), dirY = new Float32Array(N);
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
      i = y * w + x;
      var fa = (o.flow || 0) + nf(x, y) * (o.wander === undefined ? 0.5 : o.wander), nx = -Math.sin(fa), ny = Math.cos(fa);
      var a11 = Jx[i] + eps * nx * nx, a22 = Jy[i] + eps * ny * ny, a12 = Jm[i] + eps * nx * ny;
      var th = 0.5 * Math.atan2(2 * a12, a11 - a22) + Math.PI / 2;
      dirX[i] = Math.cos(th); dirY[i] = Math.sin(th);
    }

    var cv = canvas(w, h), g = ctx2d(cv);
    // 下ぬり
    var base = g.createImageData(w, h), bl = ch.map(function (c) { return blur(c, w, h, 9 * bs); });
    for (i = 0, p = 0; i < N; i++, p += 4) { base.data[p] = bl[0][i]; base.data[p + 1] = bl[1][i]; base.data[p + 2] = bl[2][i]; base.data[p + 3] = 255; }
    g.putImageData(base, 0, 0);
    g.lineCap = 'round'; g.lineJoin = 'round';

    var jit = o.jit === undefined ? 1 : o.jit;
    o.radii.forEach(function (rad, pass) {
      var last = pass === o.radii.length - 1;
      var ref = ch.map(function (c) { return rad < 1.6 ? c : blur(c, w, h, Math.max(0.6, rad * 0.42)); });
      var cur = pass ? g.getImageData(0, 0, w, h).data : null;
      var step = Math.max(1.6, rad * (pass ? 1.05 : 0.8)), T = (o.T || 11) * (last ? 1 : 0.9), cells = [];
      for (y = 0; y < h + step; y += step) for (x = 0; x < w + step; x += step) {
        var bx = Math.min(w - 1, Math.max(0, Math.round(x))), by = Math.min(h - 1, Math.max(0, Math.round(y)));
        if (cur) { // いちばん お手本と ちがう場所を さがす
          var best = -1, sum = 0, cnt = 0, hs = Math.max(1, Math.round(step / 2)), st = Math.max(1, Math.floor(hs / 3));
          for (var yy = by - hs; yy <= by + hs; yy += st) for (var xx = bx - hs; xx <= bx + hs; xx += st) {
            if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
            var j = yy * w + xx;
            if (alpha[j] < 0.02) continue;
            var q4 = j * 4, e = Math.abs(cur[q4] - ref[0][j]) + Math.abs(cur[q4 + 1] - ref[1][j]) + Math.abs(cur[q4 + 2] - ref[2][j]);
            sum += e; cnt++;
            if (e > best) { best = e; bx = xx; by = yy; }
          }
          if (!cnt || (sum / cnt < T && best < T * 4)) continue;
        } else if (!opaque && alpha[by * w + bx] < 0.02) {
          // ふちの近くだけは 塗っておく
          var near = false;
          for (var t = 0; t < 8 && !near; t++) { var ax = Math.round(bx + Math.cos(t * 0.785) * rad), ay = Math.round(by + Math.sin(t * 0.785) * rad); if (ax >= 0 && ay >= 0 && ax < w && ay < h && alpha[ay * w + ax] > 0.02) near = true; }
          if (!near) continue;
        }
        cells.push([bx + (R() - 0.5) * step * (last ? 0.2 : 0.6), by + (R() - 0.5) * step * (last ? 0.2 : 0.6), R()]);
      }
      cells.sort(function (m, n2) { return m[2] - n2[2]; });
      var maxSeg = last ? 5 : 8, minSeg = 2, seg = Math.max(1.4, rad * 0.9);
      cells.forEach(function (c) {
        var X = c[0], Y = c[1], k = idx(X, Y), col = [ref[0][k], ref[1][k], ref[2][k]], pts = [[X, Y]], ldx = 0, ldy = 0, sgn = R() < 0.5 ? 1 : -1;
        for (var s2 = 0; s2 < maxSeg; s2++) {
          k = idx(X, Y);
          if (s2 >= minSeg) {
            var dr = Math.abs(ref[0][k] - col[0]) + Math.abs(ref[1][k] - col[1]) + Math.abs(ref[2][k] - col[2]);
            if (dr > (last ? 26 : 34)) break;
          }
          var dx = dirX[k] * sgn, dy = dirY[k] * sgn;
          if (dx * ldx + dy * ldy < 0) { dx = -dx; dy = -dy; }
          if (s2) { dx = dx * 0.6 + ldx * 0.4; dy = dy * 0.6 + ldy * 0.4; var q2 = Math.hypot(dx, dy) || 1; dx /= q2; dy /= q2; }
          X += dx * seg; Y += dy * seg; ldx = dx; ldy = dy;
          pts.push([X, Y]);
        }
        stroke(pts, rad, col, last);
      });
    });
    function idx(X, Y) { return Math.min(h - 1, Math.max(0, Math.round(Y))) * w + Math.min(w - 1, Math.max(0, Math.round(X))); }
    // 1本の筆あと = 毛の束。毛ごとに 色の濃さと かすれが ちがう
    function stroke(pts, rad, col, fine) {
      var v = (R() - 0.5) * 15 * jit, warm = (R() - 0.5) * 11 * jit;
      if (fine) { v *= 0.45; warm *= 0.4; }
      var nb = Math.max(2, Math.min(18, Math.round(rad * 1.15))), n = pts.length, m, q;
      var nor = pts.map(function (_, ii) { var A = pts[Math.max(0, ii - 1)], B = pts[Math.min(n - 1, ii + 1)], X = B[0] - A[0], Y = B[1] - A[1], l = Math.hypot(X, Y) || 1; return [-Y / l, X / l]; });
      for (m = 0; m < nb; m++) {
        var u = nb === 1 ? 0 : (m / (nb - 1)) * 2 - 1, off = u * rad * 0.86 + (R() - 0.5) * rad * 0.18, bv = v + (R() - 0.5) * 17 * jit * (fine ? 0.4 : 1);
        g.strokeStyle = 'rgba(' + ((col[0] + bv + warm) | 0) + ',' + ((col[1] + bv) | 0) + ',' + ((col[2] + bv - warm) | 0) + ',' + ((fine ? 0.62 : 0.5) + R() * 0.36).toFixed(2) + ')';
        g.lineWidth = Math.max(0.9, (rad * 2 / nb) * (0.9 + R() * 0.7));
        var from = R() * 0.5 * Math.abs(u), to = n - 1 - R() * 0.7 * Math.abs(u);
        g.beginPath();
        for (q = 0; q < n; q++) {
          var tt = q === 0 ? from : q === n - 1 ? to : q, i0 = Math.min(n - 2, Math.floor(tt)), f = tt - i0;
          var px = pts[i0][0] * (1 - f) + pts[i0 + 1][0] * f + nor[q][0] * off, py = pts[i0][1] * (1 - f) + pts[i0 + 1][1] * f + nor[q][1] * off;
          if (q) g.lineTo(px, py); else g.moveTo(px, py);
        }
        g.stroke();
      }
    }

    // 絵の具の もりあがり：筆あとの明暗の細かい差に 左上から光を当てる
    var res = g.getImageData(0, 0, w, h), D = res.data, LL = new Float32Array(N);
    for (i = 0, p = 0; i < N; i++, p += 4) LL[i] = D[p] * 0.3 + D[p + 1] * 0.59 + D[p + 2] * 0.11;
    var lo = blur(LL, w, h, 2.2), hi = new Float32Array(N), rel = o.relief === undefined ? 0.5 : o.relief;
    for (i = 0; i < N; i++) hi[i] = Math.max(-16, Math.min(16, LL[i] - lo[i]));
    var al = opaque ? null : roughAlpha(alpha, w, h, o);
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
      i = y * w + x; p = i * 4;
      if (x && y) { var em = (hi[i] - hi[i - 1 - w]) * rel; D[p] += em; D[p + 1] += em; D[p + 2] += em; }
      D[p + 3] = al ? al[i] * 255 : 255;
    }
    g.putImageData(res, 0, 0);
    return cv;
  }
  // 輪郭を ほんの少し ゆらして、切り絵のような きれいすぎる線を なくす
  function roughAlpha(a, w, h, o) {
    var e = o.edge === undefined ? 1.3 : o.edge, n1 = noiseField(w, h, 9, 31), n2 = noiseField(w, h, 9, 77), n3 = noiseField(w, h, 3.2, 12), out = new Float32Array(a.length), s = blur(a, w, h, 0.7);
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
      var X = Math.min(w - 1, Math.max(0, Math.round(x + n1(x, y) * e * 1.4))), Y = Math.min(h - 1, Math.max(0, Math.round(y + n2(x, y) * e * 1.4)));
      var v = s[Y * w + X];
      if (v > 0.02 && v < 0.98 && a[Y * w + X] !== undefined) {
        // くっきりした ふち だけ ざらつかせる（足もとの かげのような ぼけた所は なめらかなまま）
        var row = Y * w, gr = Math.abs(s[row + Math.min(w - 1, X + 2)] - s[row + Math.max(0, X - 2)]) + Math.abs(s[Math.min(h - 1, Y + 2) * w + X] - s[Math.max(0, Y - 2) * w + X]);
        v = Math.min(1, Math.max(0, v + n3(x, y) * 0.88 * v * (1 - v) * Math.min(1, gr * 1.6)));
      }
      out[y * w + x] = v;
    }
    return out;
  }

  // ---------------------------------------------------------------- 部品ごとに 描き出す
  var MOVES = /(^|\s)(e|in|tap|spk|pet|wv|p-[\w-]+|x-[\w-]+)(\s|$)/;
  function isGroup(el) { return el.tagName === 'g' && MOVES.test(el.getAttribute('class') || ''); }
  function hasGroup(el) { return isGroup(el) || !!Array.prototype.some.call(el.children, hasGroup); }

  async function raster(xml) {
    var url = URL.createObjectURL(new Blob([xml], { type: 'image/svg+xml' })), im = new Image();
    im.src = url;
    await im.decode();
    URL.revokeObjectURL(url);
    return im;
  }

  /* svg: ページの <svg> 要素（文書に入れておく）。返り値: {svg: 文字列, bg: canvas, sheet: canvas, n} */
  async function bake(svgText, o) {
    o = o || {};
    var host = document.createElement('div');
    host.style.cssText = 'width:1600px;height:1200px;position:absolute;left:0;top:0;opacity:0.01';
    host.innerHTML = svgText;
    document.body.appendChild(host);
    var svg = host.querySelector('svg');
    svg.setAttribute('width', 1600); svg.setAttribute('height', 1200);
    var defs = Array.prototype.map.call(svg.querySelectorAll(':scope > defs'), function (d) { return d.outerHTML; }).join('');
    var sprites = [], cache = {}, bg = null, seed = 11;
    var rootInv = svg.getScreenCTM().inverse();

    async function chunk(els, parent) {
      var m = rootInv.multiply(parent.getScreenCTM()), k = Math.hypot(m.a, m.b);
      var inner = els.map(function (e) { return e.outerHTML; }).join(''), first = parent === svg && !bg;
      var holder = els.map(function (e) { return e.closest('[data-paint]'); }).filter(Boolean)[0];
      var how = (holder || els[0]).getAttribute && holder ? holder.getAttribute('data-paint') : '';
      if (/^\s*$/.test(inner)) return '';
      // うごいた時に見える所までふくめた、この部品の座標での広さ
      var x0, y0, x1, y1;
      if (first) { x0 = 0; y0 = 0; x1 = 1600; y1 = 1200; } else {
        var im0 = m.inverse(), P = [[-260, -260], [1860, -260], [-260, 1460], [1860, 1460]].map(function (q) { return [im0.a * q[0] + im0.c * q[1] + im0.e, im0.b * q[0] + im0.d * q[1] + im0.f]; });
        x0 = Math.min.apply(0, P.map(function (q) { return q[0]; })); x1 = Math.max.apply(0, P.map(function (q) { return q[0]; }));
        y0 = Math.min.apply(0, P.map(function (q) { return q[1]; })); y1 = Math.max.apply(0, P.map(function (q) { return q[1]; }));
        var lim = 1150 / k; x0 = Math.max(x0, parent === svg ? x0 : -lim); x1 = Math.min(x1, parent === svg ? x1 : lim * 1.6); y0 = Math.max(y0, parent === svg ? y0 : -lim * 1.2); y1 = Math.min(y1, parent === svg ? y1 : lim * 1.2);
      }
      var key = k.toFixed(3) + how + inner.replace(/(c|id="c|#c)\d+/g, '$1');
      if (cache[key]) return cache[key];
      var W = Math.ceil((x1 - x0) * k), H = Math.ceil((y1 - y0) * k);
      var im = await raster('<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="' + W + '" height="' + H + '" viewBox="' + x0 + ' ' + y0 + ' ' + (W / k) + ' ' + (H / k) + '" stroke-linecap="round" stroke-linejoin="round">' + defs + inner + '</svg>');
      var c = canvas(W, H), g = ctx2d(c); g.drawImage(im, 0, 0, W, H);
      var id = g.getImageData(0, 0, W, H);
      if (first) {
        bg = o.raw ? c : paint(id, { radii: [26, 13, 6.5, 3.4, 1.9], T: 24, flow: 0, wander: 0.7, jit: 0.95, seed: seed++ });
        return '<image href="@BG@" width="1600" height="1200"/>';
      }
      // すきまを切りつめる
      var D = id.data, minx = W, miny = H, maxx = -1, maxy = -1;
      for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) if (D[(y * W + x) * 4 + 3] > 3) { if (x < minx) minx = x; if (x > maxx) maxx = x; if (y < miny) miny = y; if (y > maxy) maxy = y; }
      if (maxx < 0) return '';
      var pad = 4; minx = Math.max(0, minx - pad); miny = Math.max(0, miny - pad); maxx = Math.min(W - 1, maxx + pad); maxy = Math.min(H - 1, maxy + pad);
      var w = maxx - minx + 1, h = maxy - miny + 1, crop = g.getImageData(minx, miny, w, h), sp;
      if (o.raw || how === 'raw') { // 光など ぼけた物は 塗らずに そのまま。大きい物は 小さく持つ
        var q = w * h > 90000 ? 0.35 : 1, full = canvas(w, h);
        ctx2d(full).putImageData(crop, 0, 0);
        sp = canvas(Math.ceil(w * q), Math.ceil(h * q));
        var qg = ctx2d(sp); qg.imageSmoothingQuality = 'high'; qg.drawImage(full, 0, 0, sp.width, sp.height);
      }
      else {
        // 小さい部品ほど 細い筆で。2倍の大きさで塗って ちぢめ、筆あとを きめ細かくする
        var up = 2, big = canvas(w * up, h * up), bgx = ctx2d(big), tmp = canvas(w, h);
        ctx2d(tmp).putImageData(crop, 0, 0);
        var im2 = await raster('<svg xmlns="http://www.w3.org/2000/svg" width="' + w * up + '" height="' + h * up + '" viewBox="' + (x0 + minx / k) + ' ' + (y0 + miny / k) + ' ' + (w / k) + ' ' + (h / k) + '" stroke-linecap="round" stroke-linejoin="round">' + defs + inner + '</svg>');
        bgx.drawImage(im2, 0, 0, w * up, h * up);
        var z = Math.max(0.5, Math.min(1.25, k)), wash = how === 'wash';
        var pt = paint(bgx.getImageData(0, 0, w * up, h * up), wash ?
          { radii: [22, 10, 5].map(function (r) { return r * up * z; }), T: 20, flow: 0.1, wander: 0.9, seed: seed++, edge: 2 * up, bs: up, jit: 0.7 } :
          { radii: [11 * z, 5.5 * z, 2.8 * z, 1.5, 0.85].map(function (r) { return r * up; }), T: 17, flow: 1.2, wander: 0.9, seed: seed++, edge: 1.1 * up, bs: up * z, jit: 0.8, relief: 0.7 });
        sp = canvas(w, h); var sg = ctx2d(sp); sg.imageSmoothingQuality = 'high'; sg.drawImage(pt, 0, 0, w, h);
      }
      sprites.push({ c: sp, w: sp.width, h: sp.height });
      return (cache[key] = '<svg x="' + r2(x0 + minx / k) + '" y="' + r2(y0 + miny / k) + '" width="' + r2(w / k) + '" height="' + r2(h / k) + '" viewBox="@S' + (sprites.length - 1) + '@"><use href="#@SHEET@"/></svg>');
    }
    function r2(v) { return Math.round(v * 100) / 100; }
    function open(el) {
      var s = '<g';
      ['class', 'transform', 'style', 'opacity'].forEach(function (a) { if (el.hasAttribute(a)) s += ' ' + a + '="' + el.getAttribute(a) + '"'; });
      // 切りぬきの中に うごく部品がある時は、切りぬきも そのまま持っていく（id は ページごとに変える）
      var cp = /url\(["']?#([^"')]+)/.exec(el.getAttribute('clip-path') || ''), def = cp && svg.querySelector('clipPath[id="' + cp[1] + '"]');
      if (def) return def.outerHTML.replace('id="' + cp[1] + '"', 'id="@SHEET@' + cp[1] + '"') + s + ' clip-path="url(#@SHEET@' + cp[1] + ')">';
      return s + '>';
    }
    async function walk(parent) {
      var out = '', run = [], kids = Array.prototype.slice.call(parent.children);
      async function flush() { if (run.length) { out += await chunk(run, parent); run = []; } }
      for (var i = 0; i < kids.length; i++) {
        var el = kids[i];
        if (/^(defs|style)$/i.test(el.tagName)) continue;
        if (el.hasAttribute('data-keep')) { await flush(); out += el.outerHTML; continue; }
        if (hasGroup(el)) { await flush(); out += open(el) + await walk(el) + '</g>'; } else run.push(el);
      }
      await flush();
      return out;
    }
    var body = await walk(svg);
    host.remove();

    // ---- シートに ならべる（高い順に 棚づめ）
    var SW = 2048, order = sprites.map(function (_, i) { return i; }).sort(function (a, b) { return sprites[b].h - sprites[a].h; }), sx = 0, sy = 0, rowH = 0;
    order.forEach(function (i) {
      var s = sprites[i];
      if (sx + s.w > SW) { sx = 0; sy += rowH + 2; rowH = 0; }
      s.x = sx; s.y = sy; sx += s.w + 2; rowH = Math.max(rowH, s.h);
    });
    var sheet = canvas(SW, Math.max(1, sy + rowH)), sgx = sheet.getContext('2d');
    sprites.forEach(function (s) { sgx.drawImage(s.c, s.x, s.y); });
    body = body.replace(/@S(\d+)@/g, function (_, i) { var s = sprites[+i]; return s.x + ' ' + s.y + ' ' + s.w + ' ' + s.h; });
    return { body: body, bg: bg, sheet: sheet, n: sprites.length, label: svg.getAttribute('aria-label') || '' };
  }

  window.EhonPaint = { bake: bake, paint: paint };
})();

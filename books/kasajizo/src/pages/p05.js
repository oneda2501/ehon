/* p5 にぎやかな まち。かさを うるけれど だれも かわない */
PG[4] = {
  text: 'まちは おしょうがつの かいもので にぎやか。\n「かさは いらんかね、かさは いらんかね」\nけれども、だれも かって くれません。',
  draw: function (pfx) {
    var c = K.ctx(pfx, 5), R = K.rng(505), g = E.base(c);
    g += E.sky(c, 'sky', [[0, '#aab8d6'], [0.4, '#d6dbe9'], [0.6, '#eee9e4']], [[500, 180, 560, 120, '#9fb0d2', 0.3], [1200, 120, 500, 100, '#c0c8e0', 0.3]]);
    // まちなみ（みちの りょうがわ）
    function shop(x, y, w, h, s, wall, noren, seed) {
      var rr = K.rng(seed), q = '', L = x - w / 2, T = y - h;
      // かべ と こうし
      q += K.P('M' + L + ' ' + y + 'V' + T + 'H' + (L + w) + 'V' + y + 'Z', wall);
      q += K.P('M' + L + ' ' + (T + 30 * s) + 'H' + (L + w) + 'V' + (T + 44 * s) + 'H' + L + 'Z', '#3e2e26', ' opacity="0.8"');
      var lat = '';
      for (var i = 0; i < w / (16 * s); i++) lat += 'M' + r1(L + 8 * s + i * 16 * s) + ' ' + r1(T + 50 * s) + 'V' + y;
      q += K.P('M' + L + ' ' + y + 'V' + (T + 46 * s) + 'H' + (L + w * 0.3) + 'V' + y + 'Z', '#5a4030') + K.P('M' + (L + w * 0.7) + ' ' + y + 'V' + (T + 46 * s) + 'H' + (L + w) + 'V' + y + 'Z', '#5a4030');
      q += K.S(lat, '#2e221c', 4 * s, ' opacity="0.55"');
      // のれん
      var nx = L + w * 0.3, nw = w * 0.4, ny = T + 46 * s;
      q += K.P('M' + nx + ' ' + y + 'V' + ny + 'H' + (nx + nw) + 'V' + y + 'Z', '#2a1e1a');
      q += K.P('M' + nx + ' ' + ny + 'h' + nw + 'v' + (86 * s) + 'h' + (-nw) + 'Z', noren);
      q += K.S('M' + r1(nx + nw / 3) + ' ' + r1(ny + 30 * s) + 'v' + r1(56 * s) + 'M' + r1(nx + nw * 2 / 3) + ' ' + r1(ny + 30 * s) + 'v' + r1(56 * s), '#2a1e1a', 4 * s, ' opacity="0.7"');
      q += K.Cc(x, ny + 36 * s, 14 * s, '#f4ede0', ' opacity="0.85"');
      // かわらの やね と ゆき
      var rL = L - 40 * s, rR = L + w + 40 * s, rT = T - 80 * s;
      q += K.P('M' + rL + ' ' + (T + 6 * s) + 'L' + (L + 30 * s) + ' ' + rT + 'H' + (L + w - 30 * s) + 'L' + rR + ' ' + (T + 6 * s) + 'Z', '#4a4c5e');
      var tl = '';
      for (i = 1; i < 5; i++) { var yy = rT + (T + 6 * s - rT) * i / 5; tl += 'M' + r1(rL + (L + 30 * s - rL) * (1 - i / 5)) + ' ' + r1(yy) + 'H' + r1(rR - (rR - (L + w - 30 * s)) * (1 - i / 5)); }
      q += K.S(tl, '#2e3040', 3 * s, ' opacity="0.6"');
      q += K.P(K.smooth([[rL - 4 * s, T - 10 * s], [L + 26 * s, rT - 16 * s], [x, rT - 26 * s], [L + w - 26 * s, rT - 16 * s], [rR + 4 * s, T - 10 * s], [rR - 40 * s, T - 26 * s], [x + w * 0.2, T - 40 * s], [x - w * 0.2, T - 30 * s], [rL + 40 * s, T - 24 * s]], true), '#f3f4fa');
      // ちょうちん
      q += K.E(L + w * 0.16, T + 96 * s, 16 * s, 22 * s, '#e8d8b8') + K.P('M' + r1(L + w * 0.16 - 12 * s) + ' ' + r1(T + 90 * s) + 'h' + r1(24 * s) + 'v' + r1(10 * s) + 'h' + r1(-24 * s) + 'Z', '#c8483c', ' opacity="0.9"');
      // かどまつ
      [L + 18 * s, L + w - 18 * s].forEach(function (kx) {
        q += K.P('M' + (kx - 18 * s) + ' ' + y + 'L' + (kx - 16 * s) + ' ' + (y - 44 * s) + 'L' + (kx + 16 * s) + ' ' + (y - 44 * s) + 'L' + (kx + 18 * s) + ' ' + y + 'Z', '#c9a45e');
        q += K.P('M' + (kx - 12 * s) + ' ' + (y - 44 * s) + 'L' + (kx - 12 * s) + ' ' + (y - 120 * s) + 'L' + (kx - 3 * s) + ' ' + (y - 110 * s) + 'L' + (kx - 3 * s) + ' ' + (y - 44 * s) + 'ZM' + (kx + 3 * s) + ' ' + (y - 44 * s) + 'L' + (kx + 3 * s) + ' ' + (y - 140 * s) + 'L' + (kx + 12 * s) + ' ' + (y - 130 * s) + 'L' + (kx + 12 * s) + ' ' + (y - 44 * s) + 'Z', '#6f9a5a');
        q += K.P(K.blob(kx, y - 64 * s, 28 * s, 18 * s, rr, 0.3, 9), '#3f6a48', ' opacity="0.9"');
      });
      return q;
    }
    var far = '';
    [[120, 830, 430, 380, 1.3, '#d8cbb4', '#3f5a7a'], [540, 810, 400, 340, 1.18, '#cbbca4', '#a8443a'], [1080, 810, 400, 340, 1.18, '#d2c6b0', '#4a6a4a'], [1500, 830, 430, 380, 1.3, '#c8b9a2', '#5a4a7a']]
      .forEach(function (b, i) { far += shop(b[0], b[1], b[2], b[3], b[4], b[5], b[6], 500 + i); });
    g += '<g' + c.f('far') + ' opacity="0.85">' + E.mountains(c, 560, [[800, 200, 420]], '#b8bfd8', '#eef0f7', 5, 'b1') + '</g>';
    g += '<g' + c.f('wc') + '>' + far + '</g>';
    var road = E.ridge(c, 830, 6, 51, c.lg('road', [0, 760, 0, 1200], [[0, '#e6e6f0'], [1, '#c8cbe0']], 1), { freq: 2 });
    g += '<g' + c.f('wash') + '>' + road.s + K.S('M-60 900C400 880 1200 880 1660 900', '#b5b9d6', 20, ' opacity="0.35"') + '</g>';
    // いきかう ひと（かさを さして とおりすぎる）
    if (!c.made.wkcss) {
      c.made.wkcss = 1;
      c.add(c.sel('pass') + '{animation:' + c.id('kpass') + ' 16s linear infinite}@keyframes ' + c.id('kpass') + '{from{transform:translateX(-260px)}to{transform:translateX(2000px)}}' +
        c.sel('pass2') + '{animation:' + c.id('kpass2') + ' 21s linear -9s infinite}@keyframes ' + c.id('kpass2') + '{from{transform:translateX(260px)}to{transform:translateX(-2000px)}}');
    }
    g += PR.walker(c, { x: 1250, y: 860, s: 0.72, col: '#6d7f99', ucol: '#d0614e', seed: 2, snow: 1, bundle: '#e8d6a8', flip: true });
    g += '<g class="kzpass2">' + PR.walker(c, { x: 1500, y: 900, s: 0.8, col: '#8a5a6a', ucol: '#4d6a9a', seed: 3, snow: 1 }) + '</g>';
    g += '<g class="kzpass">' + PR.walker(c, { x: -100, y: 1080, s: 1.05, col: '#5e7a5e', ucol: '#e0a04a', seed: 4, snow: 1, bundle: '#c9506a' }) + '</g>';
    g += PR.walker(c, { x: 300, y: 940, s: 0.88, col: '#7a6a8a', ucol: '#c94a4a', seed: 5, snow: 1, bundle: '#6a9a7a' });
    // おじいさん（まんなか）
    g += CH.shadow(c, 820, 1040, 150, 24);
    g += CH.kasa(c, 650, 1040, 170, 0, { seed: 11, simple: 1 }) + CH.kasa(c, 650, 1012, 166, 0, { seed: 12, simple: 1 }) + CH.kasa(c, 650, 984, 162, 0, { seed: 13, simple: 1 }) + CH.kasa(c, 650, 956, 158, 0, { seed: 14 });
    g += CH.jiisan(c, { x: 830, y: 1040, s: 1.06, tenugui: true, face: 'sad', hold: 'kasa', hl: [-66, -116], hr: [96, -262], cls: 'tap' });
    g += K.snow(c, { n: 26, seed: 55, rmin: 2.5, rmax: 8, dur: [11, 18], op: 0.8 });
    return c.svg('にぎやかな まちで かさを うる おじいさん', g);
  }
};

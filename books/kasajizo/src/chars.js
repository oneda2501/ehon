/* かさじぞう — とうじょう じんぶつ（おじいさん・おばあさん・おじぞうさま・かさ・てぬぐい）
   ・おじいさん: あい色の つぎはぎの きもの、黄土色の おび、しろい まゆと ひげ、まるい あたま。そとでは わらの みの・あかい てぬぐい。
   ・おばあさん: れんが色の きもの、こげ茶の おび、しろい かみの おだんご。
   ・おじぞうさま: はい色の いし、あかい よだれかけ、とじた やさしい め。 */
var CH = {};
CH.col = {
  skin: '#f3cfae', skinD: '#dca27f', cheek: '#ef8f86', ink: '#3b2a26',
  hair: '#f4f1ea', hairD: '#c9c4bd',
  ji: '#3f5b8a', jiL: '#6582b0', jiD: '#283a5e', patch1: '#7d93b8', patch2: '#8f7556',
  obiJ: '#c39a4c', ba: '#b25a43', baL: '#d47f5f', baD: '#7d3a2c', obiB: '#5a4334',
  stone: '#a9a8a3', stoneL: '#cfcdc6', stoneD: '#77757a', bib: '#c9473c', bibD: '#962f2b',
  straw: '#d8b064', strawL: '#efd394', strawD: '#9a7036', tenu: '#c4473f'
};
// 共通の グラデーション
CH.grads = function (c) {
  var C = CH.col;
  c.lg('ji', [0.15, 0, 0.85, 1], [[0, C.jiL], [0.45, C.ji], [1, C.jiD]]);
  c.lg('ba', [0.15, 0, 0.85, 1], [[0, C.baL], [0.5, C.ba], [1, C.baD]]);
  c.lg('obiJ', [0, 0, 0, 1], [[0, '#dcb469'], [1, '#a77d36']]);
  c.lg('obiB', [0, 0, 0, 1], [[0, '#76594a'], [1, '#463328']]);
  c.rg('skin', [0.4, 0.36, 0.7], [[0, '#fbe3cb'], [0.6, C.skin], [1, C.skinD]]);
  c.rg('hand', [0.4, 0.35, 0.7], [[0, '#f8dcc2'], [1, '#d9a07c']]);
  c.rg('hair', [0.35, 0.3, 0.8], [[0, '#ffffff'], [0.6, C.hair], [1, C.hairD]]);
  c.rg('cheek', [0.5, 0.5, 0.5], [[0, C.cheek, 0.75], [1, C.cheek, 0]]);
  c.lg('vol', [0, 0, 1, 0], [[0, '#fff6e8', 0.22], [0.38, '#fff6e8', 0], [0.62, '#1c2240', 0], [1, '#1c2240', 0.42]]);
  c.lg('volL', [0, 0, 1, 0], [[0, '#1c2240', 0.4], [0.4, '#1c2240', 0], [0.66, '#fff6e8', 0], [1, '#fff6e8', 0.25]]);
  c.lg('volB', [0, 0, 0, 1], [[0, '#1c2240', 0], [0.7, '#1c2240', 0], [1, '#1c2240', 0.3]]);
  c.rg('stone', [0.38, 0.3, 0.8], [[0, C.stoneL], [0.55, C.stone], [1, C.stoneD]]);
  c.lg('stoneB', [0.1, 0, 0.9, 1], [[0, '#c2c0b9'], [0.5, C.stone], [1, '#6f6d74']]);
  c.lg('bib', [0, 0, 0.3, 1], [[0, '#dc5a45'], [0.6, C.bib], [1, C.bibD]]);
  c.lg('straw', [0, 0, 1, 0.4], [[0, C.strawL], [0.45, C.straw], [1, C.strawD]]);
  c.lg('snowC', [0, 0, 0, 1], [[0, '#ffffff'], [0.55, '#f3f5fb'], [1, '#c4cbe6']]);
  c.rg('tenu', [0.4, 0.3, 0.8], [[0, '#d9615a'], [1, '#a63934']]);
  c.rg('shadow', [0.5, 0.5, 0.5], [[0, '#3c3f6e', 0.45], [0.6, '#3c3f6e', 0.2], [1, '#3c3f6e', 0]]);
};
CH.shadow = function (c, x, y, rx, ry, op) {
  CH.grads(c);
  return K.E(x, y, rx, ry, c.u('shadow'), op != null ? ' opacity="' + op + '"' : '');
};
// アニメーション共通
CH.css = function (c) {
  if (c.made.chcss) return;
  c.made.chcss = 1;
  var p = c.p;
  c.add(c.sel('br') + '{transform-box:fill-box;transform-origin:50% 100%;animation:' + p + '-kbr 3.6s ease-in-out infinite}' +
    '@keyframes ' + p + '-kbr{0%,100%{transform:scale(1,1)}50%{transform:scale(1.012,1.022)}}' +
    c.sel('bl') + '{transform-box:fill-box;transform-origin:50% 50%;animation:' + p + '-kbl 5s infinite}' +
    '@keyframes ' + p + '-kbl{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(0.12)}}');
};

/* ---------------------------------------------------------------- かお */
// kind: 'j'(じいさん) 'b'(ばあさん) 'z'(じぞう)
CH.face = function (c, hx, hy, r, ex, kind, R) {
  var C = CH.col, s = '', k = r / 70, e = 24 * k, ey = hy + 4 * k;
  var ink = C.ink;
  // ほお
  s += K.E(hx - 44 * k, hy + 26 * k, 20 * k, 13 * k, c.u('cheek')) + K.E(hx + 44 * k, hy + 26 * k, 20 * k, 13 * k, c.u('cheek'));
  // め
  var eyes = '';
  if (ex === 'joy' || ex === 'kind' || kind === 'z') {
    // とじた め（joy は ∩、kind / じぞうは ∪）
    var up = ex === 'joy';
    [-1, 1].forEach(function (sd) {
      var x = hx + sd * e;
      eyes += K.S(up ? 'M' + r1(x - 9 * k) + ' ' + r1(ey + 2 * k) + 'Q' + r1(x) + ' ' + r1(ey - 9 * k) + ' ' + r1(x + 9 * k) + ' ' + r1(ey + 2 * k)
        : 'M' + r1(x - 10 * k) + ' ' + r1(ey - 3 * k) + 'Q' + r1(x) + ' ' + r1(ey + 7 * k) + ' ' + r1(x + 10 * k) + ' ' + r1(ey - 3 * k), kind === 'z' ? '#5a5560' : ink, r1(4.2 * k), ' opacity="0.9"');
    });
    s += eyes;
  } else {
    var ry = ex === 'wow' ? 10 : 8.5, rx = ex === 'wow' ? 8 : 6.5, dy = ex === 'sad' ? 3 : 0;
    [-1, 1].forEach(function (sd) {
      var x = hx + sd * e;
      eyes += K.E(x, ey + dy * k, rx * k, ry * k, ink) + K.Cc(x + 2.2 * k, ey + (dy - 3) * k, 2.4 * k, '#fff', ' opacity="0.9"');
    });
    s += '<g class="' + c.cl('bl') + '">' + eyes + '</g>';
  }
  // まゆ
  var bc = kind === 'j' ? '#ffffff' : kind === 'b' ? '#d8d2cb' : '#8f8b92', bw = kind === 'j' ? 8 : 4.5, by = hy - 18 * k;
  [-1, 1].forEach(function (sd) {
    var x = hx + sd * e, tilt = ex === 'sad' ? 6 : ex === 'wow' ? -3 : 0;
    s += K.S('M' + r1(x - sd * 12 * k) + ' ' + r1(by + (sd > 0 ? -tilt : -tilt) * k * 0 + (ex === 'sad' ? -tilt * k * 0.5 : 0)) + 'Q' + r1(x) + ' ' + r1(by - 8 * k) + ' ' + r1(x + sd * 12 * k) + ' ' + r1(by + (ex === 'sad' ? tilt * k : 0)), bc, r1(bw * k), kind === 'z' ? ' opacity="0.5"' : '');
  });
  // はな
  s += K.E(hx + 1 * k, hy + 18 * k, 7 * k, 5.5 * k, kind === 'z' ? '#8e8c90' : '#e1a07f', ' opacity="0.8"');
  // ひげ（じいさん）
  if (kind === 'j') {
    s += K.P(K.blob(hx, hy + 58 * k, 22 * k, 13 * k, R, 0.12, 8), c.u('hair'));
    s += K.P('M' + r1(hx - 2 * k) + ' ' + r1(hy + 26 * k) + 'C' + r1(hx - 14 * k) + ' ' + r1(hy + 22 * k) + ' ' + r1(hx - 28 * k) + ' ' + r1(hy + 28 * k) + ' ' + r1(hx - 30 * k) + ' ' + r1(hy + 38 * k) +
      'C' + r1(hx - 18 * k) + ' ' + r1(hy + 34 * k) + ' ' + r1(hx - 8 * k) + ' ' + r1(hy + 34 * k) + ' ' + r1(hx) + ' ' + r1(hy + 30 * k) +
      'C' + r1(hx + 8 * k) + ' ' + r1(hy + 34 * k) + ' ' + r1(hx + 18 * k) + ' ' + r1(hy + 34 * k) + ' ' + r1(hx + 30 * k) + ' ' + r1(hy + 38 * k) +
      'C' + r1(hx + 28 * k) + ' ' + r1(hy + 28 * k) + ' ' + r1(hx + 14 * k) + ' ' + r1(hy + 22 * k) + ' ' + r1(hx + 2 * k) + ' ' + r1(hy + 26 * k) + 'Z', '#fbfaf6');
  }
  // くち
  var my = hy + (kind === 'j' ? 42 : 36) * k;
  if (ex === 'wow') s += K.E(hx, my, 7 * k, 8 * k, '#9c4a44');
  else if (ex === 'joy') s += K.P('M' + r1(hx - 11 * k) + ' ' + r1(my - 3 * k) + 'Q' + r1(hx) + ' ' + r1(my - 1 * k) + ' ' + r1(hx + 11 * k) + ' ' + r1(my - 3 * k) + 'Q' + r1(hx) + ' ' + r1(my + 14 * k) + ' ' + r1(hx - 11 * k) + ' ' + r1(my - 3 * k) + 'Z', '#b4544b');
  else if (ex === 'sad') s += K.S('M' + r1(hx - 7 * k) + ' ' + r1(my + 2 * k) + 'Q' + r1(hx) + ' ' + r1(my - 3 * k) + ' ' + r1(hx + 7 * k) + ' ' + r1(my + 2 * k), '#9c5a50', r1(3.4 * k));
  else s += K.S('M' + r1(hx - 10 * k) + ' ' + r1(my - 2 * k) + 'Q' + r1(hx) + ' ' + r1(my + 7 * k) + ' ' + r1(hx + 10 * k) + ' ' + r1(my - 2 * k), kind === 'z' ? '#7d6a6e' : '#a65249', r1(3.6 * k));
  return s;
};

/* ---------------------------------------------------------------- そで と て */
// S: かた, H: て。down: ふくろの むき
CH.arm = function (c, S, H, fill, w0, w1) {
  w0 = w0 || 30; w1 = w1 || 19;
  var dx = H[0] - S[0], dy = H[1] - S[1], L = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / L, uy = dy / L;
  var nx = -uy, ny = ux; if (ny > 0) { nx = -nx; ny = -ny; } // n = うえがわ
  function P(t, o) { return [S[0] + ux * L * t + nx * o, S[1] + uy * L * t + ny * o]; }
  var pts = [P(-0.05, w0), P(0.5, w0 * 0.82), P(0.98, w1), P(1.02, -w1 * 0.6), P(0.92, -w1 - 6), P(0.62, -w0 - 16), P(0.25, -w0 - 6), P(-0.08, -w0 * 0.7)];
  var hx = H[0] + ux * 6, hy = H[1] + uy * 6;
  var seam = K.S(K.smooth([P(0.08, w0 * 0.85), P(0.5, w0 * 0.7), P(0.96, w1 * 0.9)], false), '#ffffff', 5, ' opacity="0.13"') + K.S(K.smooth([P(0.2, -w0 - 4), P(0.62, -w0 - 14), P(0.92, -w1 - 4)], false), '#101830', 6, ' opacity="0.18"');
  return { sleeve: K.P(K.smooth(pts, true), fill) + K.P(K.smooth(pts, true), c.u('volB')) + seam, hand: K.E(hx, hy, 14, 15, c.u('hand')) + K.E(hx - 4, hy - 5, 6, 4, '#fff3e4', ' opacity="0.35"'), hx: hx, hy: hy };
};

/* ---------------------------------------------------------------- かさ */
// x,y = つばの まんなか。w = はば。o.snow: つもった ゆき
CH.kasa = function (c, x, y, w, rot, o) {
  o = o || {};
  CH.grads(c);
  var C = CH.col, R = K.rng(o.seed || 3), h = w * 0.36, s = '';
  var shape = 'M' + r1(-w / 2) + ' 0C' + r1(-w * 0.36) + ' ' + r1(-w * 0.07) + ' ' + r1(-w * 0.12) + ' ' + r1(-h * 0.82) + ' 0 ' + r1(-h) + 'C' + r1(w * 0.12) + ' ' + r1(-h * 0.82) + ' ' + r1(w * 0.36) + ' ' + r1(-w * 0.07) + ' ' + r1(w / 2) + ' 0' +
    'C' + r1(w * 0.36) + ' ' + r1(w * 0.14) + ' ' + r1(-w * 0.36) + ' ' + r1(w * 0.14) + ' ' + r1(-w / 2) + ' 0Z';
  s += K.P(shape, c.u('straw'));
  // わらの すじ（いろ・ふとさごとに まとめて ひとつの path に）
  var bk = ['', '', ''], nl = o.simple ? 12 : 30, sw = w / 170;
  for (var i = 0; i <= nl; i++) {
    var t = i / nl, a = Math.PI * (1 - t);
    var ex = Math.cos(a) * w / 2 * (0.97 + R() * 0.05), ey = Math.sin(a) * w * 0.105 + R() * 3;
    bk[R() < 0.5 ? 0 : 1] += 'M' + r1(ex * 0.04) + ' ' + r1(-h * 0.97) + 'Q' + r1(ex * 0.45) + ' ' + r1(-h * 0.45 + ey * 0.2) + ' ' + r1(ex) + ' ' + r1(ey);
  }
  for (i = 0; i < (o.simple ? 4 : 12); i++) {
    t = R(); a = Math.PI * (1 - t);
    ex = Math.cos(a) * w / 2; ey = Math.sin(a) * w * 0.1;
    bk[2] += 'M' + r1(ex * 0.1) + ' ' + r1(-h * 0.9) + 'Q' + r1(ex * 0.5) + ' ' + r1(-h * 0.4) + ' ' + r1(ex * 0.98) + ' ' + r1(ey);
  }
  var ln = K.S(bk[0], C.strawD, t1(1.6 * sw), ' opacity="0.55"') + K.S(bk[1], '#7d5826', t1(2.6 * sw), ' opacity="0.4"') + K.S(bk[2], C.strawL, t1(2.4 * sw), ' opacity="0.55"');
  // わの あみめ
  var rg = '';
  [0.35, 0.62, 0.86].forEach(function (q) {
    rg += 'M' + r1(-w / 2 * q) + ' ' + r1(-h * (1 - q) + w * 0.01) + 'Q0 ' + r1(-h * (1 - q) + w * 0.13 * q) + ' ' + r1(w / 2 * q) + ' ' + r1(-h * (1 - q) + w * 0.01);
  });
  ln += K.S(rg, '#83602e', t1(2 * sw), ' opacity="0.45"');
  s += '<g' + c.f('dry') + '>' + ln + '</g>';
  // つばの うら（こい かげ）
  s += K.P('M' + r1(-w / 2) + ' 0C' + r1(-w * 0.36) + ' ' + r1(w * 0.14) + ' ' + r1(w * 0.36) + ' ' + r1(w * 0.14) + ' ' + r1(w / 2) + ' 0C' + r1(w * 0.36) + ' ' + r1(w * 0.19) + ' ' + r1(-w * 0.36) + ' ' + r1(w * 0.19) + ' ' + r1(-w / 2) + ' 0Z', '#6e4c24', ' opacity="0.85"');
  s += K.P(shape, c.u('vol'));
  // てっぺん
  s += K.E(0, -h * 0.98, w * 0.045, w * 0.028, '#8a6430');
  if (o.snow) {
    s += K.P(K.smooth([[-w * 0.3, -h * 0.32], [-w * 0.14, -h * 0.78], [0, -h * 1.12], [w * 0.16, -h * 0.74], [w * 0.32, -h * 0.3], [w * 0.1, -h * 0.4], [-w * 0.12, -h * 0.36]], true), c.u('snowC'), ' opacity="' + o.snow + '"');
  }
  return '<g' + K.tr(x, y, 1, rot) + '>' + s + '</g>';
};

// まえ（うえ）から みた かさ（せなかに かさねて せおう とき）
CH.kasaFront = function (c, x, y, r, rot, n, seed) {
  CH.grads(c);
  var C = CH.col, R = K.rng(seed || 8), s = '', ry = r * 0.9;
  c.rg('strawF', [0.45, 0.4, 0.65], [[0, '#f2d899'], [0.5, C.straw], [1, '#a67a3c']]);
  for (var j = (n || 1) - 1; j > 0; j--) s += K.E(j * 7, j * 12, r, ry, j % 2 ? '#a0763a' : '#c39a56');
  s += K.E(0, 0, r, ry, c.u('strawF'));
  var d1 = '', d2 = '';
  for (var i = 0; i < 36; i++) {
    var a = i / 36 * 6.283 + R() * 0.08, q = 0.96 + R() * 0.04;
    var seg = 'M' + r1(Math.cos(a) * r * 0.1) + ' ' + r1(Math.sin(a) * ry * 0.1) + 'L' + r1(Math.cos(a) * r * q) + ' ' + r1(Math.sin(a) * ry * q);
    if (i % 3) d1 += seg; else d2 += seg;
  }
  var rg = '';
  [0.38, 0.68, 0.92].forEach(function (q) { rg += 'M' + r1(-r * q) + ' 0A' + r1(r * q) + ' ' + r1(ry * q) + ' 0 1 0 ' + r1(r * q) + ' 0A' + r1(r * q) + ' ' + r1(ry * q) + ' 0 1 0 ' + r1(-r * q) + ' 0'; });
  s += '<g' + c.f('dry') + '>' + K.S(d1, C.strawD, t1(r / 60), ' opacity="0.5"') + K.S(d2, '#f4dfa8', t1(r / 50), ' opacity="0.5"') + K.S(rg, '#86602c', t1(r / 45), ' opacity="0.45"') + '</g>';
  s += K.E(-r * 0.25, -ry * 0.3, r * 0.4, ry * 0.25, '#fff4d6', ' opacity="0.25"');
  s += K.Cc(0, 0, r * 0.1, '#8a6430');
  return '<g' + K.tr(x, y, 1, rot) + '>' + s + '</g>';
};

/* ---------------------------------------------------------------- てぬぐい（あたまに まく） */
// hx,hy: あたまの まんなか, r: はんけい, side: むすびめの むき
CH.tenugui = function (c, hx, hy, r, side, flutter) {
  CH.grads(c);
  var k = r / 70, s = '', y = hy - 30 * k;
  var band = 'M' + r1(hx - 70 * k) + ' ' + r1(y + 14 * k) + 'C' + r1(hx - 50 * k) + ' ' + r1(y - 24 * k) + ' ' + r1(hx + 50 * k) + ' ' + r1(y - 24 * k) + ' ' + r1(hx + 70 * k) + ' ' + r1(y + 14 * k) +
    'L' + r1(hx + 69 * k) + ' ' + r1(y + 36 * k) + 'C' + r1(hx + 48 * k) + ' ' + r1(y + 2 * k) + ' ' + r1(hx - 48 * k) + ' ' + r1(y + 2 * k) + ' ' + r1(hx - 69 * k) + ' ' + r1(y + 36 * k) + 'Z';
  s += K.P(band, c.u('tenu'));
  // しろい みずたま
  var R = K.rng(77), dots = '';
  for (var i = 0; i < 9; i++) {
    var t = (i + 0.5) / 9, xx = hx + (t * 2 - 1) * 62 * k, yy = y + 6 * k + Math.pow(t * 2 - 1, 2) * 22 * k + (i % 2) * 8 * k - 3 * k;
    dots += K.Cc(xx, yy, 3.6 * k, '#fbefe6', ' opacity="0.85"');
  }
  s += dots;
  // むすびめ と はし
  var kx = hx + side * 66 * k, ky = y + 22 * k, tails = '';
  tails += K.P('M' + r1(kx) + ' ' + r1(ky) + 'C' + r1(kx + side * 22 * k) + ' ' + r1(ky - 26 * k) + ' ' + r1(kx + side * 40 * k) + ' ' + r1(ky - 30 * k) + ' ' + r1(kx + side * 50 * k) + ' ' + r1(ky - 22 * k) +
    'C' + r1(kx + side * 38 * k) + ' ' + r1(ky - 12 * k) + ' ' + r1(kx + side * 22 * k) + ' ' + r1(ky - 4 * k) + ' ' + r1(kx) + ' ' + r1(ky + 6 * k) + 'Z', c.u('tenu'));
  tails += K.P('M' + r1(kx) + ' ' + r1(ky) + 'C' + r1(kx + side * 26 * k) + ' ' + r1(ky + 6 * k) + ' ' + r1(kx + side * 40 * k) + ' ' + r1(ky + 22 * k) + ' ' + r1(kx + side * 44 * k) + ' ' + r1(ky + 38 * k) +
    'C' + r1(kx + side * 30 * k) + ' ' + r1(ky + 30 * k) + ' ' + r1(kx + side * 16 * k) + ' ' + r1(ky + 18 * k) + ' ' + r1(kx) + ' ' + r1(ky + 8 * k) + 'Z', c.u('tenu'));
  if (flutter) {
    if (!c.made.flcss) { c.made.flcss = 1; c.add(c.sel('flt') + '{transform-box:fill-box;transform-origin:' + (side > 0 ? '0% 50%' : '100% 50%') + ';animation:' + c.id('kflt') + ' 1.8s ease-in-out infinite alternate}@keyframes ' + c.id('kflt') + '{from{transform:rotate(-6deg)}to{transform:rotate(8deg)}}'); }
    tails = '<g class="' + c.cl('flt') + '">' + tails + '</g>';
  }
  s += tails + K.E(kx, ky + 3 * k, 10 * k, 9 * k, '#a63934');
  return s;
};

CH.waveArm = function (c, arm, left) {
  if (!c.made.wvcss) { c.made.wvcss = 1; c.add(c.sel('wave') + '{transform-box:fill-box;transform-origin:15% 90%;animation:' + c.id('kwave') + ' 1.2s ease-in-out infinite alternate}' + c.sel('waveL') + '{transform-box:fill-box;transform-origin:85% 90%;animation:' + c.id('kwave') + ' 1.2s ease-in-out -0.6s infinite alternate}@keyframes ' + c.id('kwave') + '{from{transform:rotate(-8deg)}to{transform:rotate(10deg)}}'); }
  return '<g class="kzwave' + (left ? 'L' : '') + '">' + arm + '</g>';
};
/* ---------------------------------------------------------------- おじいさん */
// o: x,y,s,flip, pose:'stand'|'walk'|'sit', hl,hr:[x,y] て, face, tenugui:true, mino:true, carry:n, cls, light:'L'|'R', hold:'kasa'
CH.jiisan = function (c, o) {
  CH.grads(c); CH.css(c);
  var C = CH.col, R = K.rng(o.seed || 21), s = '', sit = o.pose === 'sit', fx = o.fx == null ? 8 : o.fx;
  var hy = sit ? -238 : -286, sy = sit ? -168 : -198, head = 70;
  var hl = o.hl || (sit ? [-46, -70] : [-74, -112]), hr = o.hr || (sit ? [46, -70] : [74, -112]);
  var vol = o.light === 'L' ? c.u('volL') : c.u('vol');
  var body = sit ? 'M-58 -178C-98 -150 -122 -70 -124 -14C-70 6 70 6 124 -14C122 -70 98 -150 58 -178C30 -192 -30 -192 -58 -178Z'
    : 'M-58 -208C-78 -186 -88 -120 -92 -22C-56 -6 56 -6 92 -22C88 -120 78 -186 58 -208C30 -222 -30 -222 -58 -208Z';
  var back = '';
  // せおった かさ
  if (o.carry) {
    back += K.S('M-40 -214L30 -120M40 -214L-30 -120', '#8a6a44', 6) + CH.kasaFront(c, -38, -250, 96, -14, o.carry, 44);
  }
  // みの（うしろ）
  if (o.mino) {
    var mb = K.smooth([[-66, -222], [-106, -170], [-122, -90], [-114, -44], [-60, -34], [0, -30], [60, -34], [114, -44], [122, -90], [106, -170], [66, -222], [0, -236]], true);
    back += K.P(mb, c.u('straw')) + K.P(mb, vol);
  }
  // あし
  var feet = sit ? '' : K.E(-30, -7, 26, 10, '#4a3326') + K.E(30, -7, 26, 10, '#4a3326') + K.E(-30, -14, 14, 7, '#e9d9c4') + K.E(30, -14, 14, 7, '#e9d9c4');
  if (o.pose === 'walk' && !sit) feet = K.E(-36, -6, 26, 10, '#4a3326') + K.E(34, -10, 25, 10, '#4a3326');
  // からだ
  var bd = K.P(body, c.u('ji'));
  // つぎはぎ
  bd += K.P(K.blob(-40, sit ? -110 : -146, 18, 15, R, 0.15, 7, -0.2), C.patch1, ' opacity="0.9"');
  bd += K.P(K.blob(44, sit ? -50 : -70, 20, 16, R, 0.15, 7, 0.1), C.patch2, ' opacity="0.85"');
  bd += K.S('M-56 ' + (sit ? -122 : -158) + 'l7 2m4 -8l6 3m-1 -12l6 2', '#d8e0ee', 2, ' opacity="0.6"');
  bd += K.strokes(c, body, [-120, sy - 20, 240, 220], [C.jiD, C.jiL, '#20304f'], 9, R, { w: [8, 18], op: [0.1, 0.22], ang: 1.5, len: 90 });
  // えり
  bd += K.P('M-34 ' + (sy - 12) + 'L4 ' + (sy + 52) + 'L36 ' + (sy - 12) + 'L22 ' + (sy - 16) + 'L4 ' + (sy + 26) + 'L-20 ' + (sy - 16) + 'Z', '#efe5d0', ' opacity="0.95"');
  bd += K.S('M-20 ' + (sy - 14) + 'L4 ' + (sy + 30) + 'L22 ' + (sy - 14), '#f7f0e0', 4, ' opacity="0.5"');
  // おび
  var oy = sit ? -104 : -118;
  bd += K.P('M' + (sit ? -88 : -74) + ' ' + (oy - 2) + 'C-30 ' + (oy + 10) + ' 30 ' + (oy + 10) + ' ' + (sit ? 88 : 75) + ' ' + (oy - 2) + 'L' + (sit ? 92 : 77) + ' ' + (oy + 20) + 'C30 ' + (oy + 32) + ' -30 ' + (oy + 32) + ' ' + (sit ? -92 : -77) + ' ' + (oy + 20) + 'Z', c.u('obiJ'));
  bd += K.P(body, vol);
  // みの（まえ・かた）
  var mf = '';
  if (o.mino) {
    var mp = K.smooth([[-62, -226], [-96, -186], [-104, -140], [-80, -132], [-48, -164], [-22, -200], [22, -200], [48, -164], [80, -132], [104, -140], [96, -186], [62, -226], [0, -238]], true);
    mf += K.P(mp, c.u('straw'));
    var st = '';
    for (i = 0; i < 40; i++) {
      var side = i % 2 ? 1 : -1, tt = R(), x0 = side * (24 + tt * 58), y0 = -226 + tt * 16;
      st += K.S('M' + r1(x0) + ' ' + r1(y0) + 'Q' + r1(x0 + side * (14 + R() * 10)) + ' ' + r1(y0 + 50) + ' ' + r1(x0 + side * (18 + tt * 22 + R() * 12)) + ' ' + r1(y0 + 74 + tt * 40 + R() * 20), R() < 0.6 ? C.strawD : C.strawL, r1(2 + R() * 2.5), ' opacity="' + r1(40 + R() * 40) / 100 + '"');
    }
    mf += '<g' + c.f('dry') + '>' + st + '</g>' + K.P(mp, vol);
  }
  // うで
  var aL = CH.arm(c, [-54, sy + 4], hl, c.u('ji')), aR = CH.arm(c, [54, sy + 4], hr, c.u('ji'));
  // あたま
  var hd = '', hx = 0;
  hd += K.P(K.blob(-62, hy + 6, 17, 24, R, 0.18, 8), c.u('hair')) + K.P(K.blob(62, hy + 6, 17, 24, R, 0.18, 8), c.u('hair'));
  hd += K.Cc(hx, hy, head, c.u('skin'));
  hd += K.E(-66 + fx * 0.3, hy + 8, 11, 16, '#e9b493') + K.E(66 + fx * 0.3, hy + 8, 11, 16, '#e9b493');
  hd += K.P(K.blob(-60, hy + 26, 11, 14, R, 0.2, 7), c.u('hair')) + K.P(K.blob(61, hy + 26, 11, 14, R, 0.2, 7), c.u('hair'));
  hd += K.E(-18, hy - 42, 26, 14, '#fff8ee', ' opacity="0.45"');
  hd += CH.face(c, fx, hy, head, o.face || 'smile', 'j', R);
  if (o.tenugui) hd += CH.tenugui(c, 0, hy, head, -1);
  var armR = aR.sleeve + aR.hand;
  if (o.hold === 'kasa') armR = aR.sleeve + CH.kasa(c, hr[0] + 6, hr[1] - 6, 130, -10, { seed: 9 }) + aR.hand;
  var armL = aL.sleeve + aL.hand;
  if (o.wave === 'L') armL = CH.waveArm(c, armL, 1); else if (o.wave) armR = CH.waveArm(c, armR);
  var inner = back + feet + bd + armL + (o.armFront ? '' : armR) + mf + hd + (o.armFront ? armR : '') + (o.extra || '');
  var g = '<g' + c.f(c.chf || 'ch') + '>' + inner + '</g>';
  if (o.breathe !== false) g = '<g class="' + c.cl('br') + '">' + g + '</g>';
  if (o.anim) g = '<g class="' + o.anim + '">' + g + '</g>';
  return '<g class="' + (o.cls || '') + '"><g' + K.tr(o.x, o.y, o.s || 1, o.rot, o.flip) + '>' + g + '</g></g>';
};

/* ---------------------------------------------------------------- おばあさん */
CH.baasan = function (c, o) {
  CH.grads(c); CH.css(c);
  var C = CH.col, R = K.rng(o.seed || 33), s = '', sit = o.pose === 'sit', fx = o.fx == null ? 8 : o.fx;
  var hy = sit ? -228 : -270, sy = sit ? -160 : -186, head = 66;
  var hl = o.hl || (sit ? [-42, -66] : [-66, -106]), hr = o.hr || (sit ? [42, -66] : [66, -106]);
  var vol = o.light === 'L' ? c.u('volL') : c.u('vol');
  var body = sit ? 'M-54 -170C-94 -144 -116 -70 -118 -14C-66 6 66 6 118 -14C116 -70 94 -144 54 -170C28 -184 -28 -184 -54 -170Z'
    : 'M-54 -196C-74 -176 -84 -114 -86 -20C-52 -5 52 -5 86 -20C84 -114 74 -176 54 -196C28 -210 -28 -210 -54 -196Z';
  var feet = sit ? '' : K.E(-28, -7, 24, 10, '#4a3326') + K.E(28, -7, 24, 10, '#4a3326') + K.E(-28, -14, 13, 7, '#efe2cf') + K.E(28, -14, 13, 7, '#efe2cf');
  var bd = K.P(body, c.u('ba'));
  bd += K.strokes(c, body, [-120, sy - 20, 240, 220], [C.baD, C.baL, '#6e2f24'], 9, R, { w: [8, 18], op: [0.1, 0.2], ang: 1.5, len: 90 });
  // まえかけ（うすい ちゃいろ）
  var ap = sit ? 'M-40 -96C-46 -60 -50 -30 -52 -8C-20 0 20 0 52 -8C50 -30 46 -60 40 -96Z' : 'M-38 -104C-44 -70 -48 -40 -50 -14C-20 -6 20 -6 50 -14C48 -40 44 -70 38 -104Z';
  bd += K.P(ap, '#c9b38f', ' opacity="0.92"') + K.P(ap, vol);
  bd += K.P('M-32 ' + (sy - 10) + 'L4 ' + (sy + 48) + 'L34 ' + (sy - 10) + 'L21 ' + (sy - 14) + 'L4 ' + (sy + 24) + 'L-19 ' + (sy - 14) + 'Z', '#f1e8d6');
  var oy = sit ? -110 : -124;
  bd += K.P('M' + (sit ? -84 : -70) + ' ' + (oy - 2) + 'C-30 ' + (oy + 9) + ' 30 ' + (oy + 9) + ' ' + (sit ? 84 : 70) + ' ' + (oy - 2) + 'L' + (sit ? 88 : 72) + ' ' + (oy + 18) + 'C30 ' + (oy + 29) + ' -30 ' + (oy + 29) + ' ' + (sit ? -88 : -72) + ' ' + (oy + 18) + 'Z', c.u('obiB'));
  bd += K.P(body, vol);
  var aL = CH.arm(c, [-50, sy + 4], hl, c.u('ba'), 28, 18), aR = CH.arm(c, [50, sy + 4], hr, c.u('ba'), 28, 18);
  var hd = '';
  // おだんご
  hd += K.P(K.blob(-8, hy - 72, 30, 24, R, 0.1, 8), c.u('hair')) + K.S('M-30 ' + (hy - 78) + 'L18 ' + (hy - 86), '#8a5a3a', 5);
  hd += K.P(K.blob(-58, hy + 6, 18, 26, R, 0.12, 7), c.u('hair')) + K.P(K.blob(58, hy + 6, 18, 26, R, 0.12, 7), c.u('hair'));
  hd += K.Cc(0, hy, head, c.u('skin'));
  hd += K.E(-62 + fx * 0.3, hy + 10, 10, 15, '#e9b493') + K.E(62 + fx * 0.3, hy + 10, 10, 15, '#e9b493');
  // かみ（まえがみ）
  hd += K.P('M' + (-head - 2) + ' ' + (hy + 6) + 'C' + (-head - 6) + ' ' + (hy - 60) + ' -30 ' + (hy - head - 8) + ' 2 ' + (hy - head - 6) + 'C36 ' + (hy - head - 8) + ' ' + (head + 6) + ' ' + (hy - 60) + ' ' + (head + 2) + ' ' + (hy + 6) +
    'C' + (head - 6) + ' ' + (hy - 20) + ' 40 ' + (hy - 40) + ' ' + (fx + 4) + ' ' + (hy - 40) + 'C-30 ' + (hy - 42) + ' ' + (-head + 6) + ' ' + (hy - 20) + ' ' + (-head - 2) + ' ' + (hy + 6) + 'Z', c.u('hair'));
  hd += K.S('M' + (fx + 2) + ' ' + (hy - 42) + 'C-10 ' + (hy - 50) + ' -30 ' + (hy - 58) + ' -44 ' + (hy - 50) + 'M' + (fx + 8) + ' ' + (hy - 42) + 'C24 ' + (hy - 50) + ' 40 ' + (hy - 58) + ' 52 ' + (hy - 46), '#cfc8c0', 2.5, ' opacity="0.8"');
  hd += CH.face(c, fx, hy + 4, head, o.face || 'smile', 'b', R);
  var armR = aR.sleeve + aR.hand;
  if (o.wave) armR = CH.waveArm(c, armR);
  var inner = feet + bd + aL.sleeve + aL.hand + armR + hd + (o.extra || '');
  var g = '<g' + c.f(c.chf || 'ch') + '>' + inner + '</g>';
  if (o.breathe !== false) g = '<g class="' + c.cl('br') + '" style="animation-delay:-1.3s">' + g + '</g>';
  if (o.anim) g = '<g class="' + o.anim + '">' + g + '</g>';
  return '<g class="' + (o.cls || '') + '"><g' + K.tr(o.x, o.y, o.s || 1, o.rot, o.flip) + '>' + g + '</g></g>';
};

/* ---------------------------------------------------------------- おじぞうさま */
// o: x,y,s, seed, base(だい), snow(0..1), hat:true, tenu:true, walk:true, tone(いしの いろ ずれ), hatAnim(class), cls, fx
CH.jizo = function (c, o) {
  CH.grads(c); CH.css(c);
  var C = CH.col, R = K.rng(o.seed || 51), s = '', fx = o.fx == null ? 4 : o.fx;
  var b0 = o.base ? -30 : 0, hy = b0 - 190, hr = 56;
  var body = 'M-50 ' + (b0 - 146) + 'C-68 ' + (b0 - 114) + ' -76 ' + (b0 - 56) + ' -74 ' + (b0 - 2) + 'C-40 ' + (b0 + 8) + ' 40 ' + (b0 + 8) + ' 74 ' + (b0 - 2) + 'C76 ' + (b0 - 56) + ' 68 ' + (b0 - 114) + ' 50 ' + (b0 - 146) + 'C28 ' + (b0 - 160) + ' -28 ' + (b0 - 160) + ' -50 ' + (b0 - 146) + 'Z';
  if (o.base) {
    s += K.P('M-86 -4C-88 -18 -84 -30 -70 -34C-30 -40 30 -40 70 -34C84 -30 88 -18 86 -4C40 6 -40 6 -86 -4Z', c.u('stoneB'));
    s += K.P('M-84 -24C-40 -34 40 -34 84 -24', 'none', ' stroke="#e2e0da" stroke-width="4" opacity="0.6"');
  }
  if (o.walk) s += K.E(-28, b0 - 2, 22, 11, '#7b797e') + K.E(30, b0 - 2, 22, 11, '#7b797e');
  s += K.P(body, c.u('stoneB'));
  // ころもの しわ
  s += K.S('M-30 ' + (b0 - 60) + 'C-34 ' + (b0 - 36) + ' -36 ' + (b0 - 18) + ' -40 ' + (b0 - 2) + 'M28 ' + (b0 - 64) + 'C32 ' + (b0 - 40) + ' 34 ' + (b0 - 20) + ' 38 ' + (b0 - 2) + 'M0 ' + (b0 - 50) + 'C2 ' + (b0 - 30) + ' 1 ' + (b0 - 14) + ' 2 ' + (b0 + 2), '#6d6b72', 4, ' opacity="0.35"');
  s += K.strokes(c, body, [-80, b0 - 160, 160, 165], ['#8f8d93', '#d4d2cb', '#6b6a72', '#9aa092'], 10, R, { w: [8, 16], op: [0.12, 0.25], ang: 1.5, len: 60 });
  // いしの しみ
  for (var i = 0; i < 9; i++) s += K.Cc(-50 + R() * 100, b0 - 140 + R() * 130, 2 + R() * 5, R() < 0.5 ? '#86858a' : '#a3a596', ' opacity="0.35"');
  // て（がっしょう）
  s += K.P('M-26 ' + (b0 - 70) + 'C-22 ' + (b0 - 96) + ' -8 ' + (b0 - 120) + ' 0 ' + (b0 - 124) + 'C8 ' + (b0 - 120) + ' 22 ' + (b0 - 96) + ' 26 ' + (b0 - 70) + 'C14 ' + (b0 - 62) + ' -14 ' + (b0 - 62) + ' -26 ' + (b0 - 70) + 'Z', c.u('stone'));
  s += K.S('M0 ' + (b0 - 122) + 'L0 ' + (b0 - 72), '#7d7b80', 2.5, ' opacity="0.6"');
  s += K.S('M-46 ' + (b0 - 110) + 'C-40 ' + (b0 - 86) + ' -32 ' + (b0 - 74) + ' -24 ' + (b0 - 70) + 'M46 ' + (b0 - 110) + 'C40 ' + (b0 - 86) + ' 32 ' + (b0 - 74) + ' 24 ' + (b0 - 70), '#6d6b72', 3.5, ' opacity="0.4"');
  // よだれかけ
  var bib = 'M-46 ' + (b0 - 150) + 'C-26 ' + (b0 - 136) + ' 26 ' + (b0 - 136) + ' 46 ' + (b0 - 150) + 'L42 ' + (b0 - 120) + 'C30 ' + (b0 - 100) + ' -30 ' + (b0 - 100) + ' -42 ' + (b0 - 120) + 'Z';
  s += K.P(bib, c.u('bib'));
  s += K.strokes(c, bib, [-50, b0 - 155, 100, 60], ['#e8715a', '#8e2a26'], 5, R, { w: [5, 10], op: [0.15, 0.3], ang: 0.2, len: 50 });
  s += K.S('M-44 ' + (b0 - 148) + 'C-24 ' + (b0 - 134) + ' 24 ' + (b0 - 134) + ' 44 ' + (b0 - 148), '#f08a72', 3, ' opacity="0.6"');
  s += K.P(body, c.u('vol'));
  // あたま
  var hd = K.E(-hr + 2, hy + 10, 11, 22, '#9b9a9a') + K.E(hr - 2, hy + 10, 11, 22, '#8d8c90');
  hd += K.Cc(0, hy, hr, c.u('stone'));
  hd += K.E(-16, hy - 30, 20, 12, '#f2f0ea', ' opacity="0.35"');
  for (i = 0; i < 4; i++) hd += K.Cc(-30 + R() * 60, hy - 30 + R() * 50, 2 + R() * 3, '#8a898d', ' opacity="0.3"');
  hd += K.Cc(fx * 0.7, hy - 22, 3, '#8d8b90', ' opacity="0.7"');
  hd += CH.face(c, fx, hy + 2, hr * 1.12, 'kind', 'z', R);
  // ゆき
  var sn = '';
  if (o.snow) {
    var a = o.snow;
    sn += K.P(K.smooth([[-hr * 0.97, hy - 12], [-hr * 0.78, hy - hr * 0.72 - 4 * a], [-hr * 0.3, hy - hr - 6 - 14 * a], [hr * 0.25, hy - hr - 4 - 16 * a], [hr * 0.8, hy - hr * 0.7 - 4 * a], [hr * 1.0, hy - 10], [hr * 0.84, hy - 18], [hr * 0.62, hy - hr * 0.42], [hr * 0.3, hy - hr * 0.5], [-hr * 0.1, hy - hr * 0.46], [-hr * 0.5, hy - hr * 0.5], [-hr * 0.8, hy - 22]], true), c.u('snowC'));
    sn += K.P(K.blob(-42, b0 - 150, 19, 7 + 3 * a, R, 0.15, 7), c.u('snowC')) + K.P(K.blob(43, b0 - 150, 19, 7 + 3 * a, R, 0.15, 7), c.u('snowC'));
    if (o.base) sn += K.P('M-88 -18C-80 -40 -40 -44 -10 -40C30 -46 80 -40 88 -18C70 -24 40 -20 0 -22C-40 -20 -70 -24 -88 -18Z', c.u('snowC'));
  }
  var hat = '';
  if (o.hat) hat = CH.kasa(c, 0, hy - 30, 176, o.hatRot || (R() * 8 - 4), { seed: o.seed + 3, snow: o.hatSnow });
  if (o.hatCls) hat = '<g class="' + o.hatCls + '">' + hat + '</g>';
  if (o.tenu) hd += o.tenuCls ? '<g class="' + o.tenuCls + '">' + CH.tenugui(c, 0, hy, hr, 1, true) + '</g>' : CH.tenugui(c, 0, hy, hr, 1, true);
  var inner = o.hatCls ? '<g' + c.f(c.chf || 'ch') + '>' + s + hd + sn + '</g>' + hat : '<g' + c.f(c.chf || 'ch') + '>' + s + hd + sn + hat + '</g>';
  inner += o.extra || '';
  if (o.bob) inner = '<g class="' + o.bob + '">' + inner + '</g>';
  return '<g class="' + (o.cls || '') + '"><g' + K.tr(o.x, o.y, o.s || 1, o.rot, o.flip) + '>' + inner + '</g></g>';
};

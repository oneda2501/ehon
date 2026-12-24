/* かさじぞう — けしき（そら・やま・ゆきの はら・すぎ・いえ・ひかり） */
var E = {};
// 紙の いろ（いちばん した）
E.base = function (c, col) { return '<rect x="-60" y="-60" width="1720" height="1320" fill="' + (col || '#f6f0e4') + '"/>'; };
// そら: st=グラデーション, washes=[[cx,cy,rx,ry,col,op],...]
E.sky = function (c, name, st, washes, seed) {
  var R = K.rng(seed || 9), s = '<rect x="-80" y="-80" width="1760" height="1360" fill="' + c.lg(name, [0, 0, 0, 1200], st, 1) + '"/>', w2 = '';
  (washes || []).forEach(function (w) { w2 += K.P(K.blob(w[0], w[1], w[2], w[3], R, 0.22, 11), w[4], ' opacity="' + w[5] + '"'); });
  return '<g' + c.f('wash') + '>' + s + '</g>' + (w2 ? '<g' + c.f('cloud') + '>' + w2 + '</g>' : '');
};
// うねった りょうせん（下は 1300 まで）
E.ridge = function (c, y, amp, seed, fill, o) {
  o = o || {};
  var R = K.rng(seed), pts = [[-120, 1320]], n = o.n || 12, x0 = o.x0 == null ? -120 : o.x0, x1 = o.x1 == null ? 1720 : o.x1;
  for (var i = 0; i <= n; i++) {
    var t = i / n, x = x0 + (x1 - x0) * t;
    var yy = y + (o.fn ? o.fn(t, x) : 0) + Math.sin(t * (o.freq || 6) + seed) * amp * 0.6 + (R() * 2 - 1) * amp * 0.5;
    pts.push([x, yy]);
  }
  pts.push([1720, 1320]);
  var d = 'M-120 1320' + K.smooth(pts.slice(1, -1), false).replace(/^M/, 'L') + 'L1720 1320Z';
  var br = '';
  if (o.brush !== false) {
    var top = Math.min.apply(null, pts.map(function (p) { return p[1]; }));
    br = K.strokes(c, d, [x0, top, x1 - x0, 260], o.brush || ['#ffffff', '#8f95c4', '#b9bde0'], o.nb || 14, R, { w: [10, 34], op: [0.1, 0.24], ang: 0.02, angJ: 0.12, len: 260 });
  }
  return { d: d, pts: pts.slice(1, -1), s: K.P(d, fill, o.extra || '') + br };
};
// とおい やま（ゆきの みね）
E.mountains = function (c, y, peaks, col, snowCol, seed, flt) {
  var R = K.rng(seed), s = '';
  peaks.forEach(function (p) { // [x, h, w]
    var x = p[0], h = p[1], w = p[2];
    var pts = [[x - w, y + 40], [x - w * 0.55, y - h * 0.45 + R() * 20], [x - w * 0.18, y - h * 0.9], [x, y - h], [x + w * 0.2, y - h * 0.86], [x + w * 0.5, y - h * 0.5 + R() * 20], [x + w, y + 40]];
    var d = K.smooth(pts, false) + 'Z';
    s += K.P(d, col);
    // ゆきの ずきん
    var sp = [[x - w * 0.34, y - h * 0.62], [x - w * 0.18, y - h * 0.9], [x, y - h], [x + w * 0.2, y - h * 0.86], [x + w * 0.36, y - h * 0.6], [x + w * 0.2, y - h * 0.66 + 14], [x + w * 0.08, y - h * 0.58], [x - w * 0.06, y - h * 0.7 + 10], [x - w * 0.2, y - h * 0.56]];
    s += K.P(K.smooth(sp, true), snowCol, ' opacity="0.9"');
  });
  return '<g' + c.f(flt || 'far') + '>' + s + '</g>';
};
// ゆきを かぶった すぎ
E.cedar = function (c, x, y, h, seed, o) {
  o = o || {};
  var R = K.rng(seed), s = '', w = h * 0.36, tiers = o.tiers || 6;
  var dk = o.dark || '#2d4a4a', md = o.mid || '#466a62', sn = o.snow || '#f4f6fb', snD = o.snowD || '#bcc6df';
  s += K.P('M' + r1(x - h * 0.03) + ' ' + y + 'L' + r1(x - h * 0.015) + ' ' + r1(y - h * 0.5) + 'L' + r1(x + h * 0.015) + ' ' + r1(y - h * 0.5) + 'L' + r1(x + h * 0.03) + ' ' + y + 'Z', o.trunk || '#5a4436');
  var P = ['', '', '', ''], x0 = x, lean = (R() - 0.5) * h * 0.06;
  for (var i = 0; i < tiers; i++) {
    var t = i / (tiers - 1), ty = y - h * 0.12 - t * h * 0.82 + (R() - 0.5) * h * 0.04, tw = w * (1 - t * 0.78) * (0.82 + R() * 0.34), th = h * (0.22 + R() * 0.08);
    x = x0 + (R() - 0.5) * tw * 0.16 + t * lean;
    var pts = [[x - tw, ty + 6 * R()], [x - tw * 0.6, ty - th * 0.35], [x - tw * 0.15 + R() * 6, ty - th], [x + tw * 0.12, ty - th * 0.95], [x + tw * 0.6, ty - th * 0.32], [x + tw, ty + 6 * R()], [x + tw * 0.4, ty + th * 0.12], [x - tw * 0.4, ty + th * 0.1]];
    P[i % 2] += K.smooth(pts, true);
    var spts = [[x - tw * 0.95, ty - 2], [x - tw * 0.55, ty - th * 0.38], [x - tw * 0.12, ty - th * 0.62], [x + tw * 0.25, ty - th * 0.52], [x + tw * 0.7, ty - th * 0.28], [x + tw * 0.92, ty - 4], [x + tw * 0.5, ty - th * 0.12], [x + tw * 0.1, ty - th * 0.22 + R() * 8], [x - tw * 0.4, ty - th * 0.1]];
    P[2] += K.smooth(spts, true);
    if (!o.simple) P[3] += K.smooth([[x + tw * 0.92, ty - 4], [x + tw * 0.5, ty - th * 0.12], [x + tw * 0.1, ty - th * 0.2], [x - tw * 0.3, ty - th * 0.1], [x + tw * 0.2, ty - th * 0.02], [x + tw * 0.6, ty + 2]], true);
  }
  x = x0;
  s += K.P(P[0], dk) + K.P(P[1], md) + K.P(P[2], sn) + (P[3] ? K.P(P[3], snD, ' opacity="0.7"') : '');
  return s;
};
// かやぶきの いえ。o: glow(まどの あかり 0..1), door(open), smoke, snow
E.hut = function (c, x, y, s, o) {
  o = o || {};
  var R = K.rng(o.seed || 61), g = '';
  c.lg('thatch', [0, 0, 0, 1], [[0, '#a8875a'], [0.5, '#80623d'], [1, '#5a4129']]);
  c.lg('wall', [0, 0, 1, 0], [[0, '#d9ccb2'], [1, '#a99a83']]);
  c.lg('wood', [0, 0, 0, 1], [[0, '#6e5040'], [1, '#4a3327']]);
  c.rg('win', [0.5, 0.5, 0.6], [[0, '#fff1c4'], [0.5, '#ffd27a'], [1, '#e89a45']]);
  c.lg('snowR', [0, 0, 0, 1], [[0, '#ffffff'], [0.6, '#eef1f8'], [1, '#b9c2de']]);
  // かべ
  g += K.P('M-250 -10L-250 -230L250 -230L250 -10Z', c.u('wall'));
  g += K.P('M-262 -6L-262 -236L-236 -236L-236 -6ZM236 -6L236 -236L262 -236L262 -6ZM-20 -6L-20 -236L4 -236L4 -6ZM-262 -236L262 -236L262 -210L-262 -210Z', c.u('wood'));
  g += K.P('M-262 -6L262 -6L262 10L-262 10Z', '#4a3327');
  // まど（こうし）
  var wx = 70, wy = -190, ww = 130, wh = 92;
  g += K.P('M' + wx + ' ' + wy + 'h' + ww + 'v' + wh + 'h-' + ww + 'Z', o.glow ? c.u('win') : '#3c2d2a');
  var lat = '';
  for (var i = 1; i < 5; i++) lat += 'M' + (wx + ww * i / 5) + ' ' + wy + 'v' + wh;
  lat += 'M' + wx + ' ' + (wy + wh / 2) + 'h' + ww;
  g += K.S(lat, '#4a3327', 6) + K.S('M' + wx + ' ' + wy + 'h' + ww + 'v' + wh + 'h-' + ww + 'Z', '#4a3327', 9);
  // とぐち
  var dx = -190, dw = 140, dh = 200;
  g += K.P('M' + dx + ' -8v-' + dh + 'h' + dw + 'v' + dh + 'Z', o.door ? c.u('win') : '#5b4536');
  if (!o.door) g += K.S('M' + (dx + dw / 2) + ' -8v-' + dh + 'M' + dx + ' -' + (dh * 0.5) + 'h' + dw, '#3e2c22', 5, ' opacity="0.6"');
  else g += K.P('M' + (dx + dw * 0.62) + ' -8v-' + dh + 'h' + (dw * 0.5) + 'v' + dh + 'Z', '#5b4536');
  g += K.S('M' + dx + ' -8v-' + dh + 'h' + dw + 'v' + dh, '#3e2c22', 8);
  // やね（かやぶき）
  var roof = K.smooth([[-330, -200], [-300, -260], [-210, -360], [-90, -440], [0, -462], [90, -440], [210, -360], [300, -260], [330, -200], [200, -214], [0, -220], [-200, -214]], true);
  g += K.P(roof, c.u('thatch'));
  var st = '';
  for (i = 0; i < 70; i++) {
    var t = R(), xx = -310 + t * 620, top = -200 - (1 - Math.pow(Math.abs(t * 2 - 1), 1.6)) * 250, len = 40 + R() * 70;
    st += K.S('M' + r1(xx) + ' ' + r1(top + R() * 40) + 'l' + r1((t - 0.5) * 30) + ' ' + r1(len), R() < 0.5 ? '#4f3a24' : '#c4a370', r1(2 + R() * 3), ' opacity="' + r1(30 + R() * 40) / 100 + '"');
  }
  g += '<g' + c.f('dry') + '>' + st + '</g>';
  g += K.P('M-330 -200C-200 -214 200 -214 330 -200C320 -186 200 -194 0 -196C-200 -194 -320 -186 -330 -200Z', '#3f2c1d', ' opacity="0.8"');
  // やねの ゆき
  if (o.snow !== false) {
    var sp = [[-306, -258], [-262, -300], [-200, -372], [-90, -452], [0, -478], [100, -450], [210, -372], [268, -300], [306, -258], [268, -266], [232, -296], [180, -288], [130, -318], [70, -302], [10, -326], [-50, -306], [-110, -326], [-170, -296], [-230, -302], [-272, -272]];
    g += K.P(K.smooth(sp, true), c.u('snowR'));
    // つらら
    var ic = '';
    for (i = 0; i < 7; i++) { var ix = -270 + i * 88 + R() * 30; ic += 'M' + r1(ix - 5) + ' -200L' + r1(ix) + ' ' + r1(-178 + R() * 14) + 'L' + r1(ix + 5) + ' -200Z'; }
    g += K.P(ic, '#e8eefa', ' opacity="0.85"');
  }
  var out = '<g' + K.tr(x, y, s) + '><g' + c.f('wc') + '>' + g + '</g>';
  // あかりの にじみ
  if (o.glow) out += K.soft(c, wx + ww / 2, wy + wh / 2, 160, 110, '#ffcf6e', o.glow, 'glowW');
  if (o.door) out += K.soft(c, dx + dw / 2, -100, 170, 170, '#ffcf6e', 0.7, 'glowW');
  out += '</g>';
  return out;
};
// けむり（ゆらゆら）
E.smoke = function (c, x, y, s) {
  if (!c.made.smcss) {
    c.made.smcss = 1;
    c.add(c.sel('sm') + '{transform-box:fill-box;transform-origin:50% 100%;animation:' + c.id('ksm') + ' 7s ease-in-out infinite alternate}@keyframes ' + c.id('ksm') + '{from{transform:translateX(-8px) scaleX(0.95);opacity:.7}to{transform:translateX(14px) scaleX(1.08);opacity:1}}');
  }
  var R = K.rng(4), d = '';
  for (var i = 0; i < 5; i++) d += K.E(x + i * 14 * s + (R() - 0.5) * 20, y - i * 60 * s, (26 + i * 10) * s, (22 + i * 6) * s, '#e9e6ef', ' opacity="' + r1((0.5 - i * 0.08) * 100) / 100 + '"');
  return '<g class="' + c.cl('sm') + '"><g' + c.f('b8') + '>' + d + '</g></g>';
};
// ゆきの はらの かげ・つや
E.snowShade = function (c, pts, col, op, w) {
  return K.S(K.smooth(pts, false), col, w || 14, ' opacity="' + op + '"');
};
// あしあと
E.prints = function (c, pts, col) {
  var s = '';
  pts.forEach(function (p, i) { s += K.E(p[0] + (i % 2 ? 8 : -8), p[1], p[2] || 12, (p[2] || 12) * 0.45, col || '#a9b3d6', ' opacity="0.55"'); });
  return s;
};
// きらきら（ゆっくり ひかる）
E.twinkles = function (c, n, R, box, col, size) {
  if (!c.made.twcss) {
    c.made.twcss = 1;
    c.add(c.sel('tw') + '{transform-box:fill-box;transform-origin:50% 50%;animation:' + c.id('ktw') + ' 2.6s ease-in-out infinite}@keyframes ' + c.id('ktw') + '{0%,100%{opacity:.15;transform:scale(.6)}50%{opacity:1;transform:scale(1)}}');
  }
  var s = '';
  for (var i = 0; i < n; i++) {
    var x = box[0] + R() * box[2], y = box[1] + R() * box[3], z = size * (0.6 + R() * 0.7);
    s += '<path class="' + c.cl('tw') + '" style="animation-delay:' + t1(-R() * 2.6) + 's;animation-duration:' + t1(2 + R() * 2) + 's" d="M' + r1(x) + ' ' + r1(y - z) + 'Q' + r1(x + z * 0.15) + ' ' + r1(y - z * 0.15) + ' ' + r1(x + z) + ' ' + r1(y) + 'Q' + r1(x + z * 0.15) + ' ' + r1(y + z * 0.15) + ' ' + r1(x) + ' ' + r1(y + z) + 'Q' + r1(x - z * 0.15) + ' ' + r1(y + z * 0.15) + ' ' + r1(x - z) + ' ' + r1(y) + 'Q' + r1(x - z * 0.15) + ' ' + r1(y - z * 0.15) + ' ' + r1(x) + ' ' + r1(y - z) + 'Z" fill="' + col + '"/>';
  }
  return '<g pointer-events="none">' + s + '</g>';
};
// いえの なか（いたの かべ・はしら・ゆか）。warm: ひの あかるさ
E.room = function (c, o) {
  o = o || {};
  var R = K.rng(o.seed || 31), g = '';
  g += '<rect x="-60" y="-60" width="1720" height="1320" fill="' + c.lg('rwall', [0, 0, 0, 1200], [[0, '#3a2a26'], [0.55, '#5e4334'], [0.75, '#6b4c38']], 1) + '"/>';
  // いたの め
  var pl = '';
  for (var i = 0; i < 16; i++) { var x = -40 + i * 110 + R() * 30; pl += 'M' + r1(x) + ' -40C' + r1(x + R() * 6 - 3) + ' 300 ' + r1(x + R() * 6 - 3) + ' 500 ' + r1(x) + ' 800'; }
  g += K.S(pl, '#2a1e1a', 4, ' opacity="0.3"');
  g += K.strokes(c, 'M-60 -60H1660V820H-60Z', [-60, -60, 1720, 880], ['#7a5a44', '#2e2220', '#8a6a4c'], 28, R, { w: [20, 50], op: [0.05, 0.12], ang: 1.57, angJ: 0.2, len: 300 });
  // はしら と はり
  g += K.P('M-60 90H1660V140H-60Z', '#2e211c') + K.P('M-60 140H1660V150H-60Z', '#5a4232', ' opacity="0.6"');
  (o.posts || [180, 1420]).forEach(function (x) { g += K.P('M' + (x - 30) + ' 140H' + (x + 30) + 'V820H' + (x - 30) + 'Z', '#33251f') + K.P('M' + (x - 30) + ' 140H' + (x - 18) + 'V820H' + (x - 30) + 'Z', '#6a4c3a', ' opacity="0.5"'); });
  // ゆか（いた）
  g += '<path d="M-60 800H1660V1260H-60Z" fill="' + c.lg('rfloor', [0, 800, 0, 1200], [[0, '#7a5638'], [1, '#4c3424']], 1) + '"/>';
  var fl = '';
  for (i = 0; i < 9; i++) { var yy = 820 + i * i * 6 + i * 12; fl += 'M-60 ' + yy + 'C400 ' + (yy + R() * 6) + ' 1200 ' + (yy - R() * 6) + ' 1660 ' + yy; }
  g += K.S(fl, '#3a281c', 4, ' opacity="0.5"');
  // むしろ（ござ）
  if (o.mat) g += K.P('M180 900L1420 900L1560 1180L40 1180Z', '#b89a62', ' opacity="0.9"') + K.S('M200 940H1400M160 1000H1440M120 1060H1490M80 1120H1520', '#8a6c3e', 4, ' opacity="0.5"');
  return '<g' + c.f('wc') + '>' + g + '</g>';
};
// まど（そとの ゆき・よる）
E.window = function (c, x, y, w, h, night) {
  var g = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c.lg('winSky' + (night ? 'n' : ''), [0, 0, 0, 1], night ? [[0, '#1e2a52'], [1, '#4a5a8a']] : [[0, '#9fb0d6'], [1, '#e2e6f2']]) + '"/>';
  g += K.P('M' + x + ' ' + (y + h * 0.7) + 'Q' + (x + w * 0.5) + ' ' + (y + h * 0.6) + ' ' + (x + w) + ' ' + (y + h * 0.72) + 'V' + (y + h) + 'H' + x + 'Z', night ? '#8b98c4' : '#f6f7fb');
  var R = K.rng(x | 0), fl = '';
  for (var i = 0; i < 14; i++) fl += K.Cc(x + R() * w, y + R() * h * 0.7, 2 + R() * 4, '#ffffff', ' opacity="0.8"');
  g += fl;
  var lat = '';
  for (i = 1; i < 4; i++) lat += 'M' + (x + w * i / 4) + ' ' + y + 'v' + h;
  for (i = 1; i < 3; i++) lat += 'M' + x + ' ' + (y + h * i / 3) + 'h' + w;
  g += K.S(lat, '#2e211c', 8) + K.S('M' + x + ' ' + y + 'h' + w + 'v' + h + 'h-' + w + 'Z', '#2e211c', 16);
  return '<g' + c.f('wc') + '>' + g + '</g>';
};
// はの ない き（えだを ランダムに のばす）
E.bareTree = function (c, x, y, h, seed, col, snow) {
  var R = K.rng(seed), d = [], sn = '';
  function br(x0, y0, ang, len, w, depth) {
    var x1 = x0 + Math.cos(ang) * len, y1 = y0 + Math.sin(ang) * len, bend = (R() - 0.5) * len * 0.3;
    var mx = (x0 + x1) / 2 + Math.cos(ang + 1.57) * bend, my = (y0 + y1) / 2 + Math.sin(ang + 1.57) * bend;
    d.push([w, 'M' + r1(x0) + ' ' + r1(y0) + 'Q' + r1(mx) + ' ' + r1(my) + ' ' + r1(x1) + ' ' + r1(y1)]);
    if (snow && w > 4 && Math.cos(ang) !== 0 && Math.abs(Math.sin(ang)) < 0.8) sn += 'M' + r1(x0) + ' ' + r1(y0 - w * 0.4) + 'Q' + r1(mx) + ' ' + r1(my - w * 0.6) + ' ' + r1(x1) + ' ' + r1(y1 - w * 0.3);
    if (depth <= 0) return;
    var n = depth > 2 ? 2 : 2 + (R() < 0.4 ? 1 : 0);
    for (var i = 0; i < n; i++) br(x1, y1, ang + (i - (n - 1) / 2) * (0.5 + R() * 0.4) + (R() - 0.5) * 0.3, len * (0.62 + R() * 0.2), w * 0.66, depth - 1);
  }
  br(x, y, -1.57 + (R() - 0.5) * 0.2, h * 0.36, h * 0.07, 4);
  var s = '', byW = {};
  d.forEach(function (q) { var k = Math.max(2, Math.round(q[0])); byW[k] = (byW[k] || '') + q[1]; });
  Object.keys(byW).forEach(function (k) { s += K.S(byW[k], col || '#4a3c44', k); });
  if (sn) s += K.S(sn, '#f4f6fb', 5, ' opacity="0.85"');
  return s;
};

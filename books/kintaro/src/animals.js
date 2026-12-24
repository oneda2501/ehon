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

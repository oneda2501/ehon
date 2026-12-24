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

// 登場人物（全ページで同じ見た目）
// 基準点 = 足もと中央。scale 1 で人は高さ約 420、いぬ（たち）は約 250。
//  やさしい おじいさん(oji): はげ頭＋白い横がみ、白いまゆ・みじかいあごひげ、あい色のきもの、こげ茶のおび、にっこり目
//  おばあさん(oba): 白いかみのおだんご、ばら色のきもの、クリームのまえかけ、みどりのおび
//  いじわる じいさん(iji): やせて せが高い、はい色のかみ＋ちょんまげ、こい まゆ、からし色のきもの（つぎはぎ）、はい茶のおび
//  とのさま(tono): くろいちょんまげ、むらさきの かみしも（かたが はった）、金のせんす
//  けらい(kerai): あおみどりのきもの、あかい かさ
//  しろ(inu): まっしろな いぬ、ぴんと立った耳（中はももいろ）、くるんとしっぽ、あかい くびわ＋金のすず
var C = (function () {
  'use strict';
  var INK = '#3a2a2c', SKIN = '#f6cfae', SKIN_D = '#e0a888', CHEEK = '#f59a9a';
  var TYPES = {
    oji: { kim: '#4f6f9e', kimL: '#7d9ccb', obi: '#7a4e34', col: '#eef1f4', hr: 62, sy: -250, bw: 70, skin: SKIN },
    oba: { kim: '#c7768d', kimL: '#e7a6b6', obi: '#5c9a7c', col: '#fbf3e6', hr: 60, sy: -238, bw: 66, skin: '#f7d3b4', apron: '#f6ecd6' },
    iji: { kim: '#b99a4c', kimL: '#dcc17a', obi: '#5d5450', col: '#efe7d6', hr: 56, sy: -272, bw: 56, skin: '#efc6a2' },
    tono: { kim: '#6a4a92', kimL: '#9a7cc2', obi: '#d9a84a', col: '#fbf8f2', hr: 58, sy: -258, bw: 66, skin: '#f8d7b8' },
    kerai: { kim: '#3f8a86', kimL: '#78b8b0', obi: '#a8553f', col: '#f4efe4', hr: 54, sy: -236, bw: 58, skin: '#f3cba8' }
  };

  // 腕: 角度は「まっすぐ下」が 0、外へ開くほど +。side: 1=画面の右側、-1=左側
  function armPts(side, sh, a1, a2, L1, L2) {
    var r1 = a1 * Math.PI / 180, r2 = a2 * Math.PI / 180;
    var el = [sh[0] + Math.sin(r1) * L1 * side, sh[1] + Math.cos(r1) * L1];
    var hd = [el[0] + Math.sin(r2) * L2 * side, el[1] + Math.cos(r2) * L2];
    return [sh, el, hd];
  }
  function arm(t, side, sy, a, s) {
    var sh = [side * (t.bw * 0.78), sy + 18];
    var p = armPts(side, sh, a[0], a[1], 64, 56);
    var o = '';
    // 袖（たもと）: 上腕から下にたれる
    var mid = [(p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2];
    var hang = Math.max(0, Math.cos(a[0] * Math.PI / 180)) * 0.5 + 0.5;
    o += K.paint(K.cr([p[0], [mid[0] + side * 14, mid[1] + 6], [p[1][0] + side * 6, p[1][1] + 30 * hang], [mid[0] - side * 4, mid[1] + 40 * hang], [p[0][0] - side * 10, p[0][1] + 18]], true), K.dk(t.kim, 0.12), { op: 0.95 });
    o += K.line(p, K.dk(t.kim, 0.3), 34, 0.55);
    o += K.line(p, t.kim, 29);
    o += K.line([[p[0][0] - 4, p[0][1] - 6], [p[1][0] - 5, p[1][1] - 6]], t.kimL, 9, 0.45);
    o += K.el(p[2][0] - (p[2][0] - p[1][0]) * 0.18, p[2][1] - (p[2][1] - p[1][1]) * 0.18, 15, 15, t.col, 0.95);
    o += K.el(p[2][0], p[2][1], 14, 13, K.ball(t.skin));
    return { svg: o, hand: p[2] };
  }

  function face(t, kind, cx, cy, r, expr, look) {
    var o = '', lx = (look || 0), ex = r * 0.38, ey = cy + r * 0.05;
    // ほお
    o += K.el(cx - r * 0.55 + lx * 0.5, cy + r * 0.32, r * 0.22, r * 0.15, K.soft(CHEEK, 0.75));
    o += K.el(cx + r * 0.55 + lx * 0.5, cy + r * 0.32, r * 0.22, r * 0.15, K.soft(CHEEK, 0.75));
    // 目
    var eyes = '';
    if (expr === 'happy' || expr === 'joy') {
      [-1, 1].forEach(function (sd) {
        eyes += K.line([[cx + sd * ex + lx - r * 0.13, ey + r * 0.02], [cx + sd * ex + lx, ey - r * 0.1], [cx + sd * ex + lx + r * 0.13, ey + r * 0.02]], INK, r * 0.07);
      });
      o += eyes;
    } else if (expr === 'sorry') {
      [-1, 1].forEach(function (sd) {
        eyes += K.line([[cx + sd * ex + lx - r * 0.12, ey - r * 0.02], [cx + sd * ex + lx, ey + r * 0.07], [cx + sd * ex + lx + r * 0.12, ey - r * 0.02]], INK, r * 0.065);
      });
      o += eyes;
    } else {
      var big = expr === 'surprised' ? 1.25 : 1;
      [-1, 1].forEach(function (sd) {
        var x = cx + sd * ex + lx;
        eyes += K.el(x, ey, r * 0.085 * big, r * 0.11 * big, INK);
        eyes += K.el(x - r * 0.03, ey - r * 0.045, r * 0.035, r * 0.04, '#fff', 0.95);
      });
      o += '<g class="hs-blink">' + eyes + '</g>';
    }
    // まゆ
    var bc = kind === 'oji' || kind === 'oba' ? '#f5f3ee' : kind === 'iji' ? '#4a3f3f' : '#3c302e';
    [-1, 1].forEach(function (sd) {
      var x = cx + sd * ex + lx, y = ey - r * 0.3;
      var tilt = kind === 'iji' && (expr === 'grumpy' || expr == null) ? -0.14 : expr === 'sorry' || expr === 'surprised' ? 0.12 : 0.06;
      var w = kind === 'oji' ? r * 0.18 : r * 0.14;
      o += K.stroke([[x - sd * w, y + tilt * r * 0.5 * -1 + (kind === 'oji' ? r * 0.02 : 0)], [x, y - r * 0.04], [x + sd * w, y + tilt * r * 0.5 + (kind === 'oji' ? r * 0.08 : 0)]], kind === 'oji' ? r * 0.12 : r * 0.08, r * 0.04, bc, kind === 'oji' || kind === 'oba' ? 0.95 : 0.85);
    });
    // はな
    if (kind === 'iji') o += K.paint(K.cr([[cx + lx - r * 0.06, cy + r * 0.05], [cx + lx + r * 0.05, cy + r * 0.28], [cx + lx - r * 0.1, cy + r * 0.32]], true), K.dk(t.skin, 0.12), { op: 0.8 });
    else o += K.el(cx + lx, cy + r * 0.24, r * 0.1, r * 0.08, K.ball(K.dk(t.skin, 0.08)), 0.9);
    // くち
    var my = cy + r * 0.48, mx = cx + lx;
    if (expr === 'open' || expr === 'surprised' || expr === 'joy') {
      o += K.paint(K.blob(mx, my + r * 0.04, r * (expr === 'surprised' ? 0.09 : 0.13), r * (expr === 'surprised' ? 0.11 : 0.09), 0.1, 6), '#b4545c');
      o += K.el(mx, my + r * 0.09, r * 0.06, r * 0.03, '#f08a8a', 0.8);
    } else if (expr === 'grumpy' || (kind === 'iji' && expr == null)) {
      o += K.line([[mx - r * 0.12, my + r * 0.06], [mx, my - r * 0.01], [mx + r * 0.12, my + r * 0.06]], '#8a4a44', r * 0.05);
    } else if (expr === 'sorry') {
      o += K.line([[mx - r * 0.08, my + r * 0.03], [mx + r * 0.08, my + r * 0.03]], '#8a4a44', r * 0.045);
    } else {
      o += K.line([[mx - r * 0.13, my - r * 0.02], [mx, my + r * 0.07], [mx + r * 0.13, my - r * 0.02]], '#9a4a4c', r * 0.05);
    }
    return o;
  }

  // 人物
  // o: {type, s, arms:{l:[a1,a2], r:[a1,a2]}, expr, look, kneel, flip, hold:{r:'...', l:'...'}, tap, cls}
  function person(x, y, s, o) {
    o = o || {};
    var t = TYPES[o.type || 'oji'], kind = o.type || 'oji';
    var sy = t.sy, bw = t.bw, hr = t.hr, kneel = !!o.kneel;
    if (kneel) sy = sy + 92;
    var hy = sy - hr * 1.02, out = '', back = '', front = '';
    var A = o.arms || {};
    var al = A.l || [16, 8], ar = A.r || [16, 8];
    // 影
    out += K.shadow(0, 2, kneel ? 150 : 120, 22, 0.32);
    // 体（きもの）
    var body;
    if (kneel) body = K.mirror([[0, sy - 8], [bw * 0.55, sy - 2], [bw * 0.92, sy + 22], [bw * 1.05, sy + 80], [bw * 1.45, -40], [bw * 1.6, -10], [bw * 1.2, 2], [0, 4]]);
    else body = K.mirror([[0, sy - 8], [bw * 0.55, sy - 2], [bw * 0.9, sy + 20], [bw * 1.02, sy + 90], [bw * 1.06, sy + 170], [bw * 1.14, -26], [bw * 1.1, -6], [bw * 0.6, 0], [0, 2]]);
    var kimG = K.lg([[0, t.kimL], [0.35, t.kim], [1, K.dk(t.kim, 0.18)]], 0, 0, 0.35, 1);
    var bodyD = K.cr(body, true);
    // かみしも（とのさま）
    if (kind === 'tono') {
      back += K.paint(K.cr([[-bw * 0.4, sy + 2], [-bw * 1.75, sy - 6], [-bw * 1.55, sy + 30], [-bw * 0.7, sy + 70]], true), K.lg([[0, '#8a6ab4'], [1, '#5a3c82']]), { rim: '#3e2a5a', rw: 3, ro: 0.3 });
      back += K.paint(K.cr([[bw * 0.4, sy + 2], [bw * 1.75, sy - 6], [bw * 1.55, sy + 30], [bw * 0.7, sy + 70]], true), K.lg([[0, '#8a6ab4'], [1, '#5a3c82']]), { rim: '#3e2a5a', rw: 3, ro: 0.3 });
    }
    // 足（たび＋ぞうり）
    if (!kneel) {
      [-1, 1].forEach(function (sd) {
        out += K.el(sd * bw * 0.42, -4, bw * 0.34, 9, '#8a6448', 0.9);
        out += K.el(sd * bw * 0.4, -12, bw * 0.26, 12, K.ball('#f8f6f0'));
      });
    }
    // 後ろの腕
    var la = arm(t, -1, sy, al, s), ra = arm(t, 1, sy, ar, s);
    var lBack = al[0] < 25 && al[1] < -40, rBack = ar[0] < 25 && ar[1] < -40; // 体の前を通る腕は手前に
    out += back;
    out += K.paint(bodyD, kimG, { rim: K.dk(t.kim, 0.3), rw: 3.5, ro: 0.45, dbl: [6, 4, K.dk(t.kim, 0.15), 0.4] });
    // 光と陰のにじみ
    out += K.el(-bw * 0.4, sy + 70, bw * 0.45, bw * 1.1, K.soft(t.kimL, 0.45));
    out += K.el(bw * 0.6, (sy - 20) / 2, bw * 0.5, -sy * 0.45, K.soft(K.dk(t.kim, 0.35), 0.35));
    // もよう（すそのぼかし・つぎはぎ）
    if (kind === 'iji') {
      out += K.paint(K.blob(bw * 0.45, sy + 210, 16, 14, 0.15, 5, 8), '#8f7c4e', { rim: '#6e5a3a', rw: 2, ro: 0.5 });
      out += K.paint(K.blob(-bw * 0.6, sy + 140, 13, 12, 0.15, 5, -10), '#9e8a5c', { rim: '#6e5a3a', rw: 2, ro: 0.5 });
    } else if (kind === 'oji') {
      for (var i = 0; i < 7; i++) out += K.el(K.rnd(-bw, bw) * 0.9, K.rnd(sy + 130, -30), 4, 4, '#dde6f4', 0.55);
    } else if (kind === 'oba') {
      for (var j = 0; j < 9; j++) out += K.el(K.rnd(-bw, bw) * (kneel ? 1.2 : 0.9), K.rnd(sy + 30, -30), 4.5, 4.5, '#fbe3ea', 0.7);
    } else if (kind === 'tono') {
      out += K.paint(K.cr([[-bw * 0.95, sy + 120], [bw * 0.95, sy + 120], [bw * 1.12, -20], [-bw * 1.12, -20]], true), K.lg([[0, '#7b5aa6'], [1, '#4e3474']]), { op: 0.9 });
      for (var q = 0; q < 6; q++) out += K.el(K.rnd(-bw, bw) * 0.8, K.rnd(sy + 140, -40), 5, 5, '#e8c46a', 0.75);
      out += K.line([[0, sy + 125], [0, -10]], '#3e2a5a', 3, 0.4);
    }
    // まえかけ（おばあさん）
    if (t.apron) {
      var ap = kneel ? K.cr([[-bw * 0.8, sy + 90], [bw * 0.8, sy + 90], [bw * 1.25, -20], [-bw * 1.25, -20]], true) : K.cr([[-bw * 0.75, sy + 100], [bw * 0.75, sy + 100], [bw * 0.9, -40], [-bw * 0.9, -40]], true);
      out += K.paint(ap, K.lg([[0, '#fffaf0'], [1, '#eadcc0']]), { rim: '#c9b58f', rw: 2.5, ro: 0.4 });
    }
    // えり（V字）
    out += K.paint(K.cr([[-bw * 0.42, sy - 6], [bw * 0.42, sy - 6], [0, sy + 70]], true, 0.4), t.col, { op: 0.95 });
    out += K.stroke([[-bw * 0.4, sy - 4], [-bw * 0.1, sy + 40], [bw * 0.22, sy + 80]], 14, 12, K.dk(t.col, 0.12), 0.9);
    out += K.stroke([[bw * 0.4, sy - 4], [bw * 0.18, sy + 30], [-bw * 0.02, sy + 64]], 12, 10, K.dk(t.col, 0.06), 0.8);
    // おび
    var oy = sy + 82;
    out += K.paint(K.cr([[-bw * 1.0, oy], [0, oy + 6], [bw * 1.0, oy], [bw * 1.03, oy + 28], [0, oy + 34], [-bw * 1.03, oy + 28]], true), K.lg([[0, K.lt(t.obi, 0.2)], [1, K.dk(t.obi, 0.15)]]), { rim: K.dk(t.obi, 0.3), rw: 2.5, ro: 0.4 });
    if (lBack) front += la.svg; else out += la.svg;
    if (rBack) front += ra.svg; else out += ra.svg;
    // 首
    out += K.el(0, sy - 8, hr * 0.32, hr * 0.25, K.dk(t.skin, 0.1));
    // 頭
    var head = '';
    if (kind === 'oba') head += K.el(0, hy - hr * 0.95, hr * 0.42, hr * 0.34, K.ball('#f3f1ec', '#ffffff', '#c9cdd6'));
    if (kind === 'iji' || kind === 'tono' || kind === 'kerai') {
      // ちょんまげ
      head += K.paint(K.cr([[-hr * 0.1, hy - hr * 0.86], [hr * 0.04, hy - hr * 1.3], [hr * 0.2, hy - hr * 1.28], [hr * 0.14, hy - hr * 0.9]], true), kind === 'iji' ? '#5a5250' : '#2e2628', { op: 0.95 });
    }
    // 耳
    head += K.el(-hr * 0.98, hy + hr * 0.1, hr * 0.18, hr * 0.24, K.ball(t.skin));
    head += K.el(hr * 0.98, hy + hr * 0.1, hr * 0.18, hr * 0.24, K.ball(t.skin));
    var hshape = kind === 'iji' ? K.blob(0, hy, hr * 0.92, hr * 1.04, 0.03, 10) : K.blob(0, hy, hr, hr * 0.96, 0.03, 10);
    head += K.paint(hshape, K.ball(t.skin, K.lt(t.skin, 0.5), K.dk(t.skin, 0.12)), { rim: K.dk(t.skin, 0.3), rw: 2.5, ro: 0.45 });
    // 髪
    if (kind === 'oji') {
      [-1, 1].forEach(function (sd) {
        head += K.paint(K.blob(sd * hr * 0.86, hy - hr * 0.12, hr * 0.26, hr * 0.36, 0.2, 8), K.ball('#f4f4f2', '#ffffff', '#c8ced8'));
        head += K.paint(K.blob(sd * hr * 0.72, hy - hr * 0.42, hr * 0.18, hr * 0.16, 0.2, 7), '#f2f2f0', { op: 0.9 });
      });
      head += K.el(-hr * 0.3, hy - hr * 0.55, hr * 0.32, hr * 0.18, K.soft('#fffaf2', 0.8));
    } else if (kind === 'oba') {
      head += K.paint(K.cr([[-hr * 1.02, hy + hr * 0.1], [-hr * 0.9, hy - hr * 0.6], [-hr * 0.3, hy - hr * 1.0], [hr * 0.3, hy - hr * 1.0], [hr * 0.9, hy - hr * 0.6], [hr * 1.02, hy + hr * 0.1], [hr * 0.75, hy - hr * 0.35], [hr * 0.1, hy - hr * 0.6], [0, hy - hr * 0.5], [-hr * 0.1, hy - hr * 0.6], [-hr * 0.75, hy - hr * 0.35]], true), K.lg([[0, '#ffffff'], [1, '#d8dce4']]), { rim: '#b8bcc8', rw: 2, ro: 0.35 });
      head += K.el(hr * 0.42, hy - hr * 1.12, hr * 0.06, hr * 0.06, '#d9536a');
      head += K.line([[hr * 0.1, hy - hr * 1.0], [hr * 0.45, hy - hr * 1.14]], '#b77a4a', 4);
    } else if (kind === 'iji') {
      head += K.paint(K.cr([[-hr * 0.95, hy + hr * 0.25], [-hr * 0.98, hy - hr * 0.35], [-hr * 0.55, hy - hr * 0.8], [-hr * 0.4, hy - hr * 0.55], [-hr * 0.78, hy - hr * 0.1], [-hr * 0.82, hy + hr * 0.3]], true), '#6a6160');
      head += K.paint(K.cr([[hr * 0.95, hy + hr * 0.25], [hr * 0.98, hy - hr * 0.35], [hr * 0.55, hy - hr * 0.8], [hr * 0.4, hy - hr * 0.55], [hr * 0.78, hy - hr * 0.1], [hr * 0.82, hy + hr * 0.3]], true), '#6a6160');
      head += K.paint(K.cr([[-hr * 0.55, hy - hr * 0.82], [0, hy - hr * 1.02], [hr * 0.55, hy - hr * 0.82], [0, hy - hr * 0.88]], true), '#6a6160', { op: 0.5 });
    } else {
      head += K.paint(K.cr([[-hr * 1.0, hy + hr * 0.2], [-hr * 0.95, hy - hr * 0.5], [-hr * 0.45, hy - hr * 0.92], [hr * 0.45, hy - hr * 0.92], [hr * 0.95, hy - hr * 0.5], [hr * 1.0, hy + hr * 0.2], [hr * 0.78, hy - hr * 0.2], [hr * 0.5, hy - hr * 0.55], [-hr * 0.5, hy - hr * 0.55], [-hr * 0.78, hy - hr * 0.2]], true), K.lg([[0, '#4a3e40'], [1, '#2a2224']]), { op: 0.95 });
      head += K.el(0, hy - hr * 0.72, hr * 0.42, hr * 0.15, '#f0d6c0', 0.55); // そりあげ
    }
    head += face(t, kind, 0, hy, hr, o.expr, o.look);
    // ひげ
    if (kind === 'oji') {
      head += K.paint(K.cr([[-hr * 0.38, hy + hr * 0.58], [0, hy + hr * 0.66], [hr * 0.38, hy + hr * 0.58], [hr * 0.2, hy + hr * 0.98], [0, hy + hr * 1.16], [-hr * 0.2, hy + hr * 0.98]], true), K.lg([[0, '#ffffff'], [1, '#d5dae4']]), { rim: '#aeb4c2', rw: 2, ro: 0.4 });
      head += K.stroke([[-hr * 0.3, hy + hr * 0.42], [-hr * 0.08, hy + hr * 0.36], [0, hy + hr * 0.4]], 3, 10, '#f6f6f4', 0.95);
      head += K.stroke([[hr * 0.3, hy + hr * 0.42], [hr * 0.08, hy + hr * 0.36], [0, hy + hr * 0.4]], 3, 10, '#f6f6f4', 0.95);
    } else if (kind === 'iji') {
      head += K.stroke([[-hr * 0.32, hy + hr * 0.5], [-hr * 0.12, hy + hr * 0.36], [0, hy + hr * 0.38]], 2, 7, '#5a5250', 0.9);
      head += K.stroke([[hr * 0.32, hy + hr * 0.5], [hr * 0.12, hy + hr * 0.36], [0, hy + hr * 0.38]], 2, 7, '#5a5250', 0.9);
    }
    // 頭のあかるいところ
    head += K.el(-hr * 0.35, hy - hr * 0.4, hr * 0.25, hr * 0.16, K.soft('#fff8ee', 0.6));
    out += '<g' + (o.headTilt ? ' transform="rotate(' + o.headTilt + ' 0 ' + K.f(hy + hr) + ')"' : '') + '>' + head + '</g>';
    out += front;
    // 持ち物
    var hands = { l: la.hand, r: ra.hand };
    if (o.hold) out += o.hold(hands, s) || '';
    var inner = '<g class="hs-br">' + out + '</g>';
    var g = '<g' + K.F('wcc') + '>' + inner + '</g>';
    if (o.tap) g = '<g class="tap">' + g + '</g>';
    var tr = 'translate(' + K.f(x) + ' ' + K.f(y) + ') scale(' + (o.flip ? -s : s) + ' ' + s + ')';
    return { svg: '<g transform="' + tr + '">' + g + '</g>', hands: hands, map: function (p) { return [x + p[0] * (o.flip ? -s : s), y + p[1] * s]; } };
  }

  // ---------- いぬ（しろ） ----------
  var DOG = { c: '#fbfaf6', sh: '#cfd5e2', warm: '#fff3df', ear: '#f3b8b8' };
  function dog(x, y, s, o) {
    o = o || {};
    var pose = o.pose || 'stand', out = '', legs = [], farLegs = [];
    var head = [88, -170], body = { cx: -5, cy: -110, rx: 92, ry: 52, rot: 0 }, tail = [-88, -132];
    var legW = 26;
    if (pose === 'stand' || pose === 'bark') {
      farLegs = [[[-46, -95], [-44, -50], [-42, -10]], [[70, -95], [72, -50], [74, -10]]];
      legs = [[[-66, -95], [-70, -50], [-68, -10]], [[48, -95], [50, -50], [50, -10]]];
      if (pose === 'bark') { head = [94, -188]; legs[1] = [[48, -95], [72, -66], [96, -58]]; }
    } else if (pose === 'dig') {
      head = [104, -132]; body = { cx: -10, cy: -122, rx: 90, ry: 50, rot: 12 };
      tail = [-88, -160];
      farLegs = [[[-50, -110], [-52, -60], [-50, -10]], [[74, -96], [96, -60], [112, -20]]];
      legs = [[[-70, -110], [-74, -60], [-72, -10]], [[52, -96], [64, -50], [86, -18]]];
    } else if (pose === 'run') {
      head = [96, -182]; body = { cx: -5, cy: -122, rx: 96, ry: 48, rot: -4 };
      farLegs = [[[-50, -105], [-90, -70], [-118, -46]], [[66, -108], [104, -84], [130, -70]]];
      legs = [[[-66, -100], [-84, -54], [-108, -26]], [[48, -104], [86, -62], [112, -40]]];
    } else if (pose === 'sit') {
      head = [52, -210]; body = { cx: -8, cy: -100, rx: 66, ry: 78, rot: 22 };
      tail = [-74, -40];
      farLegs = [[[44, -110], [52, -60], [54, -10]]];
      legs = [[[24, -110], [28, -60], [30, -10]]];
    } else if (pose === 'jump') {
      head = [96, -230]; body = { cx: -5, cy: -160, rx: 92, ry: 50, rot: -16 };
      tail = [-90, -150];
      farLegs = [[[-46, -140], [-80, -100], [-100, -80]], [[70, -160], [100, -140], [118, -150]]];
      legs = [[[-66, -140], [-90, -96], [-112, -74]], [[48, -160], [80, -126], [104, -128]]];
    }
    var fur = K.ball(DOG.c, '#ffffff', DOG.sh);
    out += K.shadow(10, 2, 120, 18, 0.3);
    // 遠い脚
    farLegs.forEach(function (L) { out += K.line(L, '#dfe3ea', legW); out += K.el(L[2][0] + 6, L[2][1] + 2, 17, 10, '#e2e5ec'); });
    // しっぽ（くるん）
    var tx = tail[0], ty = tail[1];
    var tailS = K.line([[tx + 20, ty + 10], [tx - 16, ty - 22], [tx - 12, ty - 62], [tx + 18, ty - 70], [tx + 26, ty - 46], [tx + 8, ty - 36]], DOG.c, 24) +
      K.line([[tx - 12, ty - 30], [tx - 6, ty - 58], [tx + 14, ty - 62]], DOG.warm, 8, 0.7);
    if (pose === 'sit') tailS = K.line([[tx + 20, ty], [tx - 30, ty + 10], [tx - 50, ty - 10], [tx - 40, ty - 32]], DOG.c, 24);
    out += '<g class="' + (o.wag === false ? '' : 'hs-wag') + '">' + tailS + '</g>';
    // 体
    out += K.paint(K.blob(body.cx, body.cy, body.rx, body.ry, 0.04, 10, body.rot), fur, { rim: '#9fa8ba', rw: 3, ro: 0.45, dbl: [4, 6, '#dfe4ee', 0.5] });
    out += K.el(body.cx - 10, body.cy + body.ry * 0.5, body.rx * 0.7, body.ry * 0.35, K.soft('#c4cbdc', 0.45));
    out += K.el(body.cx - 20, body.cy - body.ry * 0.45, body.rx * 0.6, body.ry * 0.3, K.soft('#fff6e6', 0.9));
    if (pose === 'sit') out += K.paint(K.blob(-18, -46, 58, 44, 0.06, 9), fur, { rim: '#a7afc0', rw: 3, ro: 0.4 }) + K.el(-6, -6, 30, 11, '#eef0f4');
    // 近い脚
    legs.forEach(function (L) {
      out += K.line(L, DOG.c, legW);
      out += K.line([[L[0][0] - 6, L[0][1]], [L[1][0] - 7, L[1][1]]], '#ffffff', 7, 0.8);
      out += K.paint(K.blob(L[2][0] + 6, L[2][1] + 2, 18, 11, 0.06, 7), K.ball(DOG.c, '#fff', '#d6dbe6'), { rim: '#a5adbd', rw: 2, ro: 0.4 });
    });
    // むね
    out += K.paint(K.blob(head[0] - 34, head[1] + 62, 40, 46, 0.08, 8), K.ball('#ffffff', '#ffffff', '#dfe3ec'));
    // くびわ＋すず
    out += K.line([[head[0] - 52, head[1] + 28], [head[0] - 30, head[1] + 48], [head[0] + 4, head[1] + 50]], '#d94b4b', 13);
    out += K.line([[head[0] - 50, head[1] + 25], [head[0] - 30, head[1] + 44], [head[0] + 2, head[1] + 46]], '#f08080', 4, 0.6);
    out += K.el(head[0] - 22, head[1] + 62, 10, 10, K.ball('#f2c14e', '#fff3b0', '#b88a2a'));
    // 頭
    var hx = head[0], hy = head[1], h = '';
    var earFar = K.cr([[hx - 36, hy - 24], [hx - 34, hy - 70], [hx - 4, hy - 38]], true, 0.5);
    var earNear = K.cr([[hx - 8, hy - 36], [hx + 14, hy - 78], [hx + 32, hy - 32]], true, 0.5);
    h += K.paint(earFar, '#eceff4', { rim: '#a5adbd', rw: 2.5, ro: 0.4 });
    h += K.paint(K.cr([[hx - 30, hy - 32], [hx - 30, hy - 58], [hx - 12, hy - 38]], true, 0.5), DOG.ear, { op: 0.8 });
    h += K.paint(K.blob(hx, hy, 54, 48, 0.03, 10), fur, { rim: '#9fa8ba', rw: 3, ro: 0.45 });
    h += K.paint(earNear, fur, { rim: '#a5adbd', rw: 2.5, ro: 0.45 });
    h += K.paint(K.cr([[hx - 1, hy - 40], [hx + 13, hy - 66], [hx + 24, hy - 38]], true, 0.5), DOG.ear, { op: 0.85 });
    // マズル
    h += K.paint(K.blob(hx + 40, hy + 16, 32, 23, 0.05, 8), K.ball('#ffffff', '#ffffff', '#e2e5ee'), { rim: '#b5bccb', rw: 2, ro: 0.35 });
    h += K.el(hx + 66, hy + 6, 10, 8, K.ball('#3a3236', '#6a5e62', '#1e181a'));
    h += K.el(hx + 63, hy + 3, 3, 2, '#fff', 0.8);
    // くち
    if (pose === 'bark' || o.open) {
      h += K.paint(K.cr([[hx + 36, hy + 26], [hx + 62, hy + 24], [hx + 58, hy + 44], [hx + 42, hy + 46]], true), '#c2585e');
      h += K.el(hx + 50, hy + 40, 9, 5, '#f39a9a');
    } else {
      h += K.line([[hx + 40, hy + 30], [hx + 50, hy + 34], [hx + 60, hy + 26]], '#8a5a5a', 3);
    }
    // 目
    if (o.expr === 'happy') h += K.line([[hx + 6, hy - 4], [hx + 15, hy - 13], [hx + 24, hy - 4]], INK, 4.5);
    else if (o.expr === 'sad') h += K.line([[hx + 6, hy - 10], [hx + 15, hy - 4], [hx + 24, hy - 9]], INK, 4) + K.el(hx + 22, hy + 4, 3, 5, '#bfe2f8', 0.9);
    else h += '<g class="hs-blink">' + K.el(hx + 15, hy - 6, 7, 9, INK) + K.el(hx + 12, hy - 10, 3, 3.4, '#fff') + '</g>';
    h += K.el(hx + 16, hy + 20, 13, 8, K.soft(CHEEK, 0.75));
    h += K.el(hx - 18, hy - 22, 20, 12, K.soft('#fff8ec', 0.9));
    out += '<g' + (o.headTilt ? ' transform="rotate(' + o.headTilt + ' ' + hx + ' ' + (hy + 40) + ')"' : '') + '>' + h + '</g>';
    var inner = '<g class="hs-br">' + out + '</g>';
    var g = '<g' + K.F('wcc') + '>' + inner + '</g>';
    if (o.tap) g = '<g class="tap">' + g + '</g>';
    return '<g transform="translate(' + K.f(x) + ' ' + K.f(y) + ') scale(' + (o.flip ? -s : s) + ' ' + s + ')">' + g + '</g>';
  }

  // ---------- 小物 ----------
  function hoe(x0, y0, x1, y1) { // 柄の両端。x1,y1 側に刃
    var dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy), ux = dx / l, uy = dy / l;
    var o = K.line([[x0, y0], [x1, y1]], '#a87a4e', 11) + K.line([[x0 - uy * 2, y0 + ux * 2], [x1 - uy * 2, y1 + ux * 2]], '#d8ae7e', 3, 0.6);
    var bx = x1 + ux * 4, by = y1 + uy * 4, nx = -uy, ny = ux; // 刃は柄に直角
    o += K.paint(K.cr([[bx, by], [bx + nx * 46 + ux * 8, by + ny * 46 + uy * 8], [bx + nx * 52 - ux * 14, by + ny * 52 - uy * 14], [bx - ux * 18, by - uy * 18]], true, 0.5), K.lg([[0, '#9aa2ac'], [1, '#5f6670']]), { rim: '#4a5058', rw: 2, ro: 0.5 });
    return o;
  }
  function koban(x, y, r, rot) {
    return '<g transform="rotate(' + K.f(rot || 0) + ' ' + K.f(x) + ' ' + K.f(y) + ')">' + K.el(x, y, r * 0.62, r, K.ball('#f2c04a', '#fff2a8', '#b6862a')) +
      K.el(x, y, r * 0.42, r * 0.78, 'none', 1, ' stroke="#c99a36" stroke-width="' + K.f1(r * 0.08) + '" stroke-opacity="0.7"') +
      K.line([[x - r * 0.25, y - r * 0.3], [x + r * 0.25, y - r * 0.3]], '#c48f30', r * 0.07, 0.7) + K.line([[x - r * 0.25, y + r * 0.3], [x + r * 0.25, y + r * 0.3]], '#c48f30', r * 0.07, 0.7) +
      K.el(x - r * 0.2, y - r * 0.45, r * 0.12, r * 0.25, '#fffbe0', 0.85) + '</g>';
  }
  function usu(x, y, s, o) { // 木のうす
    o = o || {};
    var g = '';
    g += K.shadow(0, 4, 110, 18, 0.35);
    g += K.paint(K.cr([[-80, -150], [80, -150], [70, -90], [86, -6], [-86, -6], [-70, -90]], true, 0.8), K.lg([[0, '#c48a56'], [0.5, '#a56b3c'], [1, '#7c4e2c']], 0, 0, 1, 0), { rim: '#5c3820', rw: 3, ro: 0.45 });
    g += '<g' + K.F('dryv') + ' opacity="0.55">' + K.paint(K.cr([[-78, -148], [78, -148], [68, -90], [84, -8], [-84, -8], [-68, -90]], true, 0.8), '#6a4226') + '</g>';
    g += K.el(0, -150, 80, 22, K.lg([[0, '#e0b07e'], [1, '#b47a48']]));
    g += K.el(0, -148, 58, 14, o.inside || '#f8f4ec');
    if (!o.inside) g += K.el(-10, -152, 30, 6, '#ffffff', 0.8);
    return '<g transform="translate(' + K.f(x) + ' ' + K.f(y) + ') scale(' + s + ')"><g' + K.F('wcc') + '>' + g + '</g></g>';
  }
  function kine(x0, y0, x1, y1) { // きね（柄の端→頭）
    var o = K.line([[x0, y0], [x1, y1]], '#b78654', 12);
    var dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy), nx = -dy / l, ny = dx / l;
    o += K.line([[x1 - nx * 42, y1 - ny * 42], [x1 + nx * 42, y1 + ny * 42]], '#a06d3e', 40);
    o += K.line([[x1 - nx * 40 - dx / l * 8, y1 - ny * 40 - dy / l * 8], [x1 + nx * 40 - dx / l * 8, y1 + ny * 40 - dy / l * 8]], '#d0a070', 8, 0.6);
    return o;
  }
  function zaru(x, y, r, ash) { // かご（はいいり）
    var g = K.paint(K.cr([[x - r, y - r * 0.3], [x + r, y - r * 0.3], [x + r * 0.7, y + r * 0.35], [x - r * 0.7, y + r * 0.35]], true), K.lg([[0, '#e0c088'], [1, '#a88450']]), { rim: '#7a5a34', rw: 2.5, ro: 0.5 });
    for (var i = -3; i <= 3; i++) g += K.line([[x + i * r * 0.26, y - r * 0.26], [x + i * r * 0.19, y + r * 0.3]], '#8e6a3c', 2, 0.45);
    if (ash) g += K.el(x, y - r * 0.32, r * 0.9, r * 0.22, K.ball('#cfcac6', '#f0eeec', '#8e8884'));
    g += K.el(x, y - r * 0.3, r, r * 0.16, 'none', 1, ' stroke="#c49a5e" stroke-width="5"');
    return g;
  }
  function frog(x, y, s) {
    var g = K.el(0, -24, 34, 24, K.ball('#7cc06a', '#b8e8a0', '#4c8a46'));
    g += K.el(-16, -46, 12, 12, K.ball('#86c874', '#c8f0b0', '#4c8a46')) + K.el(16, -46, 12, 12, K.ball('#86c874', '#c8f0b0', '#4c8a46'));
    g += K.el(-16, -47, 6, 7, INK) + K.el(16, -47, 6, 7, INK) + K.el(-18, -50, 2.4, 2.4, '#fff') + K.el(14, -50, 2.4, 2.4, '#fff');
    g += K.line([[-12, -24], [0, -18], [12, -24]], '#3e6a3a', 3);
    g += K.el(-24, -22, 7, 4, K.soft(CHEEK, 0.7)) + K.el(24, -22, 7, 4, K.soft(CHEEK, 0.7));
    g += K.el(0, -12, 22, 9, '#e8f4c8', 0.7);
    g += K.line([[-28, -8], [-44, 0]], '#6aae5a', 10) + K.line([[28, -8], [44, 0]], '#6aae5a', 10);
    return '<g transform="translate(' + K.f(x) + ' ' + K.f(y) + ') scale(' + s + ')"><g' + K.F('wcc') + '>' + g + '</g></g>';
  }
  function house(x, y, s, o) { // わらぶきの家（基準: 地面の中央）
    o = o || {};
    var g = '', roof = o.roof || '#c9a568', wall = o.wall || '#efe2c6';
    g += K.shadow(0, 6, 330, 30, 0.3);
    // かべ
    g += K.paint('M-250 -190 L250 -190 L250 0 L-250 0Z', K.lg([[0, wall], [1, K.dk(wall, 0.12)]]), { rim: K.dk(wall, 0.3), rw: 3, ro: 0.35 });
    // 柱
    [-250, -90, 90, 250].forEach(function (px) { g += K.stroke([[px, -195], [px, -100], [px, 0]], 18, 18, '#7a5236', 0.9); });
    g += K.stroke([[-255, -120], [0, -122], [255, -120]], 12, 12, '#7a5236', 0.85);
    // しょうじ（あかり）
    var win = o.night ? '#ffd98a' : '#fbf3dc';
    g += K.paint('M-80 -112 L80 -112 L80 -8 L-80 -8Z', K.lg([[0, win], [1, K.dk(win, 0.1)]]));
    for (var i = -1; i <= 1; i++) g += K.line([[i * 40, -112], [i * 40, -8]], '#a07a52', 3, 0.7);
    g += K.line([[-80, -60], [80, -60]], '#a07a52', 3, 0.7);
    if (o.night) g += K.el(0, -60, 160, 90, K.soft('#ffcf6a', 0.6));
    // 入り口
    g += K.paint('M-230 -110 L-110 -110 L-110 -4 L-230 -4Z', '#5a4030', { op: 0.85 });
    g += K.paint('M110 -110 L230 -110 L230 -4 L110 -4Z', K.lg([[0, '#d7c4a0'], [1, '#bba57e']]));
    // えんがわ
    g += K.paint('M-270 -10 L270 -10 L262 14 L-262 14Z', '#8e6444');
    // やね（わらぶき）
    var roofD = K.cr([[-330, -170], [-220, -330], [-110, -420], [110, -420], [220, -330], [330, -170], [0, -158]], true, 0.35);
    g += K.paint(roofD, K.lg([[0, K.lt(roof, 0.15)], [0.7, roof], [1, K.dk(roof, 0.25)]]), { rim: K.dk(roof, 0.35), rw: 4, ro: 0.45, dbl: [0, 8, K.dk(roof, 0.3), 0.5] });
    g += '<g' + K.F('dryv') + ' opacity="0.7">' + K.paint(roofD, K.dk(roof, 0.35)) + '</g>';
    g += '<g' + K.F('dry') + ' opacity="0.45">' + K.paint(roofD, K.lt(roof, 0.4)) + '</g>';
    // 屋根の棟
    g += K.paint('M-120 -440 L120 -440 L114 -410 L-114 -410Z', K.dk(roof, 0.35));
    if (o.patch) { g += K.paint(K.blob(140, -280, 40, 30, 0.2, 6), '#9a8a6a', { rim: '#6a5a40', rw: 2, ro: 0.5 }); g += K.paint(K.blob(-170, -230, 30, 22, 0.2, 6), '#8e7e5a', { op: 0.9 }); }
    if (o.snow) g += K.paint(K.cr([[-320, -178], [-220, -334], [-110, -424], [110, -424], [220, -334], [320, -178], [250, -200], [100, -380], [-100, -380], [-250, -200]], true, 0.4), '#f7f9fd', { op: 0.92, rim: '#c4cfe0', rw: 3, ro: 0.4 });
    return '<g transform="translate(' + K.f(x) + ' ' + K.f(y) + ') scale(' + s + ')">' + g + '</g>';
  }
  function fence(x0, x1, y, h) { // たけがき
    var g = '';
    for (var x = x0; x < x1; x += K.rnd(20, 26)) g += K.stroke([[x, y], [x + K.rnd(-2, 2), y - h * 0.5], [x + K.rnd(-3, 3), y - h * K.rnd(0.92, 1.05)]], 14, 12, K.jit('#b9a46a', 10), 0.95);
    g += K.stroke([[x0 - 10, y - h * 0.3], [(x0 + x1) / 2, y - h * 0.32], [x1 + 10, y - h * 0.3]], 9, 9, '#8a7444');
    g += K.stroke([[x0 - 10, y - h * 0.75], [(x0 + x1) / 2, y - h * 0.77], [x1 + 10, y - h * 0.75]], 9, 9, '#8a7444');
    return g;
  }
  function fire(x, y, s) { // たきび（ゆらぐ ほのおを 何枚も かさねる）
    var g = K.glow(0, -80, 260, '#ffb04a', 0.55);
    g += K.line([[-80, -8], [70, -34]], '#7a4a2c', 22) + K.line([[80, -6], [-60, -36]], '#6a3e24', 22) + K.line([[-30, -4], [40, -40]], '#5e3620', 18);
    var fl = '';
    [[-38, 120, 0.7, '#e8683a'], [30, 140, 0.75, '#ef7a3a'], [0, 200, 0.85, '#ff9a40'], [-14, 150, 0.9, '#ffc455'], [10, 110, 0.95, '#ffe07a'], [0, 70, 1, '#fff4c0']].forEach(function (q, i) {
      var cx = q[0], h = q[1], w = h * 0.42, tp = K.rnd(-14, 14);
      fl += '<g class="hs-flick" style="animation-delay:' + (-i * 0.23).toFixed(2) + 's;animation-duration:' + (0.7 + i * 0.09).toFixed(2) + 's">' +
        K.paint(K.cr([[cx, -6], [cx - w * 0.95, -30], [cx - w * 1.05, -h * 0.28], [cx - w * 0.55, -h * 0.56], [cx - w * 0.05 + tp * 0.5, -h * 0.8], [cx + tp, -h], [cx + w * 0.35, -h * 0.66], [cx + w * 0.85, -h * 0.42], [cx + w * 1.0, -h * 0.18], [cx + w * 0.8, -26]], true), q[3], { op: q[2] }) + '</g>';
    });
    g += '<g' + K.F('wcc') + '>' + fl + '</g>';
    for (var i = 0; i < 6; i++) g += '<g class="hs-smoke" style="animation-delay:' + (-i * 0.7).toFixed(1) + 's;animation-duration:3s">' + K.el(K.rnd(-40, 40), -120 - K.rnd(0, 60), 4, 4, '#ffd27a') + '</g>';
    return '<g transform="translate(' + K.f(x) + ' ' + K.f(y) + ') scale(' + s + ')">' + g + '</g>';
  }
  function lantern(x, y, s) { // ちょうちん
    var g = K.line([[0, -70], [0, -40]], '#5a4030', 3);
    g += K.glow(0, 0, 110, '#ffcf70', 0.6);
    g += K.el(0, 0, 34, 42, K.ball('#ffd27a', '#fff4c0', '#e2843e'));
    for (var i = -2; i <= 2; i++) g += K.el(0, i * 14, 34 - Math.abs(i) * 4, 2, '#c86a30', 0.35);
    g += K.paint('M-18 -44 L18 -44 L16 -36 L-16 -36Z', '#3a2a22') + K.paint('M-18 44 L18 44 L16 36 L-16 36Z', '#3a2a22');
    return '<g transform="translate(' + K.f(x) + ' ' + K.f(y) + ') scale(' + s + ')"><g class="hs-sway">' + g + '</g></g>';
  }
  return { person: person, dog: dog, hoe: hoe, koban: koban, usu: usu, kine: kine, zaru: zaru, frog: frog, house: house, fence: fence, fire: fire, lantern: lantern, INK: INK };
})();

// ほんだな用の表紙デザイン（開発用。アプリ本体からは読み込みません）
//
// tools/make-covers.js が Chromium の中で読み込み、window.drawCover(id) の結果を JPG に書き出す。
// 各本の表紙の絵（window.COVERS[id]() の SVG）を「背景」と「主役」に分け、
// 地の色・和柄・まど・主役・書き文字の題名・布張りの背 を重ねて 1枚の表紙に組みなおす。
//
// 絵の部品は pick() / drop() の番号で選ぶ。番号は SVG 直下の子要素の順（0から）で、
// '2/90' は「2番目の子の、90番目の子」。books/<id>/cover.js の絵を作りなおしたら番号を見なおすこと。
// '.e-kame' のように class でも えらべる（'.e-fish#2' は 3つめ）。塗った絵の本は こちらを使う。
(function () {
  'use strict';
  var W = 900, H = 1200;       // 表紙の座標（3:4）
  var SPINE = 66;              // 布張りの背の幅
  var CX = (SPINE + W) / 2 + 4; // 背をのぞいた面の中心
  var PAPER = '#fffaf0';
  var LIVELY = 'CoverLively';  // にぎやかな はなし（Potta One）
  var GENTLE = 'CoverGentle';  // しずかな はなし（Tsukimi Rounded）

  // ---------------------------------------------------------------- 絵の部品
  var arts = {};
  function art(id) {
    if (arts[id]) return arts[id];
    var box = document.createElement('div');
    box.innerHTML = window.COVERS[id]();
    var svg = box.querySelector('svg');
    // 全面にかかる「紙のざらざら」や ふちの影は、縮小すると すりガラスのように見えるので使わない
    [].slice.call(svg.children).forEach(function (el) {
      if (el.tagName === 'rect' && (el.getAttribute('pointer-events') === 'none' || /url\(/.test(el.getAttribute('filter') || ''))) el.setAttribute('data-skip', '1');
    });
    // 番号が ずれないように、はずす部品は 空の g に おきかえる
    ((D[id] && D[id].hide) || []).map(function (p) { return at(svg, p); }).forEach(function (el) { el.replaceWith(document.createElementNS(svg.namespaceURI, 'g')); });
    return (arts[id] = svg);
  }
  function at(svg, path) {
    if (String(path).charAt(0) === '.') { var q = path.split('#'), el = svg.querySelectorAll(q[0])[+q[1] || 0]; if (!el) throw new Error('表紙の部品が ありません: ' + path); return el; }
    return String(path).split('/').reduce(function (el, i) { return el.children[+i]; }, svg);
  }
  function defsOf(id) {
    return [].slice.call(art(id).children).filter(function (el) { return /^(defs|style)$/.test(el.tagName); })
      .map(function (el) { return el.outerHTML; }).join('');
  }
  // 絵の点 (ax, ay) が 表紙の点 (x, y) に来るように s 倍で置く
  function put(o) {
    return 'translate(' + o.x + ' ' + o.y + ') scale(' + o.s + ') translate(' + (-o.ax) + ' ' + (-o.ay) + ')';
  }
  // 選んだ部品だけ
  function pick(id, list, o) {
    var svg = art(id);
    return '<g transform="' + put(o) + '">' + list.map(function (p) { return at(svg, p).outerHTML; }).join('') + '</g>';
  }
  // 選んだ部品をのぞいた ぜんぶ（背景）
  function drop(id, list, o) {
    list = [].concat.apply([], list.map(function (p) { return /\*$/.test(p) ? [].map.call(art(id).querySelectorAll(p.slice(0, -1)), function (_, i) { return p.slice(0, -1) + '#' + i; }) : [p]; }));   // '.x-bub*' は ぜんぶ
    var svg = art(id).cloneNode(true);
    list.map(function (p) { return at(svg, p); }).forEach(function (el) { el.remove(); });
    return '<g transform="' + put(o) + '">' + [].slice.call(svg.children).filter(function (el) {
      return !/^(defs|style)$/.test(el.tagName) && !el.hasAttribute('data-skip');
    }).map(function (el) { return el.outerHTML; }).join('') + '</g>';
  }
  function range(a, b) { var r = []; for (; a <= b; a++) r.push(a); return r; }

  // ---------------------------------------------------------------- 和柄（地の色に ひかえめに しく）
  function seigaiha(r, fill, line, y0, y1) {
    var s = '', row = 0;
    for (var y = y0; y < y1 + r; y += r / 2, row++) for (var x = (row % 2 ? 0 : -r); x < W + r; x += r * 2) {
      s += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"/>';
      [0.94, 0.66, 0.38].forEach(function (k) { s += '<circle cx="' + x + '" cy="' + y + '" r="' + r * k + '" fill="none" stroke="' + line + '" stroke-width="' + r * 0.09 + '"/>'; });
    }
    return s;
  }
  function asanoha(a, line, w) {
    var h = a * Math.sqrt(3) / 2, d = '';
    function tri(p) {
      var gx = (p[0] + p[2] + p[4]) / 3, gy = (p[1] + p[3] + p[5]) / 3;
      d += 'M' + p[0] + ' ' + p[1] + 'L' + p[2] + ' ' + p[3] + 'L' + p[4] + ' ' + p[5] + 'Z';
      for (var i = 0; i < 6; i += 2) d += 'M' + gx + ' ' + gy + 'L' + p[i] + ' ' + p[i + 1];
    }
    for (var j = -1; j * h < H + h; j++) for (var x = (j & 1 ? -a / 2 : 0) - a; x < W + a; x += a) {
      var y = j * h;
      tri([x, y, x + a, y, x + a / 2, y + h]);
      tri([x + a, y, x + a * 1.5, y + h, x + a / 2, y + h]);
    }
    return '<path d="' + d + '" fill="none" stroke="' + line + '" stroke-width="' + w + '" stroke-linejoin="round"/>';
  }
  function kikko(a, line, w) {
    var h = a * Math.sqrt(3), d = '';
    function hex(cx, cy, r) { for (var i = 0; i < 6; i++) d += (i ? 'L' : 'M') + (cx + r * Math.cos(i * Math.PI / 3)) + ' ' + (cy + r * Math.sin(i * Math.PI / 3)); d += 'Z'; }
    for (var c = 0; c * a * 1.5 < W + a * 2; c++) for (var y = (c % 2 ? h / 2 : 0); y < H + h; y += h) { hex(c * a * 1.5, y, a); hex(c * a * 1.5, y, a * 0.6); }
    return '<path d="' + d + '" fill="none" stroke="' + line + '" stroke-width="' + w + '" stroke-linejoin="round"/>';
  }
  function ichimatsu(a, fill, y0, y1) {
    var d = '';
    for (var j = 0; y0 + j * a < y1; j++) for (var x = SPINE + (j % 2 ? a : 0); x < W; x += a * 2) d += 'M' + x + ' ' + (y0 + j * a) + 'h' + a + 'v' + a + 'h-' + a + 'z';
    return '<path d="' + d + '" fill="' + fill + '"/>';
  }
  function hishi(a, b, fill) {
    var d = '';
    for (var j = 0; j * b < H + b * 2; j++) for (var x = (j % 2 ? a : 0); x < W + a; x += a * 2) d += 'M' + x + ' ' + (j * b - b * 0.72) + 'l' + a * 0.72 + ' ' + b * 0.72 + 'l-' + a * 0.72 + ' ' + b * 0.72 + 'l-' + a * 0.72 + ' -' + b * 0.72 + 'z';
    return '<path d="' + d + '" fill="' + fill + '"/>';
  }
  function uroko(a, fill) {
    var h = a * 0.86, d = '';
    for (var j = 0; j * h < H + h; j++) for (var x = (j % 2 ? -a / 2 : 0); x < W + a; x += a) d += 'M' + (x + a * 0.14) + ' ' + (j * h + h * 0.9) + 'h' + a * 0.72 + 'l-' + a * 0.36 + ' -' + h * 0.76 + 'z';
    return '<path d="' + d + '" fill="' + fill + '" stroke="' + fill + '" stroke-width="' + a * 0.1 + '" stroke-linejoin="round"/>';
  }
  function rng(seed) { var a = seed; return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  // かさならないように ちらす
  function scatter(seed, n, min, draw) {
    var R = rng(seed), pts = [], s = '';
    for (var i = 0; i < n * 30 && pts.length < n; i++) {
      var p = [SPINE + R() * (W - SPINE), R() * H];
      if (pts.every(function (q) { return Math.hypot(q[0] - p[0], q[1] - p[1]) > min; })) { pts.push(p); s += draw(p[0], p[1], R); }
    }
    return s;
  }
  function sakura(x, y, r, rot, fill, core) {
    var s = '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + r / 50 + ')">';
    for (var i = 0; i < 5; i++) s += '<path transform="rotate(' + i * 72 + ')" d="M0 -4C-24 -16 -22 -42 -8 -50L0 -41L8 -50C22 -42 24 -16 0 -4Z" fill="' + fill + '"/>';
    return s + '<circle r="7" fill="' + core + '"/></g>';
  }
  function petal(x, y, r, rot, fill) {
    return '<path transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + r / 50 + ')" d="M0 40C-34 14 -30 -28 -10 -44L0 -32L10 -44C30 -28 34 14 0 40Z" fill="' + fill + '"/>';
  }

  // ---------------------------------------------------------------- 書き文字（1文字ずつ すこし かたむけて 切り紙のように ならべる）
  function letters(str, o) {
    var gap = o.gap, x0 = o.x - gap * (str.length - 1) / 2, s = '';
    function run(attr, ox, oy) {
      return str.split('').map(function (c, i) {
        var x = (o.v ? o.x : x0 + gap * i) + ox, y = (o.v ? o.y + gap * i : o.y) + ((o.dy && o.dy[i]) || 0) + oy;
        return '<text transform="translate(' + x + ' ' + y + ') rotate(' + ((o.rot && o.rot[i]) || 0) + ')" text-anchor="middle" dominant-baseline="central" ' +
          'font-family="' + o.font + '" font-size="' + o.size + '" ' + attr + '>' + c + '</text>';
      }).join('');
    }
    // 版ずれのような下じき → 文字
    s += run('fill="' + o.shade + '" stroke="' + o.shade + '" stroke-width="' + (o.weight || 0) + '" stroke-linejoin="round"', 6, 7);
    s += run('fill="' + o.fill + '" stroke="' + o.fill + '" stroke-width="' + (o.weight || 0) + '" stroke-linejoin="round"', 0, 0);
    return '<g filter="url(#cd-ink)">' + s + '</g>';
  }
  // シリーズ名（どの 本も おなじ場所）
  function series(fill) {
    return '<text x="' + CX + '" y="1172" text-anchor="middle" font-family="' + GENTLE + '" font-size="33" letter-spacing="7" fill="' + fill + '">にほんの むかしばなし</text>';
  }

  // ---------------------------------------------------------------- まど（手で切ったような ふちの 絵）
  var clipN = 0;
  function windowed(d, inner, line, lw) {
    var id = 'cd-win' + (++clipN);
    return '<mask id="' + id + '" maskUnits="userSpaceOnUse" x="0" y="0" width="' + W + '" height="' + H + '"><path d="' + d + '" fill="#fff" filter="url(#cd-cut)"/></mask>' +
      '<g mask="url(#' + id + ')">' + inner + '</g>' +
      (line ? '<path d="' + d + '" fill="none" stroke="' + line + '" stroke-width="' + (lw || 9) + '" filter="url(#cd-cut)"/>' : '');
  }
  function circle(cx, cy, r) { return 'M' + (cx - r) + ' ' + cy + 'a' + r + ' ' + r + ' 0 1 1 ' + 2 * r + ' 0a' + r + ' ' + r + ' 0 1 1 ' + (-2 * r) + ' 0Z'; }
  function rrect(x, y, w, h, r) { return 'M' + (x + r) + ' ' + y + 'h' + (w - 2 * r) + 'q' + r + ' 0 ' + r + ' ' + r + 'v' + (h - 2 * r) + 'q0 ' + r + ' ' + (-r) + ' ' + r + 'h' + (2 * r - w) + 'q' + (-r) + ' 0 ' + (-r) + ' ' + (-r) + 'v' + (2 * r - h) + 'q0 ' + (-r) + ' ' + r + ' ' + (-r) + 'Z'; }
  function cutout(inner) { return '<g filter="url(#cd-paper-edge)">' + inner + '</g>'; }

  // ---------------------------------------------------------------- それぞれの 本の デザイン
  var D = {};

  // 4 が もも。4/0/0/0 の ひかり、4/0/0/1 の 足もとの かげ、4/0/0/3〜6 の きらきらは、切り絵の ふちどりが くずれるので はずす
  D.momotaro = { ground: '#fcefd0', cloth: '#cf5866', hide: ['4/0/0/0', '4/0/0/1', '4/0/0/3', '4/0/0/4', '4/0/0/5', '4/0/0/6'], draw: function () {
    // 題名の まわりには ちらさない（花びらが「゛」と まぎれるため）
    var pe = function (x, y, r) { var k = 16 + r() * 10, a = r() * 360; return y > 78 && y < 370 ? '' : petal(x, y, k, a, '#f6c6b6'); };
    return scatter(5, 60, 82, pe) +
      windowed(circle(CX, 758, 356), drop('momotaro', [4], { ax: 800, ay: 640, x: CX, y: 736, s: 0.68 }), '#e9a08f', 10) +
      cutout(pick('momotaro', [4], { ax: 800, ay: 710, x: CX, y: 774, s: 1.02 })) +
      letters('ももたろう', { x: CX, y: 212, size: 186, gap: 156, font: LIVELY, fill: '#d23f4d', shade: '#f3b9a6', rot: [-9, -4, 2, 5, 9], dy: [30, 2, -8, 2, 30] }) +
      series('#a8604f');
  } };

  D.urashima = { ground: '#e3f1ea', cloth: '#234f7d', draw: function () {
    var wave = 'M0 470C60 408 140 408 200 462C262 408 340 408 400 462C462 408 540 408 600 462C662 408 740 408 800 462C840 420 880 412 920 430V1220H0Z';
    return seigaiha(56, '#e3f1ea', '#c3e0dc', 0, 520) +
      windowed(wave, drop('urashima', ['.e-kame', '.e-tai', '.e-fish*', '.x-bub*'], { ax: 800, ay: 1200, x: CX - 6, y: 1206, s: 0.72 }), '#fffaf0', 14) +
      cutout(pick('urashima', ['.e-fish', '.e-fish#1'], { ax: 1300, ay: 360, x: 790, y: 560, s: 0.9 })) +
      cutout(pick('urashima', ['.e-tai'], { ax: 300, ay: 720, x: 192, y: 604, s: 0.72 })) +
      cutout(pick('urashima', ['.e-kame'], { ax: 790, ay: 700, x: CX - 4, y: 830, s: 0.8 })) +
      letters('うらしま', { x: CX, y: 122, size: 178, gap: 172, font: LIVELY, fill: '#1f5490', shade: '#a5d0d6', rot: [-6, 3, -3, 5], dy: [8, -4, 4, -2] }) +
      letters('たろう', { x: CX, y: 292, size: 178, gap: 172, font: LIVELY, fill: '#1f5490', shade: '#a5d0d6', rot: [4, -3, 5], dy: [-2, 6, -2] }) +
      series('#f4fbf4');
  } };

  D.kaguya = { ground: '#2b2f66', cloth: '#a98436', draw: function () {
    var hime = ['.e-hime'], extra = ['.e-hime', '.x-sway*', '.spk*', '.x-glow'];
    return asanoha(120, '#3a3f7e', 3) +
      windowed(circle(404, 560, 356), drop('kaguya', extra, { ax: 800, ay: 470, x: 404, y: 540, s: 1.12 }), '#c9a64e', 9) +
      cutout(pick('kaguya', hime, { ax: 800, ay: 1130, x: 404, y: 1098, s: 1.0 })) +
      letters('かぐやひめ', { v: true, x: 806, y: 128, size: 160, gap: 164, font: GENTLE, fill: '#ffe9a8', shade: '#171a42', weight: 5 }) +
      series('#d9c48a');
  } };

  D.tsuru = { ground: '#bf4638', cloth: '#d9c7a6', draw: function () {
    return kikko(46, '#c95647', 3) +
      windowed(circle(CX, 762, 352), drop('tsuru', ['.e-tsuru', '.x-snow*', '.spk*'], { ax: 800, ay: 760, x: CX, y: 822, s: 0.74 }), '#f6e6cf', 10) +
      cutout(pick('tsuru', ['.e-tsuru'], { ax: 762, ay: 480, x: CX, y: 712, s: 0.72 })) +
      letters('つるの', { x: CX - 156, y: 124, size: 164, gap: 156, font: GENTLE, fill: '#fff4dc', shade: '#8f2c25', weight: 6 }) +
      letters('おんがえし', { x: CX, y: 290, size: 164, gap: 156, font: GENTLE, fill: '#fff4dc', shade: '#8f2c25', weight: 6 }) +
      series('#f6dcc0');
  } };

  D.kasajizo = { ground: '#4f628c', cloth: '#7e3b35', draw: function () {
    // 題名の まわりには 雪を ふらせない（点々が「゛」と まぎれるため）
    var snow = function (x, y, r) { var k = 6 + r() * 12; return y > 90 && y < 300 ? '' : '<circle cx="' + x + '" cy="' + y + '" r="' + k + '" fill="#f4f1ea"/>'; };
    var small = function (x, y, s) { return pick('kasajizo', ['.e-jizo'], { ax: 1420, ay: 900, x: x, y: y, s: s }); };
    return scatter(11, 90, 62, snow) +
      windowed('M0 640C160 590 300 600 480 626C640 648 780 610 920 590V1220H0Z', drop('kasajizo', ['.e-jizo*', '.e-jii', '.x-snow*', '.e-cloud*'], { ax: 800, ay: 1200, x: CX, y: 1210, s: 0.86 }), '#fffaf0', 10) +
      cutout(small(180, 700, 0.8) + small(320, 690, 0.8) + small(460, 696, 0.8)) +
      cutout(pick('kasajizo', ['.e-jizo#2', '.e-jii'], { ax: 790, ay: 1140, x: CX, y: 1108, s: 0.88 })) +
      letters('かさじぞう', { x: CX, y: 196, size: 172, gap: 158, font: GENTLE, fill: '#fffaf0', shade: '#2f3d63', weight: 7, dy: [6, -4, 6, -4, 6] }) +
      series('#53608a');
  } };

  D.hanasaka = { ground: '#f3b3c1', cloth: '#7a9a56', draw: function () {
    return scatter(3, 46, 104, function (x, y, r) { return sakura(x, y, 22 + r() * 14, r() * 72, '#f9ccd5', '#f3b3c1'); }) +
      windowed(rrect(128, 436, 724, 680, 70), drop('hanasaka', ['.e-jii', '.e-inu', '.x-float', '.spk*', '.pet*', '.e-grass*', '.e-flower*'], { ax: 800, ay: 1200, x: CX, y: 1170, s: 0.74 }), '#fff3e6', 12) +
      cutout(pick('hanasaka', ['.e-jii', '.e-inu'], { ax: 870, ay: 1130, x: CX - 6, y: 1096, s: 0.92 })) +
      letters('はなさか', { x: CX, y: 124, size: 166, gap: 160, font: GENTLE, fill: '#8a2543', shade: '#fbdfe3', weight: 7, rot: [-3, 3, -2, 3] }) +
      letters('じいさん', { x: CX, y: 290, size: 166, gap: 160, font: GENTLE, fill: '#8a2543', shade: '#fbdfe3', weight: 7, rot: [2, -3, 3, -2] }) +
      series('#8a2543');
  } };

  D.sarukani = { ground: '#2f7566', cloth: '#d98a35', draw: function () {
    return ichimatsu(52, '#36806d', 0, H) +
      windowed(rrect(124, 440, 732, 676, 60), drop('sarukani', ['.e-kani', '.e-saru', '.e-kuri', '.e-fun', '.e-usu', '.e-hachi', '.spk*', '.e-grass*', '.e-flower*'], { ax: 800, ay: 1200, x: CX, y: 1160, s: 0.7 }), '#fbe9c4', 12) +
      cutout(pick('sarukani', ['.e-hachi'], { ax: 330, ay: 520, x: 200, y: 560, s: 0.8 })) +
      cutout(pick('sarukani', ['.e-saru'], { ax: 1090, ay: 1120, x: 700, y: 1060, s: 0.84 })) +
      cutout(pick('sarukani', ['.e-kani'], { ax: 600, ay: 1130, x: 362, y: 1096, s: 0.86 })) +
      cutout(pick('sarukani', ['.e-kuri'], { ax: 1340, ay: 1140, x: 806, y: 1126, s: 0.86 })) +
      letters('さるかに', { x: CX, y: 126, size: 174, gap: 166, font: LIVELY, fill: '#ffe08a', shade: '#174a40', rot: [-6, 4, -4, 6] }) +
      letters('がっせん', { x: CX, y: 294, size: 174, gap: 166, font: LIVELY, fill: '#ffe08a', shade: '#174a40', rot: [4, -4, 5, -5] }) +
      series('#fbe9c4');
  } };

  D.kintaro = { ground: '#f6c544', cloth: '#b8342c', draw: function () {
    return hishi(52, 40, '#f8cf60') +
      windowed(circle(CX, 762, 344), drop('kintaro', ['.e-kuma', '.e-saru', '.e-usagi', '.e-shika', '.x-fly*', '.spk*', '.e-grass*', '.e-flower*'], { ax: 800, ay: 720, x: CX, y: 800, s: 0.8 }), '#d9662f', 11) +
      cutout(pick('kintaro', ['.e-kuma'], { ax: 760, ay: 1130, x: CX - 4, y: 1100, s: 0.86 })) +
      cutout(pick('kintaro', ['.e-saru'], { ax: 270, ay: 1140, x: 176, y: 1122, s: 0.76 })) +
      cutout(pick('kintaro', ['.e-usagi'], { ax: 1300, ay: 1150, x: 812, y: 1126, s: 0.8 })) +
      letters('きんたろう', { x: CX, y: 206, size: 186, gap: 156, font: LIVELY, fill: '#c22e27', shade: '#fff0c0', rot: [-7, 5, -5, 5, -6], dy: [10, -8, 8, -8, 10] }) +
      series('#9a3a1c');
  } };

  D.omusubi = { ground: '#b7d089', cloth: '#7b5233', draw: function () {
    var onigiri = 'M' + CX + ' 402C590 402 640 470 700 590L846 880C910 1010 870 1112 740 1112H240C110 1112 84 1010 140 880L284 590C340 470 390 402 ' + CX + ' 402Z';
    return uroko(74, '#c3d99b') +
      windowed(onigiri, drop('omusubi', ['.e-omusubi', '.e-jii', '.e-nezumi', '.spk*', '.e-grass*', '.e-flower*'], { ax: 800, ay: 1200, x: CX, y: 1180, s: 0.72 }), '#fffaf0', 14) +
      cutout(pick('omusubi', ['.e-jii'], { ax: 330, ay: 1120, x: 292, y: 1100, s: 0.86 })) +
      cutout(pick('omusubi', ['.e-nezumi'], { ax: 1180, ay: 1130, x: 762, y: 1100, s: 0.94 })) +
      cutout(pick('omusubi', ['.e-omusubi'], { ax: 800, ay: 1010, x: 560, y: 1000, s: 0.86 })) +
      letters('おむすび', { x: CX, y: 124, size: 174, gap: 166, font: LIVELY, fill: '#6b3a20', shade: '#e6f0c8', rot: [-5, 4, -4, 5] }) +
      letters('ころりん', { x: CX, y: 286, size: 174, gap: 166, font: LIVELY, fill: '#6b3a20', shade: '#e6f0c8', rot: [-18, 14, -12, 18], dy: [-8, 6, 2, 14] }) +
      series('#6b3a20');
  } };

  D.issun = { ground: '#cfe8ea', cloth: '#a8302c', draw: function () {
    var wave = 'M0 640C60 578 140 578 200 632C262 578 340 578 400 632C462 578 540 578 600 632C662 578 740 578 800 632C840 590 880 582 920 600V1220H0Z';
    return seigaiha(56, '#cfe8ea', '#aed6dc', 0, 700) +
      windowed(wave, drop('issun', ['.e-fune', '.e-nami', '.pet*', '.spk*', '.x-sway*', '.e-cloud*'], { ax: 800, ay: 1200, x: CX, y: 1206, s: 0.86 }), '#fffaf0', 14) +
      cutout(pick('issun', ['.e-fune'], { ax: 800, ay: 1130, x: CX - 10, y: 1066, s: 1.0 })) +
      letters('いっすん', { x: CX, y: 124, size: 174, gap: 166, font: LIVELY, fill: '#b02f34', shade: '#f6e3c0', rot: [-5, 4, -4, 5] }) +
      letters('ぼうし', { x: CX, y: 292, size: 174, gap: 166, font: LIVELY, fill: '#b02f34', shade: '#f6e3c0', rot: [4, -4, 5] }) +
      series('#f4fbf4');
  } };

  D.kachikachi = { ground: '#e8803a', cloth: '#5a3a2c', draw: function () {
    return uroko(80, '#ee9450') +
      windowed(circle(CX, 762, 350), drop('kachikachi', ['.e-tanuki', '.e-usagi', '.pet*', '.spk*', '.e-grass*', '.e-flower*'], { ax: 800, ay: 760, x: CX, y: 800, s: 0.84 }), '#fbe6c0', 11) +
      cutout(pick('kachikachi', ['.e-tanuki'], { ax: 1010, ay: 1140, x: 612, y: 1100, s: 0.98 })) +
      cutout(pick('kachikachi', ['.e-usagi'], { ax: 460, ay: 1150, x: 262, y: 1112, s: 0.94 })) +
      letters('かちかち', { x: CX, y: 126, size: 176, gap: 168, font: LIVELY, fill: '#fff4d0', shade: '#8f3a1c', rot: [-6, 5, -5, 6], dy: [6, -6, 6, -6] }) +
      letters('やま', { x: CX, y: 294, size: 176, gap: 168, font: LIVELY, fill: '#fff4d0', shade: '#8f3a1c', rot: [4, -5] }) +
      series('#fff4d0');
  } };

  D.shitakiri = { ground: '#dfe6b4', cloth: '#4f7a4c', draw: function () {
    return asanoha(120, '#cbd696', 4) +
      windowed(rrect(128, 440, 724, 676, 70), drop('shitakiri', ['.e-jii', '.e-suzume*', '.e-tobisuzume*', '.spk*', '.e-grass*'], { ax: 800, ay: 1200, x: CX, y: 1180, s: 0.8 }), '#fffaf0', 12) +
      cutout(pick('shitakiri', ['.e-jii'], { ax: 640, ay: 1140, x: 366, y: 1096, s: 0.86 })) +
      cutout(pick('shitakiri', ['.e-suzume'], { ax: 1010, ay: 802, x: 678, y: 806, s: 1.3 })) +
      cutout(pick('shitakiri', ['.e-suzume#1'], { ax: 1210, ay: 1150, x: 716, y: 1112, s: 1.2 })) +
      cutout(pick('shitakiri', ['.e-tobisuzume#1'], { ax: 1240, ay: 460, x: 762, y: 530, s: 0.94 })) +
      letters('したきり', { x: CX, y: 124, size: 170, gap: 162, font: GENTLE, fill: '#7a3a24', shade: '#f6f4d8', weight: 7, rot: [-3, 3, -2, 3] }) +
      letters('すずめ', { x: CX, y: 290, size: 170, gap: 162, font: GENTLE, fill: '#7a3a24', shade: '#f6f4d8', weight: 7, rot: [2, -3, 3] }) +
      series('#5a6a2c');
  } };

  D.warashibe = { ground: '#f3d777', cloth: '#5f8a4c', draw: function () {
    return kikko(48, '#efca5a', 4) +
      windowed(circle(CX, 766, 346), drop('warashibe', ['.e-waka', '.spk*', '.x-fly*', '.e-grass*', '.e-flower*'], { ax: 800, ay: 760, x: CX, y: 800, s: 0.8 }), '#a8742c', 10) +
      cutout(pick('warashibe', ['.e-waka'], { ax: 800, ay: 1150, x: 428, y: 1104, s: 0.76 })) +
      letters('わらしべ', { x: CX, y: 124, size: 170, gap: 164, font: LIVELY, fill: '#8a4a1c', shade: '#fff6cc', rot: [-5, 4, -4, 5] }) +
      letters('ちょうじゃ', { x: CX, y: 288, size: 160, gap: 148, font: LIVELY, fill: '#8a4a1c', shade: '#fff6cc', rot: [4, -4, 4, -4, 5] }) +
      series('#7a4a1c');
  } };

  D.kobutori = { ground: '#363f7c', cloth: '#c8683c', draw: function () {
    return ichimatsu(56, '#3e488a', 0, H) +
      windowed(circle(CX, 766, 350), drop('kobutori', ['.e-jii', '.e-oni*', '.x-bub*', '.spk*', '.e-grass*', '.e-flower*', '.e-cloud*'], { ax: 800, ay: 720, x: CX, y: 780, s: 0.86 }), '#e6b548', 10) +
      cutout(pick('kobutori', ['.e-oni'], { ax: 330, ay: 1080, x: 232, y: 1080, s: 0.84 })) +
      cutout(pick('kobutori', ['.e-oni#1'], { ax: 1290, ay: 1080, x: 746, y: 1080, s: 0.84 })) +
      cutout(pick('kobutori', ['.e-jii'], { ax: 800, ay: 1150, x: CX, y: 1118, s: 0.82 })) +
      letters('こぶとり', { x: CX, y: 124, size: 172, gap: 164, font: LIVELY, fill: '#ffe08a', shade: '#1c2250', rot: [-6, 5, -5, 6] }) +
      letters('じいさん', { x: CX, y: 290, size: 172, gap: 164, font: LIVELY, fill: '#ffe08a', shade: '#1c2250', rot: [5, -5, 5, -5] }) +
      series('#f6dca0');
  } };

  D.bunbuku = { ground: '#d5504a', cloth: '#4a4a56', draw: function () {
    return hishi(56, 44, '#dd635a') +
      windowed(rrect(124, 440, 732, 676, 60), drop('bunbuku', ['.e-gama', '.e-kyaku*', '.pet*', '.spk*', '.e-cloud*'], { ax: 800, ay: 1200, x: CX, y: 1180, s: 0.76 }), '#fbe9c4', 12) +
      cutout(pick('bunbuku', ['.e-gama'], { ax: 800, ay: 1052, x: CX - 26, y: 1072, s: 0.86 })) +
      letters('ぶんぶく', { x: CX, y: 124, size: 174, gap: 166, font: LIVELY, fill: '#fff4d8', shade: '#8a2428', rot: [-6, 4, -4, 6] }) +
      letters('ちゃがま', { x: CX, y: 290, size: 174, gap: 166, font: LIVELY, fill: '#fff4d8', shade: '#8a2428', rot: [5, -4, 4, -5] }) +
      series('#fff4d8');
  } };

  D.ikkyu = { ground: '#f7dfb4', cloth: '#4a5a8c', draw: function () {
    return seigaiha(60, '#f7dfb4', '#f0cd90', 0, H) +
      windowed(circle(CX, 770, 348), drop('ikkyu', ['.e-ikkyu', '.x-glow', '.pet*', '.spk*', '.e-grass*', '.e-flower*', '.e-cloud*'], { ax: 800, ay: 760, x: CX, y: 760, s: 0.84 }), '#c8742c', 10) +
      cutout(pick('ikkyu', ['.e-ikkyu'], { ax: 800, ay: 1150, x: CX, y: 1108, s: 0.96 })) +
      letters('いっきゅう', { x: CX, y: 124, size: 160, gap: 150, font: LIVELY, fill: '#a8481c', shade: '#fffaf0', rot: [-5, 4, -4, 4, 5] }) +
      letters('さん', { x: CX, y: 284, size: 170, gap: 164, font: LIVELY, fill: '#a8481c', shade: '#fffaf0', rot: [4, -5] }) +
      series('#8a4a1c');
  } };

  D.yomeiri = { ground: '#fbe3e4', cloth: '#c8505f', draw: function () {
    // 題名の まわりには ちらさない（花が「゛」と まぎれるため）
    var fl = function (x, y, r) { return y > 60 && y < 390 ? '' : sakura(x, y, 24 + r() * 14, r() * 72, '#f6c4ce', '#fbe3e4'); };
    return scatter(7, 60, 96, fl) +
      windowed(circle(CX, 766, 350), drop('yomeiri', ['.e-muko', '.e-yome', '.pet*', '.spk*', '.e-grass*', '.e-flower*', '.e-cloud*'], { ax: 800, ay: 760, x: CX, y: 800, s: 0.84 }), '#e6b548', 10) +
      cutout(pick('yomeiri', ['.e-muko'], { ax: 560, ay: 1130, x: 312, y: 1096, s: 0.8 })) +
      cutout(pick('yomeiri', ['.e-yome'], { ax: 1030, ay: 1130, x: 664, y: 1100, s: 0.8 })) +
      letters('ねずみの', { x: CX, y: 124, size: 168, gap: 160, font: GENTLE, fill: '#a82c48', shade: '#ffffff', weight: 7, rot: [-3, 3, -3, 3] }) +
      letters('よめいり', { x: CX, y: 288, size: 168, gap: 160, font: GENTLE, fill: '#a82c48', shade: '#ffffff', weight: 7, rot: [3, -3, 3, -3] }) +
      series('#a82c48');
  } };

  D.yukionna = { ground: '#5f7cc0', cloth: '#e4ecf8', draw: function () {
    // ゆきの けっしょう（題名は たて書きなので、右がわには ちらさない）
    var kes = function (x, y, r) {
      if (x > 660 && y < 1010) return '';
      var k = 16 + r() * 16, d = '';
      for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3, u = Math.cos(a), v = Math.sin(a); d += 'M0 0L' + u * k + ' ' + v * k; [1, -1].forEach(function (m) { var b = a + m * 0.9; d += 'M' + u * k * 0.6 + ' ' + v * k * 0.6 + 'l' + Math.cos(b) * k * 0.32 + ' ' + Math.sin(b) * k * 0.32; }); }
      return '<path transform="translate(' + x + ' ' + y + ') rotate(' + r() * 60 + ')" d="' + d + '" fill="none" stroke="#8fa8dc" stroke-width="3.4" stroke-linecap="round"/>';
    };
    return scatter(13, 70, 88, kes) +
      windowed(circle(388, 600, 312), drop('yukionna', ['.e-yuki', '.x-snow*', '.spk*', '.x-glow'], { ax: 800, ay: 470, x: 388, y: 540, s: 0.96 }), '#eaf2ff', 9) +
      cutout(pick('yukionna', ['.e-yuki'], { ax: 800, ay: 1150, x: 394, y: 1106, s: 0.92 })) +
      letters('ゆきおんな', { v: true, x: 800, y: 132, size: 166, gap: 174, font: GENTLE, fill: '#ffffff', shade: '#2f4684', weight: 5 }) +
      series('#e4ecfa');
  } };

  // ---------------------------------------------------------------- 本の表紙に しあげる
  var FILTERS =
    // 切り紙のふち: 主役の外がわを 紙の色で ふちどり、うすい影を つける
    '<filter id="cd-paper-edge" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">' +
      '<feComponentTransfer in="SourceAlpha" result="a"><feFuncA type="linear" slope="6" intercept="-3"/></feComponentTransfer>' +
      '<feMorphology in="a" operator="dilate" radius="5" result="m"/><feGaussianBlur in="m" stdDeviation="1.4" result="mb"/>' +
      '<feComponentTransfer in="mb" result="edge"><feFuncA type="linear" slope="3" intercept="-1"/></feComponentTransfer>' +
      '<feFlood flood-color="' + PAPER + '"/><feComposite in2="edge" operator="in" result="rim"/>' +
      '<feGaussianBlur in="edge" stdDeviation="7" result="sb"/><feOffset in="sb" dx="2" dy="8" result="so"/>' +
      '<feFlood flood-color="#3a2410" flood-opacity=".28"/><feComposite in2="so" operator="in" result="sh"/>' +
      '<feMerge><feMergeNode in="sh"/><feMergeNode in="rim"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
    '<filter id="cd-cut" filterUnits="userSpaceOnUse" x="0" y="0" width="900" height="1200"><feTurbulence type="fractalNoise" baseFrequency=".006" numOctaves="2" seed="8" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="20" xChannelSelector="R" yChannelSelector="G"/></filter>' +
    '<filter id="cd-ink" filterUnits="userSpaceOnUse" x="0" y="0" width="900" height="1200"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="6" xChannelSelector="R" yChannelSelector="G"/></filter>' +
    // マットな紙: ひくいコントラストの まだら
    '<filter id="cd-paper" filterUnits="userSpaceOnUse" x="0" y="0" width="900" height="1200" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".3 .2" numOctaves="3" seed="21"/><feColorMatrix values="0 0 0 0 .42  0 0 0 0 .33  0 0 0 0 .22  .5 .4 0 0 -.36"/></filter>' +
    // 布: たて糸と よこ糸
    '<filter id="cd-warp" filterUnits="userSpaceOnUse" x="0" y="0" width="900" height="1200" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".3 .05" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .12  0 0 0 0 .08  0 0 0 0 .06  1.5 0 0 0 -.55"/></filter>' +
    '<filter id="cd-weft" filterUnits="userSpaceOnUse" x="0" y="0" width="900" height="1200" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".05 .3" numOctaves="2" seed="9"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 .97  0 0 0 0 .9  0 1.5 0 0 -.6"/></filter>' +
    '<linearGradient id="cd-hinge"><stop offset="0" stop-color="#2a160a" stop-opacity=".34"/><stop offset=".22" stop-color="#2a160a" stop-opacity=".1"/><stop offset=".6" stop-color="#2a160a" stop-opacity=".16"/><stop offset="1" stop-color="#2a160a" stop-opacity="0"/></linearGradient>';

  window.COVER_SIZE = [W, H];
  window.COVER_DESIGNS = D;
  window.drawCover = function (id) {
    var d = D[id];
    if (!d) throw new Error('tools/cover-designs.js に ' + id + ' の デザインが ありません');
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '"><defs>' + FILTERS + '</defs>' + defsOf(id) +
      '<rect width="' + W + '" height="' + H + '" fill="' + d.ground + '"/>' + d.draw() +
      '<rect width="' + W + '" height="' + H + '" filter="url(#cd-paper)" opacity=".3"/>' +
      // 布張りの背と みぞ（つやの白い光は 入れない）
      '<rect width="' + SPINE + '" height="' + H + '" fill="' + d.cloth + '"/>' +
      '<svg width="' + SPINE + '" height="' + H + '"><rect width="900" height="1200" filter="url(#cd-warp)" opacity=".4"/><rect width="900" height="1200" filter="url(#cd-weft)" opacity=".28"/></svg>' +
      '<rect x="' + SPINE + '" width="34" height="' + H + '" fill="url(#cd-hinge)"/></svg>';
  };
})();

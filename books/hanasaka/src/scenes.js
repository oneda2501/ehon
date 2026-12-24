// 場面で使う小物・効果（ページ共通）
var S = (function () {
  'use strict';
  var f = K.f, f1 = K.f1;
  function sun(x, y, r, c, glowC) {
    return K.glow(x, y, r * 5, glowC || '#fff0c0', 0.55) + K.glow(x, y, r * 2.2, glowC || '#fff6d8', 0.8) +
      K.el(x, y, r, r, K.rg([[0, '#fffdf2'], [0.7, c || '#ffe8a8'], [1, c || '#ffe8a8', 0.6]]));
  }
  function moon(x, y, r) {
    return K.glow(x, y, r * 5, '#cfd8ff', 0.4) + K.glow(x, y, r * 2, '#eef0ff', 0.6) +
      '<g class="hs-pulse">' + K.el(x, y, r, r, K.ball('#fff8dc', '#ffffff', '#e8d9a8')) + '</g>' +
      K.el(x - r * 0.3, y + r * 0.2, r * 0.18, r * 0.14, '#e6d6a6', 0.5) + K.el(x + r * 0.25, y - r * 0.3, r * 0.12, r * 0.1, '#e6d6a6', 0.45);
  }
  function stars(n, y1) {
    var s = '';
    for (var i = 0; i < n; i++) {
      var x = K.rnd(0, 1600), y = K.rnd(20, y1), r = K.rnd(2, 5);
      s += '<g class="hs-twk" style="animation-delay:' + f1(K.rnd(0, 3)) + 's;animation-duration:' + f1(K.rnd(2, 4)) + 's">' + K.glow(x, y, r * 4, '#fff8e0', 0.7) + K.el(x, y, r * 0.6, r * 0.6, '#fffdf2') + '</g>';
    }
    return s;
  }
  // かすみの帯
  function mist(y, h, c, a) {
    return '<rect x="-20" y="' + f(y - h / 2) + '" width="1640" height="' + f(h) + '" fill="' + K.lg([[0, c, 0], [0.5, c, a], [1, c, 0]]) + '"/>';
  }
  // はたけの うね（奥へ消えていく）
  function field(y0, y1, c1, c2, n, vx) {
    var s = '<path d="M-20 ' + f(y0) + 'L1620 ' + f(y0) + 'L1620 ' + f(y1) + 'L-20 ' + f(y1) + 'Z" fill="' + K.lg([[0, K.lt(c1, 0.15)], [1, c1]]) + '"/>';
    for (var i = 0; i < n; i++) {
      var t = (i + 0.5) / n, y = y0 + (y1 - y0) * t * t, w = 6 + t * 26;
      s += K.stroke([[-20, y + K.rnd(-3, 3)], [500, y + K.rnd(-6, 6) - t * 10], [1100, y + K.rnd(-6, 6) - t * 6], [1620, y + K.rnd(-3, 3)]], w, w * 0.8, K.jit(c2, 8), f1(0.35 + t * 0.4));
      s += K.stroke([[-20, y - w * 0.6], [800, y - w * 0.7 - t * 8], [1620, y - w * 0.6]], w * 0.35, w * 0.3, K.lt(c1, 0.3), 0.35);
      // 芽
      for (var j = 0; j < 6 + t * 10; j++) {
        var x = K.rnd(0, 1600), hh = 6 + t * 20;
        s += K.stroke([[x, y - w * 0.3], [x + K.rnd(-4, 4), y - w * 0.3 - hh]], 2 + t * 4, 1, K.jit('#7fb05e', 12), 0.8);
      }
    }
    return s;
  }
  function hole(x, y, w, glow) {
    var s = K.paint(K.blob(x, y + 6, w * 1.25, w * 0.4, 0.15, 9), '#9a7450', { op: 0.9 }); // 土の山の影
    s += K.paint(K.blob(x, y, w, w * 0.3, 0.08, 9), K.rg([[0, glow ? '#ffd770' : '#3a2618'], [0.6, glow ? '#c98a3a' : '#4e3422'], [1, '#6e4a2e']], 0.5, 0.4, 0.6));
    s += K.paint(K.cr([[x - w * 1.0, y - w * 0.05], [x - w * 0.5, y + w * 0.28], [x + w * 0.5, y + w * 0.3], [x + w * 1.0, y - w * 0.02], [x + w * 1.1, y + w * 0.28], [x, y + w * 0.5], [x - w * 1.1, y + w * 0.3]], true), '#8a6240', { rim: '#5a3e26', rw: 2, ro: 0.4 });
    for (var i = 0; i < 9; i++) s += K.el(x + K.rnd(-w * 1.4, w * 1.4), y + K.rnd(w * 0.2, w * 0.6), K.rnd(5, 12), K.rnd(4, 8), K.jit('#7a5434', 10), 0.85);
    return s;
  }
  function dirtPile(x, y, w) {
    return K.paint(K.cr([[x - w, y], [x - w * 0.5, y - w * 0.45], [x, y - w * 0.6], [x + w * 0.5, y - w * 0.4], [x + w, y]], true), K.lg([[0, '#b08a60'], [1, '#7e5a3a']]), { rim: '#5a3e26', rw: 2, ro: 0.35 }) +
      K.el(x - w * 0.2, y - w * 0.4, w * 0.3, w * 0.1, '#c8a47a', 0.6);
  }
  function stone(x, y, r, c) {
    c = c || '#9a958e';
    return K.paint(K.blob(x, y - r * 0.5, r, r * 0.65, 0.18, 7), K.ball(c), { rim: K.dk(c, 0.3), rw: 2, ro: 0.4 });
  }
  function pot(x, y, s) { // ふるい なべ（へこみ・ひび）
    var g = K.paint(K.cr([[-60, -50], [60, -50], [52, 0], [30, 18], [-30, 18], [-52, 0]], true, 0.8), K.lg([[0, '#6e6a66'], [1, '#3e3a38']], 0, 0, 1, 0), { rim: '#2a2624', rw: 2.5, ro: 0.5 });
    g += K.el(0, -50, 60, 12, '#2e2a28') + K.el(0, -51, 64, 12, 'none', 1, ' stroke="#8a8480" stroke-width="5"');
    g += K.line([[-70, -44], [-82, -40]], '#4a4542', 10) + K.line([[70, -44], [82, -40]], '#4a4542', 10);
    g += K.line([[20, -40], [26, -20], [18, -6]], '#2a2624', 2.5, 0.7) + K.el(-24, -22, 12, 7, '#8f6a4a', 0.6) + K.el(10, -10, 8, 5, '#9a6e4a', 0.5);
    return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ') rotate(-14)"><g' + K.F('wcc') + '>' + g + '</g></g>';
  }
  function smoke(x, y, n, c, scale) {
    var s = '';
    scale = scale || 1;
    for (var i = 0; i < n; i++) {
      s += '<g class="hs-smoke" style="animation-delay:' + f1(-i * 4 / n) + 's">' + K.el(x + K.rnd(-10, 10) * scale, y, K.rnd(24, 34) * scale, K.rnd(18, 26) * scale, K.soft(c || '#eceae8', 0.6)) + '</g>';
    }
    return s;
  }
  // 手から ふりまく はい（キラキラ）: 最終位置に置いて、手もとから飛ばす
  function ash(hx, hy, pts, o) {
    o = o || {};
    var s = '';
    pts.forEach(function (p, i) {
      var c = K.pick(o.cols || ['#fff6d8', '#f4f0ff', '#ffe6ee', '#e8e4e0']);
      s += '<g class="hs-ash" style="--dx:' + f(hx - p[0]) + 'px;--dy:' + f(hy - p[1]) + 'px;animation-delay:' + f1(-K.rnd(0, 3)) + 's;animation-duration:' + f1(K.rnd(2.6, 3.6)) + 's">' +
        K.glow(p[0], p[1], p[2] * 3, c, 0.6) + K.el(p[0], p[1], p[2], p[2], c) + '</g>';
    });
    return s;
  }
  function arcPts(x0, y0, x1, y1, lift, n, spread) {
    var pts = [];
    for (var i = 0; i < n; i++) {
      var t = K.rnd(0.1, 1), x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t - Math.sin(t * Math.PI) * lift;
      pts.push([x + K.rnd(-spread, spread), y + K.rnd(-spread, spread) * 0.7, K.rnd(2.5, 6)]);
    }
    return pts;
  }
  function butterfly(x, y, s, c) {
    c = c || '#ffe07a';
    var w = K.el(-14, -6, 16, 12, K.ball(c), 0.95) + K.el(-11, 9, 10, 8, K.ball(K.dk(c, 0.05)), 0.9);
    return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')"><g class="hs-fly"><g class="hs-flap">' + w + '<g transform="scale(-1 1)">' + w + '</g></g>' +
      K.el(0, 0, 3, 12, '#5a4a3a') + '</g></g>';
  }
  function birds(x, y, n, c) {
    var s = '';
    for (var i = 0; i < n; i++) {
      var bx = x + K.rnd(-80, 80), by = y + K.rnd(-40, 40), r = K.rnd(10, 16);
      s += '<g class="hs-flap2" style="animation-delay:' + f1(K.rnd(0, 1)) + 's">' + K.stroke([[bx - r, by - r * 0.3], [bx - r * 0.45, by - r * 0.45], [bx, by]], 2, 4, c || '#6a6a7a', 0.7) + K.stroke([[bx, by], [bx + r * 0.45, by - r * 0.45], [bx + r, by - r * 0.3]], 4, 2, c || '#6a6a7a', 0.7) + '</g>';
    }
    return '<g class="hs-drift">' + s + '</g>';
  }
  function mat(x, y, w, h) { // おはなみの あかい もうせん
    var d = K.cr([[x - w / 2, y - h / 2], [x + w / 2 - 20, y - h / 2 - 6], [x + w / 2 + 30, y + h / 2], [x - w / 2 - 30, y + h / 2 + 4]], true, 0.2);
    return K.paint(d, K.lg([[0, '#e86a5e'], [1, '#c2443e']]), { rim: '#8e2e2a', rw: 3, ro: 0.4 }) + '<g' + K.F('dry') + ' opacity="0.35">' + K.paint(d, '#ffb0a0') + '</g>';
  }
  function dango(x, y, s) {
    var g = K.line([[-40, 22], [40, -22]], '#c8a070', 4);
    [['#f7a6b8', -24, 13], ['#fdfaf0', 0, 0], ['#9ccf86', 24, -13]].forEach(function (d) { g += K.el(d[1], d[2], 15, 15, K.ball(d[0])); });
    return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')">' + g + '</g>';
  }
  function plate(x, y, s) {
    var g = K.el(0, 0, 80, 22, K.lg([[0, '#fbfaf4'], [1, '#d8d6cc']]), 1, ' stroke="#8a9ab8" stroke-width="3" stroke-opacity="0.5"');
    g += dango(-10, -18, 0.8) + dango(16, -8, 0.8);
    return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')">' + g + '</g>';
  }
  function cup(x, y, s) {
    var g = K.paint('M-16 -26 L16 -26 L12 0 L-12 0Z', K.lg([[0, '#9fc0a8'], [1, '#5e8a70']]), { rim: '#3e5a48', rw: 2, ro: 0.4 }) + K.el(0, -26, 16, 5, '#c8b070');
    return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')">' + g + '</g>';
  }
  function giftBox(x, y, s) {
    var g = K.paint('M-50 -70 L50 -70 L50 0 L-50 0Z', K.lg([[0, '#8a5ab0'], [1, '#5a3a80']]), { rim: '#3a2456', rw: 3, ro: 0.4 });
    g += K.stroke([[0, -70], [0, 0]], 14, 14, '#e8b84a') + K.stroke([[-50, -36], [50, -36]], 12, 12, '#e8b84a');
    g += K.paint(K.cr([[0, -72], [-34, -100], [-30, -74]], true), '#f0c860') + K.paint(K.cr([[0, -72], [34, -100], [30, -74]], true), '#f0c860');
    g += K.el(-22, -56, 14, 6, '#c0a0e0', 0.5);
    return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')">' + g + '</g>';
  }
  function parasol(x, y, s) { // あかい かさ（中心＝かさの先）
    var g = K.paint(K.cr([[-150, 70], [-100, 20], [0, -10], [100, 20], [150, 70], [0, 56]], true, 0.6), K.lg([[0, '#f06a5a'], [1, '#b83a36']]), { rim: '#7e2424', rw: 3, ro: 0.4 });
    for (var i = -2; i <= 2; i++) g += K.line([[0, -6], [i * 64, 66 - Math.abs(i) * 4]], '#8e2e2a', 2.5, 0.45);
    g += K.el(-50, 20, 60, 16, '#ffb4a4', 0.35) + K.el(0, -12, 8, 8, '#e8b84a');
    return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')">' + g + '</g>';
  }
  function castle(x, y, s) { // 遠くの おしろ
    var g = K.paint('M-130 0 L130 0 L110 -60 L-110 -60Z', '#a8a49e');
    g += K.paint('M-90 -60 L90 -60 L90 -120 L-90 -120Z', '#f4f2ec');
    g += K.paint('M-130 -112 L130 -112 L96 -150 L-96 -150Z', '#6f7f96');
    g += K.paint('M-60 -150 L60 -150 L60 -195 L-60 -195Z', '#f4f2ec');
    g += K.paint('M-90 -188 L90 -188 L54 -230 L-54 -230Z', '#6f7f96');
    g += K.paint('M-30 -228 L30 -228 L30 -258 L-30 -258Z', '#f4f2ec');
    g += K.paint('M-52 -252 L52 -252 L0 -290Z', '#6f7f96');
    for (var i = -2; i <= 2; i++) g += K.el(i * 30, -92, 7, 9, '#5a6070', 0.6);
    return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')" opacity="0.75">' + g + '</g>';
  }
  function treasure(x, y, s) { // あふれる おたから
    var g = '';
    g += C.koban(-30, -10, 22, -20) + C.koban(18, -20, 20, 15) + C.koban(-4, -44, 18, 5);
    g += K.el(40, -4, 14, 12, K.ball('#7ec8f0', '#e0f6ff', '#3a86c0')) + K.el(-52, -32, 12, 10, K.ball('#f08aa0', '#ffe0e8', '#c0405a'));
    return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')">' + g + '</g>';
  }
  function mud(x, y, r) {
    var s = K.paint(K.blob(x, y, r, r * 0.55, 0.35, 9), K.ball('#7a5a3e', '#9a7a5a', '#5a3e28'), { op: 0.92 });
    for (var i = 0; i < 4; i++) s += K.el(x + K.rnd(-r * 1.6, r * 1.6), y + K.rnd(-r * 0.6, r * 0.3), K.rnd(4, 9), K.rnd(3, 7), '#6a4a30', 0.85);
    return s;
  }
  function wind(x, y, w, c) {
    return '<g class="hs-wind">' + K.stroke([[x, y], [x + w * 0.3, y - 18], [x + w * 0.65, y - 6], [x + w * 0.85, y - 30], [x + w * 0.75, y - 46]], 3, 9, c || '#ffffff', 0.55) + '</g>';
  }
  var CSS = '.hs-smoke{animation:hs-smoke 4s ease-out infinite;transform-box:fill-box;transform-origin:50% 50%}' +
    '@keyframes hs-smoke{0%{transform:translate(0,0) scale(.6);opacity:0}20%{opacity:.8}100%{transform:translate(40px,-220px) scale(2);opacity:0}}' +
    '.hs-ash{animation:hs-ash 3s ease-out infinite}' +
    '@keyframes hs-ash{0%{transform:translate(var(--dx),var(--dy));opacity:0}15%{opacity:1}80%{opacity:.9}100%{transform:translate(0,0);opacity:0}}' +
    '.hs-fly{animation:hs-fly 7s ease-in-out infinite alternate}' +
    '@keyframes hs-fly{0%{transform:translate(0,0)}33%{transform:translate(60px,-40px)}66%{transform:translate(120px,10px)}100%{transform:translate(170px,-30px)}}' +
    '.hs-flap{animation:hs-flap .35s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 50%}' +
    '@keyframes hs-flap{to{transform:scaleX(.35)}}' +
    '.hs-flap2{animation:hs-flap2 .8s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 80%}' +
    '@keyframes hs-flap2{to{transform:scaleY(.4)}}' +
    '.hs-wind{animation:hs-wind 3.5s ease-in-out infinite}' +
    '@keyframes hs-wind{0%{transform:translateX(-80px);opacity:0}40%{opacity:1}100%{transform:translateX(160px);opacity:0}}' +
    '.hs-bloom{animation:hs-bloom 1.4s cubic-bezier(.3,1.6,.5,1) both;transform-box:fill-box;transform-origin:50% 50%}' +
    '@keyframes hs-bloom{from{transform:scale(0);opacity:0}to{transform:scale(1);opacity:1}}' +
    '.hs-pop{animation:hs-pop 1.6s cubic-bezier(.2,.9,.3,1) both}' +
    '@keyframes hs-pop{from{transform:translate(var(--dx),var(--dy)) scale(.3);opacity:0}25%{opacity:1}to{transform:none;opacity:1}}' +
    '.hs-hop{animation:hs-hop 2.2s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}' +
    '@keyframes hs-hop{0%,55%,100%{transform:translate(0,0) scale(1,1)}62%{transform:translate(0,4px) scale(1.1,.88)}75%{transform:translate(30px,-90px) scale(.95,1.08)}88%{transform:translate(0,0) scale(1.08,.92)}}' +
    '.hs-snow{animation:hs-snow 9s linear infinite}' +
    '@keyframes hs-snow{0%{transform:translate(0,-60px);opacity:0}10%{opacity:1}100%{transform:translate(70px,640px);opacity:0}}' +
    '.hs-jump{animation:hs-jump 1.3s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}' +
    '@keyframes hs-jump{0%,100%{transform:translateY(0)}45%{transform:translateY(-26px)}}' +
    '.hs-shake{animation:hs-shake .9s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}' +
    '@keyframes hs-shake{from{transform:rotate(-2deg)}to{transform:rotate(2deg)}}' +
    '.hs-in{animation:hs-in 1.6s ease-out both}' +
    '@keyframes hs-in{from{opacity:0}to{opacity:1}}';
  return { sun: sun, moon: moon, stars: stars, mist: mist, field: field, hole: hole, dirtPile: dirtPile, stone: stone, pot: pot, smoke: smoke, ash: ash, arcPts: arcPts, butterfly: butterfly, birds: birds, mat: mat, dango: dango, plate: plate, cup: cup, giftBox: giftBox, parasol: parasol, castle: castle, treasure: treasure, mud: mud, wind: wind, CSS: CSS };
})();

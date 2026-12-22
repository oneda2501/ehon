/* p.12 ごめんなさい、なかよし — もんの まえの くさはらで あくしゅ。にじ・はなびら・きびだんごで おいわい */
(function () {
  window.SVG_PAGES = window.SVG_PAGES || {};
  window.SVG_PAGES[12] = function () {
    var K = window.SVGKit, C = K.C, g = '';
    var line = function (d, c, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; };
    var path = function (d, fill, c, w, extra) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; };

    // おなじ ぶひんは <defs> に 1かい だけ かいて <use> で ならべる（ファイルを かるく）
    var lib = {}, libOrder = [];
    var use = function (id, make, x, y, s) {
      if (!lib[id]) { lib[id] = make(); libOrder.push(id); }
      return '<use href="#p12-' + id + '" transform="translate(' + x + ' ' + y + ') scale(' + s + ')"/>';
    };
    var sakura = function (x, y, s) { return use('sakura', function () { return K.tree(0, 0, 1, { kind: 'sakura', seed: 5 }); }, x, y, s); };
    var flower = function (x, y, s, c) { return use('f' + c.slice(1), function () { return K.flower(0, 0, 1, { color: c }); }, x, y, s); };
    // いろとりどりの さんかく はた（ひもに つるす）
    var bunting = function (x0, y0, x1, y1, sag, k, cols) {
      var t = line('M' + x0 + ' ' + y0 + ' Q' + ((x0 + x1) / 2) + ' ' + ((y0 + y1) / 2 + sag * 2) + ' ' + x1 + ' ' + y1, C.ol, 4);
      for (var i = 1; i < k; i++) {
        var u = i / k, x = (1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * (x0 + x1) / 2 + u * u * x1;
        var y = (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * ((y0 + y1) / 2 + sag * 2) + u * u * y1;
        t += path('M' + Math.round(x - 16) + ' ' + Math.round(y) + ' L' + Math.round(x + 16) + ' ' + Math.round(y) + ' L' + Math.round(x) + ' ' + Math.round(y + 34) + 'Z', cols[i % cols.length], C.ol, 3.5);
      }
      return t;
    };
    // かみふぶき（まる・しかく）
    var confetti = function (seed, n, x, y, w, h) {
      var R = K.rng(seed), cols = ['#ffd24d', '#ffb3c1', '#b3dcf5', '#c7ecb0', '#d2c4f2', '#ffd6a0'], t = '';
      for (var i = 0; i < n; i++) {
        var cx = Math.round(x + R() * w), cy = Math.round(y + R() * h), c = cols[i % cols.length];
        t += i % 2 ? '<circle cx="' + cx + '" cy="' + cy + '" r="7" fill="' + c + '" stroke="' + C.olSoft + '" stroke-width="2"/>' :
          '<rect x="' + (cx - 6) + '" y="' + (cy - 9) + '" width="12" height="18" rx="3" fill="' + c + '" stroke="' + C.olSoft + '" stroke-width="2" transform="rotate(' + Math.round(R() * 180) + ' ' + cx + ' ' + cy + ')"/>';
      }
      return t;
    };
    // ハート（なかよし）
    var heart = function (x, y, s, c) {
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + path('M0 14 C-30 -6 -26 -30 -10 -30 C-2 -30 0 -22 0 -18 C0 -22 2 -30 10 -30 C26 -30 30 -6 0 14Z', c || '#ff9fb0', C.ol, 4) +
        '<ellipse cx="-10" cy="-20" rx="5" ry="3.5" fill="#fff" opacity="0.7"/></g>';
    };

    // 1 空
    g += K.sky();
    g += K.cloud(1450, 300, 0.4, { seed: 6 });
    g += K.cloud(200, 140, 0.6, { seed: 3 }) + K.cloud(1180, 120, 0.42);
    g += K.rainbow(800, 760, 640, { opacity: 0.7 });
    // 2 遠景：うみ と しまの やま
    g += '<rect x="0" y="600" width="1600" height="80" fill="url(#k-sea)"/>' + line('M0 600 L1600 600', '#6aa9c9', 4);
    g += line('M120 630 q20 -10 40 0 M420 650 q20 -10 40 0 M1180 640 q20 -10 40 0 M1440 652 q20 -10 40 0', '#fff', 4, ' opacity="0.8"');
    g += K.mountain(260, 660, 0.6, { wc: true, fill: K.grad('island'), line: '#9585a3' }) + K.mountain(1360, 660, 0.55, { wc: true, fill: K.grad('island'), line: '#9585a3' });
    g += K.hills(660, { amp: 16, phase: 0.8, fill: K.grad('hill1'), lw: 4 });
    // 3 中景：もん と さくら
    g += K.hills(760, { amp: 14, phase: 2.6, fill: K.grad('hill2') });
    g += sakura(240, 800, 0.62) + sakura(1370, 800, 0.6);
    g += K.gate(800, 780, 0.75);
    // もんの かざり：まるい ちょうちん＋はた
    g += bunting(605, 432, 995, 432, 34, 9, ['#ffb3c1', '#ffd24d', '#b3dcf5', '#c7ecb0', '#d2c4f2']);
    g += path('M800 400 C786 380 790 360 806 360 C814 348 834 352 834 370 C834 390 816 400 800 400Z', K.grad('peach'), C.peachDeep, 4) +
      path('M806 360 q6 -16 20 -16 q-4 12 -20 16Z', C.leaf, C.leafDeep, 3);
    // 4 地面：てまえの くさはら
    g += '<path d="M-60 860 C300 830 520 820 800 822 C1100 820 1320 834 1660 860 L1660 1260 L-60 1260Z" fill="url(#k-hill3)" stroke="#8fb57a" stroke-width="5" stroke-linejoin="round"/>';
    // ちいさな くさの もよう
    var R = K.rng(23), tf = '';
    for (var i = 0; i < 26; i++) {
      var tx = Math.round(R() * 1600), ty = Math.round(880 + R() * 300);
      if (Math.abs(tx - 900) < 520 && ty > 960) continue;
      tf += 'M' + tx + ' ' + ty + 'q4 -14 2 -22 M' + (tx + 10) + ' ' + ty + 'q2 -10 8 -16';
    }
    g += line(tf, '#5fa55a', 3.5, ' opacity="0.6"');
    g += flower(560, 860, 0.45, '#fff3a0') + flower(1080, 856, 0.45, '#ffc2d0') + flower(1180, 870, 0.4, '#d8ccf5') + flower(420, 880, 0.42, '#fff3a0');

    // 5 キャラクター（おくから）
    g += K.kiji(820, 330, 0.6, { pose: 'fly', expr: 'happy', tap: true });
    g += K.oniBlue(1300, 1110, 0.8, { pose: 'bow', expr: 'sorry' });
    g += K.oniRed(600, 1110, 0.85, { pose: 'shake', expr: 'sorry', look: 3 });
    g += K.momotaro(920, 1110, 0.95, { pose: 'offer', expr: 'happy', flip: true });
    // あくしゅの まわりの きらきら・ハート
    g += K.sparkle(770, 820, 16) + K.sparkle(726, 900, 10) + K.sparkle(812, 760, 9);
    g += heart(760, 700, 1, '#ff9fb0') + heart(1160, 650, 0.7, '#ffc2cc') + heart(440, 620, 0.65, '#ffc2cc');
    // きびだんご ちらし（おさらと ころころ）
    g += K.kibidango(1060, 1150, 0.7, { plate: true, count: 3 });
    g += K.kibidango(420, 1170, 0.5, { count: 2 });
    g += K.inu(220, 1150, 0.65, { pose: 'sit', expr: 'happy', tap: true });
    g += K.saru(1500, 1150, 0.6, { pose: 'cheer', expr: 'happy', flip: true });
    // とんでいる だんご（うれしくて ぽーん）
    g += '<circle cx="1470" cy="840" r="17" fill="url(#k-dango)" stroke="' + C.ol + '" stroke-width="4"/><circle cx="1464" cy="834" r="4" fill="#fff" opacity="0.8"/>';
    g += line('M1440 872 q-10 4 -16 14 M1500 872 q10 4 16 14', C.olSoft, 3.5);
    g += line('M150 990 l-16 -14 M176 966 l-4 -22 M266 966 l4 -22 M292 990 l16 -14', C.ol, 5); // いぬの うれしい せん

    // 6 前景：はな・くさ・はなびら・かみふぶき
    g += K.grass(40, 1196, 1.2) + K.grass(400, 1210, 0.9) + K.grass(1220, 1206, 0.9) + K.grass(1580, 1200, 1.2);
    g += flower(90, 1180, 0.95, '#ffc2d0') + flower(360, 1196, 0.8, '#fff3a0') + flower(1260, 1190, 0.8, '#d8ccf5') +
      flower(1380, 1196, 0.9, '#ffc2d0') + flower(40, 1010, 0.7, '#fff3a0') + flower(1570, 1000, 0.7, '#fff3a0');
    var PR = K.rng(8), pts = [[60, 200, 520, 520], [1020, 220, 520, 480]];
    pts.forEach(function (a) {
      for (var j = 0; j < 9; j++) {
        g += '<use href="#p12-petal" transform="translate(' + Math.round(a[0] + PR() * a[2]) + ' ' + Math.round(a[1] + PR() * a[3]) + ') rotate(' + Math.round(PR() * 360) + ') scale(' + (0.8 + PR() * 0.5).toFixed(2) + ')"/>';
      }
    });
    lib.petal = '<path d="M0 16C-19 3 -11 -16 -2 -12L0 -7L2 -12C11 -16 19 3 0 16Z" fill="#ffd0dc" stroke="#ef9fb4" stroke-width="2.5" stroke-linejoin="round"/>'; libOrder.push('petal');
    g += confetti(5, 14, 380, 160, 840, 360);
    var d = '<defs>';
    libOrder.forEach(function (id) { d += '<g id="p12-' + id + '">' + lib[id] + '</g>'; });
    return K.svg(d + '</defs>' + g, { label: 'ごめんなさい、なかよし' });
  };
})();

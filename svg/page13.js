/* p.13 むらに かえる、めでたし めでたし — ゆうやけの いえの まえ。うれしなみだの おじいさん・おばあさん、たからの にぐるま */
(function () {
  window.SVG_PAGES = window.SVG_PAGES || {};
  window.SVG_PAGES[13] = function () {
    var K = window.SVGKit, C = K.C, g = '';
    var line = function (d, c, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; };
    var path = function (d, fill, c, w, extra) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; };

    // おなじ ぶひんは <defs> に 1かい だけ かいて <use> で ならべる（ファイルを かるく）
    var lib = {}, libOrder = [];
    var use = function (id, make, x, y, s, extra) {
      if (!lib[id]) { lib[id] = make(); libOrder.push(id); }
      return '<use href="#p13-' + id + '" transform="translate(' + x + ' ' + y + ') scale(' + s + ')"' + (extra || '') + '/>';
    };
    var sakura = function (x, y, s) { return use('sakura', function () { return K.tree(0, 0, 1, { kind: 'sakura', seed: 4 }); }, x, y, s); };
    var flower = function (x, y, s, c) { return use('f' + c.slice(1), function () { return K.flower(0, 0, 1, { color: c }); }, x, y, s); };
    var grass = function (x, y, s) { return use('grass', function () { return K.grass(0, 0, 1); }, x, y, s); };
    // ちょうちん（あかり）
    var lantern = function (x, y, s) {
      return use('lantern', function () {
        return '<circle cx="0" cy="16" r="56" fill="url(#k-glow)"/>' + line('M0 -34 L0 -20', C.ol, 4) +
          path('M-22 -20 L22 -20 L20 -14 C34 0 34 30 20 44 L22 50 L-22 50 L-20 44 C-34 30 -34 0 -20 -14Z', '#ffb27a', C.ol, 4.5) +
          line('M-26 4 Q0 10 26 4 M-28 24 Q0 30 28 24', '#e07d55', 3) + '<ellipse cx="-8" cy="8" rx="7" ry="12" fill="#fff6c8" opacity="0.6"/>';
      }, x, y, s);
    };

    // 1 空（ゆうやけ）
    g += K.sky({ evening: true });
    g += '<g class="x-sunglow" style="transform-origin:640px 470px"><circle cx="640" cy="470" r="420" fill="url(#k-glow)" opacity="0.9"/></g>';
    g += K.sun(640, 470, 0.7);
    g += '<g opacity="0.85">' + K.cloud(1080, 150, 0.45) + '</g>';
    // かえる とりたち
    g += line('M1000 300 q12 -12 24 0 q12 -12 24 0 M1080 340 q9 -9 18 0 q9 -9 18 0 M940 360 q8 -8 16 0 q8 -8 16 0', '#b06a5a', 4.5);
    // 一番星（ちいさな きらきら）
    g += K.sparkle(1520, 70, 12) + K.sparkle(1240, 60, 8);

    // 2 遠景
    g += K.mountain(320, 640, 0.9, { wc: true, fill: '#d8a7a8', line: '#c0898e' }) + K.mountain(1300, 620, 0.85, { wc: true, fill: '#d8a7a8', line: '#c0898e', snow: true });
    g += K.hills(620, { amp: 20, phase: 1.4, fill: '#e3d09a', line: '#c9b07a', lw: 4 });
    // 3 中景
    g += K.hills(720, { amp: 18, phase: 3.3, fill: K.grad('hill1'), lw: 5 });
    g += sakura(1520, 800, 0.62) + sakura(760, 740, 0.42);
    // むらの ちいさな いえ（とおく）
    var house = function (x, y, sc) { return use('house', function () { return K.house(0, 0, 1); }, x, y, sc); };
    g += house(1540, 690, 0.22) + house(120, 700, 0.2);
    g += house(1180, 780, 0.8);
    g += line('M1300 404 C1284 364 1332 348 1308 308 C1292 284 1332 260 1316 228', '#fff', 11, ' opacity="0.7"'); // えんとつの けむり
    // のきさきの ちょうちんと はた（おいわい）
    g += line('M904 520 Q1040 572 1180 548 Q1320 572 1456 520', C.ol, 4);
    var cols = ['#ffb3c1', '#ffd24d', '#b3dcf5', '#c7ecb0', '#d2c4f2'];
    [[950, 540], [1000, 553], [1050, 560], [1100, 558], [1260, 558], [1310, 560], [1360, 553], [1410, 540]].forEach(function (p, i) {
      g += path('M' + (p[0] - 15) + ' ' + p[1] + ' L' + (p[0] + 15) + ' ' + p[1] + ' L' + p[0] + ' ' + (p[1] + 32) + 'Z', cols[i % 5], C.ol, 3.5);
    });
    g += lantern(1180, 584, 0.8);
    // 4 地面
    g += '<path d="M-60 820 C300 790 600 780 900 786 C1200 790 1420 800 1660 820 L1660 1260 L-60 1260Z" fill="url(#k-hill3)" stroke="#8fb57a" stroke-width="5" stroke-linejoin="round"/>';
    g += K.pathway(560, 1220, 1120, 800, { w0: 260, w1: 70, bend: -60 });
    g += '<path d="M0 820 L1600 820 L1600 1200 L0 1200Z" fill="#ffb84a" opacity="0.14"/>';
    // こいしと くさ
    var R = K.rng(33), tf = '';
    for (var i = 0; i < 12; i++) {
      var tx = Math.round(R() * 1600), ty = Math.round(840 + R() * 320);
      if (Math.abs(tx - 800) < 360 && ty > 900) continue;
      tf += 'M' + tx + ' ' + ty + 'q4 -14 2 -22 M' + (tx + 10) + ' ' + ty + 'q2 -10 8 -16';
    }
    g += line(tf, '#5fa55a', 3.5, ' opacity="0.6"');
    g += flower(820, 840, 0.4, '#ffc2d0') + flower(1470, 850, 0.45, '#fff3a0') + flower(700, 860, 0.4, '#fff3a0');

    // 5 キャラクター（おくから）
    g += K.kiji(450, 560, 0.5, { pose: 'fly', expr: 'happy' });
    g += K.ojiisan(960, 1020, 0.85, { pose: 'open', expr: 'joytears', flip: true });
    g += K.obaasan(1330, 1020, 0.85, { pose: 'open', expr: 'joytears', flip: true });
    // うれしい ハート
    var heart = function (x, y, s) {
      return use('heart', function () {
        return path('M0 14 C-30 -6 -26 -30 -10 -30 C-2 -30 0 -22 0 -18 C0 -22 2 -30 10 -30 C26 -30 30 -6 0 14Z', '#ff9fb0', C.ol, 4) + '<ellipse cx="-10" cy="-20" rx="5" ry="3.5" fill="#fff" opacity="0.7"/>';
      }, x, y, s);
    };
    g += heart(1110, 640, 0.7) + heart(800, 640, 0.6) + heart(1500, 620, 0.6);
    g += K.momotaro(600, 1090, 1.0, { pose: 'wave', expr: 'happy', flag: true });
    g += K.cart(300, 1130, 0.75, { tap: true });
    g += K.saru(300, 990, 0.5, { pose: 'cheer', expr: 'happy' });
    g += K.inu(110, 1160, 0.6, { pose: 'walk', expr: 'happy' });
    // たからの きらきら
    g += K.sparkles(300, 900, 1, { n: 5, seed: 7, w: 300, h: 120 });
    // ほたるの ような あかり
    var F = K.rng(52);
    for (var j = 0; j < 5; j++) {
      var fx = Math.round(40 + F() * 1520), fy = Math.round(860 + F() * 160);
      g += '<g class="x-fly" style="transform-origin:' + fx + 'px ' + fy + 'px"><circle cx="' + fx + '" cy="' + fy + '" r="16" fill="url(#k-glow)"/><circle cx="' + fx + '" cy="' + fy + '" r="4" fill="#fff6b0"/></g>';
    }

    // 6 前景
    g += grass(40, 1196, 1.2) + grass(470, 1210, 0.9) + grass(1180, 1206, 0.9) + grass(1580, 1200, 1.2) + grass(1420, 1190, 1);
    g += flower(1260, 1170, 0.9, '#ffc2d0') + flower(1530, 1150, 1.0, '#fff3a0') + flower(1100, 1190, 0.75, '#ffc2d0') + flower(1380, 1196, 0.8, '#fff3a0') +
      flower(500, 1196, 0.75, '#ffc2d0') + flower(1580, 980, 0.7, '#ffc2d0');
    var PR = K.rng(14);
    [[40, 260, 640, 420], [860, 190, 720, 200]].forEach(function (a) {
      for (var k = 0; k < 6; k++) {
        g += use('petal', function () { return '<path d="M0 16C-19 3 -11 -16 -2 -12L0 -7L2 -12C11 -16 19 3 0 16Z" fill="#ffd0dc" stroke="#ef9fb4" stroke-width="2.5" stroke-linejoin="round"/>'; },
          Math.round(a[0] + PR() * a[2]), Math.round(a[1] + PR() * a[3]), (0.8 + PR() * 0.5).toFixed(2)).replace('"/>', ' rotate(' + Math.round(PR() * 360) + ')"/>');
      }
    });
    var d = '<defs>';
    libOrder.forEach(function (id) { d += '<g id="p13-' + id + '">' + lib[id] + '</g>'; });
    return K.svg(d + '</defs>' + g, { label: 'めでたし めでたし' });
  };
})();

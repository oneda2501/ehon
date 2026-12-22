/* p.3 おおきな ももが どんぶらこ — 左の岸で せんたくする おばあさん、右おくから ながれてくる もも */
(function () {
  window.SVG_PAGES = window.SVG_PAGES || {};
  window.SVG_PAGES[3] = function () {
    var K = window.SVGKit, C = K.C, g = '';
    var line = function (d, c, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round"' + (extra || '') + '/>'; };
    // 1 空
    g += K.sky();
    g += K.sun(1420, 150, 0.6) + K.cloud(260, 170, 0.75) + K.cloud(820, 110, 0.5);
    // 2 遠景
    g += K.mountain(330, 580, 0.85, { wc: true }) + K.mountain(1180, 570, 0.95, { wc: true, snow: true });
    g += K.hills(560, { amp: 18, phase: 0.6, fill: K.grad('hill1'), lw: 4 });
    // 3 中景（右のむこう岸）
    g += K.hills(640, { amp: 12, phase: 2.2, fill: K.grad('hill2') });
    g += K.tree(1450, 700, 0.42, { kind: 'sakura', seed: 6 }) + K.tree(1560, 720, 0.34, { seed: 3 });
    // 4 かわ：右おく（ほそい）→ ひだりてまえ（ひろい）
    var river = 'M1110 652 C1180 646 1250 646 1310 652 C1420 690 1560 760 1640 800 L1640 1240 L520 1240 C540 1060 640 900 880 790 C1000 736 1070 690 1110 652Z';
    g += '<path d="' + river + '" fill="url(#k-river)" stroke="#6aa9c9" stroke-width="6" stroke-linejoin="round"/>';
    var R = K.rng(17), w = '';
    for (var i = 0; i < 40 && w.split('M').length < 22; i++) {
      var y = 680 + R() * 520, L = 14 + (y - 640) * 0.08;
      var x0 = y < 790 ? 1110 - (y - 650) * 1.6 + 40 : 880 - (y - 790) * 0.8 + 40, x1 = y < 800 ? 1310 + (y - 650) * 2.2 - 40 : 1580;
      var x = x0 + R() * (x1 - x0);
      if (x1 - x0 < 60 || (Math.abs(x - 1170) < 250 && Math.abs(y - 910) < 110)) continue; // もものまわりは あける
      w += 'M' + Math.round(x - L) + ' ' + Math.round(y) + 'q' + Math.round(L / 2) + ' -9 ' + Math.round(L) + ' 0t' + Math.round(L) + ' 0';
    }
    g += line(w, '#fff', 5, ' opacity="0.75"');
    // 6 てまえ：ひだりの岸
    g += '<path d="M-40 640 L1110 652 C1070 690 1000 736 880 790 C640 900 540 1060 520 1240 L-40 1240Z" fill="url(#k-hill3)" stroke="#8fb57a" stroke-width="5" stroke-linejoin="round"/>';
    g += line('M1090 668 C1040 712 980 746 872 800 C650 906 554 1060 534 1226', '#e3f4dc', 8, ' opacity="0.8"');
    g += K.tree(140, 690, 0.5, { seed: 9 }) + K.tree(330, 680, 0.42, { kind: 'sakura', seed: 2 });
    g += K.grass(640, 760, 0.6) + K.grass(80, 760, 0.6) + K.flower(560, 740, 0.5, { color: '#fff3a0' });
    // 5 しゅやく：ながれてくる もも（したは みずに しずむ）
    g += K.bigPeach(1170, 940, 0.9, { noShadow: true, tap: true });
    g += '<path d="M984 922 C1040 902 1300 902 1356 922 C1366 960 1326 990 1170 994 C1014 990 974 960 984 922Z" fill="' + C.water + '" opacity="0.92"/>';
    g += K.ripples(1170, 926, 0.88);
    g += line('M1380 760 q24 -6 40 6 M1410 800 q30 -4 46 10', '#fff', 6, ' opacity="0.9"'); // ながれの せん
    g += K.rock(380, 1010, 1.15, { flat: true });
    g += K.obaasan(370, 1000, 0.95, { pose: 'kneel', expr: 'open', look: 4 });
    // びっくりの線（もじ なし）
    g += line('M466 712 l20 -22 M486 748 l30 -8 M444 690 l6 -30', C.ol, 7);
    g += K.tub(395, 1112, 0.95);
    // 7 前景
    g += K.grass(640, 1190, 1.1) + K.grass(60, 1190, 1.2) + K.grass(150, 960, 0.8);
    g += K.flower(130, 1160, 0.9, { color: '#fff3a0' }) + K.flower(600, 1110, 0.8, { color: '#ffc2d0' }) + K.flower(70, 980, 0.7, { color: '#ffc2d0' }) + K.flower(700, 900, 0.6, { color: '#d8ccf5' });
    g += K.grass(1530, 1205, 1.4, { color: '#7cbf6a' }) + K.grass(1450, 1215, 1.0, { color: '#7cbf6a' });
    return K.svg(g, { label: 'かわから おおきな もも' });
  };
})();

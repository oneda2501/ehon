/* p.11 おにがしまに ついたよ — うみの むこうの しまと もん、ぷんぷん顔の かわいい おに。手前の ふねに ももたろうたち */
(function () {
  window.SVG_PAGES = window.SVG_PAGES || {};
  window.SVG_PAGES[11] = function () {
    var K = window.SVGKit, C = K.C, g = '';
    var line = function (d, c, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; };
    var path = function (d, fill, c, w, extra) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; };
    var R = K.rng(41);

    // しまの まつ（ちいさい まるい き）
    var pine = function (x, y, s) {
      var t = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">';
      t += path('M-8 0 C-6 -30 -10 -60 -4 -90 L6 -90 C8 -60 6 -30 10 0Z', K.grad('wood'), '#8a6a6a', 5);
      t += path('M-70 -80 C-80 -110 -40 -126 -10 -118 C10 -140 60 -130 64 -104 C90 -100 86 -72 60 -70 C30 -60 -40 -60 -70 -80Z', '#86b88a', '#6c8f78', 5);
      t += path('M-50 -130 C-56 -156 -24 -170 0 -160 C20 -178 56 -166 52 -142 C70 -132 56 -112 34 -116 C10 -108 -36 -110 -50 -130Z', '#9ccb98', '#6c8f78', 5);
      t += line('M-40 -92 q14 -8 28 0 M10 -140 q14 -8 26 0', '#cfe8c4', 4, ' opacity="0.8"');
      return t + '</g>';
    };
    // あかい ちょうちん（もじ なし）
    var lantern = function (x, y, s) {
      var t = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">';
      t += line('M0 -40 L0 -20', C.ol, 4);
      t += path('M-22 -20 L22 -20 L20 -14 C34 0 34 30 20 44 L22 50 L-22 50 L-20 44 C-34 30 -34 0 -20 -14Z', '#f28a72', C.ol, 4.5);
      t += line('M-26 4 Q0 10 26 4 M-28 24 Q0 30 28 24', '#c9604f', 3);
      t += '<ellipse cx="-8" cy="8" rx="7" ry="12" fill="#fff" opacity="0.35"/>';
      t += '<circle cx="0" cy="16" r="46" fill="url(#k-glow)" opacity="0.6"/>';
      return t + '</g>';
    };
    // ちいさな はた（さんかく）
    var pennant = function (x, y, s, c) {
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + line('M0 0 L0 -120', C.woodDeep, 6) +
        path('M2 -118 Q40 -104 70 -96 Q40 -86 2 -78Z', c, C.ol, 4) + '<circle cx="0" cy="-122" r="6" fill="' + C.yellow + '" stroke="' + C.ol + '" stroke-width="3"/></g>';
    };

    // 1 空
    g += K.sky();
    g += K.sun(1440, 150, 0.62);
    g += K.cloud(250, 150, 0.7, { seed: 2 }) + K.cloud(760, 90, 0.42) + K.cloud(1150, 230, 0.5);
    // とおくの かもめ（にっこり V）
    g += line('M560 250 q14 -14 28 0 q14 -14 28 0 M660 300 q10 -10 20 0 q10 -10 20 0 M380 330 q9 -9 18 0 q9 -9 18 0', '#7fa4bf', 4.5);

    // 2 遠景：とおい しまかげ
    g += path('M-60 642 C40 600 120 596 210 620 C260 600 330 604 380 642Z', '#c9dcea', '#a9c4d8', 4, ' opacity="0.9"');
    g += path('M1340 642 C1400 612 1470 606 1520 622 C1560 612 1620 620 1660 642Z', '#c9dcea', '#a9c4d8', 4, ' opacity="0.9"');

    // 3 うみ
    g += K.sea(640, { seed: 11 });
    // うみの きらきら（ひかりの すじ）
    g += line('M1310 700 l70 0 M1290 740 l110 0 M1330 780 l60 0', '#fff', 6, ' opacity="0.55"');

    // 4 おにがしま（中景）
    g += '<ellipse cx="1080" cy="830" rx="470" ry="40" fill="#5fb2e0" opacity="0.35"/>';
    g += pine(780, 560, 0.75) + pine(1370, 600, 0.7);
    g += K.oniIsland(1080, 820, 1.15);
    // しまの くさ・いわ
    g += path('M650 822 C680 790 740 780 800 790 C830 780 870 786 890 812Z', '#a6c58f', '#7f9f74', 4);
    g += path('M1290 814 C1320 784 1380 778 1430 792 C1460 786 1500 800 1510 822Z', '#a6c58f', '#7f9f74', 4);
    g += K.rock(1460, 830, 0.4) + K.rock(700, 832, 0.32, { flat: true });
    g += pennant(1084, 330, 0.7, '#f28a72') + pennant(1240, 360, 0.6, '#8fbbe8');
    g += lantern(895, 560, 0.75) + lantern(1065, 560, 0.75);
    // 5 おに（もんの まえ。ぷんぷん顔だけど かわいい）
    g += K.oniBlue(1180, 800, 0.45, { pose: 'fists', expr: 'grumpy', look: -3 });
    g += K.oniRed(930, 800, 0.5, { pose: 'peek', expr: 'grumpy', look: -3, tap: true });
    // ぷんぷんの ゆげ（まるい けむり）
    var puff = function (x, y, r) { return '<g fill="#fff" stroke="#c9dcea" stroke-width="3"><circle cx="' + x + '" cy="' + y + '" r="' + r + '"/><circle cx="' + (x + r * 1.1) + '" cy="' + (y - r * 0.6) + '" r="' + (r * 0.75) + '"/><circle cx="' + (x + r * 0.3) + '" cy="' + (y - r * 1.3) + '" r="' + (r * 0.6) + '"/></g>'; };
    g += puff(850, 600, 11) + puff(1250, 640, 9);
    // しまの くさ・はな
    g += K.grass(760, 800, 0.45, { color: '#86c47a' }) + K.grass(1340, 800, 0.45, { color: '#86c47a' }) + K.grass(1400, 806, 0.4, { color: '#86c47a' }) +
      K.flower(800, 800, 0.4, { color: '#fff3a0' }) + K.flower(1310, 798, 0.4, { color: '#ffc2d0' });
    // なみうちぎわの しぶき
    g += line('M620 828 q30 -14 60 0 t60 0 M1450 832 q30 -14 60 0 t60 0', '#fff', 6, ' opacity="0.9"');

    // 6 手前の ふね と ももたろうたち
    var bx = 420, by = 1130, bs = 0.95;
    // ふねの まわりの なみ（うしろ）
    g += '<ellipse cx="' + bx + '" cy="' + (by + 4) + '" rx="290" ry="30" fill="#5fb2e0" opacity="0.5"/>';
    // なかまたち（ふねの うえ）
    g += K.kiji(560, 880, 0.5, { pose: 'fly', expr: 'open' });
    g += K.inu(250, 1080, 0.55, { pose: 'sit', expr: 'open', look: 4 });
    g += K.saru(590, 1080, 0.55, { pose: 'wave', expr: 'smile', look: 4 });
    g += K.momotaro(420, 1075, 0.7, { pose: 'fist', expr: 'brave', flag: true, look: 3 });
    // ふね（てまえ。足もとを かくす）
    g += K.boat(bx, by, bs);
    g += line('M' + (bx - 170) + ' ' + (by - 30) + ' q20 10 40 0 M' + (bx + 100) + ' ' + (by - 24) + ' q20 10 40 0', '#e0b88a', 4, ' opacity="0.8"');
    // かい（オール）
    g += line('M' + (bx + 190) + ' ' + (by - 80) + ' L' + (bx + 290) + ' ' + (by + 30), C.ol, 13) + line('M' + (bx + 190) + ' ' + (by - 80) + ' L' + (bx + 290) + ' ' + (by + 30), '#d9a372', 6);
    g += path('M' + (bx + 270) + ' ' + (by + 6) + ' L' + (bx + 316) + ' ' + (by + 52) + ' L' + (bx + 296) + ' ' + (by + 70) + ' L' + (bx + 252) + ' ' + (by + 26) + 'Z', '#d9a372', C.ol, 5);
    // てまえの なみ・しぶき
    g += line('M' + (bx - 260) + ' ' + (by + 10) + ' q30 -16 60 0 t60 0 M' + (bx + 80) + ' ' + (by + 16) + ' q30 -16 60 0 t60 0', '#fff', 6, ' opacity="0.9"');
    g += '<circle cx="' + (bx - 250) + '" cy="' + (by - 26) + '" r="9" fill="#fff" stroke="#9fd3ea" stroke-width="3"/><circle cx="' + (bx - 272) + '" cy="' + (by - 50) + '" r="6" fill="#fff" stroke="#9fd3ea" stroke-width="3"/>';
    g += '<circle cx="' + (bx + 262) + '" cy="' + (by - 22) + '" r="8" fill="#fff" stroke="#9fd3ea" stroke-width="3"/>';

    // 7 前景：てまえの なみ と きらきら
    var w = '';
    for (var i = 0; i < 9; i++) {
      var wx = 820 + R() * 740, wy = 950 + R() * 220, L = 26 + (wy - 900) * 0.12;
      w += 'M' + Math.round(wx - L) + ' ' + Math.round(wy) + 'q' + Math.round(L / 2) + ' -12 ' + Math.round(L) + ' 0t' + Math.round(L) + ' 0';
    }
    g += line(w, '#fff', 6, ' opacity="0.85"');
    // とびはねる おさかな（にっこり）
    var fish = function (x, y, s, rot, c) {
      return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + s + ')">' +
        path('M-40 0 C-30 -26 20 -28 40 0 C20 28 -30 26 -40 0Z', c, C.ol, 5) + path('M-38 0 L-66 -20 Q-60 0 -66 20Z', c, C.ol, 5) +
        '<circle cx="18" cy="-6" r="5" fill="' + C.ink + '"/><circle cx="16" cy="-8" r="1.8" fill="#fff"/>' + line('M22 8 q6 4 12 0', C.ol, 3.5) +
        line('M-10 -16 q8 16 0 32', '#ffffff', 3, ' opacity="0.6"') + '</g>';
    };
    g += fish(1410, 980, 0.9, 20, '#ffd59a') + fish(1520, 1080, 0.7, -10, '#ffc2cc');
    g += '<circle cx="1470" cy="1110" r="10" fill="#fff" stroke="#9fd3ea" stroke-width="3"/><circle cx="1494" cy="1136" r="6" fill="#fff" stroke="#9fd3ea" stroke-width="3"/>';
    g += path('M760 1210 C860 1150 960 1170 1040 1200 C1120 1160 1240 1150 1340 1190 C1420 1160 1540 1160 1640 1200 L1640 1240 L760 1240Z', '#5fb2e0', '#ffffff', 6, ' opacity="0.85"');
    g += K.sparkle(1480, 900, 16) + K.sparkle(980, 1020, 12) + K.sparkle(1300, 1090, 14) + K.sparkle(120, 760, 12);
    return K.svg(g, { label: 'おにがしまに ついたよ' });
  };
})();

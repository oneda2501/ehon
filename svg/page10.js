/* p.10 きじに あう、みんなで しゅっぱつ — ひろい くさはら、とおくに うみ。そらから きじが まいおりる */
(function () {
  window.SVG_PAGES = window.SVG_PAGES || {};
  window.SVG_PAGES[10] = function () {
    var K = window.SVGKit, C = K.C, g = '';
    var line = function (d, c, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; };
    // くりかえす パーツは <defs> に 1回だけ書いて <use> で ならべる（かるくする）
    var LD = '', seen = {};
    var U = function (id, make, x, y, s, flip) {
      if (!seen[id]) { seen[id] = 1; LD += '<g id="p10-' + id + '">' + make() + '</g>'; }
      return '<use href="#p10-' + id + '" transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -s : s) + ' ' + s + ')"/>';
    };
    var roundT = function (x, y, s, f) { return U('round', function () { return K.tree(0, 0, 1, { seed: 9 }); }, x, y, s, f); };
    var fl = function (x, y, s, c) { return U('f' + c.slice(1), function () { return K.flower(0, 0, 1, { color: c }); }, x, y, s); };
    // かもめ（とおくの とり、やさしい「へ」の字）
    var gull = function (x, y, s) { return line('M' + (x - 22 * s) + ' ' + y + ' q' + (11 * s) + ' ' + (-12 * s) + ' ' + (22 * s) + ' 0 q' + (11 * s) + ' ' + (-12 * s) + ' ' + (22 * s) + ' 0', '#7d9fb4', 4); };
    // ちいさな ほかけぶね（とおく）
    var sailboat = function (x, y, s) {
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" stroke="' + C.olSoft + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">' +
        '<path d="M-60 -18 L60 -18 Q48 6 0 6 Q-48 6 -60 -18Z" fill="' + C.wood + '"/><path d="M0 -18 L0 -130" fill="none"/>' +
        '<path d="M6 -124 Q58 -70 50 -26 L6 -26Z" fill="#fffdf7"/><path d="M-6 -110 Q-40 -70 -42 -30 L-6 -30Z" fill="#ffe1e4"/></g>';
    };
    // ススキの ほ（くさはらの アクセント）
    var susuki = function (x, y, s, f) {
      return U('susuki', function () {
        return '<path d="M0 0 Q-4 -60 10 -120 M0 0 Q8 -50 30 -96 M0 0 Q-14 -40 -30 -84" fill="none" stroke="#7cae63" stroke-width="4" stroke-linecap="round"/>' +
          '<path d="M10 -120 q12 -20 4 -44 q-12 18 -4 44Z M30 -96 q16 -14 16 -38 q-16 12 -16 38Z M-30 -84 q-14 -16 -10 -40 q12 14 10 40Z" fill="#efdca6" stroke="#c99a4e" stroke-width="3" stroke-linejoin="round"/>';
      }, x, y, s, f);
    };

    // 1 空
    g += K.sky();
    g += K.sun(260, 170, 0.6);
    g += K.cloud(700, 150, 0.6) + K.cloud(1420, 210, 0.5) + K.cloud(1040, 330, 0.32);
    // 2 遠景：うみ と とおくの しま
    g += K.sea(640, { seed: 8 });
    g += '<rect x="0" y="640" width="1600" height="30" fill="#ffffff" opacity="0.25"/>';
    g += K.oniIsland(1400, 652, 0.16);
    g += '<path d="M120 652 C160 620 230 612 280 630 C320 618 380 626 400 652Z" fill="#c3d6c8" stroke="#93b5c6" stroke-width="4" stroke-linejoin="round"/>';
    g += sailboat(920, 690, 0.4) + gull(1010, 470, 1) + gull(1060, 500, 0.7) + gull(560, 420, 0.8);
    // ひかる うみの きらきら
    g += line('M700 700 l40 0 M760 712 l24 0 M1100 690 l50 0 M1180 702 l20 0', '#ffffff', 5, ' opacity="0.9"');
    // すなはま
    g += '<path d="M-100 780 C200 740 500 730 800 734 C1100 738 1400 728 1700 720 L1700 1300 L-100 1300Z" fill="#f6e3b6" stroke="#e0c58e" stroke-width="5" stroke-linejoin="round"/>';
    g += line('M-80 768 C200 728 500 720 800 724 C1100 728 1400 718 1680 710', '#ffffff', 7, ' opacity="0.85"');
    g += K.boat(1280, 778, 0.32);
    // 3 中景：おか の くさはら
    g += K.hills(800, { amp: 24, phase: 5.2, fill: K.grad('hill2') });
    g += roundT(90, 810, 0.42) + roundT(190, 820, 0.3, true) + roundT(1540, 820, 0.4, true);
    g += susuki(1460, 840, 0.6) + susuki(280, 830, 0.5, true);
    // 4 地面
    g += '<path d="M-100 1300 L-100 920 C250 890 600 880 900 888 C1200 896 1450 900 1700 914 L1700 1300Z" fill="url(#k-hill3)" stroke="#8fb57a" stroke-width="5" stroke-linejoin="round"/>';
    g += K.pathway(560, 1240, 1220, 772, { w0: 520, w1: 10, bend: 200 });
    g += line('M480 1180 q20 -6 40 0 M760 1150 q16 -4 30 0 M980 940 q12 -3 24 0 M1100 860 q10 -3 18 0', '#d8bf8a', 4);
    g += fl(1260, 940, 0.5, '#fff3a0') + fl(1360, 960, 0.45, '#ffc2d0') + fl(130, 960, 0.5, '#d8ccf5') + K.grass(1420, 950, 0.6) + K.grass(60, 970, 0.6);
    // 5 キャラクター
    g += K.inu(300, 1110, 0.75, { pose: 'walk', expr: 'happy' });
    g += K.momotaro(560, 1100, 0.95, { pose: 'walk', flag: true, bag: true, expr: 'happy' });
    g += K.saru(800, 1110, 0.8, { pose: 'wave', expr: 'happy' });
    // そらの きじ（きらきらの みちすじ）
    g += line('M1480 300 C1400 340 1360 380 1300 420', '#fff4a8', 9, ' opacity="0.7" stroke-dasharray="2 22"');
    g += K.kiji(1150, 520, 0.95, { pose: 'fly', expr: 'happy', flip: true, tap: true });
    g += K.sparkles(1210, 380, 1, { n: 5, seed: 14, w: 420, h: 200 });
    // 6 前景
    g += K.grass(60, 1190, 1.3) + K.grass(220, 1185, 1) + K.grass(1240, 1185, 1.1) + K.grass(1420, 1190, 1.3) + K.grass(1570, 1170, 1);
    g += susuki(1540, 1200, 1.1, true) + susuki(30, 1200, 1.0);
    g += fl(140, 1170, 1.0, '#ffc2d0') + fl(360, 1170, 0.8, '#fff3a0') + fl(1030, 1150, 0.85, '#d8ccf5') +
      fl(1320, 1160, 0.9, '#ffd6a8') + fl(1480, 1150, 1.0, '#ffc2d0') + fl(1120, 1080, 0.7, '#fff3a0');
    return K.svg('<defs>' + LD + '</defs>' + g, { label: 'きじに あう、みんなで しゅっぱつ' });
  };
})();

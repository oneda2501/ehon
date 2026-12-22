/* p.6 すくすく おおきく なった ももたろう「いくよ！」 — こぶしを あげる ももたろうと、みまもる ふたり */
(function () {
  window.SVG_PAGES = window.SVG_PAGES || {};
  window.SVG_PAGES[6] = function () {
    var K = window.SVGKit, C = K.C, g = '';
    var line = function (d, c, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; };
    var farTree = function (x, y, s, c) {
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" stroke="#8a7a5a" stroke-width="4" stroke-linejoin="round">' +
        '<path d="M-6 0 L-4 -40 L4 -40 L6 0Z" fill="#b77b4b"/><path d="M-44 -50 C-56 -84 -30 -112 0 -112 C30 -112 56 -84 44 -50 C34 -34 -34 -34 -44 -50Z" fill="' + c + '"/>' +
        '<ellipse cx="-14" cy="-86" rx="14" ry="8" fill="#fff" stroke="none" opacity="0.35"/></g>';
    };
    var bird = function (x, y, s) { return line('M' + (x - 18 * s) + ' ' + y + 'q' + (9 * s) + ' ' + (-10 * s) + ' ' + (18 * s) + ' 0q' + (9 * s) + ' ' + (-10 * s) + ' ' + (18 * s) + ' 0', '#7f9fb4', 4); };
    // 1 空（ひろい あおぞら）
    g += K.sky();
    g += '<circle cx="1360" cy="180" r="380" fill="url(#k-glow)" opacity="0.5"/>';
    g += K.sun(1360, 180, 0.8);
    g += K.cloud(260, 150, 0.7) + K.cloud(760, 250, 0.45) + K.cloud(1020, 110, 0.55);
    g += bird(560, 200, 1) + bird(600, 178, 0.8);
    // 2 遠景：とおくの やま（たびの さき）
    g += K.mountain(1120, 660, 0.9, { wc: true, snow: true }) + K.mountain(1480, 670, 0.6, { wc: true }) + K.mountain(560, 670, 0.6, { wc: true });
    g += K.hills(640, { amp: 14, phase: 1.7, fill: K.grad('hill1'), lw: 4 });
    g += farTree(1340, 660, 0.7, '#9fd18a') + farTree(1390, 666, 0.55, '#ffc9d6') + farTree(1560, 650, 0.7, '#9fd18a');
    // 3 中景
    g += K.hills(740, { amp: 22, phase: 4.4, fill: K.grad('hill2') });
    g += K.tree(110, 790, 0.5, { kind: 'sakura', seed: 3 });
    g += K.house(330, 780, 0.6, { smoke: true });
    g += farTree(600, 760, 1.1, '#9fd18a');
    // 4 地面：てまえの のはら と、とおくへ つづく みち
    g += '<path d="M-100 1300 L-100 880 C240 860 560 850 860 860 C1180 870 1420 860 1700 880 L1700 1300Z" fill="url(#k-hill3)" stroke="#8fb57a" stroke-width="5" stroke-linejoin="round"/>';
    // みち：てまえ（ももたろうの あしもと）→ みぎおくの やまへ
    g += '<path d="M540 1240 C600 1100 760 1000 900 940 C1020 890 1060 840 1000 800 C960 776 980 752 1040 736 L1080 736 C1050 752 1040 770 1070 796 C1140 850 1110 910 990 960 C860 1020 820 1120 860 1240Z" fill="#f1dfb3" stroke="#d8bf8a" stroke-width="5" stroke-linejoin="round"/>';
    g += '<path d="M1040 736 C1060 720 1090 700 1110 680 L1124 680 C1110 700 1090 720 1080 736Z" fill="#f1dfb3" stroke="#d8bf8a" stroke-width="3" stroke-linejoin="round"/>';
    g += line('M640 1170 q16 -4 30 2 M900 980 q16 -4 30 2 M1020 860 q12 -3 22 2', '#e0c890', 4);
    g += '<ellipse cx="1000" cy="1050" rx="16" ry="9" fill="#d8cfc4" stroke="#a69a8e" stroke-width="3"/><ellipse cx="560" cy="1160" rx="20" ry="11" fill="#d8cfc4" stroke="#a69a8e" stroke-width="3"/>';
    g += K.flower(240, 880, 0.45, { color: '#fff3a0' }) + K.flower(1500, 900, 0.45, { color: '#ffc2d0' }) + K.flower(920, 870, 0.4, { color: '#d8ccf5' });
    g += K.grass(170, 890, 0.55) + K.grass(1580, 900, 0.55);
    // 5 キャラクター（おくから）
    g += K.ojiisan(1170, 1000, 0.75, { expr: 'smile' });
    g += K.obaasan(1380, 1000, 0.75, { expr: 'smile' });
    // ゆうきの ひかり
    g += '<circle cx="800" cy="820" r="360" fill="url(#k-glow)" opacity="0.7"/>';
    // こぶしを たかく：キットの fist の みぎうでを このページだけ ながく・たかく する（あたまに かくれないように）
    var momo = K.momotaro(800, 1090, 1.25, { pose: 'fist', expr: 'brave', tap: true });
    momo = momo.replace(/rotate\(-146\)"><rect([^>]*?) height="([\d.]+)"([^>]*)><g transform="translate\(0 ([\d.]+)\)">/, function (m, a, h, b, t) {
      return 'rotate(-150)"><rect' + a + ' height="' + (+h + 100) + '"' + b + '><g transform="translate(0 ' + (+t + 100) + ')">';
    });
    g += momo;
    // こぶしの まわりの「やるぞ」の せん と きらきら
    g += line('M1046 606 l24 -28 M1064 652 l36 -6 M1000 590 l0 -38', '#e8b84a', 8);
    g += K.sparkles(1100, 560, 1, { n: 3, seed: 8, w: 160, h: 120 });
    // 6 前景
    g += K.grass(60, 1195, 1.3) + K.grass(220, 1180, 1) + K.grass(1540, 1200, 1.3) + K.grass(1400, 1190, 1);
    g += K.flower(130, 1160, 1.05, { color: '#ffc2d0' }) + K.flower(320, 1120, 0.85, { color: '#fff3a0' }) + K.flower(440, 1170, 0.75, { color: '#d8ccf5' }) +
      K.flower(1200, 1160, 0.8, { color: '#ffd6a8' }) + K.flower(1330, 1130, 0.9, { color: '#ffc2d0' }) + K.flower(1490, 1150, 1.0, { color: '#fff3a0' });
    g += K.grass(1240, 1060, 0.7) + K.flower(60, 1010, 0.7, { color: '#fff3a0' });
    g += K.petals({ seed: 61, n: 4, x: 20, y: 790, w: 220, h: 120 }) + K.petals({ seed: 17, n: 3, x: 1100, y: 1040, w: 400, h: 100 });
    return K.svg(g, { label: 'ももたろうは すくすく おおきく なりました' });
  };
})();

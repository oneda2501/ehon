/* p.2 むかしむかし … おじいさんと おばあさん — かやぶきの いえの まえで てを ふる ふたり（あさの ひかり） */
(function () {
  window.SVG_PAGES = window.SVG_PAGES || {};
  window.SVG_PAGES[2] = function () {
    var K = window.SVGKit, C = K.C, g = '';
    var line = function (d, c, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; };
    // とおくの ちいさな き（かるい かたち）
    var farTree = function (x, y, s, c) {
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" stroke="#8a7a5a" stroke-width="4" stroke-linejoin="round">' +
        '<path d="M-6 0 L-4 -40 L4 -40 L6 0Z" fill="#b77b4b"/><path d="M-44 -50 C-56 -84 -30 -112 0 -112 C30 -112 56 -84 44 -50 C34 -34 -34 -34 -44 -50Z" fill="' + c + '"/>' +
        '<ellipse cx="-14" cy="-86" rx="14" ry="8" fill="#fff" stroke="none" opacity="0.35"/></g>';
    };
    var bird = function (x, y, s) { return '<g class="x-bird" style="transform-origin:' + x + 'px ' + y + 'px">' + line('M' + (x - 18 * s) + ' ' + y + 'q' + (9 * s) + ' ' + (-10 * s) + ' ' + (18 * s) + ' 0q' + (9 * s) + ' ' + (-10 * s) + ' ' + (18 * s) + ' 0', '#7f9fb4', 4) + '</g>'; };
    // 1 空（あさ：ひだり うえに やわらかい ひかり）
    g += K.sky();
    g += '<circle cx="1380" cy="190" r="420" fill="url(#k-glow)" opacity="0.55"/>';
    g += K.sun(1380, 190, 0.7);
    g += K.cloud(250, 170, 0.8) + K.cloud(820, 120, 0.5) + K.cloud(1120, 330, 0.38);
    g += bird(620, 250, 1) + bird(670, 226, 0.8) + bird(700, 270, 0.7);
    // 2 遠景：やま と おか
    g += K.mountain(1000, 640, 1.0, { wc: true, snow: true }) + K.mountain(1460, 650, 0.7, { wc: true }) + K.mountain(150, 650, 0.75, { wc: true });
    g += K.hills(620, { amp: 16, phase: 0.4, fill: K.grad('hill1'), lw: 4 });
    // とおくの かわ（おかの あいだを ゆったり ながれる）
    g += '<path d="M1700 652 C1500 640 1360 668 1220 690 C1080 712 980 700 860 716 C760 730 700 760 640 790 L740 790 C800 768 880 752 980 744 C1120 732 1240 730 1380 708 C1500 690 1600 690 1700 690Z" fill="url(#k-river)" stroke="#6aa9c9" stroke-width="4" stroke-linejoin="round"/>';
    g += '<g class="wv">' + line('M1480 668 q14 -5 28 0 M1240 700 q16 -5 32 0 M1020 724 q16 -5 32 0 M820 748 q14 -5 28 0', '#fff', 3.5, ' opacity="0.85"') + '</g>';
    g += farTree(1290, 664, 0.9, '#9fd18a') + farTree(1350, 672, 0.75, '#ffc9d6') + farTree(1530, 656, 0.85, '#9fd18a') + farTree(560, 660, 0.7, '#9fd18a') + farTree(610, 668, 0.55, '#ffc9d6');
    // 3 中景：いえの おか
    g += K.hills(730, { amp: 26, phase: 2.6, fill: K.grad('hill2') });
    // はたけ（いえの よこ）
    g += '<path d="M640 800 C720 786 860 784 960 792 L1010 846 C880 838 720 840 600 856Z" fill="#c9a36a" stroke="#a8844f" stroke-width="4" stroke-linejoin="round"/>';
    g += line('M630 818 C740 806 860 806 975 812 M616 836 C740 824 870 824 992 830', '#a8844f', 3);
    var sprout = '';
    for (var i = 0; i < 9; i++) { var sx = 650 + i * 40, sy = 812 + (i % 2) * 18; sprout += 'M' + sx + ' ' + sy + 'q-8 -12 -14 -10 M' + sx + ' ' + sy + 'q6 -14 14 -12'; }
    g += line(sprout, C.leafDeep, 4);
    g += K.tree(110, 800, 0.62, { kind: 'sakura', seed: 4 });
    g += farTree(760, 776, 1.5, '#9fd18a');
    g += K.house(420, 820, 0.8, { smoke: true });
    // 4 地面：てまえの のはら と こみち
    g += '<path d="M-100 1300 L-100 900 C200 880 560 860 900 880 C1180 896 1420 880 1700 900 L1700 1300Z" fill="url(#k-hill3)" stroke="#8fb57a" stroke-width="5" stroke-linejoin="round"/>';
    g += '<path d="M370 822 C420 860 520 900 640 960 C760 1020 860 1060 900 1240 L1220 1240 C1150 1080 980 1000 820 940 C680 890 560 846 470 822Z" fill="#f1dfb3" stroke="#d8bf8a" stroke-width="5" stroke-linejoin="round"/>';
    g += line('M560 900 q16 -4 30 2 M760 990 q20 -4 36 4 M980 1100 q22 -4 40 6', '#e0c890', 4);
    // いしころ
    g += '<ellipse cx="700" cy="980" rx="16" ry="9" fill="#d8cfc4" stroke="#a69a8e" stroke-width="3"/><ellipse cx="1080" cy="1130" rx="20" ry="11" fill="#d8cfc4" stroke="#a69a8e" stroke-width="3"/>';
    // まわりの はな（とおく）
    g += K.flower(560, 860, 0.4, { color: '#fff3a0' }) + K.flower(1290, 900, 0.45, { color: '#ffc2d0' }) + K.flower(1460, 920, 0.5, { color: '#d8ccf5' }) + K.flower(1380, 895, 0.4, { color: '#fff3a0' });
    g += K.grass(1520, 930, 0.6) + K.grass(320, 900, 0.55);
    // 5 しゅやく：おじいさん と おばあさん
    g += K.ojiisan(900, 1070, 0.95, { pose: 'wave', firewood: true, expr: 'smile', tap: true });
    g += K.obaasan(1170, 1070, 0.95, { pose: 'wave', expr: 'smile', tap: true });
    // てを ふる うごきの せん
    g += line('M1104 652 q14 24 0 50 M1122 642 q22 34 0 70', C.olSoft, 5) + line('M1364 662 q14 24 0 50 M1382 652 q22 34 0 70', C.olSoft, 5);
    // 6 前景
    g += K.grass(60, 1195, 1.3) + K.grass(200, 1180, 1) + K.grass(1540, 1200, 1.3) + K.grass(1420, 1190, 1);
    g += K.flower(130, 1160, 1.05, { color: '#ffc2d0' }) + K.flower(300, 1130, 0.85, { color: '#fff3a0' }) + K.flower(470, 1160, 0.75, { color: '#d8ccf5' }) +
      K.flower(1330, 1170, 0.9, { color: '#ffd6a8' }) + K.flower(1500, 1140, 1.0, { color: '#ffc2d0' });
    g += K.grass(40, 1010, 0.8) + K.flower(90, 1030, 0.7, { color: '#fff3a0' });
    g += K.petals({ seed: 22, n: 4, x: 20, y: 820, w: 200, h: 160 });
    return K.svg(g, { label: 'おじいさんと おばあさん' });
  };
})();

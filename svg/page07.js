/* p.7 きびだんごを もって しゅっぱつ — おばあさんが きびだんご袋を てわたし、とおくの いえで おじいさんが てを ふる */
(function () {
  window.SVG_PAGES = window.SVG_PAGES || {};
  window.SVG_PAGES[7] = function () {
    var K = window.SVGKit, C = K.C, g = '';
    // くりかえす パーツは <defs> に 1回だけ書いて <use> で ならべる（かるくする）
    var LD = '', seen = {};
    var U = function (id, make, x, y, s, flip) {
      if (!seen[id]) { seen[id] = 1; LD += '<g id="p7-' + id + '">' + make() + '</g>'; }
      return '<use href="#p7-' + id + '" transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -s : s) + ' ' + s + ')"/>';
    };
    var sakura = function (x, y, s, f) { return U('sakura', function () { return K.tree(0, 0, 1, { kind: 'sakura', seed: 4 }); }, x, y, s, f); };
    var roundT = function (x, y, s, f) { return U('round', function () { return K.tree(0, 0, 1, { seed: 3 }); }, x, y, s, f); };
    var fl = function (x, y, s, c) { return U('f' + c.slice(1), function () { return K.flower(0, 0, 1, { color: c }); }, x, y, s); };
    var line = function (d, c, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; };
    // ちいさな ちょうちょ（基準=からだの中心）
    var butterfly = function (x, y, s, c, a) {
      return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (a || 0) + ') scale(' + s + ')" stroke="' + C.olSoft + '" stroke-width="3" stroke-linejoin="round">' +
        '<path d="M0 0 C-10 -26 -36 -30 -38 -12 C-40 2 -18 6 0 0Z" fill="' + c + '"/><path d="M0 0 C10 -26 36 -30 38 -12 C40 2 18 6 0 0Z" fill="' + c + '"/>' +
        '<path d="M0 2 C-8 14 -26 20 -24 8 C-22 0 -10 0 0 2Z" fill="' + c + '"/><path d="M0 2 C8 14 26 20 24 8 C22 0 10 0 0 2Z" fill="' + c + '"/>' +
        '<ellipse cx="0" cy="2" rx="3.5" ry="11" fill="' + C.ol + '" stroke="none"/><path d="M-2 -8 q-4 -10 -10 -12 M2 -8 q4 -10 10 -12" fill="none" stroke-linecap="round"/></g>';
    };
    // いけがき（ひくい たけの かき）
    var fence = function (x0, x1, y, h) {
      var f = '<g stroke="' + C.olSoft + '" stroke-width="3" stroke-linecap="round">';
      f += '<path d="M' + x0 + ' ' + (y - h * 0.65) + ' L' + x1 + ' ' + (y - h * 0.65) + ' M' + x0 + ' ' + (y - h * 0.3) + ' L' + x1 + ' ' + (y - h * 0.3) + '" stroke="#c99a4e" stroke-width="5"/>';
      for (var px = x0; px <= x1; px += h * 0.55) f += '<rect x="' + (px - 4) + '" y="' + (y - h) + '" width="8" height="' + h + '" rx="4" fill="#e9c67f"/>';
      return f + '</g>';
    };

    // 1 空
    g += K.sky();
    g += K.sun(1440, 150, 0.55);
    g += K.cloud(250, 170, 0.75) + K.cloud(820, 120, 0.5) + K.cloud(1130, 260, 0.38);
    // 2 遠景：やま・おか
    g += K.mountain(300, 600, 0.9, { wc: true, snow: true }) + K.mountain(930, 610, 0.7, { wc: true });
    g += K.hills(600, { amp: 20, phase: 0.9, fill: K.grad('hill1'), lw: 4, wc: true });
    g += roundT(620, 640, 0.18) + sakura(700, 650, 0.15) + roundT(1050, 630, 0.17);
    // 3 中景：おか と いえ
    g += K.hills(700, { amp: 22, phase: 2.6, fill: K.grad('hill2') });
    g += sakura(1560, 790, 0.5) + sakura(1050, 760, 0.3);
    // 4 地面
    g += '<path d="M-100 1300 L-100 840 C200 800 600 780 900 790 C1150 798 1400 790 1700 770 L1700 1300Z" fill="url(#k-hill3)" stroke="#8fb57a" stroke-width="5" stroke-linejoin="round"/>';
    g += line('M-60 852 C240 812 620 794 900 802', '#e3f4dc', 8, ' opacity="0.7"');
    g += K.pathway(860, 1240, 1330, 812, { w0: 300, w1: 46, bend: 60 });
    g += line('M760 1140 q20 -6 40 0 M930 1010 q16 -4 30 0 M1180 900 q12 -3 24 0 M1050 960 q14 -4 26 0', '#d8bf8a', 4);
    g += fence(1500, 1640, 815, 44) + fence(1060, 1150, 810, 40);
    g += K.house(1330, 800, 0.55);
    g += K.ojiisan(1240, 820, 0.5, { pose: 'wave', expr: 'smile' });
    g += fl(1130, 830, 0.35, '#fff3a0') + fl(1440, 835, 0.35, '#ffc2d0') + K.grass(1470, 840, 0.45);
    // さくらの木（ひだり、おおきく）
    g += sakura(110, 930, 1.05);
    g += K.grass(230, 940, 0.7) + fl(260, 930, 0.6, '#fff3a0');
    // 5 キャラクター
    g += K.obaasan(500, 1080, 1.0, { pose: 'give', expr: 'happy' });
    g += K.momotaro(880, 1090, 1.05, { pose: 'wave', flag: true, bag: true, flip: true, expr: 'happy' });
    g += K.dangoBag(730, 958, 1.1, { tap: true });
    g += K.sparkle(664, 930, 12) + K.sparkle(682, 1000, 8) + K.sparkle(612, 880, 9);
    // 6 前景
    g += K.grass(60, 1190, 1.3) + K.grass(220, 1170, 1) + K.grass(1240, 1185, 1.1) + K.grass(1420, 1190, 1.3) + K.grass(1560, 1170, 1);
    g += fl(150, 1180, 1.05, '#ffc2d0') + fl(330, 1150, 0.8, '#fff3a0') + fl(30, 1100, 0.75, '#d8ccf5') +
      fl(1310, 1160, 0.9, '#ffd6a8') + fl(1500, 1150, 1.0, '#ffc2d0') + fl(1110, 1110, 0.7, '#d8ccf5') + fl(1590, 1060, 0.7, '#fff3a0');
    g += butterfly(1080, 560, 0.9, '#fff3a0', -12) + butterfly(330, 1010, 0.7, '#ffc2d0', 14);
    g += K.petals({ seed: 7, n: 8, x: 40, y: 360, w: 520, h: 420 }) + K.petals({ seed: 22, n: 6, x: 980, y: 340, w: 560, h: 200 }) + K.petals({ seed: 40, n: 6, x: 0, y: 1040, w: 1600, h: 140 });
    g = '<defs>' + LD + '</defs>' + g;
    return K.svg(g, { label: 'きびだんごを もって しゅっぱつ' });
  };
})();

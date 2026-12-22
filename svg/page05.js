/* p.5 ももが ぱかーんと われて、げんきな おとこのこ — ひかりの なかの あかちゃん */
(function () {
  window.SVG_PAGES = window.SVG_PAGES || {};
  window.SVG_PAGES[5] = function () {
    var K = window.SVGKit, C = K.C, g = '';
    var line = function (d, c, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; };
    var S = ' stroke="' + C.ol + '" stroke-width="5" stroke-linejoin="round"';
    // 1 へや
    g += K.interior();
    // p.4 と おなじ へやの かざり
    // まどの そと（あおぞら と やま）
    g += '<rect x="1067" y="227" width="246" height="286" fill="url(#k-sky)"/>';
    g += '<path d="M1067 430 C1120 380 1160 350 1200 360 C1250 372 1280 400 1313 420 L1313 513 L1067 513Z" fill="#c9dcea"/>';
    g += '<path d="M1067 470 C1140 450 1220 456 1313 446 L1313 513 L1067 513Z" fill="#a6d68f" stroke="#8fb57a" stroke-width="3"/>';
    g += '<circle cx="1120" cy="290" r="26" fill="#ffd66b" stroke="#ffb84a" stroke-width="3"/>';
    g += '<g transform="translate(1250 290) scale(0.25)">' + '<ellipse cx="0" cy="0" rx="120" ry="44" fill="#fff"/><ellipse cx="30" cy="-30" rx="70" ry="50" fill="#fff"/></g>';
    g += line('M1190 227 L1190 513 M1067 370 L1313 370', C.woodDeep, 10) + '<rect x="1060" y="220" width="260" height="300" fill="none" stroke="' + C.woodDeep + '" stroke-width="14"/>';
    // しょうじの まど の ひかりの おび
    g += '<path d="M1080 520 L700 1060 L1060 1060 L1300 520Z" fill="#fff8d8" opacity="0.28"/>';
    // ひだりの かべ：たな と ちゃわん
    g += '<rect x="240" y="360" width="330" height="22" rx="5" fill="url(#k-wood)"' + S + '/>';
    g += line('M270 382 L290 420 M540 382 L520 420', C.woodDeep, 8);
    g += K.bowl(392, 360, 0.7) + K.kettle(500, 360, 0.55);
    // つぼ
    g += '<path d="M250 270 C230 300 234 350 260 358 L320 358 C346 350 350 300 330 270 C326 258 254 258 250 270Z" fill="#e8c27a"' + S + '/>' +
      '<ellipse cx="290" cy="266" rx="36" ry="10" fill="#c99a4e"' + S + '/>' + line('M242 316 Q290 328 338 316', '#c99a4e', 5);
    // ほしがき（つるして ある）
    g += line('M680 120 L680 420', '#b0805f', 4);
    for (var i = 0; i < 5; i++) {
      var hy = 170 + i * 54;
      g += '<ellipse cx="680" cy="' + hy + '" rx="20" ry="22" fill="#f29a55"' + S.replace('5"', '4"') + '/>' + line('M672 ' + (hy - 20) + ' l8 -6 l8 6', C.leafDeep, 4);
    }
    // おおきな まるい ちょうちん（かべかけ）
    g += '<g transform="translate(880 300)">' +
      '<ellipse cx="0" cy="0" rx="64" ry="80" fill="#fff3d1"' + S + '/>' + line('M-60 -30 Q0 -18 60 -30 M-64 0 Q0 12 64 0 M-60 30 Q0 42 60 30', '#e8c27a', 4) +
      '<rect x="-34" y="-96" width="68" height="18" rx="4" fill="#8c5a35"' + S + '/><rect x="-34" y="78" width="68" height="18" rx="4" fill="#8c5a35"' + S + '/>' +
      '<circle cx="0" cy="0" r="120" fill="url(#k-glow)" stroke="none" opacity="0.6"/></g>';
    g += line('M880 120 L880 204', '#b0805f', 4);
    // ひだりの かべ：すげがさ と みの
    g += line('M100 150 L100 196', '#b0805f', 4);
    g += '<path d="M100 190 L30 262 Q100 280 170 262Z" fill="url(#k-thatch)"' + S + '/>' + line('M100 196 L70 266 M100 196 L130 266 M100 196 L100 272', '#c99a4e', 3);
    g += line('M100 272 L100 322', '#b0805f', 4);
    g += '<path d="M60 320 L140 320 L160 520 Q100 540 40 520Z" fill="#d9b36a"' + S + '/>' + line('M56 370 Q100 380 144 370 M50 420 Q100 432 150 420 M46 470 Q100 484 154 470', '#b8873e', 4);
    // みぎの かべ：ふすま（うめの もよう）
    g += '<rect x="1426" y="150" width="150" height="596" fill="#fffaf0"' + S + '/>' + line('M1501 150 L1501 746', '#e0cfae', 4);
    g += '<circle cx="1470" cy="440" r="9" fill="none"' + S.replace('5"', '4"') + '/><circle cx="1532" cy="440" r="9" fill="none"' + S.replace('5"', '4"') + '/>';
    [[1460, 260, '#ffc2d0'], [1530, 320, '#ffd6a8'], [1470, 600, '#ffc2d0'], [1540, 660, '#ffc2d0']].forEach(function (f) { g += K.flower(f[0], f[1] + 66, 0.55, { color: f[2] }).replace(/<path[^>]*>/g, ''); });
    // 2 まほうの ひかり：まんなかから ひろがる ひかりの すじ
    var rays = '';
    for (var i = 0; i < 14; i++) {
      var a = (i / 14) * Math.PI * 2 + 0.1, a1 = a - 0.09, a2 = a + 0.09, R = 900, cx = 800, cy = 820;
      rays += 'M' + cx + ' ' + cy + 'L' + Math.round(cx + Math.cos(a1) * R) + ' ' + Math.round(cy + Math.sin(a1) * R) + 'L' + Math.round(cx + Math.cos(a2) * R) + ' ' + Math.round(cy + Math.sin(a2) * R) + 'Z';
    }
    g += '<g class="x-rays" style="transform-origin:800px 820px"><path d="' + rays + '" fill="#fff6c4" opacity="0.26"/></g>';
    g += '<g class="x-glow" style="transform-origin:800px 820px"><circle cx="800" cy="820" r="520" fill="url(#k-glow)"/><circle cx="800" cy="860" r="320" fill="url(#k-glow)"/></g>';
    // 3 われた もも と あかちゃん
    g += K.peachOpen(800, 1080, 0.95);
    g += K.momotaro(800, 1000, 1.1, { pose: 'baby', expr: 'happy', tap: true });
    // ぱかーん の せん（もじ なし）
    g += line('M560 640 l-40 -40 M600 590 l-16 -52 M1040 640 l40 -40 M1000 590 l16 -52 M800 560 l0 -56', '#e8b84a', 9);
    // 4 おじいさん と おばあさん
    g += K.ojiisan(272, 1150, 1.0, { pose: 'open', expr: 'surprised' });
    g += K.obaasan(1330, 1150, 1.0, { pose: 'open', expr: 'happy', flip: true });
    g += line('M120 650 l-26 -20 M100 700 l-34 -4 M170 616 l-8 -30', C.ol, 6);
    // 5 きらきら・はなびら・ハート
    g += K.sparkles(800, 620, 1, { n: 9, seed: 21, w: 760, h: 340 });
    g += K.sparkles(800, 1110, 1, { n: 4, seed: 3, w: 560, h: 60 });
    g += K.petals({ seed: 5, n: 8, x: 420, y: 420, w: 760, h: 320 });
    g += K.petals({ seed: 44, n: 5, x: 440, y: 1120, w: 720, h: 60 });
    var heart = function (x, y, s) { return '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M0 14 C-30 -6 -26 -30 -10 -30 C-2 -30 0 -22 0 -18 C0 -22 2 -30 10 -30 C26 -30 30 -6 0 14Z" fill="#ff9fb2"' + S.replace('5"', '4"') + '/>'; };
    g += heart(420, 520, 1) + heart(1190, 500, 1.1) + heart(1140, 720, 0.7) + heart(380, 700, 0.75);
    return K.svg(g, { label: 'ももから うまれた ももたろう' });
  };
})();

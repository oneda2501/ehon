/* p11 その よる。おじぞうさまたちが そりを ひいて やって くる（つきよ） */
PG[10] = {
  text: 'その よる。ゆきの なかから、\n「よいさ、よいさ」と こえが きこえます。\nおじぞうさまたちが、なにかを ひいて きます。',
  draw: function (pfx) {
    var c = K.ctx(pfx, 11), R = K.rng(1111), g = E.base(c, '#1c2446');
    c.chf = 'chN';
    g += E.sky(c, 'sky', [[0, '#141c3e'], [0.4, '#28356a'], [0.62, '#4a5a90']], [[1100, 200, 560, 160, '#1a2350', 0.4], [400, 380, 500, 120, '#3a4a84', 0.3]]);
    // つき
    g += K.soft(c, 1260, 220, 320, 320, '#dfe6ff', 0.5, 'moonG');
    g += '<g' + c.f('wc') + '>' + K.Cc(1260, 220, 78, c.rg('moon', [0.4, 0.35, 0.7], [[0, '#fffdf0'], [0.7, '#f4ecc8'], [1, '#d9cf9e']])) + K.Cc(1236, 200, 14, '#e6dcb0', ' opacity="0.6"') + K.Cc(1290, 244, 10, '#e6dcb0', ' opacity="0.5"') + '</g>';
    g += E.twinkles(c, 26, R, [40, 30, 1520, 380], '#f4f2ff', 7);
    g += E.mountains(c, 640, [[200, 200, 420], [760, 150, 360], [1300, 230, 440]], '#3e4a7e', '#a9b2d8', 11);
    var far = '';
    for (var i = 0; i < 12; i++) far += E.cedar(c, -40 + i * 145 + R() * 60, 690 + R() * 20, 150 + R() * 100, 1100 + i, { tiers: 4, simple: 1, dark: '#2a3460', mid: '#33406e', snow: '#8f9cc8', snowD: '#6c79a8', trunk: '#2a2e4a' });
    g += '<g' + c.f('far') + '>' + far + '</g>';
    var s1 = E.ridge(c, 720, 14, 111, c.lg('sn1', [0, 680, 0, 1200], [[0, '#8e9ac8'], [1, '#5a6698']], 1), { freq: 3 });
    var s2 = E.ridge(c, 860, 20, 112, c.lg('sn2', [0, 820, 0, 1200], [[0, '#b4bee0'], [0.6, '#8590c0'], [1, '#5f6a9c']], 1), { freq: 2 });
    g += '<g' + c.f('wash') + '>' + s1.s + s2.s +
      K.P('M-60 1010C300 980 600 940 900 900C1100 874 1300 860 1660 850L1660 890C1300 900 1100 920 920 950C640 996 320 1050 -60 1090Z', '#c6cde8', ' opacity="0.55"') + '</g>';
    // とおくに おじいさんの いえ（ひだり）
    g += E.hut(c, 170, 900, 0.5, { glow: 0.5, seed: 64 });
    // そりを ひく おじぞうさま（みぎ おくから ひだりへ）
    c.add(c.sel('w1') + '{transform-box:fill-box;transform-origin:50% 100%;animation:' + c.id('kw') + ' 0.8s ease-in-out infinite alternate}' + c.sel('w2') + '{transform-box:fill-box;transform-origin:50% 100%;animation:' + c.id('kw') + ' 0.8s ease-in-out -0.4s infinite alternate}' +
      '@keyframes ' + c.id('kw') + '{from{transform:translateY(0) rotate(-2deg)}to{transform:translateY(-10px) rotate(2deg)}}');
    var load = PR.tawara(c, -120, -110, 0.8) + PR.tawara(c, 40, -110, 0.8) + PR.tawara(c, -40, -200, 0.75) + PR.chest(c, 150, -48, 0.55) + PR.mochi(c, 110, -150, 0.55, 0);
    var sled = PR.sled(c, 1080, 1010, 0.82, load);
    var pos = [[560, 1040, 1.0], [700, 1010, 0.95], [840, 985, 0.9], [1300, 960, 0.8], [1420, 940, 0.76], [1530, 925, 0.72]];
    // つな
    g += K.S('M560 900C640 920 760 900 860 890C920 884 980 960 1000 960', '#8a6a44', 5);
    g += CH.shadow(c, 1080, 1010, 230, 24);
    g += sled;
    g += E.twinkles(c, 10, R, [880, 760, 300, 200], '#fff0b0', 9);
    pos.forEach(function (p, j) {
      g += CH.shadow(c, p[0], p[1], 80 * p[2], 12 * p[2], 0.8);
      g += CH.jizo(c, { x: p[0], y: p[1], s: p[2], seed: 60 + j, walk: true, hat: j !== 5, tenu: j === 5, fx: -10, bob: j % 2 ? 'kzw2' : 'kzw1', cls: 'tap' });
    });
    var s3 = E.ridge(c, 1140, 14, 113, c.lg('sn3', [0, 1110, 0, 1250], [[0, '#c4cbe6'], [1, '#7a84b4']], 1), { freq: 3 });
    g += '<g' + c.f('wash') + '>' + s3.s + '</g>';
    g += K.snow(c, { n: 24, seed: 111, rmin: 2, rmax: 7, dur: [12, 20], op: 0.7 });
    return c.svg('つきよに そりを ひいて くる おじぞうさまたち', g);
  }
};

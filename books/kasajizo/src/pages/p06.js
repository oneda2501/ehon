/* p6 ゆうぐれ。ゆきの なかを とぼとぼ かえる おじいさん */
PG[5] = {
  text: 'ひが くれて、ゆきが こんこん ふって きました。\nかさは ひとつも うれないまま。\nおじいさんは とぼとぼ かえりみち。',
  draw: function (pfx) {
    var c = K.ctx(pfx, 6), R = K.rng(606), g = E.base(c);
    c.chf = 'chD';
    g += E.sky(c, 'sky', [[0, '#3f4a7e'], [0.28, '#6d6a9e'], [0.45, '#c08a9a'], [0.56, '#f0b08a'], [0.62, '#f8cf9a']],
      [[300, 140, 560, 130, '#36406e', 0.4], [1200, 220, 600, 120, '#585a92', 0.35], [520, 560, 520, 70, '#ffc890', 0.5]]);
    g += K.soft(c, 480, 640, 520, 200, '#ffd59a', 0.7, 'dusk');
    g += E.mountains(c, 690, [[220, 170, 360], [700, 240, 420], [1180, 200, 380], [1560, 150, 300]], '#7c7aa6', '#d9cfe0', 6);
    var far = '';
    for (var i = 0; i < 14; i++) far += E.cedar(c, -40 + i * 125 + R() * 50, 730 + R() * 20, 110 + R() * 70, 600 + i, { tiers: 4, simple: 1, dark: '#5a5c86', mid: '#676892', snow: '#cfcbe0', snowD: '#a9a8c8', trunk: '#5e5a78' });
    g += '<g' + c.f('far') + ' opacity="0.9">' + far + '</g>';
    // ゆきの はら と ながい みち
    var s1 = E.ridge(c, 740, 10, 61, c.lg('sn1', [0, 700, 0, 1200], [[0, '#d9cde0'], [1, '#a9aad0']], 1), { freq: 3 });
    var s2 = E.ridge(c, 860, 24, 62, c.lg('sn2', [0, 820, 0, 1200], [[0, '#e9dfe8'], [0.5, '#c7c3df'], [1, '#9296c4']], 1), { freq: 2, fn: function (t) { return t * 30; } });
    g += '<g' + c.f('wash') + '>' + s1.s + s2.s +
      K.P('M1700 1080C1400 1040 1150 990 960 930C800 870 640 800 480 772L520 762C680 784 840 840 1000 896C1200 960 1420 1000 1700 1020Z', '#ece4ee', ' opacity="0.8"') +
      E.prints(c, [[1560, 1046, 13], [1440, 1028, 13], [1320, 1010, 12], [1200, 990, 12]], '#8c8fc0') + '</g>';
    // とおくの むらの あかり
    g += K.soft(c, 470, 760, 40, 24, '#ffd27a', 0.9) + K.soft(c, 560, 752, 30, 18, '#ffd27a', 0.8);
    // かれ木
    g += '<g' + c.f('wc') + '>' + E.bareTree(c, 300, 1010, 520, 66, '#3e3448', true) + E.bareTree(c, 1460, 860, 300, 67, '#4a4258', true) + '</g>';
    // おじいさん（うつむいて とぼとぼ）
    if (!c.made.wk) { c.made.wk = 1; c.add(c.sel('bob') + '{animation:' + c.id('kbob') + ' 1.2s ease-in-out infinite alternate}@keyframes ' + c.id('kbob') + '{from{transform:translateY(0) rotate(0deg)}to{transform:translateY(-4px) rotate(-1deg)}}'); }
    g += CH.shadow(c, 1040, 990, 130, 22);
    g += CH.jiisan(c, { x: 1040, y: 990, s: 0.98, pose: 'walk', flip: true, tenugui: true, carry: 5, face: 'sad', anim: 'kzbob', cls: 'tap', hl: [-62, -112], hr: [66, -110], rot: 4 });
    var s3 = E.ridge(c, 1120, 22, 63, c.lg('sn3', [0, 1080, 0, 1250], [[0, '#efe8f0'], [1, '#b8b8d8']], 1), { freq: 2, x0: -120, x1: 900 });
    g += '<g' + c.f('wash') + '>' + s3.s + '</g>';
    g += K.snow(c, { n: 80, seed: 66, rmin: 3, rmax: 12, dur: [6, 12] });
    return c.svg('ゆうぐれの ゆきの なかを かえる おじいさん', g);
  }
};

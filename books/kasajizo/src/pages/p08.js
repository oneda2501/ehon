/* p8 ゆきを はらって、かさを ひとつずつ かぶせる */
PG[7] = {
  text: '「おお、さむかろう、つめたかろう」\nおじいさんは あたまの ゆきを はらって、\nかさを ひとつずつ かぶせました。',
  draw: function (pfx) {
    var c = K.ctx(pfx, 8), R = K.rng(808), g = E.base(c);
    c.chf = 'chD';
    g += E.sky(c, 'sky', [[0, '#3c477a'], [0.35, '#626a9e'], [0.6, '#9c98bf'], [0.72, '#c4b4c8']],
      [[300, 150, 520, 120, '#323d6e', 0.4], [1250, 200, 560, 140, '#535a90', 0.35]]);
    g += E.mountains(c, 600, [[300, 150, 380], [900, 200, 440], [1450, 160, 360]], '#7f85b0', '#cfd0e6', 8);
    var far = '';
    for (var i = 0; i < 12; i++) far += E.cedar(c, -40 + i * 145 + R() * 60, 650 + R() * 20, 160 + R() * 90, 800 + i, { tiers: 4, simple: 1, dark: '#59618e', mid: '#666e98', snow: '#d5d6ea', snowD: '#aeb0cf', trunk: '#5e5c7c' });
    g += '<g' + c.f('far') + ' opacity="0.9">' + far + '</g>';
    var s1 = E.ridge(c, 680, 14, 81, c.lg('sn1', [0, 640, 0, 1200], [[0, '#d9d8ea'], [1, '#a7abd0']], 1), { freq: 3 });
    g += '<g' + c.f('wash') + '>' + s1.s + '</g>';
    // かさを かぶせる うごき（いちど だけ、うえから ふわっと）
    c.add(c.sel('drop') + '{transform-box:fill-box;transform-origin:50% 100%;animation:' + c.id('kdrop') + ' 2.2s ease-out 0.4s both}@keyframes ' + c.id('kdrop') + '{0%{transform:translate(40px,-90px) rotate(8deg);opacity:0.0}25%{opacity:1}100%{transform:none;opacity:1}}');
    // おじぞうさま（ひだり ふたつは かさ・まんなかに いま かぶせる・みぎは まだ ゆき）
    var pos = [[180, 1000, 1.0], [400, 1010, 1.02], [640, 1030, 1.06], [1110, 1000, 1.0], [1310, 990, 0.96], [1500, 980, 0.92]];
    g += CH.shadow(c, 800, 1010, 820, 50, 0.6);
    pos.forEach(function (p, j) {
      var o = { x: p[0], y: p[1], s: p[2] * 1.12, seed: 60 + j, base: true, fx: j < 3 ? 6 : -6, cls: 'tap' };
      if (j < 2) { o.hat = true; o.snow = 0.25; }
      else if (j === 2) { o.hat = true; o.hatCls = 'kzdrop'; o.snow = 0; o.hatRot = -3; }
      else o.snow = 1;
      g += CH.jizo(c, o);
    });
    // おじいさん（みぎから ひだりへ てを のばす）
    g += CH.shadow(c, 880, 1080, 140, 26);
    g += CH.jiisan(c, { x: 880, y: 1080, s: 1.1, flip: true, tenugui: true, carry: 2, face: 'kind', hl: [110, -300], hr: [158, -268], cls: 'tap' });
    // はらった ゆきの こな
    g += E.twinkles(c, 8, R, [560, 640, 200, 160], '#ffffff', 8);
    var s3 = E.ridge(c, 1130, 16, 83, c.lg('sn3', [0, 1100, 0, 1250], [[0, '#eef0f8'], [1, '#bfc3df']], 1), { freq: 3 });
    g += '<g' + c.f('wash') + '>' + s3.s + '</g>';
    g += K.snow(c, { n: 50, seed: 88, rmin: 3, rmax: 11, dur: [8, 14] });
    return c.svg('おじぞうさまに かさを かぶせる おじいさん', g);
  }
};

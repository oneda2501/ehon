/* p4 あさやけの ゆきみちを まちへ（おばあさんが みおくる） */
PG[3] = {
  text: 'つぎの あさ、おじいさんは かさを せおって、\nゆきの みちを まちへ でかけました。\n「いって くるよ」「きを つけてね」',
  draw: function (pfx) {
    var c = K.ctx(pfx, 4), R = K.rng(404), g = E.base(c);
    g += E.sky(c, 'sky', [[0, '#8fa6d6'], [0.3, '#c7c3df'], [0.48, '#f6cdbf'], [0.6, '#ffe3b8']],
      [[400, 150, 520, 110, '#9fb2de', 0.35], [1000, 300, 520, 70, '#f7c6c0', 0.35], [1300, 480, 420, 70, '#ffe9b8', 0.5]]);
    // あさひ
    g += K.soft(c, 1330, 380, 420, 320, '#fff1c2', 0.9, 'sunG') + K.Cc(1330, 380, 58, '#fff6d8', ' opacity="0.95"');
    g += E.mountains(c, 640, [[200, 230, 420], [700, 180, 340], [1150, 150, 300], [1500, 230, 360]], '#b3aecb', '#fbeee8', 4);
    var far = '';
    for (var i = 0; i < 10; i++) far += E.cedar(c, 520 + i * 120 + R() * 50, 690 + R() * 20, 130 + R() * 70, 400 + i, { tiers: 4, simple: 1, dark: '#8c8aae', mid: '#9c98b8', snow: '#f7eef0', snowD: '#d6cfe0', trunk: '#8a8098' });
    g += '<g' + c.f('far') + ' opacity="0.8">' + far + '</g>';
    var s1 = E.ridge(c, 700, 14, 41, c.lg('sn1', [0, 660, 0, 1200], [[0, '#fbefe9'], [1, '#d9d4e8']], 1), { freq: 4 });
    var s2 = E.ridge(c, 820, 18, 42, c.lg('sn2', [0, 790, 0, 1200], [[0, '#fff8f2'], [0.6, '#ebe4ef'], [1, '#c9c6e0']], 1), { freq: 3 });
    g += '<g' + c.f('wash') + '>' + s1.s + s2.s +
      // あさひに のびる あおい かげの みち
      K.P('M330 900C600 880 900 860 1200 840C1400 830 1560 826 1700 826L1700 856C1500 860 1250 880 1000 910C700 950 520 980 380 1000Z', '#ffffff', ' opacity="0.7"') +
      E.prints(c, [[440, 965, 10], [540, 952, 10], [640, 940, 11], [740, 930, 11]], '#b7b2d6') + '</g>';
    // いえ と おばあさん
    g += CH.shadow(c, 260, 880, 300, 30, 0.6);
    g += E.hut(c, 240, 880, 0.82, { glow: 0.5, door: true, seed: 63 });
    g += CH.shadow(c, 380, 960, 90, 16);
    g += CH.baasan(c, { x: 380, y: 960, s: 0.72, face: 'smile', wave: true, hr: [96, -280], fx: 10, cls: 'tap' });
    // すぎ（みぎ）
    g += '<g' + c.f('wc') + '>' + E.cedar(c, 1480, 900, 400, 411, { snow: '#fff8f4', snowD: '#d9cfe4' }) + E.cedar(c, 1580, 920, 300, 412, {}) + '</g>';
    // おじいさん（あるく）
    if (!c.made.wk) { c.made.wk = 1; c.add(c.sel('bob') + '{animation:' + c.id('kbob') + ' 0.9s ease-in-out infinite alternate}@keyframes ' + c.id('kbob') + '{from{transform:translateY(0)}to{transform:translateY(-6px)}}'); }
    g += CH.shadow(c, 920, 1000, 130, 22);
    g += CH.jiisan(c, { x: 920, y: 1000, s: 1.0, pose: 'walk', tenugui: true, carry: 5, face: 'joy', anim: 'kzbob', cls: 'tap', hl: [-112, -286], hr: [70, -116], wave: 'L' });
    var s3 = E.ridge(c, 1130, 18, 43, c.lg('sn3', [0, 1090, 0, 1250], [[0, '#ffffff'], [1, '#e1dcec']], 1), { freq: 2 });
    g += '<g' + c.f('wash') + '>' + s3.s + '</g>';
    // ゆきの きらめき
    g += E.twinkles(c, 14, R, [80, 900, 1450, 260], '#ffffff', 10);
    return c.svg('あさ、かさを せおって まちへ いく おじいさんと みおくる おばあさん', g);
  }
};

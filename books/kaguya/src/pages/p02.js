'use strict';
// p2 むかしむかし — あさの たけやま。かやぶきの いえ、てを ふる おじいさんと おばあさん、たけの かご。
const L = require('../lib'), S = require('../scenery'), C = require('../chars');
const { rng, n1, blob, path, circ, ell, g, tr, stroke, mix } = L;
exports.text = 'むかしむかし、 たけやまの ふもとに\nおじいさんと おばあさんが すんでいました。\nおじいさんは たけで かごや ざるを つくります。';
exports.build = function () {
  const P = new L.Page('p2', 'あさの たけやまの いえと、 おじいさんと おばあさん');
  const R = rng(202);
  let s = '';
  s += S.sky(P, [[0, '#9cc3dc'], [0.4, '#d6e3e0'], [0.62, '#fbe6c8'], [1, '#f6d6b0']], [
    [1250, 420, 420, 260, '#ffe2b0', 0.8], [300, 200, 420, 180, '#b9d3e6', 0.6], [900, 140, 360, 120, '#f2f2ee', 0.6], [500, 480, 500, 140, '#f6dcc8', 0.5]], { seed: 9 });
  // 朝日
  s += circ(1260, 470, 300, P.rg('sun', 0.5, 0.5, 0.5, [[0, '#fff8dc', 0.95], [0.15, '#fff1c4', 0.8], [0.45, '#ffe0a8', 0.3], [1, '#ffd8a0', 0]]), { class: P.cls('sun') });
  P.style('.$sun{transform-box:fill-box;transform-origin:center;animation:$sn 7s ease-in-out infinite}@keyframes $sn{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.05);opacity:.85}}');
  // くも（ながれる）
  P.style('.$cl{animation:$cld 40s linear infinite alternate}@keyframes $cld{0%{transform:translateX(-30px)}100%{transform:translateX(40px)}}');
  s += g(S.cloud(P, 420, 210, 380, '#ffffff', 0.55, R) + S.cloud(P, 980, 130, 280, '#fff8ee', 0.5, R), { filter: P.F('soft8'), class: P.cls('cl') });
  // 遠い山
  s += g(S.hills(P, 640, 150, '#b7c6d6', 0.85, R, { ph: 0.5 }) + S.hills(P, 700, 110, '#a3b9b8', 0.9, R, { ph: 2.1 }), { filter: P.F('wash3') });
  s += g(S.mist(P, 700, 80, '#fbf2e6', 0.6, R, { n: 6 }), { filter: P.F('soft14') });
  // たけやま（いえの うしろ）
  const hill = 'M-60 900 C120 640 360 560 620 600 C820 630 960 720 1100 860 L1100 1240 L-60 1240Z';
  s += g(path(hill, P.lg('hill', 0, 0, 0, 1, [[0, '#93ad78'], [1, '#5d7a4a']])), { filter: P.F('wc4') });
  // 奥の竹（うすい）
  const bf = S.bambooLayer(P, { R, n: 18, x0: -40, x1: 1100, y0: 80, y1: 760, yj: 120, wMin: 8, wMax: 14, fill: '#a9bf98', node: '#8aa27a', lean: 70, seg: 100, detail: false });
  s += g(S.foliage(P, [[100, 160, 260, 160], [420, 110, 280, 150], [760, 150, 280, 160], [1000, 260, 200, 150], [240, 380, 220, 120], [640, 360, 240, 120]], ['#a9c294', '#bcd2a4', '#98b488', '#c6d8b0'], R) + g(bf.stalks, { opacity: 0.7 }), { opacity: 0.85 });
  const gb = S.bambooGrad(P, 'bg', '#7da06a', '#bcd69a', '#4e6e44');
  const bl = S.bambooLayer(P, { R, n: 11, x0: -40, x1: 1080, y0: 120, y1: 830, yj: 140, wMin: 14, wMax: 30, fill: gb, node: '#4a6a40', lean: 60, seg: 120, leaves: true, leafSize: 80, leafN: 3, leafColors: ['#6f9a5a', '#84ad66', '#5d8a50', '#9cc078'], leafBelow: 560, leafSkip: 0.5 });
  s += g(S.foliage(P, [[180, 90, 260, 130], [560, 60, 300, 120], [900, 120, 260, 140]], ['#6f9a5a', '#84ad66', '#5d8a50', '#9cc078'], R, 'wash6'));
  s += g(bl.stalks + bl.leaves, { filter: P.F('wc5') });
  s += g(S.mist(P, 800, 70, '#fff4e4', 0.5, R, { n: 5 }), { filter: P.F('soft12') });
  // いえ
  s += S.house(P, 520, 900, 0.86, { seed: 4 });
  // けむり
  P.style('.$smk{animation:$sm 6s ease-out infinite}@keyframes $sm{0%{opacity:0;transform:translate(0,0) scale(.6)}30%{opacity:.6}100%{opacity:0;transform:translate(40px,-160px) scale(1.4)}}');
  for (let i = 0; i < 3; i++) s += circ(560, 470, 30, '#ffffff', { class: P.cls('smk'), style: 'animation-delay:-' + i * 2 + 's', filter: P.F('soft6') });
  // まえの 野原
  s += g(path('M-60 960 C300 900 700 930 1000 900 C1250 880 1450 900 1660 930 L1660 1240 L-60 1240Z', P.lg('fld', 0, 0, 0, 1, [[0, '#b7c98a'], [0.5, '#93ae6c'], [1, '#6f8c52']])), { filter: P.F('wc6') });
  s += S.washLayer(P, 'fw', [[300, 1120, 500, 120, '#5e7a44', 0.5], [1300, 1130, 500, 100, '#5e7a44', 0.45], [900, 960, 500, 50, '#e6dca0', 0.5]], 6);
  // こみち
  s += g(path('M600 905 C640 960 560 1040 420 1240 L700 1240 C760 1080 720 980 660 905Z', '#e3cf9e', { opacity: 0.8 }), { filter: P.F('wash4') });
  // たけの かご
  s += g(S.basket(P, 820, 1080, 0.8, R, { handle: true }) + S.basket(P, 1460, 1120, 0.95, R) + S.basket(P, 1540, 1090, 0.7, R, { color: '#d8b46a' }), { filter: P.F('wc7') });
  // ほしてある たけ
  let poles = '';
  for (let i = 0; i < 5; i++) poles += path('M' + (1380 + i * 22) + ' 1080 L' + (1440 + i * 18) + ' 720 L' + (1452 + i * 18) + ' 722 L' + (1394 + i * 22) + ' 1082Z', i % 2 ? '#b8c47a' : '#cbd08a');
  s += g(poles, { filter: P.F('wc7') });
  s += g(S.tufts(P, 40, [-20, 950, 1620, 1120], 50, ['#6f8c48', '#86a058', '#5a7a3e', '#9cb468'], R, { persp: true }), { filter: P.F('dry1') });
  // ふたり
  s += C.adult(P, 1030, 1090, 1.0, { who: 'oji', arms: [16, 140], wave: 'R', tap: true, light: { side: 1, color: '#fff2d6', op: 0.5 } });
  s += C.adult(P, 1290, 1100, 0.95, { who: 'oba', arms: [-30, -30], armsFront: true, tap: true, light: { side: 1, color: '#fff2d6', op: 0.5 } });
  // 花と草
  s += g(S.tufts(P, 26, [-20, 1130, 1620, 1220], 70, ['#5f7c3c', '#76904c', '#4a6a34'], R), { filter: P.F('dry1') });
  let fl = '';
  for (let i = 0; i < 26; i++) {
    const x = R() * 1600, y = 990 + R() * 200;
    if (x > 920 && x < 1400) continue;
    fl += C.flower5(x, y, 7 + R() * 6, ['#fff6f0', '#ffe28a', '#f6c0d0'][i % 3], 0.9);
  }
  s += g(fl, { filter: P.F('wcs5') });
  // ちょうちょ
  s += butterfly(P, 760, 820, 1, '#fff3a8');
  return P.out(s);
};
function butterfly(P, x, y, s, c) {
  P.style('.$bf{animation:$bfp 9s ease-in-out infinite alternate}@keyframes $bfp{0%{transform:translate(0,0)}50%{transform:translate(80px,-50px)}100%{transform:translate(160px,10px)}}.$wg{transform-box:fill-box;transform-origin:50% 100%;animation:$wgf .35s ease-in-out infinite alternate}@keyframes $wgf{0%{transform:scaleX(1)}100%{transform:scaleX(.3)}}');
  const w = ell(-10, -8, 12, 9, c, { opacity: 0.9 }) + ell(10, -8, 12, 9, c, { opacity: 0.9 }) + ell(-7, 4, 8, 6, c, { opacity: 0.8 }) + ell(7, 4, 8, 6, c, { opacity: 0.8 });
  return g(g(g(w, { class: P.cls('wg') }) + ell(0, 0, 2.5, 9, '#6a5030'), { transform: tr(x, y, s) }), { class: P.cls('bf') });
}
exports.butterfly = butterfly;

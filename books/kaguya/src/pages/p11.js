'use strict';
// p11 つきの むかえ — ひかる くもに のった つきの ひとたちが そらから おりてくる。したで みあげる 3にん。
const L = require('../lib'), S = require('../scenery'), C = require('../chars');
const { rng, n1, n0, blob, path, circ, ell, g, tr, stroke, mix } = L;
exports.text = 'すると、 まんまるの つきから ひかる くもに のって、\nつきの ひとたちが むかえに きました。\nきらきら、 しゃらしゃら、 やさしい ひかり。';
exports.build = function () {
  const P = new L.Page('p11', 'ひかる くもに のって おりてくる つきの ひとたちと、 みあげる かぐやひめたち');
  const R = rng(1111);
  let s = '';
  s += S.sky(P, [[0, '#2a3270'], [0.45, '#4a5a98'], [0.8, '#7a7aa8'], [1, '#3a3a5a']], [
    [1150, 380, 700, 460, '#c8c8e8', 0.55], [250, 250, 400, 300, '#1a2050', 0.5]], { seed: 61 });
  s += S.stars(P, 40, [0, 0, 1600, 700], R, { avoid: (x, y) => x > 750 && y < 700 });
  s += S.moon(P, 1420, 160, 170, { halo: 2.8, seed: 6, pulse: true });
  // ひかりの すじ（くもから にわへ）
  s += g(path('M900 520 L1500 520 L900 1240 L180 1240Z', P.lg('beam', 0, 0, 0, 1, [[0, '#fff8dc', 0.5], [1, '#fff8dc', 0.05]])), { filter: P.F('soft16'), class: P.cls('beam') });
  P.style('.$beam{animation:$bm 4s ease-in-out infinite}@keyframes $bm{0%,100%{opacity:.75}50%{opacity:1}}');
  s += g(S.hills(P, 860, 100, '#2c2e50', 0.95, R, { ph: 2.2 }), { filter: P.F('wash3') });
  // にわ と いえ
  s += g(path('M-60 900 C400 880 1200 890 1660 900 L1660 1240 L-60 1240Z', P.lg('gnd', 0, 0, 0, 1, [[0, '#4a4c72'], [1, '#262842']])), { filter: P.F('wcs4') });
  s += S.house(P, 200, 960, 0.85, { night: true, seed: 9 });
  s += S.washLayer(P, 'gw', [[600, 1060, 500, 120, '#e8e0c0', 0.45]], 3, 'wash5');
  // ひかる くも と つきの ひとたち（ゆっくり おりてくる）
  let cl = '';
  const rb = ['#ffffff', '#f6f0fc', '#d8cce8'];
  cl += C.hime(P, 980, 520, 0.56, { robe: rb, hagoromo: true, tennin: true, arms: [30, 40], face: { eyes: 'smile' }, still: true, noShadow: true, seed: 3 });
  cl += C.hime(P, 1360, 500, 0.56, { robe: rb, hagoromo: true, tennin: true, arms: [40, 30], face: { eyes: 'smile' }, still: true, noShadow: true, seed: 5 });
  cl += C.hime(P, 1170, 470, 0.62, { robe: ['#fffbe8', '#f8ecc8', '#e0cc98'], hagoromo: true, tennin: true, arms: [70, 70], face: { eyes: 'smile' }, still: true, noShadow: true, seed: 7 });
  cl += S.glowCloud(P, 1170, 540, 620, 120, R);
  s += g(cl, { class: P.cls('desc'), tap: undefined });
  P.style('.$desc{animation:$ds 3s ease-out both,$fl 5s ease-in-out 3s infinite alternate}@keyframes $ds{0%{transform:translate(120px,-260px);opacity:0}100%{transform:translate(0,0);opacity:1}}@keyframes $fl{0%{transform:translateY(0)}100%{transform:translateY(-14px)}}');
  s += S.sparkles(P, 18, [700, 200, 1600, 800], R, { r: 20 });
  s += S.motes(P, 24, [300, 500, 1300, 1150], R, { r: 9 });
  // みあげる 3にん
  const ml = { side: 1, color: '#fff6dc', op: 0.6 };
  s += C.adult(P, 440, 1140, 0.8, { who: 'oji', arms: [20, 30], face: { eyes: 'dot', mouth: 'o' }, tilt: 14, tap: true, light: ml });
  s += C.adult(P, 820, 1150, 0.78, { who: 'oba', arms: [-30, -30], armsFront: true, face: { eyes: 'dot', mouth: 'o' }, tilt: 14, tap: true, light: ml });
  s += C.hime(P, 630, 1150, 0.95, { arms: [-28, -28], face: { eyes: 'big', mouth: 'o' }, tilt: 14, tap: true, light: ml });
  let su = S.susuki(P, 1450, 1220, 360, R, { n: 6, lean: -0.2, plume: '#e8e2cc', stem: '#7a7a80', leaf: '#3a4258' }) + S.susuki(P, 60, 1220, 300, R, { n: 5, lean: 0.2, plume: '#e8e2cc', stem: '#7a7a80', leaf: '#3a4258' });
  s += g(su, { filter: P.F('dry2'), class: P.cls('sway') });
  P.style('.$sway{transform-box:fill-box;transform-origin:50% 100%;animation:$sw 5s ease-in-out infinite alternate}@keyframes $sw{0%{transform:rotate(-1.5deg)}100%{transform:rotate(2deg)}}');
  s += '<rect width="1600" height="1200" fill="' + P.rg('vig', 0.6, 0.4, 0.85, [[0, '#000', 0], [0.6, '#0a0c28', 0.05], [1, '#0a0c28', 0.45]]) + '"/>';
  return P.out(s);
};

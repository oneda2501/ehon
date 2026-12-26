// ももたろう — ひと（ももたろう・あかちゃん・おじいさん・おばあさん・おに）
// 基準点は足もとの中央。骨組み（うで・あたまの回転の中心）は anim.js と約束した位置にある。
'use strict';
const K = require('./kit');
const { n, mix, dark, light, ell, box, taper, P, LN, op, bl, G, at, solid, clip, soft, fold, ground, e, pv, rng } = K;

const SKIN = '#f9d3b3', INK = '#3a251c', WHITE = '#f7f0e2';

// ---------------------------------------------------------------- かお
function eyeOpen(x, y, rx, ry, look = 0) {
  return P(ell(x, y, rx, ry), INK) + soft(ell(x, y + ry * 0.45, rx * 0.66, ry * 0.42), '#8a5a3c', 0.75, 1) +
    P(ell(x - rx * 0.28 + look * 0.12, y - ry * 0.36, rx * 0.36, ry * 0.32), '#fffdf6') + P(ell(x + rx * 0.36, y + ry * 0.34, rx * 0.17), '#fffdf6', op(0.8)) +
    P(taper([[x - rx * 1.25, y - ry * 0.55], [x, y - ry * 1.22], [x + rx * 1.3, y - ry * 0.5]], rx * 0.42), INK, op(0.85));
}
const eyeSmile = (x, y, r, w) => P(taper([[x - r, y + r * 0.42], [x - r * 0.5, y - r * 0.32], [x, y - r * 0.55], [x + r * 0.5, y - r * 0.32], [x + r, y + r * 0.42]], w, { a: 0.35, b: 0.35 }), INK);
/* f: ex ey rx ry=目, my mw=口, cx cy cr=ほお, by bw bh=まゆ, bc=まゆの色, look, ex2=表情 */
function face(f) {
  const E = f.expr || 'smile', lk = f.look || 0, cheek = f.cheek || '#ee7f74';
  let s = '';
  for (const k of [-1, 1]) s += soft(ell(k * f.cx, f.cy, f.cr * (E === 'grumpy' ? 1.25 : 1), f.cr * 0.72), cheek, f.co || 0.55, 5);
  // 目（まばたき用に ひとまとめ）
  let y = '';
  for (const k of [-1, 1]) {
    const x = k * f.ex;
    if (E === 'happy' || E === 'gentle' || E === 'joytears') y += eyeSmile(x, f.ey, f.rx * 1.28, f.rx * 0.62);
    else if (E === 'grumpy') y += clip(box(x - 40, f.ey - f.ry * 0.3, 90, 60), eyeOpen(x + lk, f.ey, f.rx, f.ry)) + P(taper([[x - f.rx * 1.35, f.ey - f.ry * 0.3], [x + f.rx * 1.35, f.ey - f.ry * 0.3]], f.rx * 0.5, { a: 0.5, b: 0.5 }), INK);
    else y += eyeOpen(x + lk, f.ey + (E === 'sorry' ? 2 : 0), f.rx * (E === 'surprised' ? 1.12 : 1), f.ry * (E === 'surprised' ? 1.12 : 1), lk);
  }
  s += pv('p-eyes', 0, f.ey, y);
  // まゆ
  if (f.by !== undefined) for (const k of [-1, 1]) {
    const a = k * (f.ex - f.bw), b = k * (f.ex + f.bw), m = k * f.ex, B = f.by;
    const p = { surprised: [[a, B - 8], [m, B - 17], [b, B - 7]], open: [[a, B - 3], [m, B - 10], [b, B - 2]], sorry: [[a, B - 10], [m, B - 5], [b, B + 6]], grumpy: [[a, B + 7], [m, B - 2], [b, B - 6]], brave: [[a, B + 5], [m, B - 4], [b, B - 5]] }[E] || [[a, B], [m, B - 7], [b, B + 1]];
    s += P(taper(p, f.bh || 6, { a: 0.4, b: 0.15 }), f.bc || INK, op(0.92));
  }
  // 口
  const my = f.my, mw = f.mw, lip = f.lip || '#a4443c';
  if (!f.noMouth) {
    if (E === 'smile' || E === 'gentle') s += P(taper([[-mw, my], [-mw * 0.4, my + mw * 0.42], [mw * 0.4, my + mw * 0.42], [mw, my]], mw * 0.3, { a: 0.3, b: 0.3 }), lip);
    else if (E === 'surprised') s += P(ell(0, my + mw * 0.4, mw * 0.5, mw * 0.66), '#8e3431') + P(ell(0, my + mw * 0.72, mw * 0.3, mw * 0.24), '#e8857b');
    else if (E === 'grumpy' || E === 'sorry') s += P(taper([[-mw * 0.7, my + 7], [0, my - 1], [mw * 0.7, my + 7]], mw * 0.26, { a: 0.35, b: 0.35 }), lip);
    else {
      const d = `M${-mw} ${my - 2}Q0 ${my + mw * 0.34} ${mw} ${my - 2}C${mw * 0.82} ${my + mw * 1.12} ${-mw * 0.82} ${my + mw * 1.12} ${-mw} ${my - 2}Z`;
      s += clip(d, P(d, '#8e3431') + soft(ell(0, my + mw * 0.98, mw * 0.62, mw * 0.44), '#ef8b80', 1, 1)) + LN(d, '#8a3a34', 1.6, op(0.5));
    }
  }
  if (E === 'sorry' || E === 'joytears') for (const k of E === 'sorry' ? [1] : [-1, 1]) {
    const x = k * (f.ex + f.rx * 1.15), y0 = f.ey + f.ry * 0.9, r = f.rx * 0.62;
    s += P(`M${n(x)} ${n(y0 - r * 0.4)}C${n(x + r * 1.1)} ${n(y0 + r * 1.2)} ${n(x + r * 0.7)} ${n(y0 + r * 2.4)} ${n(x)} ${n(y0 + r * 2.4)}C${n(x - r * 0.7)} ${n(y0 + r * 2.4)} ${n(x - r * 1.1)} ${n(y0 + r * 1.2)} ${n(x)} ${n(y0 - r * 0.4)}Z`, '#a8d8ef') + P(ell(x - r * 0.2, y0 + r * 1.5, r * 0.22), '#fff');
  }
  return s;
}
const nose = (y, w = 6, c = '#d98f72') => soft(ell(0, y, w, w * 0.66), c, 0.7, 2) + P(ell(-w * 0.2, y - w * 0.5, w * 0.34), '#fff4e2', op(0.6) + bl(1));

// ---------------------------------------------------------------- うで
/* そで。L=長さ W=半はば。|角度|>100 は うでを上げた形 */
function kArm(sx, sy, ang, L, W, base, o = {}) {
  const up = Math.abs(ang) > 100, l = up ? L * 0.74 : L, hy = up ? L * 1.38 : l + W * 0.52, skin = o.skin || SKIN;
  let g = '';
  if (up) g += solid(`M${-W * 0.36} ${l * 0.5}L${-W * 0.36} ${hy}Q0 ${hy + W * 0.3} ${W * 0.36} ${hy}L${W * 0.36} ${l * 0.5}Z`, skin, { s: 7 });
  g += `<g transform="translate(0 ${n(hy)})">${hand(o.hr || 19, skin, o.fist || up)}${o.held || ''}</g>`;
  const d = `M${-W * 0.7} 2Q0 ${-W * 0.5} ${W * 0.7} 2C${W * 1.02} ${l * 0.35} ${W * 1.2} ${l * 0.7} ${W * 1.14} ${l}Q0 ${l + W * 0.46} ${-W * 1.14} ${l}C${-W * 1.2} ${l * 0.7} ${-W * 1.02} ${l * 0.35} ${-W * 0.7} 2Z`;
  const cuff = `M${-W * 1.3} ${l - W * 0.36}Q0 ${l + W * 0.1} ${W * 1.3} ${l - W * 0.36}L${W * 1.3} ${l + W}L${-W * 1.3} ${l + W}Z`;
  g += solid(d, base, { s: 13, in: (o.deco || '') + (o.cuff ? P(cuff, o.cuff) + soft(cuff, dark(o.cuff, 0.4), 0.3, 3) : '') +
    fold([[-W * 0.3, l * 0.16], [-W * 0.5, l * 0.5], [-W * 0.28, l * 0.86]], 6, dark(base, 0.5)) + fold([[W * 0.34, l * 0.3], [W * 0.5, l * 0.6], [W * 0.4, l * 0.9]], 7, dark(base, 0.5)) + fold([[W * 0.02, l * 0.4], [W * 0.06, l * 0.7], [-W * 0.02, l * 0.96]], 5, light(base, 0.6), 0.6) });
  // そで口の おく
  g += soft(ell(0, l + W * 0.1, W * 0.62, W * 0.13), dark(o.cuff || base, 0.7), 0.55, 1);
  return `<g transform="translate(${n(sx)} ${n(sy)}) rotate(${ang})"><g class="p-arm ${sx < 0 ? 'p-armL' : 'p-armR'}">${g}</g></g>`;
}
function hand(r, skin, fist) {
  return solid(`M${-r} ${-r * 0.5}C${-r * 1.05} ${r * 0.6} ${-r * 0.5} ${r * 1.08} ${r * 0.05} ${r * 1.02}C${r * 0.75} ${r * 1.04} ${r * 1.08} ${r * 0.4} ${r * 0.94} ${-r * 0.4}C${r * 0.6} ${-r * 0.9} ${-r * 0.6} ${-r * 0.95} ${-r} ${-r * 0.5}Z`, skin, { s: 7 }) +
    [-0.34, 0.06, 0.44].map(k => P(taper([[r * k, r * (fist ? 0.2 : 0.42)], [r * (k + 0.03), r * 0.9]], 2.6), '#c98366', op(0.65))).join('');
}
const dango = (x, y, r) => solid(ell(x, y, r), '#f0d08a', { s: r * 0.6, hi: '#fff6d6', lo: '#b9803e' }) + soft(ell(x - r * 0.3, y - r * 0.36, r * 0.3, r * 0.2), '#fffdf0', 0.8, 1);

// もも の しるし（はちまき・のぼり）
const momoMark = (x, y, s) => at(x, y, s, P('M3 -17C16 -14 21 -2 17 7C13 16 5 18 0 18C-6 18 -15 15 -18 6C-21 -4 -14 -15 3 -17Z', '#ee8291') + soft(ell(6, -3, 8, 8), '#e0566c', 0.6, 2) + P(taper([[2, -17], [-4, -4], [0, 16]], 2.4), '#c04c60') + P(taper([[0, -17], [-12, -22], [-20, -14]], 8), '#5f9b4e') + P(taper([[2, -18], [12, -25], [19, -19]], 7), '#79b45c'));

// ふくろ（きびだんご）
function pouch() {
  const d = 'M-30 -5C-48 -20 -42 -52 -18 -60L18 -60C42 -52 48 -20 30 -5Q0 8 -30 -5Z', c = '#eba3a8';
  return solid('M-19 -58C-32 -76 -26 -84 -12 -76Q0 -88 12 -76C26 -84 32 -76 19 -58Z', c, { s: 8 }) +
    solid(d, c, { s: 14, in: [[-22, -40], [-4, -28], [16, -42], [-16, -14], [12, -12], [30, -26]].map(p => P(ell(p[0], p[1], 4.4, 4), '#fff2e6', op(0.9))).join('') + fold([[-8, -58], [-14, -40], [-12, -24]], 5, '#a85560') + fold([[8, -58], [15, -42], [16, -30]], 5, '#a85560') }) +
    P(taper([[-20, -60], [0, -55], [20, -60]], 8, { a: 0.7, b: 0.7 }), '#c23f3d') + P(taper([[2, -58], [12, -44], [8, -30]], 5), '#c23f3d') + P(taper([[0, -58], [-6, -42], [-3, -32]], 5), '#a83434');
}

// ---------------------------------------------------------------- ももたろう
const MA = { stand: [14, -14], wave: [14, -140], fist: [14, -146], offer: [14, -82], walk: [30, -24], cheer: [138, -138], open: [70, -70] };
function hairStrands(list, w, c, o) { return list.map(p => P(taper(p, w), c, op(o))).join(''); }
function momoHead(expr, look) {
  const HB = '#33241f';
  let h = '';
  // はちまきの むすびめ（うしろ）
  h += solid('M74 -304C98 -318 122 -314 144 -336C146 -306 122 -290 84 -288Z', WHITE, { s: 9 }) + solid('M76 -294C104 -288 124 -272 132 -246C108 -256 90 -268 72 -278Z', WHITE, { s: 9 });
  // うしろがみ・ちょんまげ
  h += solid('M-14 -338C-40 -366 -38 -398 -17 -404C-6 -416 8 -415 14 -405C38 -400 40 -366 14 -338Z', HB, { s: 12, hi: '#7d5c4c', in: hairStrands([[[-10, -344], [-22, -374], [-14, -400]], [[0, -344], [-3, -376], [1, -408]], [[8, -344], [20, -374], [15, -398]]], 4, '#8b6857', 0.6) });
  h += solid('M-90 -262C-98 -338 -48 -352 0 -352C48 -352 98 -338 90 -262C86 -226 70 -206 58 -200L-58 -200C-70 -206 -86 -226 -90 -262Z', HB, { s: 12 });
  // みみ
  for (const k of [-1, 1]) h += solid(ell(k * 84, -246, 15, 18), SKIN, { s: 7, in: soft(ell(k * 85, -244, 7, 10), '#d98f72', 0.7, 2) });
  // かお
  h += solid('M-82 -272C-86 -214 -52 -176 0 -175C52 -176 86 -214 82 -272C80 -336 -80 -336 -82 -272Z', SKIN, { s: 17, in: soft(ell(0, -306, 90, 30), '#b97a5e', 0.5, 8) });
  // まえがみ
  const f = 'M-91 -248C-102 -330 -52 -353 0 -353C52 -353 102 -330 91 -248C86 -264 80 -276 70 -284C70 -274 62 -262 50 -256C52 -270 47 -282 38 -288C35 -274 26 -266 14 -264C16 -276 10 -286 1 -292C-3 -278 -12 -268 -25 -266C-23 -278 -28 -286 -37 -290C-40 -276 -50 -266 -62 -262C-62 -272 -66 -280 -72 -284C-80 -276 -87 -264 -91 -248Z';
  h += soft(f, '#7c4a38', 0.35, 3) + solid(f, HB, { s: 13, hi: '#8a6654', in: hairStrands([[[-60, -344], [-78, -310], [-84, -262]], [[-30, -350], [-50, -316], [-58, -270]], [[-8, -350], [-20, -318], [-26, -272]], [[14, -350], [16, -314], [14, -270]], [[36, -346], [46, -314], [48, -262]], [[62, -338], [78, -306], [84, -260]]], 6, '#8a6857', 0.5) + soft(ell(-34, -332, 30, 8), '#b18f7c', 0.5, 5) });
  // はちまき
  h += soft('M-92 -290C-50 -318 50 -318 92 -290L90 -272C50 -298 -50 -298 -90 -272Z', '#2a1a16', 0.4, 3);
  h += solid('M-92 -300C-50 -332 50 -332 92 -300L91 -279C50 -309 -50 -309 -91 -279Z', WHITE, { s: 7, in: fold([[-80, -298], [-40, -314], [0, -318]], 3, '#a89a94', 0.6) + fold([[84, -294], [50, -310], [22, -314]], 3, '#a89a94', 0.6) }) + momoMark(0, -311, 0.92);
  h += `<g transform="translate(0 -250)">` + face({ expr, look, ex: 34, ey: 4, rx: 11.5, ry: 15, my: 33, mw: 16, cx: 55, cy: 30, cr: 19, by: -19, bw: 14, bh: 7 }) + nose(19) + '</g>';
  return h;
}
function momotaro(x, y, s, o = {}) {
  const pose = o.pose || 'stand', expr = o.expr || 'smile';
  if (pose === 'baby') return baby(x, y, s, o);
  const A = MA[pose], VEST = '#d9584a', GOLD = '#e3b04c', HAK = '#45689b', KIM = WHITE;
  let g = ground(84);
  if (o.flag) {
    g += solid('M-66 -30L-65 -478L-56 -478L-55 -30Z', '#a9743f', { s: 4 }) + solid(ell(-60, -482, 8), GOLD, { s: 5 });
    const fd = 'M-56 -462L-150 -462C-144 -410 -156 -356 -149 -300C-118 -308 -88 -292 -56 -300Z';
    g += pv('p-flag', -56, -380, solid(fd, '#f8f1e0', { s: 14, in: momoMark(-104, -384, 1.7) + P('M-160 -466h110v12h-110Z', VEST) + P('M-160 -312h110v16h-110Z', VEST, op(0.9)) + fold([[-128, -450], [-122, -380], [-132, -306]], 9, '#a89a8c', 0.42) + fold([[-76, -450], [-82, -380], [-74, -306]], 10, '#a89a8c', 0.42) }));
  }
  // あし：はかま + きゃはん + わらじ
  const lift = pose === 'walk' ? -10 : 0;
  const leg = (k, ly) => {
    const m = k < 0 ? 1 : -1, X = v => k * 28 + v * -m;
    const hk = `M${k * 4} -104L${k * 78} -104C${k * 84} -70 ${k * 74} -46 ${k * 52} -36L${k * 14} -36C${k * 4} -50 ${k * 0} -76 ${k * 4} -104Z`;
    return `<g transform="translate(0 ${ly})">` + solid(`M${k * 17} -46L${k * 16} -12L${k * 42} -12L${k * 45} -46Z`, '#efe4d0', { s: 8, in: LN(`M${k * 12} -36L${k * 48} -28M${k * 12} -24L${k * 48} -18`, '#a08c74', 2, op(0.6)) }) +
      solid(`M${X(-22)} -4C${X(-24)} -18 ${X(-8)} -20 ${X(4)} -19C${X(18)} -18 ${X(26)} -10 ${X(24)} -3Q${X(0)} 4 ${X(-22)} -4Z`, SKIN, { s: 6 }) + P(taper([[X(-24), -3], [X(0), 1], [X(26), -3]], 7, { a: 0.7, b: 0.7 }), '#c1924c') + P(taper([[X(-16), -14], [X(-2), -6], [X(12), -15]], 4), '#c23f3d') +
      solid(hk, HAK, { s: 14, in: fold([[k * 22, -100], [k * 26, -70], [k * 24, -40]], 6, dark(HAK, 0.7)) + fold([[k * 48, -100], [k * 56, -70], [k * 44, -40]], 7, dark(HAK, 0.7)) + fold([[k * 36, -98], [k * 41, -70], [k * 34, -44]], 5, light(HAK, 0.45)) }) + '</g>';
  };
  g += pv('p-legA', -28, -72, leg(-1, 0)) + pv('p-legB', 28, -72, leg(1, lift));
  // うで
  const L = o.hold === 'dango' ? dango(4, 20, 17) : '';
  g += kArm(-56, -160, A[0], 80, 26, KIM, { cuff: '#8fb9d4', fist: pose === 'cheer' }) + kArm(56, -160, A[1], 80, 26, KIM, { cuff: '#8fb9d4', held: L, fist: pose === 'fist' || pose === 'cheer' });
  // からだ：きもの → じんばおり → おび
  const body = 'M-30 -180C-56 -174 -68 -160 -70 -138L-78 -84Q0 -68 78 -84L70 -138C68 -160 56 -174 30 -180Z';
  g += solid(body, KIM, { s: 15 });
  g += solid('M-24 -182L2 -132L26 -182Z', '#f2b9ae', { s: 8 }) + solid('M-34 -180L-17 -183L15 -120L-2 -106Z', KIM, { s: 7 }) + solid('M34 -180L17 -183L-20 -106L-2 -96Z', KIM, { s: 7 });
  for (const k of [-1, 1]) {
    const v = `M${k * 28} -181C${k * 54} -176 ${k * 72} -164 ${k * 73} -138L${k * 82} -72Q${k * 58} -62 ${k * 32} -62L${k * 24} -108Z`;
    g += solid(v, VEST, { s: 13, in: P(taper([[k * 28, -184], [k * 24, -112], [k * 33, -58]], 13, { a: 0.9, b: 0.9 }), GOLD) + P(taper([[k * 86, -76], [k * 58, -66], [k * 28, -66]], 9, { a: 0.9, b: 0.9 }), GOLD) + momoMark(k * 54, -138, 0.62) + fold([[k * 62, -150], [k * 58, -112], [k * 64, -76]], 7, dark(VEST, 0.6)) + fold([[k * 44, -124], [k * 46, -96], [k * 42, -72]], 5, light(VEST, 0.5)) });
  }
  g += solid('M-74 -112Q0 -98 74 -112L76 -88Q0 -74 -76 -88Z', '#3e8a83', { s: 8, in: P(taper([[-78, -104], [0, -90], [78, -104]], 4), GOLD) + P(taper([[-78, -95], [0, -81], [78, -95]], 3), GOLD) }) + solid('M-10 -97Q0 -92 10 -97L13 -72Q0 -66 -13 -72Z', '#3e8a83', { s: 7 }) + solid('M-4 -76C-10 -62 -14 -50 -18 -42L-4 -40C0 -52 4 -64 5 -76Z', '#3e8a83', { s: 6 });
  if (o.bag) g += at(-52, -48, 0.72, pouch());
  g += soft(ell(0, -178, 52, 13), '#5c3a34', 0.42, 5);
  g += pv('p-head', 0, -190, momoHead(expr, o.look || 0));
  return e('momotaro', x, y, s, o, g);
}
function baby(x, y, s, o) {
  let g = ground(66);
  g += solid('M-52 -112C-72 -78 -70 -30 -44 -8Q0 8 44 -8C70 -30 72 -78 52 -112Z', SKIN, { s: 16 });
  g += solid('M-68 -62Q0 -32 68 -62C70 -28 56 -8 34 -2Q0 6 -34 -2C-56 -8 -70 -28 -68 -62Z', '#ee9aa2', { s: 12, in: [[-40, -34], [-12, -26], [20, -22], [44, -36], [-24, -10]].map(p => P(ell(p[0], p[1], 5), '#fff1e2')).join('') });
  for (const k of [-1, 1]) g += solid(ell(k * 40, -8, 24, 14), SKIN, { s: 8 });
  for (const k of [-1, 1]) g += `<g transform="translate(${k * 48} -100) rotate(${k * -150})"><g class="p-arm ${k < 0 ? 'p-armL' : 'p-armR'}">` + solid('M-15 -4C-20 30 -17 50 -13 62L13 62C17 50 20 30 15 -4Q0 -14 -15 -4Z', SKIN, { s: 9 }) + `<g transform="translate(0 70)">${hand(16, SKIN)}</g></g></g>`;
  let h = '';
  for (const k of [-1, 1]) h += solid(ell(k * 74, 2, 14, 16), SKIN, { s: 7 });
  h += solid('M-78 -8C-82 46 -48 74 0 74C48 74 82 46 78 -8C74 -84 -74 -84 -78 -8Z', SKIN, { s: 17 });
  h += solid('M-66 -34C-58 -78 -20 -88 0 -88C20 -88 58 -78 66 -34C50 -54 36 -56 28 -50C20 -64 8 -64 0 -54C-10 -66 -22 -62 -30 -50C-42 -56 -54 -50 -66 -34Z', '#46302a', { s: 9, hi: '#8a6654' }) + P(taper([[-2, -84], [-10, -104], [6, -112], [12, -100]], 9), '#46302a');
  h += face({ expr: o.expr || 'happy', ex: 29, ey: 4, rx: 10, ry: 13, my: 27, mw: 15, cx: 48, cy: 27, cr: 17, by: -18, bw: 9, bh: 5 }) + nose(17, 5);
  g += `<g transform="translate(0 -168)">${pv('p-head', 0, 70, h)}</g>`;
  return e('momotaro', x, y, s, o, g);
}

Object.assign(module.exports, { face, nose, kArm, hand, dango, pouch, momoMark, momotaro, SKIN, INK, WHITE });

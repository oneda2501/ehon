// かちかち山の 絵の部品（しば・ひうちいし・きの ふね・どろの ふね・はたけ）
'use strict';
const B = require('../../../tools/paint/base'), L = require('../../../tools/paint/land'), F = require('../../../tools/paint/folk'), C = require('../../../tools/paint/cast'), KN = require('../../kintaro/src/art');
const { n, mix, dark, light, ell, box, taper, blob, P, LN, op, bl, at, solid, clip, soft, fold, ground, e, pv, rng, strands, S, T } = B;

const jii = (x, y, s, o = {}) => F.person('jii', x, y, s, { robe: '#44688c', pat: 'stripe', patc: '#93b2cc', gap: 54, vest: '#b8804c', obi: '#5d4632', trim: '#eee2c8', hair: 'tufts', beard: 'short', expr: 'gentle', ...o });
const baa = (x, y, s, o = {}) => F.person('baa', x, y, s, { robe: '#9a6a9c', pat: 'dots', patc: '#f0dcf0', gap: 46, obi: '#c99a4c', apron: '#f3ead6', trim: '#f4e4ec', hair: 'bun', pin: '#e06a5a', expr: 'gentle', ...o });
// うさぎ：あかい はちまきと ちゃんちゃんこを きせる
const usagi = (x, y, s, o = {}) => { const g = KN.usagi(x, y, s, o), i = g.lastIndexOf('<g transform="translate(0 -154)">');
  const v = [-1, 1].map(k => solid(`M${k * 24} -128C${k * 48} -118 ${k * 58} -76 ${k * 54} -40Q${k * 38} -30 ${k * 18} -34L${k * 12} -88Z`, '#d8584c', { s: 8, in: P(taper([[k * 24, -128], [k * 11, -86], [k * 18, -32]], 7, { a: 0.9, b: 0.9 }), '#fbe6c0') + [[36, -92], [42, -62], [30, -48]].map(q => P(ell(k * q[0], q[1], 3.4), '#fbe6c0')).join('') })).join('');
  return g.slice(0, i) + v + (o.front2 || '') + g.slice(i); };
// せなかの しば（たぬきの うしろ）。fire = もえている
const shiba = (o = {}) => { const R = rng(8); let w = LN('M-56 -240L-40 -80M56 -240L40 -80', '#8a6440', 9); for (let i = 0; i < 30; i++) { const y = -290 + (i % 10) * 19 + R.pm(4), c = R.pick(['#8a6240', '#a87c52', '#7a563a', '#9c7048', '#b48a5c']), a = R.pm(9); w += solid(taper([[-128 + R.pm(14), y + a], [0, y + R.pm(6)], [128 + R.pm(14), y - a]], R.in(15, 23), { a: 0.85, b: 0.7 }), c, { s: 5 }); } return w + [-74, 74].map(k => P(taper([[k, -304], [k + 6, -200], [k, -92]], 12, { a: 1, b: 1 }), '#d3b06a')).join('') + (o.fire ? '' : ''); };
const honoo = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">` + pv('x-flame', 0, 0, solid(L.flameShape(60, 150), '#f0803a', { s: 14, lo: '#c8442c', hi: '#ffb860', e: 0.1, k: 0.5 })) + pv('x-flame', 0, 0, solid(L.flameShape(38, 98), '#fcc04c', { s: 9, lo: '#f0903a', hi: '#ffeaa0', e: 0 })) + pv('x-flame', 0, 0, P(L.flameShape(19, 54), '#fff6c8', bl(1))) + '</g>';
const ishi = (c = '#8a909c') => solid('M-26 4C-30 -18 -10 -30 8 -26C28 -22 32 -2 22 12C8 24 -20 20 -26 4Z', c, { s: 8, hi: '#f0f2f4', in: P(taper([[-16, 0], [0, -10], [16, -6]], 5), '#fff', op(0.5)) });
// くわ
const kuwa = () => solid('M-6 110L-5 -210L6 -210L7 110Z', '#b08050', { s: 4 }) + solid('M-12 -218L70 -232C84 -226 88 -206 84 -186L64 -190C56 -204 20 -204 -10 -198Z', '#8a8e9a', { s: 7, hi: '#eef0f2' });
// いも・かぶ
const imo = (x, y, s, r = 0) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${r}) scale(${s})">` + solid('M-50 0C-40 -30 10 -34 40 -14C56 -4 52 14 34 20C4 32 -44 26 -50 0Z', '#b8607a', { s: 11, hi: '#f3b4b8', in: strands([[[-30, -8], [-20, -4], [-12, -8]], [[10, 6], [20, 10], [30, 6]], [[-6, 12], [2, 14], [10, 12]]], 3, '#7a3450', 0.6) }) + P(taper([[-46, 0], [-62, -4], [-74, 4]], 5), '#a8566c') + '</g>';
const kabu = (x, y, s, r = 0) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${r}) scale(${s})">` + [-1, 0, 1].map(k => P(taper([[0, -34], [k * 20, -70], [k * 46, -96 + Math.abs(k) * 14]], 26, { a: 0.4, b: 0.3 }), k ? '#5a9a48' : '#7ab85a')).join('') + solid('M0 -42C44 -46 56 -8 34 16C20 30 6 34 0 48C-6 34 -20 30 -34 16C-56 -8 -44 -46 0 -42Z', '#fbf6ee', { s: 13, lo: '#b4a8c0', in: soft(ell(0, -36, 40, 14), '#d8a4c4', 0.6, 5) }) + '</g>';
// うすと きね は はなさかじいさんの 物
const HN = require('../../hanasaka/src/art');
// みずうみ
const mizuumi = (y0, seed, o = {}) => S.water(`M0 ${y0}H1600V1220H0Z`, y0, 1220, { seed, k: 1000, ...o }) + soft(box(-40, y0 - 6, 1700, 22), '#fdf6e4', 0.4, 8);
// きの ふね
const kibune = (x, y, s, rider = '', o = {}) => e('kibune', x, y, s, { tap: false }, soft(ell(0, 4, 280, 26), '#1f4a66', 0.4, 8) + solid('M-240 -100Q0 -70 256 -114L230 -84Q0 -50 -220 -76Z', '#6a4630', { s: 8 }) + rider + `<g>${T.boatArt()}${soft('M-196 -20Q0 14 200 -20L150 20L-150 20Z', o.mizu || '#4a9cc0', 0.5, 5)}</g>`);
// どろの ふね（melt 0..1 で くずれる）
function dorobune(x, y, s, rider = '', o = {}) {
  const c = '#7a5a48', m = o.melt || 0, R = rng(5), d = m ? 'M-230 -84C-190 -96 -160 -58 -120 -74C-80 -92 -40 -50 10 -66C60 -84 110 -54 150 -76C200 -96 226 -80 240 -58C230 -14 190 16 110 18L-110 18C-190 16 -236 -30 -230 -84Z' : 'M-250 -108C-230 -84 -200 -78 -170 -78L170 -78C210 -80 236 -94 256 -120C262 -40 206 14 116 18L-112 18C-196 14 -250 -34 -250 -108Z';
  const tex = Array.from({ length: 60 }, () => { const a = R.pm(230), b = R.in(-90, 12); return P(blob(a, b, R.in(8, 26), R.in(5, 12), R, 0.25, 7), R.pick([dark(c, 0.3), light(c, 0.3), light(c, 0.15)]), op(0.5)); }).join('');
  const drip = m ? [-180, -110, -30, 60, 130, 200].map((v, i) => solid(taper([[v, -50], [v + 3, 4], [v - 2, 40 + (i % 3) * 16]], 30, { a: 0.8, b: 0.3 }), c, { s: 7 })).join('') : '';
  return e('dorobune', x, y, s, {}, soft(ell(0, 8, 290, o.dry ? 20 : 30), '#4a3c34', 0.5, 10) + solid('M-236 -96Q0 -66 246 -108L220 -76Q0 -46 -214 -70Z', dark(c, 0.4), { s: 8 }) + rider + `<g>${solid(d, c, { s: 22, hi: '#c8a68c', in: tex })}${drip}${o.dry ? '' : soft('M-240 -10Q0 30 240 -10L200 40L-200 40Z', m ? '#8a7868' : '#5a90a8', 0.6, 6)}</g>`);
}
const kai = (l = 250) => solid(`M-6 90L-5 ${-l * 0.5}L5 ${-l * 0.5}L6 90Z`, '#c4935f', { s: 4 }) + solid('M-22 84C-28 120 -26 160 0 172C26 160 28 120 22 84Z', '#b98050', { s: 7 });
const kaiUp = (l = 250) => `<g transform="rotate(180)">${kai(l)}</g>`;
// とうがらしみその つぼ
const tsubo = (x, y, s) => e('tsubo', x, y, s, { tap: true }, ground(64, 11) + solid('M-40 -92C-70 -70 -74 -26 -46 -2Q0 8 46 -2C74 -26 70 -70 40 -92Z', '#6a7a94', { s: 14, hi: '#d8e2ee', in: P(taper([[-66, -56], [0, -44], [66, -56]], 8, { a: 1, b: 1 }), '#f3ead6', op(0.9)) }) + solid(ell(0, -94, 42, 11), '#4a566c', { s: 4 }) + solid('M-34 -96C-24 -116 24 -116 34 -96Q0 -86 -34 -96Z', '#d8503c', { s: 6, hi: '#ffb49a' }) + solid(taper([[2, -30], [22, -40], [38, -24]], 13, { a: 0.8, b: 0.1 }), '#e0463c', { s: 3 }));
const nawa = () => [-150, -118, -86].map(v => solid(`M-92 ${v}Q0 ${v + 20} 92 ${v}L92 ${v + 13}Q0 ${v + 34} -92 ${v + 13}Z`, '#d3b06a', { s: 4, in: Array.from({ length: 16 }, (_, i) => P(taper([[-90 + i * 12, v - 2], [-84 + i * 12, v + 14], [-78 + i * 12, v + 32]], 3.4), '#8f6c3c', op(0.6))).join('') })).join('') + solid(ell(0, -100, 15, 13), '#c49c56', { s: 4 }) + P(taper([[4, -98], [22, -76], [18, -50]], 9), '#d3b06a') + P(taper([[-4, -98], [-20, -74], [-24, -48]], 9), '#d3b06a');
// ふとん
const futon = (x, y, w, c = '#8a9ad0') => ({ shiki: at(x, y, 1, soft(ell(0, 10, w * 0.56, 24), '#2b1a12', 0.4, 10) + solid(`M${-w / 2} -40C${-w / 2 - 14} -16 ${-w / 2 - 10} 10 ${-w / 2 + 10} 14H${w / 2 - 10}C${w / 2 + 10} 10 ${w / 2 + 14} -16 ${w / 2} -40Z`, '#f6f0e4', { s: 12, lo: '#b4a8b8' })), kake: at(x, y, 1, solid(`M${-w * 0.2} -120C${-w * 0.1} -150 ${w * 0.3} -146 ${w * 0.46} -100C${w * 0.54} -60 ${w * 0.54} -10 ${w * 0.5} 6H${-w * 0.24}C${-w * 0.28} -30 ${-w * 0.26} -90 ${-w * 0.2} -120Z`, c, { s: 22, in: F.pattern('sakura', '#eef0fc', -w * 0.24, w * 0.54, -140, 4, 6, 74) + fold([[-w * 0.1, -120], [-w * 0.06, -60], [-w * 0.12, 0]], 10, dark(c, 0.6)) + fold([[w * 0.2, -130], [w * 0.24, -60], [w * 0.2, 0]], 10, dark(c, 0.6)) }) + solid(`M${-w * 0.2} -124C${-w * 0.26} -90 ${-w * 0.29} -30 ${-w * 0.25} 8L${-w * 0.17} 8C${-w * 0.21} -30 ${-w * 0.18} -90 ${-w * 0.13} -128Z`, '#fbf6ec', { s: 6 })) });
module.exports = { jii, baa, usagi, shiba, honoo, ishi, kuwa, imo, kabu, hatake: HN.hatake, usu: HN.usu, kine: HN.kine, mizuumi, kibune, dorobune, kai, kaiUp, tsubo, nawa, futon };

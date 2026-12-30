// 絵本の下絵を組み立てる道具を ひとまとめにしたもの（ビルド時に node で動く。アプリは読まない）
// もとの道具は books/momotaro/src/ にあり、ここでは それに 夜・雪・海などの色を たして使う。
'use strict';
const M = '../../books/momotaro/src/';
const K = require(M + 'kit'), P = require(M + 'people'), T = require(M + 'things'), S = require(M + 'scenery'), A = require(M + 'animals');

Object.assign(S.GRASS, {
  night: ['#1f3346', '#2b4654', '#3a5a60', '#4f7470'], dusk: ['#4a4a5c', '#6a6468', '#8c7c6c', '#b89a74'],
  autumn: ['#7a7038', '#a08c44', '#c4a854', '#e2cc7c'], dry: ['#6f6448', '#8f8058', '#ac9a6c', '#c9b88a'], bamboo: ['#3b6440', '#527f48', '#74a052', '#a4c46c'],
});
Object.assign(T.LEAF, {
  night: ['#142a38', '#1d3a46', '#2a4e54', '#3d6664', '#5a8478'], fall: ['#8a3c28', '#b5512c', '#d9763a', '#eba04a', '#f7cd74'], nightfar: ['#223650', '#2b425c', '#365068', '#446074', '#567484'],
  duskfar: ['#5c5474', '#6e6280', '#83748a', '#9c8894', '#b8a09c'], snowfar: ['#8c9cb8', '#a3b1c8', '#bcc8d8', '#d5dde6', '#f0f2f2'], bush: ['#2d5a38', '#3e7440', '#5a9048', '#86b456', '#b8d47c'],
  kaki: ['#3a5a30', '#52743a', '#769044', '#a0ae54', '#d0c66c'],
});
const pad = v => String(v).padStart(2, '0');
// 何度も使う部品（雪・あわ・花びら）は おなじ中身にして、シートの上で 1枚を使いまわす
const spot = (cls, x, y, inner, s = 1, paint) => `<g transform="translate(${Math.round(x)} ${Math.round(y)}) scale(${s})"><g class="${cls}"${paint ? ` data-paint="${paint}"` : ''}>${inner}</g></g>`;
// ゆれる物（中心は つけね）
const sway = (x, y, s, inner, r) => `<g transform="translate(${Math.round(x)} ${Math.round(y)})${r ? ` rotate(${r})` : ''} scale(${s})"><g class="x-sway">${inner}</g></g>`;
// 顔だち・色などを たす時に使う 細い筆の あつまり
const strands = (l, w, c, o = 1) => l.map(p => K.P(K.taper(p, w), c, K.op(o))).join('');
module.exports = { ...K, ...P, ...T, ...S, ...A, K, T, S, pad, spot, sway, strands };

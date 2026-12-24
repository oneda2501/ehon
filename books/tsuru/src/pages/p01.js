'use strict';
// p1 = 表紙と 同じ絵（id 接頭辞だけ かえる）
exports.text = 'つるの おんがえし';
exports.build = function () { return require('./cover').build('tsuru-p1-'); };

// Chromium を DevTools プロトコルで動かす（追加のライブラリは いらない。Node 22 以上）
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawn } = require('child_process');
const CHROME = process.env.CHROME || '/usr/bin/chromium';

module.exports = async function launch(w, h) {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'ehon-chrome-'));
  const proc = spawn(CHROME, ['--headless', '--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
    '--force-device-scale-factor=1', '--window-size=' + (w || 1600) + ',' + (h || 1200), '--remote-debugging-port=0', '--user-data-dir=' + profile, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const endpoint = await new Promise((resolve, reject) => {
    let log = '';
    proc.stderr.on('data', d => { log += d; const m = /DevTools listening on (ws:\S+)/.exec(log); if (m) resolve(m[1]); });
    proc.on('error', reject);
    proc.on('exit', () => reject(new Error('Chromium を起動できません\n' + log.slice(-800))));
  });
  const ws = new WebSocket(endpoint);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  let seq = 0;
  const waiting = new Map();
  ws.onmessage = m => {
    const d = JSON.parse(m.data), q = waiting.get(d.id);
    if (!q) return;
    waiting.delete(d.id);
    if (d.error) q.reject(new Error(d.error.message)); else q.resolve(d.result);
  };
  const send = (method, params, sessionId) => new Promise((resolve, reject) => {
    waiting.set(++seq, { resolve, reject });
    ws.send(JSON.stringify({ id: seq, method, params, sessionId }));
  });
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const cmd = (method, params = {}) => send(method, params, sessionId);
  await cmd('Page.enable');
  const run = async expression => {
    const r = await cmd('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error((r.exceptionDetails.exception && r.exceptionDetails.exception.description) || r.exceptionDetails.text);
    return r.result.value;
  };
  const open = async url => {
    await cmd('Page.navigate', { url });
    for (let i = 0; i < 200; i++) {
      if (await run('document.readyState==="complete"&&location.href!=="about:blank"').catch(() => false)) return;
      await new Promise(r => setTimeout(r, 50));
    }
    throw new Error('ひらけません: ' + url);
  };
  const shot = async file => {
    const { data } = await cmd('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(file, Buffer.from(data, 'base64'));
  };
  const close = async () => {
    ws.close();
    const gone = new Promise(r => proc.on('exit', r));
    proc.kill();
    await gone;
    fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
  };
  return { cmd, run, open, shot, close };
};

// オフラインでも読めるようにするサービスワーカー
// ファイルを更新したら VERSION を上げてください。
const VERSION = 'ehon-v1';
const CORE = [
  './', 'index.html', 'style.css', 'story.js', 'anim.js', 'app.js',
  'manifest.webmanifest', 'svg/common.js',
  ...Array.from({ length: 13 }, (_, i) => 'svg/page' + String(i + 1).padStart(2, '0') + '.js'),
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // キャッシュ優先、なければ通信して保存(images/ の画像もここで保存される)
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => req.mode === 'navigate' ? caches.match('index.html') : Response.error()))
  );
});

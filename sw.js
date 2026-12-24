// オフラインでも読めるようにするサービスワーカー
// ファイルを更新したら VERSION を上げてください。
const VERSION = 'ehon-v2';
// 絵本の一覧は books/registry.js を共有する(window を参照しているので self を割り当てる)。
// 絵本を追加すると、キャッシュ対象にも自動で加わる。
self.window = self;
importScripts('books/registry.js');
const CORE = [...new Set([
  './', 'index.html', 'shelf.css', 'shelf.js',
  'book.html', 'style.css', 'app.js', 'books/registry.js',
  'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png',
  ...self.BOOKS.flatMap(b => [...b.coverScripts, ...b.bookScripts])
])];

self.addEventListener('install', e => {
  // cache: 'reload' で HTTP キャッシュを通さずに取得する。
  // 通すと、更新直後に古い app.js などが混ざったまま保存され、絵本が開けなくなる。
  const requests = CORE.map(url => new Request(url, { cache: 'reload' }));
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(requests)).then(() => self.skipWaiting()));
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

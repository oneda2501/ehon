// オフラインでも読めるようにするサービスワーカー
// ファイルを更新したら VERSION を上げてください。
const VERSION = 'ehon-v16';
// 絵本の一覧は books/registry.js を共有する(window を参照しているので self を割り当てる)。
// 絵本を追加すると、キャッシュ対象にも自動で加わる。
self.window = self;
importScripts('books/registry.js');
const CORE = [...new Set([
  './', 'index.html', 'shelf.css', 'shelf.js',
  'book.html', 'style.css', 'app.js', 'books/registry.js',
  'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png',
  ...self.BOOKS.flatMap(b => [b.coverImage, ...b.bookScripts, ...(b.assets || [])])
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

// キャッシュ済みの 200 レスポンスから音声の Range リクエスト(206 Partial Content)に応答する
async function respondWithRange(cached, rangeHeader) {
  const buf = await cached.arrayBuffer();
  const total = buf.byteLength;
  const m = /bytes=(\d*)-(\d*)/.exec(rangeHeader);
  if (!m) return cached;
  const start = m[1] === '' ? Math.max(0, total - Number(m[2])) : Number(m[1]);
  const end = m[2] === '' ? total - 1 : Math.min(total - 1, Number(m[2]));
  if (Number.isNaN(start) || Number.isNaN(end) || start > end || start >= total) {
    return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${total}` } });
  }
  const chunk = buf.slice(start, end + 1);
  return new Response(chunk, {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'Content-Type': cached.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Length': String(chunk.byteLength),
      'Content-Range': `bytes ${start}-${end}/${total}`,
      'Accept-Ranges': 'bytes'
    }
  });
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const rangeHeader = req.headers.get('range');
  if (rangeHeader) {
    // 音声ファイルの Range リクエスト: キャッシュにあれば 206 で返し、なければ取得しつつフルデータを保存
    e.respondWith((async () => {
      const cache = await caches.open(VERSION);
      const hit = await cache.match(req.url, { ignoreSearch: true });
      if (hit) return respondWithRange(hit, rangeHeader);
      const net = await fetch(req);
      // 裏で完全な 200 レスポンスをキャッシュして次回以降のオフライン再生に備える
      fetch(new Request(req.url)).then(full => {
        if (full.status === 200) cache.put(req.url, full);
      }).catch(() => {});
      return net;
    })().catch(() => Response.error()));
    return;
  }
  // キャッシュ優先、なければ通信して保存(images/ や audio/ もここで保存される)
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
      if (res.status === 200) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => req.mode === 'navigate' ? caches.match('index.html') : Response.error()))
  );
});

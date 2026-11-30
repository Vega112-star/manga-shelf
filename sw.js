self.addEventListener('install', function(event) {
  self.skipWaiting();
});

self.addEventListener('activate', function(event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', function(event) {
  // 同一サイト内のファイル以外は Service Worker で介入せずブラウザ標準の通信に任せる
  if (!event.request.url.startsWith(self.location.origin)) {
    return;
  }
  event.respondWith(fetch(event.request));
});

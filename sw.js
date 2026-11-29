// Legacy Redirect & Cache-Clear Service Worker
// Automatically clears old CarboxMol Bioinformatics Club caches and forwards PWA clients to https://cmss-org.github.io/

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: 'window', includeUncontrolled: true }))
      .then((clients) => {
        clients.forEach((client) => {
          try {
            const u = new URL(client.url);
            client.navigate('https://cmss-org.github.io' + u.pathname + u.search + u.hash);
          } catch (e) {
            client.navigate('https://cmss-org.github.io/');
          }
        });
      })
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.mode === 'navigate') {
    const u = new URL(event.request.url);
    event.respondWith(Response.redirect('https://cmss-org.github.io' + u.pathname + u.search + u.hash, 302));
  }
});

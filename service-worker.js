// Minimal service worker for installability (Opción 1 - online)
self.addEventListener('install', event => {
  self.skipWaiting();
});
self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', function(event) {
  // For online-first PWA we simply let network handle requests (no caching)
  return;
});

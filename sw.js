// Bankids: abre al instante y sin internet. Cada cambio de index.html exige subir VERSION.
const VERSION = 'bankids-1.3.0';
const SHELL = ['./', './index.html', './manifest.webmanifest', './cuentos.js', './logo-green-carson.png', './icon-192.png', './icon-512.png', './favicon-32.png', './apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request)));
});

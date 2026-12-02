/* Service worker do Builds Warframes.
   Dados e páginas: busca sempre a versão mais nova na internet (atualização automática);
   só usa a cópia guardada se estiver sem internet. Imagens: usa a cópia guardada (mais rápido). */
const CACHE = 'bw-1796234273';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  const imagem = /\.(png|jpe?g|webp|woff2)$/i.test(url.pathname);
  if (imagem) {
    e.respondWith(caches.open(CACHE).then(c => c.match(e.request).then(r => r || fetch(e.request).then(resp => { if (resp.ok || resp.type === 'opaque') c.put(e.request, resp.clone()); return resp; }))));
  } else if (url.origin === location.origin) {
    e.respondWith(fetch(e.request, { cache: 'no-store' }).then(resp => { const cp = resp.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); return resp; })
      .catch(() => caches.match(e.request)));
  }
});

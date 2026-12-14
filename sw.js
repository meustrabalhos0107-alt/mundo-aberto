/* Funciona offline: guarda os arquivos do app no aparelho. Mude a versão ao atualizar o conteúdo. */
const V = 'mundo-aberto-v5';
const FILES = ['./', 'index.html', 'styles.css', 'app.js', 'data.js', 'espanhol.js', 'italiano.js', 'coreano.js', 'financas.js', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return; // não mexe em outros sites
  const keep = r => { if (r.ok) { const cp = r.clone(); caches.open(V).then(c => c.put(req, cp)); } return r; };
  // Sempre tenta a versão mais nova pela internet; sem internet, usa a cópia guardada.
  e.respondWith(fetch(req.url, { cache: 'no-cache' }).then(keep).catch(() =>
    caches.match(req).then(hit => hit || (req.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});

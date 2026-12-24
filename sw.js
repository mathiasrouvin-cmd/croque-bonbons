// Réseau d'abord, cache en secours : toujours à jour en ligne, jouable hors ligne.
const CACHE = 'croque-bonbons-v40';
const FILES = ['./', 'index.html', 'confidentialite.html', 'style.css', 'plus.css', 'royaume.css', 'partie.css', 'carte.css', 'onglets.css', 'accueil.css', 'app.js', 'accueil.js', 'carte.js', 'fetes.js', 'api.js', 'art.js', 'config.js', 'engine.js', 'game.js', 'tuto.js', 'fx.js', 'plateau.js', 'pixi.js', 'sound.js', 'levels.js', 'world.js', 'noms.js', 'habits.js', 'ui.js', 'royaume.js', 'peintre.js', 'onglets.js', 'social.js', 'update.js', 'settings.js', 'native.js', 'i18n.js', 'en.js', 'version.json',
  'manifest.webmanifest', 'fonts/lilita.woff2', 'fonts/nunito-700.woff2', 'fonts/nunito-900.woff2', 'icons/icon-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k.startsWith('croque-bonbons-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/rest/') || e.request.cache === 'no-store') return;
  // no-cache : le site est toujours interrogé, sinon le navigateur garde ses fichiers 10 minutes après une publication
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(async () => (await caches.match(e.request, { ignoreSearch: true })) ?? (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error())));
});

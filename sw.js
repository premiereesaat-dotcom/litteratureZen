/* Fonctionnement hors ligne : les fichiers du site sont gardés sur le téléphone.
   À chaque ouverture avec du réseau, ils sont remis à jour en arrière-plan.
   Les douze modules prévus sont déjà dans la liste : un module ajouté plus tard marche aussi hors ligne. */
const CACHE = 'encre-v1';
const FICHIERS = [
  './', 'index.html', 'style.css', 'app.js', 'plan.js', 'svg.js', 'positionnement.js', 'manifest.json',
  'icone.svg', 'icone-192.png', 'icone-512.png', 'apple-touch-icon.png',
  'module-outils.js', 'module-langue.js', 'module-roman.js', 'module-theatre.js', 'module-poesie.js', 'module-idees.js',
  'module-explication.js', 'module-entretien.js', 'module-commentaire.js', 'module-contraction.js', 'module-essai.js', 'module-jour-j.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FICHIERS.map(f => c.add(f).catch(() => null)))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});

/* On répond tout de suite avec la copie gardée, et on va chercher la version récente pour la fois suivante. */
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const garde = await c.match(req, { ignoreSearch: true });
    const reseau = fetch(req).then(r => {
      if (r && (r.ok || r.type === 'opaque')) c.put(req, r.clone());
      return r;
    }).catch(() => null);
    if (garde) { e.waitUntil(reseau); return garde; }
    const r = await reseau;
    return r || new Response('', { status: 404 });
  }));
});

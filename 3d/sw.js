/* El 3D ya es parte de Juega EnCicla: este service worker solo retira al de la página anterior */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('encicla-3d-')).map(k => caches.delete(k)))).then(() => self.registration.unregister()).then(() => self.clients.matchAll({ type: 'window' })).then(cs => Promise.all(cs.map(c => c.navigate(c.url).catch(() => null))))); });

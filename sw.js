const V = 'nur-v2';
const CORE = ['./','index.html','app.css','app.js','adhan.min.js','native.js','manifest.json','flags.js','data/quran.json','icons/icon-192.png','icons/badge.png','fonts/amiri-quran.woff2','fonts/plex-ar-400.woff2','fonts/plex-ar-600.woff2','fonts/plex-ar-700.woff2','fonts/plex-la-400.woff2','fonts/plex-la-600.woff2','fonts/plex-la-700.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if(e.request.method !== 'GET' || u.hostname === 'everyayah.com') return;
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => {
    if(r.ok && (u.origin === location.origin || u.hostname.includes('fonts.'))){ const cp = r.clone(); caches.open(V).then(c => c.put(e.request, cp)); }
    return r;
  }).catch(() => hit)));
});
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(clients.matchAll({type:'window'}).then(cs => cs.length ? cs[0].focus() : clients.openWindow('./'))); });

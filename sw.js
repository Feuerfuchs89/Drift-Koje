const CACHE_VERSION='driftkoje-v57';
const FILES=['./','index.html','seedaten.json','seedaten-eilenburg.json','seedaten-kleinliebenau.json','seedaten-lindenau.json','seedaten-kulkwitz.json','seedaten-zwenkau.json','seedaten-markkleeberg.json','seedaten-fortuna.json','seedaten-elster.json','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE_VERSION).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE_VERSION).map(n=>caches.delete(n)))));self.clients.claim()});
// Aus dem Cache sofort antworten, im Hintergrund aktualisieren (nur erfolgreiche GET-Antworten speichern)
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 e.respondWith(caches.match(r).then(hit=>{
  const net=fetch(r).then(n=>{if(n&&n.ok){const c=n.clone();caches.open(CACHE_VERSION).then(ca=>ca.put(r,c))}return n}).catch(()=>hit);
  e.waitUntil(net.catch(()=>{}));
  return hit||net}))});

// Tipp auf einen Beißfenster-Hinweis öffnet die App
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{for(const c of L){if('focus' in c)return c.focus()}return self.clients.openWindow('./')}))});

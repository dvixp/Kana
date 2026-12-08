const CACHE='kana-8fdfd37b';
const FILES=['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'klee-one-japanese-600.woff2', 'klee-one-latin-600.woff2', 'zen-kaku-gothic-new-japanese-400.woff2', 'zen-kaku-gothic-new-latin-400.woff2', 'zen-kaku-gothic-new-japanese-700.woff2', 'zen-kaku-gothic-new-latin-700.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('kana-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});

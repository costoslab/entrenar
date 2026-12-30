// Al cambiar cualquier archivo, subir este número: así el teléfono detecta la versión nueva.
const V='entrenar-22';
const F=['./','index.html','estilo.css','ejercicios.js','motor.js','app.js','manifest.webmanifest','iconos/192.png','iconos/512.png','iconos/mask.png','fuentes/barlow-latin-400-normal.woff2','fuentes/barlow-latin-600-normal.woff2','fuentes/barlow-condensed-latin-700-normal.woff2'];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'}))))));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('entrenar-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('message',e=>{if(e.data==='ya')skipWaiting()});
addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});

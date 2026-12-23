const C="ordino-v1";
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["./","index.html","manifest.json","icon-192.png","icon-512.png"])));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);
 if(e.request.method!=="GET"||u.pathname.includes("/__/")||![location.host,"www.gstatic.com","cdnjs.cloudflare.com"].includes(u.host))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==="opaque"){const s=r.clone();caches.open(C).then(c=>c.put(e.request,s))}return r}).catch(()=>caches.match(e.request)))});

self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.matchAll({type:"window"}).then(l=>l[0]?l[0].focus():clients.openWindow("./")))});

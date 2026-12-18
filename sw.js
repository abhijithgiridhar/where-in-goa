/* Keeps the app opening when the internet drops: tries the network first, falls back to the saved copy. */
const C="wig-3bccbe71",A=["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png","./report.html"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("wig-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  e.respondWith((async()=>{const c=await caches.open(C),saved=await c.match(r,{ignoreSearch:true});
    const net=fetch(r).then(n=>{if(n.ok)c.put(r,n.clone());return n});
    if(!saved)return net;
    return Promise.race([net.catch(()=>saved),new Promise(ok=>setTimeout(()=>ok(saved),3000))]);})())});

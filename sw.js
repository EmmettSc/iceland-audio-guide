const BASE=self.registration.scope;
const SHELL='iceland-guide-shell-v1:'+new URL(BASE).pathname;
const CORE=['./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./audio/index.json'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(SHELL);await c.addAll(CORE.map(p=>new URL(p,BASE).href));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!u.href.startsWith(BASE))return;if(u.pathname.endsWith('.mp3'))return; // app reads and saves complete audio responses to CacheStorage itself
 if(e.request.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(SHELL);try{const r=await fetch(e.request);if(r.ok){await c.put(new URL('index.html',BASE).href,r.clone());return r}}catch{}return await c.match(new URL('index.html',BASE).href)||Response.error()})());return}
 if(CORE.some(p=>new URL(p,BASE).pathname===u.pathname)){e.respondWith((async()=>{const c=await caches.open(SHELL);try{const r=await fetch(e.request);if(r.ok){await c.put(u.href,r.clone());return r}}catch{}return await c.match(u.href)||Response.error()})())}
});

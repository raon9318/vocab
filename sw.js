self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{e.respondWith(fetch(e.request).catch(()=>new Response("인터넷 연결을 확인해 주세요.",{headers:{"Content-Type":"text/plain; charset=utf-8"}})))});

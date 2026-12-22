const CACHE="goidojo-v1";
const ASSETS=["./","./index.html","./manifest.json","./icon.svg","./icon-192.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)));self.skipWaiting();});
// 消すのは、このアプリの古い控え（goidojo-〜）だけ。同じ公開先（kiyotake1229.github.io）にあるほかのアプリの控えには触らない
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("goidojo-")&&k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{
    const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return res;
  }).catch(()=>caches.match("./index.html"))));
});

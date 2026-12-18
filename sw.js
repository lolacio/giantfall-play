const key="giantfall-01-world-v1"
self.addEventListener("install",e=>e.waitUntil(caches.open(key).then(c=>c.add("./index.html")).then(()=>self.skipWaiting())))
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()))
self.addEventListener("fetch",e=>{
 if(e.request.mode!=="navigate")return
 e.respondWith((async()=>{
 const c=await caches.open(key)
 try{
 const r=await fetch(e.request,{cache:"no-store"})
 if(r.ok&&r.headers.get("content-type")?.includes("text/html"))await c.put("./index.html",r.clone())
 return r
 }catch{return (await c.match("./index.html"))||Response.error()}
 })())
})

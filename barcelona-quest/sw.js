const CACHE='bcnquest-shell-v6';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon.svg'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('bcnquest-shell-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  const request=event.request,url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==self.location.origin)return;
  if(request.mode==='navigate'&&(url.pathname===new URL('./',self.location.href).pathname||url.pathname===new URL('./index.html',self.location.href).pathname)){
    event.respondWith((async()=>{
      try{
        const response=await fetch(request,{cache:'no-store'});
        if(response.ok){try{const cache=await caches.open(CACHE);await cache.put('./index.html',response.clone())}catch{}}
        return response;
      }catch{
        return (await caches.match('./index.html'))||new Response('Barcelona Quest: sin conexión. Abre la aplicación con internet al menos una vez.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
      }
    })());
  }
});

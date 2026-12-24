const CACHE='bcnquest-shell-v7';
const SHELL=['./','./es/','./ca/','./en/','./manifest.webmanifest','./icon.svg'];
const pages=new Map(['','es/','ca/','en/'].flatMap(dir=>[[new URL('./'+dir,self.location.href).pathname,'./'+dir],[new URL('./'+dir+'index.html',self.location.href).pathname,'./'+dir]]));
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('bcnquest-shell-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  const request=event.request,url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==self.location.origin||request.mode!=='navigate'||!pages.has(url.pathname))return;
  const key=pages.get(url.pathname);
  event.respondWith((async()=>{
    try{
      const response=await fetch(request,{cache:'no-store'});
      if(response.ok){try{const cache=await caches.open(CACHE);await cache.put(key,response.clone())}catch{}}
      return response;
    }catch{
      return (await caches.match(key))||new Response('Barcelona Quest: offline / sense connexió / sin conexión.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
    }
  })());
});

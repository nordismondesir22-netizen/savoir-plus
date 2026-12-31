self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||r.url.includes('supabase.co'))return;
 e.respondWith(fetch(r).then(rep=>{const c=rep.clone();caches.open('sp1').then(k=>k.put(r,c));return rep}).catch(()=>caches.match(r)));
});

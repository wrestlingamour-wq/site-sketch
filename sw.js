// Serves photos and the logo saved on this phone (IndexedDB) at ./_blob/<id>
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const get=id=>new Promise((res,rej)=>{const r=indexedDB.open('sitesketch-assets',1);r.onupgradeneeded=()=>r.result.createObjectStore('b');
  r.onsuccess=()=>{const q=r.result.transaction('b').objectStore('b').get(id);q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)};r.onerror=()=>rej(r.error)});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),i=u.pathname.indexOf('/_blob/');
  if(u.origin!==location.origin||i<0)return;
  e.respondWith(get(decodeURIComponent(u.pathname.slice(i+7))).then(b=>b?new Response(b,{headers:{'Content-Type':b.type||'application/octet-stream'}}):new Response('',{status:404})).catch(()=>new Response('',{status:404})))});

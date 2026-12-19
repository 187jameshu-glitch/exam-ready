// Le nom du cache inclut le chemin du site pour isoler les installations.
const PREFIX='exam-ready::'+self.registration.scope+'::';
const CACHE=PREFIX+'v200';
const ASSETS=['./index.html','./manifest.webmanifest','./pwa.js','./content-v2.js','./core-v2.js','./style-v2.css','./icon-192.png','./icon-512.png'];
const indexURL=new URL('./index.html',self.registration.scope).href;
const urls=new Set(ASSETS.map(a=>new URL(a,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url), scope=new URL(self.registration.scope);
 if(u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;
 if(e.request.mode==='navigate'&&(u.pathname===scope.pathname||u.pathname===new URL(indexURL).pathname)){
  e.respondWith(caches.open(CACHE).then(async c=>await c.match(indexURL)||fetch(e.request)));return;
 }
 if(urls.has(u.href))e.respondWith(caches.open(CACHE).then(async c=>await c.match(e.request)||fetch(e.request)));
});
const prefix='yume-'+self.registration.scope+'-';const key=prefix+'1798558348268'
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(["./","./moon.svg","./manifest.webmanifest","./192.png","./512.png","./180.png","./cover.webp","./cat.webp","./scenes/rain.webp","./scenes/portrait.webp","./assets/dm-sans-extra-wght-normal-DajbPUxc.woff2","./assets/dm-sans-latin-ext-wght-normal-CHYKTauU.woff2","./assets/dm-sans-latin-wght-normal-B-1ZcOuy.woff2","./assets/drag-measure-DDTFqu_2.js","./assets/index-Bag03AgP.css","./assets/index-BtBdiwt5.js","./assets/layout-fetched-OISMsTeS.js","./assets/measure-DHwe1R8M.js","./assets/outfit-extra-wght-normal-DlMOcSt8.woff2","./assets/outfit-latin-ext-wght-normal-DfYAI4ZV.woff2","./assets/outfit-latin-wght-normal-DvKvCyLK.woff2","./assets/rolldown-runtime-Dl_DZoUm.js","./scenes/cafe-sm.webp","./scenes/forest-sm.webp","./scenes/gold-sm.webp","./scenes/portrait-sm.webp","./scenes/rain-sm.webp","./scenes/sakura-sm.webp","./scenes/stars-sm.webp","./scenes/train-sm.webp","./scenes/winter-sm.webp"]))))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==key).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
const u=new URL(e.request.url)
if(!u.href.startsWith(self.registration.scope)||u.origin!==location.origin||e.request.method!=='GET'||u.search)return
e.respondWith(caches.open(key).then(async c=>{
const hit=await c.match(e.request,{ignoreVary:true})
if(hit)return hit
const res=await fetch(e.request)
if(res.ok&&u.href.startsWith(self.registration.scope+'scenes/'))await c.put(e.request,res.clone())
return res
}))
})
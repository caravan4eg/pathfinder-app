/* PathFinder service worker: приложение открывается без сети.
   Версия меняется автоматически при каждой выкладке (scripts/mksw.py). */
const VERSION='pf-5858e23c1e';
const FILES=["./", "cloud/config.js", "cloud/firebase.js", "course.en.js", "course.fr.js", "course.js", "docs/route-for-ai.md", "i18n.js", "icon-180.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "icon.png", "icon.svg", "img/backpack.webp", "img/calendar.webp", "img/contacts.webp", "img/files.webp", "img/finish.webp", "img/folder.webp", "img/glossary.webp", "img/icon-compass.webp", "img/journal.webp", "img/map.webp", "img/notebook.webp", "img/owl-face.webp", "img/owl-lantern.webp", "img/owl-think.webp", "img/owl-wave.webp", "img/owl.webp", "img/portfolio.webp", "img/seal-en.webp", "img/seal-fr.webp", "img/seal-ru.webp", "img/search.webp", "img/st1.webp", "img/st2.webp", "img/st3.webp", "img/st4.webp", "img/st5.webp", "img/st6.webp", "img/st7.webp", "img/st8.webp", "img/st9.webp", "index.html", "manifest.webmanifest", "route.js", "themes/fieldbook.js", "themes/neon.js", "themes/neon/backpack.webp", "themes/neon/calendar.webp", "themes/neon/contacts.webp", "themes/neon/files.webp", "themes/neon/finish.webp", "themes/neon/glossary.webp", "themes/neon/icon-pin.webp", "themes/neon/icon-star.webp", "themes/neon/icon-target.webp", "themes/neon/journal.webp", "themes/neon/logo.webp", "themes/neon/map.webp", "themes/neon/owl-face.webp", "themes/neon/owl-lantern.webp", "themes/neon/owl-perch.webp", "themes/neon/owl-think.webp", "themes/neon/owl-tip.webp", "themes/neon/owl-wave.webp", "themes/neon/portfolio.webp", "themes/neon/scene.webp", "themes/neon/search.webp", "themes/neon/topo.webp", "themes/summit.js", "themes/summit/logo-d.webp", "themes/summit/logo-l.webp", "themes/summit/now-d.webp", "themes/summit/now-l.webp", "themes/summit/owl-d.webp", "themes/summit/owl-l.webp", "themes/summit/scene-d.webp", "themes/summit/scene-l.webp", "themes/watercolor.js", "themes/watercolor/backpack.webp", "themes/watercolor/calendar.webp", "themes/watercolor/contacts.webp", "themes/watercolor/files.webp", "themes/watercolor/finish.webp", "themes/watercolor/glossary.webp", "themes/watercolor/icon-feather.webp", "themes/watercolor/icon-pin.webp", "themes/watercolor/icon-scroll.webp", "themes/watercolor/journal.webp", "themes/watercolor/landscape-night.webp", "themes/watercolor/landscape.webp", "themes/watercolor/logo.webp", "themes/watercolor/map.webp", "themes/watercolor/owl-face.webp", "themes/watercolor/owl-lantern.webp", "themes/watercolor/owl-perch.webp", "themes/watercolor/owl-think.webp", "themes/watercolor/owl-tip.webp", "themes/watercolor/owl-wave.webp", "themes/watercolor/portfolio.webp", "themes/watercolor/search.webp"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  const fonts=u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';
  if(u.origin!==location.origin&&!fonts)return;
  /* сначала из кэша, в фоне обновляем; без сети — кэш; страница без сети — index.html */
  e.respondWith(caches.open(VERSION).then(async c=>{
    const key=r.mode==='navigate'?'./':r;
    const hit=await c.match(key,{ignoreSearch:r.mode==='navigate'});
    const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(key,res.clone());return res}).catch(()=>null);
    if(hit){e.waitUntil(net);return hit}
    return (await net)||new Response('',{status:504});
  }));
});

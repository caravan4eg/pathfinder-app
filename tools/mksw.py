import sys,os,hashlib,json
d=sys.argv[1]
files=[];h=hashlib.sha256()
for root,_,fs in os.walk(d):
    for f in sorted(fs):
        rel=os.path.relpath(os.path.join(root,f),d)
        if rel in('sw.js','README.md','thumb.png') or rel.startswith('.') or rel.startswith('tools/'):continue
        files.append(rel);h.update(rel.encode());h.update(open(os.path.join(root,f),'rb').read())
files.sort();ver=h.hexdigest()[:10]
sw=f"""/* PathFinder service worker: приложение открывается без сети.
   Версия меняется автоматически при каждой выкладке (scripts/mksw.py). */
const VERSION='pf-{ver}';
const FILES={json.dumps(['./']+files,ensure_ascii=False)};
self.addEventListener('install',e=>{{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))}});
self.addEventListener('activate',e=>{{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))}});
self.addEventListener('fetch',e=>{{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  const fonts=u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';
  if(u.origin!==location.origin&&!fonts)return;
  /* сначала из кэша, в фоне обновляем; без сети — кэш; страница без сети — index.html */
  e.respondWith(caches.open(VERSION).then(async c=>{{
    const key=r.mode==='navigate'?'./':r;
    const hit=await c.match(key,{{ignoreSearch:r.mode==='navigate'}});
    const net=fetch(r).then(res=>{{if(res&&(res.ok||res.type==='opaque'))c.put(key,res.clone());return res}}).catch(()=>null);
    if(hit){{e.waitUntil(net);return hit}}
    return (await net)||new Response('',{{status:504}});
  }}));
}});
"""
open(os.path.join(d,'sw.js'),'w',encoding='utf-8').write(sw)
print(ver,len(files))

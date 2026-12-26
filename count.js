/* =====================================================================
   PathFinder · СЧЁТЧИК ШАГОВ И ПИСЬМА АВТОРУ
   Считаем только, сколько человек дошло до каждого шага. Каждый шаг уходит с устройства один раз:
   название шага, язык, день и метка ссылки (?s=reddit). Ни имени, ни почты, ни номера устройства.
   Письма (отзыв, интерес к другой теме) человек отправляет сам.
   Хранится в Firestore: events и feedback (правила: tools/cloud/firestore.rules). Сводка — экран #stats.
   Выключить на своём устройстве: «О приложении» → «Не считать мои шаги».
   ===================================================================== */
(function(){
const C=window.PF_FIREBASE,STEPS=['open','goal','draft','start','task','step','done','back','week2','login'];
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const day=()=>new Date().toISOString().slice(0,10),lang=()=>(window.PF_I18N&&PF_I18N.lang)||'ru';
const emu=get('pf-emu'),local=/^(localhost|127\.|\[::1\])/.test(location.hostname);
/* внутри Claude и при разработке на своём компьютере ничего не отправляем */
const live=!!C&&!(window.claude&&window.claude.use)&&(!!emu||!local&&location.protocol==='https:');
const root=C?(emu?'http://'+emu+':8080':'https://firestore.googleapis.com')+'/v1/projects/'+C.projectId+'/databases/(default)/documents/':'';
/* первый запуск на устройстве: кто пользовался приложением раньше (автор, пробные пользователи), в счёт не идёт */
if(!get('pf-count'))set('pf-count',get('pathfinder-v3')?'off':'on');
{const s=(new URLSearchParams(location.search).get('s')||'').toLowerCase().replace(/[^a-z0-9-]/g,'').slice(0,20);if(s&&!get('pf-src'))set('pf-src',s)}
const on=()=>get('pf-count')!=='off';
const fields=o=>({fields:Object.fromEntries(Object.entries(o).map(([k,v])=>[k,{stringValue:String(v)}]))});
const post=(col,o)=>fetch(root+col+'?key='+C.apiKey,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(fields(o)),keepalive:true}).then(r=>{if(!r.ok)throw new Error('http '+r.status)});
const sent=()=>new Set((get('pf-steps')||'').split(',').filter(Boolean)),busy=new Set();
function hit(e){
 if(!live||!on()||busy.has(e)||sent().has(e))return;busy.add(e);
 post('events',{e,l:lang(),s:get('pf-src')||'',d:day()}).then(()=>{const s=sent();s.add(e);set('pf-steps',[...s].join(','))}).catch(()=>{}).then(()=>busy.delete(e))}
/* человек что-то сделал в маршруте: вернулся ли он в другой день и на второй неделе */
function act(e){hit(e);const a=get('pf-day0');if(!a)return;const n=Math.round((new Date(day())-new Date(a))/864e5);if(n>0)hit('back');if(n>=7&&n<14)hit('week2')}
function begin(){if(!get('pf-day0'))set('pf-day0',day());hit('start')}
/* kind: feedback | interest */
function send(kind,text,mail){if(!live)return Promise.reject(new Error('off'));return post('feedback',{k:kind,t:String(text).slice(0,2000),m:String(mail||'').slice(0,200),l:lang(),d:day()})}
async function stats(){const all=[];let page='';for(let i=0;i<20;i++){const r=await fetch(root+'events?pageSize=300&key='+C.apiKey+(page?'&pageToken='+encodeURIComponent(page):''));if(!r.ok)throw new Error('http '+r.status);const j=await r.json();
  (j.documents||[]).forEach(x=>{const f=x.fields||{},v=k=>(f[k]&&f[k].stringValue)||'';all.push({e:v('e'),l:v('l'),s:v('s'),d:v('d')})});page=j.nextPageToken;if(!page)break}return all}
window.PF_COUNT={STEPS,live,on,hit,act,begin,send,stats,toggle(v){set('pf-count',v?'on':'off')}};
})();

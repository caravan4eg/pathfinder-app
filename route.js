/* =====================================================================
   PathFinder · МАРШРУТЫ
   Встроенный маршрут — пакет course.js (тестовый курс). Остальные маршруты
   загружаются из файла маршрута (JSON, формат и инструкция для ИИ — docs/route-for-ai.md): его
   собирает ИИ, человек загружает в Профиле.
   Хранятся в localStorage: список pf-routes, сам маршрут pf-route:<id>,
   выбранный — pf-route. Подключается сразу после course.js: если выбран
   загруженный маршрут, он подменяет window.PF_COURSE до того, как его прочтёт
   оболочка; его перевод подменяет PF_COURSE_I18N (строка после course.en.js).
   ===================================================================== */
(function(){
const LS={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{localStorage.setItem(k,v)},del:k=>{try{localStorage.removeItem(k)}catch(e){}}};
const clone=o=>JSON.parse(JSON.stringify(o));
const ISO=/^\d{4}-\d{2}-\d{2}$/;
const isDate=s=>typeof s==='string'&&ISO.test(s)&&!isNaN(new Date(s+'T12:00'));
const str=v=>typeof v==='string'?v.trim():v==null?'':String(v).trim();
const TYPES=['Learning','Practice','Portfolio','Admin'];
const LANGS=['ru','en','fr'];

/* ---------- встроенный курс: чистая копия до перевода и слияния картинок темы ---------- */
const B=window.PF_COURSE;
function builtinCourse(){const c=clone(B),X=c.extra||{};
 if(X.stages)for(const k in X.stages)Object.assign(c.stages[k-1],X.stages[k]);
 if(X.mats)Object.assign(c.mats,X.mats);
 if(X.tasks)X.tasks.forEach(t=>{if(!c.tasks.find(y=>y.id===t.id))c.tasks.push(t)});
 return c}
const BUILTIN=builtinCourse();

/* ---------- курс (внутренний вид оболочки) → файл маршрута ---------- */
function fromCourse(c,i18n){const X=c.extra||{},out=X.out||{},dn=X.docNames||{},art=(c.art&&c.art.stages)||[],sh=c.short||[];
 const r={format:'pathfinder-route',formatVersion:1,id:c.id,version:c.version||1,lang:c.lang||'ru',
  title:c.title,goal:c.goal,goalLong:c.goalLong,domain:c.domain,finish:c.finish,period:c.period,learner:c.learner,
  sections:c.sections,cv:c.cv,askHint:c.askHint,
  stages:c.stages.map((s,i)=>({title:s.city,short:sh[i],what:s.what,from:s.from,to:s.to,goal:s.goal,topics:s.topics,result:s.result,note:s.note,art:art[i]||undefined})),
  hardDates:(c.hard||[]).map(h=>({date:h.d,title:h.t})),
  weekHours:c.weekh,
  materials:Object.entries(c.mats||{}).map(([id,m])=>({id,title:m.t,url:m.u,lang:m.l,stage:m.s,body:m.body})),
  tasks:c.tasks.slice().sort((a,b)=>(a.s-b.s)||(a.o-b.o)).map(t=>({id:t.id,stage:t.s,order:t.o,key:!!t.key,type:t.type,title:t.title,why:t.why,result:t.res,
   steps:(t.steps||[]).map(([a,b])=>({title:a,how:b})),criteria:t.crit,proof:t.proof,materials:t.mat,due:t.due,hours:t.h,mode:t.mode,
   course:t.course?true:undefined,gives:t.gives,hard:t.hard?true:undefined,out:out[t.id],docName:dn[t.id]})),
  recurring:(c.recur||[]).map(x=>({id:x.id,title:x.title,from:x.from,to:x.to,skipWeeks:x.skip,material:x.mat,hint:x.hint})),
  glossary:(X.glossary||[]).map(g=>({en:g.en,fr:g.fr,ru:g.ru,text:g.text,section:g.sec})),
  i18n:i18n||undefined};
 return clone(r)}

/* ---------- файл маршрута → курс ---------- */
function toCourse(r){const out={},dn={};
 const tasks=r.tasks.map(t=>{if(t.out&&t.out.length)out[t.id]=t.out;if(t.docName)dn[t.id]=t.docName;
  return {id:t.id,s:t.stage,o:t.order,key:t.key?1:undefined,type:t.type,title:t.title,why:t.why,res:t.result,steps:t.steps.map(s=>[s.title,s.how||'']),
   crit:t.criteria,proof:t.proof,mat:t.materials,due:t.due,hard:t.hard?1:undefined,h:t.hours,mode:t.mode,course:t.course?1:undefined,gives:t.gives}});
 const mats={};r.materials.forEach(m=>{mats[m.id]={t:m.title,u:m.url||undefined,l:m.lang||'',s:m.stage||0,body:m.body||undefined}});
 return clone({id:r.id,version:r.version,lang:r.lang,mode:'deadline',title:r.title,goal:r.goal,goalLong:r.goalLong||r.goal,domain:r.domain||'',
  finish:r.finish,period:r.period,learner:r.learner,mascot:'owl',guide:r.guide,
  art:{stages:r.stages.map(s=>s.art||'')},sections:r.sections,cv:r.cv,askHint:r.askHint||undefined,
  stages:r.stages.map((s,i)=>({n:i+1,city:s.title,what:s.what||'',from:s.from,to:s.to,goal:s.goal||'',topics:s.topics||[],result:s.result||'',note:s.note||undefined})),
  short:r.stages.map(s=>s.short||s.title),hard:r.hardDates.map(h=>({d:h.date,t:h.title})),weekh:r.weekHours||{},
  mats,tasks,recur:r.recurring.map(x=>({id:x.id,title:x.title,from:x.from,to:x.to,skip:x.skipWeeks||[],mat:x.material||undefined,hint:x.hint||''})),
  extra:{glossary:r.glossary.map(g=>({en:g.en||'',fr:g.fr||'',ru:g.ru||'',text:g.text||'',sec:g.section||''})),out,docNames:dn}})}

/* ---------- текст от ИИ → объект: убираем ```json и всё вокруг фигурных скобок ---------- */
function parse(text){let s=String(text||'').replace(/^\uFEFF/,'');const a=s.indexOf('{'),b=s.lastIndexOf('}');
 if(a<0||b<a)throw new Error('В тексте нет маршрута: не найден блок в фигурных скобках { … }.');
 try{return JSON.parse(s.slice(a,b+1))}catch(e){throw new Error('Файл повреждён или обрезан: '+e.message+'. Попросите ИИ выдать маршрут целиком, одним блоком JSON.')}}

const slug=s=>str(s).toLowerCase().replace(/[^a-z0-9а-яё]+/gi,'-').replace(/[а-яё]/gi,c=>({а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'e',ж:'zh',з:'z',и:'i',й:'i',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'h',ц:'c',ч:'ch',ш:'sh',щ:'sch',ъ:'',ы:'y',ь:'',э:'e',ю:'yu',я:'ya'}[c.toLowerCase()]||'')).replace(/-+/g,'-').replace(/^-|-$/g,'').slice(0,40);

/* ---------- проверка: ошибки не дают загрузить, предупреждения исправляются сами ---------- */
function validate(input){const E=[],W=[];
 if(!input||typeof input!=='object'||Array.isArray(input))return {errors:['Это не маршрут: ожидается объект JSON с полями title, goal, stages, tasks.'],warnings:[]};
 const r=clone(input);
 if(r.format&&r.format!=='pathfinder-route')E.push('Поле format должно быть "pathfinder-route".');
 if(r.formatVersion&&r.formatVersion>1)W.push('Файл сделан для более новой версии PathFinder ('+r.formatVersion+'); загружаю то, что понимаю.');
 r.format='pathfinder-route';r.formatVersion=1;
 r.title=str(r.title);r.goal=str(r.goal);
 if(!r.title)E.push('Нет названия маршрута (title).');
 if(!r.goal)E.push('Нет цели маршрута (goal).');
 r.lang=LANGS.includes(str(r.lang).toLowerCase())?str(r.lang).toLowerCase():(r.lang&&W.push('Язык «'+r.lang+'» не поддерживается, считаю маршрут русским.'),'ru');
 if(!/^[a-z0-9][a-z0-9-]{2,59}$/.test(str(r.id))){const id=(slug(r.title)||'route')+'-'+Math.random().toString(36).slice(2,6);if(r.id)W.push('Код маршрута «'+r.id+'» заменён на «'+id+'»: только латиница, цифры и дефис.');r.id=id}
 if(r.id===BUILTIN.id){r.id=r.id+'-copy';W.push('Код маршрута совпадал со встроенным примером, загружаю как копию: '+r.id+'.')}
 r.version=Math.max(1,parseInt(r.version)||1);
 /* этапы */
 if(!Array.isArray(r.stages)||!r.stages.length)E.push('Нет этапов (stages): нужен хотя бы один.');
 else{if(r.stages.length>20)E.push('Этапов '+r.stages.length+': больше 20 приложение не покажет. Объедините этапы.');
  r.stages.forEach((s,i)=>{const n='Этап '+(i+1);if(!s||typeof s!=='object'){E.push(n+': не объект.');return}
   s.title=str(s.title||s.city);if(!s.title)E.push(n+': нет названия (title).');
   if(!isDate(s.from))E.push(n+': дата начала from должна быть в виде ГГГГ-ММ-ДД, сейчас «'+(s.from??'')+'».');
   if(!isDate(s.to))E.push(n+': дата конца to должна быть в виде ГГГГ-ММ-ДД, сейчас «'+(s.to??'')+'».');
   if(isDate(s.from)&&isDate(s.to)&&s.from>s.to)E.push(n+': начало '+s.from+' позже конца '+s.to+'.');
   if(i&&isDate(s.from)&&isDate(r.stages[i-1].to)&&s.from<=r.stages[i-1].to)W.push(n+' начинается раньше, чем закончился предыдущий.');
   if(s.topics&&!Array.isArray(s.topics))s.topics=[str(s.topics)];
   if(s.short&&str(s.short).length>14)W.push(n+': короткая подпись «'+s.short+'» длиннее 14 знаков, на линии маршрута может не поместиться.');})}
 const N=Array.isArray(r.stages)?r.stages.length:0;
 /* материалы */
 if(r.materials&&!Array.isArray(r.materials)&&typeof r.materials==='object')r.materials=Object.entries(r.materials).map(([id,m])=>Object.assign({id},m));
 r.materials=Array.isArray(r.materials)?r.materials:[];const MID=new Set();
 r.materials=r.materials.filter((m,i)=>{if(!m||!str(m.id)||!str(m.title)){W.push('Материал № '+(i+1)+' без id или title — пропущен.');return false}
  m.id=str(m.id);if(MID.has(m.id)){W.push('Материал «'+m.id+'» повторяется — оставлен первый.');return false}MID.add(m.id);
  if(m.url&&!/^https?:\/\//.test(m.url)){W.push('Материал «'+m.title+'»: ссылка не начинается с http — убрана.');delete m.url}
  if(!m.url&&!m.body)W.push('Материал «'+m.title+'»: нет ни ссылки (url), ни текста (body).');
  m.stage=+m.stage||0;if(m.stage>N)m.stage=0;return true});
 /* задачи */
 if(!Array.isArray(r.tasks)||!r.tasks.length)E.push('Нет задач (tasks): нужна хотя бы одна.');
 else{const TID=new Set(),ord={};
  r.tasks.forEach((t,i)=>{const n='Задача '+(t&&t.id||'№ '+(i+1));if(!t||typeof t!=='object'){E.push('Задача № '+(i+1)+': не объект.');return}
   t.stage=parseInt(t.stage);if(!(t.stage>=1&&t.stage<=N)){E.push(n+': этап stage должен быть числом от 1 до '+N+', сейчас «'+(t.stage??'')+'».');return}
   ord[t.stage]=(ord[t.stage]||0)+1;
   if(!/^[0-9A-Za-zА-Яа-я._-]{1,20}$/.test(str(t.id))){const id=t.stage+'.'+ord[t.stage];if(t.id)W.push(n+': код заменён на '+id+'.');t.id=id}
   t.id=str(t.id);if(TID.has(t.id))E.push('Код задачи '+t.id+' повторяется.');TID.add(t.id);
   t.title=str(t.title);if(!t.title)E.push(n+': нет названия (title).');
   t.order=parseInt(t.order)||ord[t.stage];
   if(!TYPES.includes(t.type)){if(t.type)W.push(n+': тип «'+t.type+'» заменён на Practice.');t.type='Practice'}
   t.steps=(Array.isArray(t.steps)?t.steps:[]).map(s=>Array.isArray(s)?{title:str(s[0]),how:str(s[1])}:typeof s==='string'?{title:str(s),how:''}:{title:str(s&&s.title),how:str(s&&s.how)}).filter(s=>s.title);
   if(!t.steps.length&&!t.course)W.push(n+': нет шагов.');
   t.criteria=(Array.isArray(t.criteria)?t.criteria:t.criteria?[t.criteria]:[]).map(str).filter(Boolean);
   if(!t.criteria.length){W.push(n+': нет условий зачёта (criteria), поставлено «Работа сдана».');t.criteria=['Работа сдана']}
   t.proof=t.proof==='opt'?'opt':'req';
   t.materials=(Array.isArray(t.materials)?t.materials:t.materials?[t.materials]:[]).map(str).filter(id=>{if(MID.has(id))return true;W.push(n+': материал «'+id+'» не найден в materials — ссылка убрана.');return false});
   const st=r.stages[t.stage-1];
   if(!isDate(t.due)){if(t.due)W.push(n+': срок «'+t.due+'» не в виде ГГГГ-ММ-ДД, поставлен конец этапа.');t.due=st&&isDate(st.to)?st.to:''}
   else if(st&&isDate(st.from)&&isDate(st.to)&&(t.due<st.from||t.due>st.to))W.push(n+': срок '+t.due+' вне дат своего этапа.');
   t.hours=+t.hours||0;t.result=str(t.result);t.why=str(t.why);
   if(t.out&&!Array.isArray(t.out))t.out=[str(t.out)];});}
 /* остальное */
 r.hardDates=(Array.isArray(r.hardDates)?r.hardDates:[]).filter(h=>{if(h&&isDate(h.date)&&str(h.title))return true;W.push('Важная дата без date (ГГГГ-ММ-ДД) или title — пропущена.');return false});
 r.recurring=(Array.isArray(r.recurring)?r.recurring:[]).filter((x,i)=>{if(x&&str(x.title)&&isDate(x.from)&&isDate(x.to)){x.id=str(x.id)||'П.'+(i+1);if(x.material&&!MID.has(x.material))delete x.material;return true}W.push('Повторяющаяся задача № '+(i+1)+' без title, from или to — пропущена.');return false});
 r.glossary=(Array.isArray(r.glossary)?r.glossary:[]).filter(g=>g&&(g.en||g.fr||g.ru));
 const last=N&&r.stages[N-1];
 r.finish=Object.assign({label:'Финиш',date:last&&last.to},r.finish&&typeof r.finish==='object'?r.finish:{});
 if(!isDate(r.finish.date))r.finish.date=last&&last.to;
 if(!r.period||typeof r.period!=='object')r.period={};
 if(!r.period.label&&N&&isDate(r.stages[0].from))r.period.label=r.stages[0].from+' — '+r.finish.date;
 r.period.load=str(r.period.load);
 r.learner=Object.assign({name:'',title:'Путешественник',about:'',gen:'',cvAbout:'',eduHint:''},r.learner&&typeof r.learner==='object'?r.learner:{});
 r.sections=Object.assign({docs:true,portfolio:true,cv:true},r.sections||{});
 if(r.sections.cv&&!(r.cv&&r.cv.target))r.cv={target:r.goal};
 if(r.i18n&&typeof r.i18n==='object'){for(const k of Object.keys(r.i18n)){if(!LANGS.includes(k)||typeof r.i18n[k]!=='object')delete r.i18n[k]}}else delete r.i18n;
 return {errors:E,warnings:W,route:E.length?null:r}}

/* ---------- хранилище ---------- */
const idx=()=>{try{return JSON.parse(LS.get('pf-routes'))||[]}catch(e){return []}};
const get=id=>{try{return JSON.parse(LS.get('pf-route:'+id))}catch(e){return null}};
/* save(r) ставит отметку времени _saved и зовёт PF_ROUTE.onSave (синхронизация с аккаунтом); quiet — данные пришли из аккаунта, обратно не отправлять */
function save(r,quiet){if(!quiet)r._saved=Date.now();const s=JSON.stringify(r);LS.set('pf-route:'+r.id,s);const l=idx().filter(x=>x!==r.id);l.push(r.id);LS.set('pf-routes',JSON.stringify(l));if(!quiet&&window.PF_ROUTE&&PF_ROUTE.onSave)PF_ROUTE.onSave(r);return r}
function remove(id,quiet){LS.del('pf-route:'+id);LS.set('pf-routes',JSON.stringify(idx().filter(x=>x!==id)));if(LS.get('pf-route')===id)LS.del('pf-route');if(!quiet&&window.PF_ROUTE&&PF_ROUTE.onRemove)PF_ROUTE.onRemove(id)}
const summary=(r,b)=>({id:r.id,title:r.title,goal:r.goal,stages:(r.stages||[]).length,tasks:(r.tasks||[]).length,langs:[r.lang||'ru'].concat(Object.keys(r.i18n||{}).filter(k=>k!==(r.lang||'ru'))),builtin:!!b,version:+r.version||1,saved:b?0:(r._saved||0),period:r.period&&r.period.label||''});
function list(){const L=[summary(fromCourse(BUILTIN),1)];idx().forEach(id=>{const r=get(id);if(r)L.push(summary(r))});return L}

/* ---------- выбор маршрута при загрузке страницы ---------- */
/* выбранного маршрута может ещё не быть на этом устройстве (выбран на другом): тогда пока открыт пример, а маршрут подтянется из аккаунта */
let active=LS.get('pf-route')||BUILTIN.id,stored=null,missing=null;
if(active!==BUILTIN.id){stored=get(active);if(!stored){missing=active;active=BUILTIN.id}}
if(stored){const c=toCourse(stored);c.fresh=1;
 const L=Object.assign({},stored.learner);
 c.startState=function(){let p0={};try{p0=JSON.parse(LS.get('pathfinder-v3'))||{}}catch(e){}const p=p0.profile||null;
  return {v:5,clean:p?p0.clean:1,tasks:{},read:{},items:[],reviews:{},notes:[],journal:[],profile:p?Object.assign({},p):{name:L.name||'',eng:'',engUrl:'',lang:'RU'}}};
 window.PF_COURSE=c;window.PF_ROUTE_I18N=stored.i18n||{}}

window.PF_ROUTE={active,missing,builtinId:BUILTIN.id,isBuiltin:active===BUILTIN.id,
 parse,validate,fromCourse,toCourse,list,get,save,remove,ids:idx,
 wanted:()=>LS.get('pf-route')||BUILTIN.id,has:id=>id===BUILTIN.id||!!get(id),
 builtinFile:()=>fromCourse(BUILTIN,window.PF_COURSE_I18N_BUILTIN),
 file:id=>id===BUILTIN.id?fromCourse(BUILTIN,window.PF_COURSE_I18N_BUILTIN):get(id),
 activate(id){if(id===BUILTIN.id)LS.del('pf-route');else LS.set('pf-route',id)}};
})();

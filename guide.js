/* =====================================================================
   PathFinder · ЗНАКОМСТВО
   Четыре вопроса → черновик маршрута с объяснением → «Начать» / «Поправить».
   Говорит само приложение (без «я»), сова только на картинке.
   Живого ИИ здесь нет: правила подгоняют проверенную основу (base-*.js) под
   ответы, поэтому нигде не написано «составлено ИИ».
   PF_GUIDE.build(ans, today) — чистая функция: ответы → маршрут + объяснения.
   PF_GUIDE.screen(ctx)       — экран; ctx даёт оболочка (index.html).
   ===================================================================== */
(function(){
const LG={ru:0,en:1,fr:2},DAY=864e5;
const lang=()=>(window.PF_I18N&&PF_I18N.lang)||'ru';
const tx=(a,l)=>a[LG[l||lang()]];
const L=(ru,en,fr)=>tx([ru,en,fr]);
const at=s=>new Date(s+'T12:00:00Z');
const add=(s,n)=>new Date(at(s).getTime()+Math.round(n)*DAY).toISOString().slice(0,10);
const diff=(a,b)=>Math.round((at(b)-at(a))/DAY);
const LOC={ru:'ru-RU',en:'en-GB',fr:'fr-FR'};
const fd=(s,l,o)=>at(s).toLocaleDateString(LOC[l||lang()],Object.assign({timeZone:'UTC'},o||{day:'numeric',month:'long'}));
const fy=(s,l)=>fd(s,l,{day:'numeric',month:'long',year:'numeric'}).replace(' г.','');
const num=v=>{const s=String(Math.round(v*10)/10);return lang()==='en'?s:s.replace('.',',')};
const plr=(n,a,b,c)=>{const m=n%10,h=n%100;return m===1&&h!==11?a:m>=2&&m<=4&&(h<12||h>14)?b:c};
const wks=n=>L(`${n} ${plr(n,'неделя','недели','недель')}`,`${n} ${n===1?'week':'weeks'}`,`${n} ${n>1?'semaines':'semaine'}`);
const join=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+L(' и ',' and ',' et ')+a[a.length-1];

/* ---------- вопросы ---------- */
const GOALS=[
 {id:'alternance',ready:1,t:['Alternance','Apprenticeship (alternance)','Une alternance'],s:['Учёба и работа по одному контракту','Study and work under one contract','Études et travail avec un même contrat']},
 {id:'stage',ready:1,t:['Стажировка','Internship','Un stage'],s:['На несколько месяцев, во время учёбы','A few months, during your studies','Quelques mois, pendant les études']},
 {id:'job',ready:1,t:['Первая работа','First job','Un premier emploi'],s:['Постоянный или временный договор','Permanent or fixed-term contract','En CDI ou en CDD']},
 {id:'other',t:['Другая профессия или тема','Another job or topic','Un autre métier ou sujet'],s:['Готового маршрута пока нет, расскажи, что нужно','No ready route yet, tell us what you need','Pas encore de parcours prêt, dis-nous ce qu’il te faut']}];
const ready=id=>GOALS.some(g=>g.id===id&&g.ready);
/* вариант основы под цель человека: {alternance:…, stage:…, job:…} → одно значение, чужие задачи убраны */
const pick=(v,aim)=>Array.isArray(v)?v.filter(x=>!(x&&x.aim&&x.aim!==aim)).map(x=>pick(x,aim)):v&&typeof v==='object'?('alternance' in v&&'job' in v?pick(v[aim],aim):Object.fromEntries(Object.entries(v).map(([k,x])=>[k,pick(x,aim)]))):v;
const VAR={};
const baseFor=goal=>{const aim=ready(goal)?goal:'alternance';return VAR[aim]=VAR[aim]||Object.assign(pick(window.PF_BASES.junior,aim),{aim})};
const HAVE=[
 {id:'ga',t:['Google Analytics','Google Analytics','Google Analytics'],c:['GA4','GA4','GA4'],s:['Есть сертификат или разбираюсь в отчётах GA4','I have a certificate or can read GA4 reports','J’ai un certificat ou je sais lire les rapports GA4']},
 {id:'seo',t:['Основы SEO','SEO basics','Bases du SEO'],c:['SEO','SEO','SEO'],s:['Знаю, как подбирать ключевые слова и править страницу','I can choose keywords and improve a page','Je sais choisir des mots-clés et optimiser une page']},
 {id:'mailing',t:['Рассылки','Email marketing','Emailing'],c:['Brevo','Brevo','Brevo'],s:['Умею отправить письмо по базе в Brevo, Mailchimp или похожем сервисе','I can send a campaign in Brevo, Mailchimp or similar','Je sais envoyer une campagne avec Brevo, Mailchimp ou autre']},
 {id:'ads',t:['Google Ads','Google Ads','Google Ads'],c:['Google Ads','Google Ads','Google Ads'],s:['Есть сертификат или опыт запуска рекламы','I have a certificate or have run ads','J’ai un certificat ou j’ai déjà lancé des annonces']},
 {id:'social',t:['Веду соцсети','I run social media accounts','Je gère des réseaux sociaux'],s:['Есть посты и цифры по ним','I have posts and their numbers','J’ai des publications et leurs chiffres']},
 {id:'cv',t:['CV и LinkedIn готовы','CV and LinkedIn are ready','CV et LinkedIn prêts'],s:['Осталось только обновить','They only need an update','Il reste juste à les actualiser']},
 {id:'talk',t:['Есть опыт собеседований','I have interview experience','J’ai déjà passé des entretiens'],s:['Умею коротко рассказать о себе','I can introduce myself briefly','Je sais me présenter en bref']},
 {id:'school',aim:'alternance',t:['Меня уже приняли на учёбу','I already have a study place','Je suis déjà admis·e en formation'],s:['Программа подходит для alternance, искать её не нужно','The programme allows an apprenticeship','La formation est ouverte à l’alternance']}];
const HOURS=[3,5,8,12];
const haveFor=goal=>HAVE.filter(x=>!x.aim||x.aim===goal);
const DUE=[
 {id:'sept',aim:['alternance'],t:['К началу учёбы в сентябре','By the start of classes in September','Pour la rentrée de septembre']},
 {id:'m3',aim:['stage','job'],months:3,t:['Через 3 месяца','In 3 months','Dans 3 mois']},
 {id:'m6',aim:['stage','job'],months:6,t:['Через полгода','In 6 months','Dans 6 mois']},
 {id:'fast',t:['Как можно скорее','As soon as possible','Le plus vite possible'],s:['Оставлю только обязательное','I will keep only the essentials','Je ne garde que l’essentiel']},
 {id:'free',t:['Без срока, в своём темпе','No deadline, at my own pace','Sans échéance, à mon rythme']}];
const dueFor=goal=>DUE.filter(x=>!x.aim||x.aim.includes(goal));
/* к какому дню: сентябрь (после 1 июля до ближайшего уже не успеть), 3 или 6 месяцев от сегодня, либо срока нет */
const target=(due,today)=>{const d=DUE.find(x=>x.id===due),y=+today.slice(0,4);
 return due==='sept'?(today.slice(5)>'07-01'?y+1:y)+'-08-31':d&&d.months?add(today,Math.round(d.months*30.44)):null};

/* ---------- правила: ответы → маршрут ---------- */
function build(ans,today){
 const B=baseFor(ans.goal),known=new Set((ans.have||[]).filter(id=>haveFor(B.aim).some(x=>x.id===id))),off=new Set(ans.off||[]),stay=new Set(ans.on||[]),pace=ans.hours||5;
 const hOf=t=>t.hKnown&&known.has(t.hKnown[0])?t.hKnown[1]:t.h;
 /* окно приёма заявок: нужно, только если места в программе ещё нет; за три дня до конца приёма на него уже не успеть */
 const win=known.has('school')?null:(B.windows||[]).find(w=>add(today,3)<=w.close)||null;
 const missed=win&&win.id!=='main';
 const all=B.stages.map(s=>Object.assign({},s,{tasks:s.tasks.filter(t=>!(t.skip&&known.has(t.skip)))}));
 const tgt=target(ans.due,today),dropped=new Set();
 if(ans.due==='fast')all.forEach(s=>s.tasks.forEach(t=>{if(t.cut&&!stay.has(t.k))dropped.add(t.k)}));
 let P=plan();
 if(tgt&&P.finish>tgt)for(const t of all.flatMap(s=>s.tasks).filter(t=>t.cut&&!off.has(t.k)&&!stay.has(t.k)).sort((a,b)=>a.cut-b.cut)){dropped.add(t.k);P=plan();if(P.finish<=tgt)break}

 function plan(){
  let st=all.map(s=>Object.assign({},s,{tasks:s.tasks.filter(t=>!off.has(t.k)&&!dropped.has(t.k)).map(t=>Object.assign({},t,{hrs:hOf(t)}))}));
  const applyT=st.flatMap(s=>s.tasks).find(t=>t.apply);let moved=false,out;
  if(applyT&&win){
   st.forEach(s=>s.tasks=s.tasks.filter(t=>t!==applyT));
   /* этап для подачи: лучше начатый, когда приём уже открыт, иначе любой, который захватывает окно, иначе последний */
   const late=[add(win.close,-4),today].sort()[1],place=()=>{let any=null;for(let i=st.findIndex(s=>s.k==='file');i<st.length;i++){
     const c=st.map((s,j)=>j===i?Object.assign({},s,{tasks:s.k==='file'?s.tasks.concat(applyT):[applyT].concat(s.tasks)}):s),r=lay(c),q=r.stages.find(s=>s.tasks.some(t=>t.apply));
     const fits=q.from<=late&&q.to>=add(win.open,2);if(fits&&q.from>=add(win.open,-3))return {r,q};
     if(fits&&!any||i===st.length-1&&!any)any={r,q}}return any};
   out=place();
   /* до досье дойдём, когда приём уже заканчивается, — ставим его сразу после старта, а если и так поздно, то первым */
   for(const pos of [1,0])if(out.q.from>late){const i=st.findIndex(s=>s.k==='file');if(i<=pos)continue;st.splice(pos,0,st.splice(i,1)[0]);moved=true;out=place()}
   out=out.r}
  else out=lay(st);
  out.moved=moved;return out}
 function lay(src){
  const st=src.filter(s=>s.tasks.length);let cur=0,from=0;const res=[];
  st.forEach((s,i)=>{const h=s.tasks.reduce((a,t)=>a+t.hrs,0),last=i===st.length-1;
   cur=Math.max(cur+h/pace*7,from+Math.max(3,s.minDays||0));let end=Math.round(cur);
   const w=win&&s.tasks.some(t=>t.apply)?win:null;
   if(w){const min=diff(today,add(w.open,2))+1;if(end<min&&last)cur=end=min}
   /* без места в программе контракт не подписать: ждём ответов программ */
   if(last&&win){const m=diff(today,add(win.answer,14))+1;if(end<m)cur=end=m}
   const a=add(today,from),b=add(today,end-1);let acc=0;
   const tasks=s.tasks.map(t=>{acc+=t.hrs;let due=add(a,Math.max(0,Math.ceil(acc/h*(end-from))-1));if(due>b)due=b;
    if(t.apply&&w){const lo=add(w.open,2),hi=add(w.close,-5);if(due<lo)due=lo;if(due>hi)due=[w.close,hi>add(a,1)?hi:add(a,1)].sort()[0];if(due>b)due=b}
    if(t.lock)due=b;
    return Object.assign({},t,{due})});
   tasks.sort((x,y)=>x.due<y.due?-1:x.due>y.due?1:0);
   res.push(Object.assign({},s,{from:a,to:b,h,tasks}));from=end});
  const hours=res.reduce((a,s)=>a+s.h,0);
  return {stages:res,finish:res[res.length-1].to,hours}}
 return {base:B,ans,today,plan:P,win,missed,known,off,dropped,target:tgt,all,pace,notes:notes()};

 /* ---------- почему маршрут такой ---------- */
 function notes(){const N=[],n=Math.ceil(P.hours/pace),f=fy(P.finish),byAns=win&&P.finish===add(win.answer,14);
  const wait=win&&byAns;
  N.push(wait?L(`Финиш ${f}. Работы на ${wks(n)} по ${pace} ч, но без места в программе контракт не подписать, а программы отвечают с ${fd(win.answer)}. Получишь место раньше, закончишь раньше.`,
    `You finish on ${f}. There are ${wks(n)} of work at ${pace} h a week, but you need a place in a programme to sign, and programmes reply from ${fd(win.answer)}. A place sooner means an earlier finish.`,
    `Fin le ${f}. Il y a ${wks(n)} de travail à ${pace} h, mais il faut une place en formation pour signer, et les réponses arrivent à partir du ${fd(win.answer)}. Une place plus tôt, et tu finis plus tôt.`)
   :L(`Финиш ${f}: всего около ${Math.round(P.hours)} ч, у тебя ${pace} ч в неделю. На последний этап отведено не меньше шести недель: компании отвечают не сразу.`,
    `You finish on ${f}: about ${Math.round(P.hours)} h in total, and you have ${pace} h a week. The last stage gets at least six weeks, because companies take time to reply.`,
    `Fin le ${f} : environ ${Math.round(P.hours)} h au total, et tu as ${pace} h par semaine. La dernière étape dure au moins six semaines, car les entreprises ne répondent pas tout de suite.`));
  const cs=HAVE.filter(x=>x.c&&known.has(x.id)).map(x=>tx(x.c));
  if(cs.length)N.push(known.has('ads')&&cs.length===1&&dropped.has('camp')?L('Рекламы в плане нет: ты её уже знаешь.','Advertising is not in the plan: you already know it.','La publicité n’est pas dans le plan : tu la connais déjà.')
   :L(`${cs.length>1?'Курсов':'Курса'} ${join(cs)} в плане нет: это ты уже знаешь. Практические работы остались, их показывают работодателю.`,`The ${join(cs)} course${cs.length>1?'s are':' is'} not in the plan: you already know this. The practical work stays, because employers want to see it.`,`${cs.length>1?'Les cours':'Le cours'} ${join(cs)} ${cs.length>1?'ne sont':'n’est'} pas dans le plan : tu connais déjà. Les travaux pratiques restent, car on les montre aux employeurs.`));
  const less=[];if(known.has('cv'))less.push(L('CV осталось только обновить','your CV only needs an update','le CV est seulement à actualiser'));if(known.has('social'))less.push(L('задачи про посты нет','the posting task is gone','la tâche sur les publications est retirée'));if(known.has('talk'))less.push(L('пробных собеседований нет','mock interviews are gone','les entretiens d’entraînement sont retirés'));if(known.has('school'))less.push(L('подачи в школы нет, место уже есть','no school applications, you already have a place','pas de candidatures aux écoles, tu as déjà une place'));
  if(less.length){const s=join(less);N.push(s[0].toUpperCase()+s.slice(1)+'.')}
  if(!known.size)N.push(L('Начинаем с основ: каждая тема идёт от короткого курса к работе, которую можно показать.','We start from the basics: each topic goes from a short course to work you can show.','On part des bases : chaque sujet va d’un cours court à un travail à montrer.'));
  const ap=P.stages.flatMap(s=>s.tasks).find(t=>t.apply);
  if(ap&&win)N.push((missed?L(`На основной приём в M1 на Mon Master уже не успеть. Остаётся дополнительный, с ${fd(win.open)} по ${fd(win.close)}, и школы со своим набором.`,`It is too late for the main Mon Master round for M1. The extra round runs from ${fd(win.open)} to ${fd(win.close)}, and some schools recruit on their own dates.`,`Il est trop tard pour la phase principale de Mon Master. Il reste la phase complémentaire, du ${fd(win.open)} au ${fd(win.close)}, et les écoles qui recrutent à leurs propres dates.`)
   :L(`Заявки в M1 через Mon Master принимают с ${fd(win.open)} по ${fd(win.close)}, твои стоят в плане на ${fd(ap.due)}.`,`Mon Master takes M1 applications from ${fd(win.open)} to ${fd(win.close)}, yours are planned for ${fd(ap.due)}.`,`Mon Master accepte les candidatures en M1 du ${fd(win.open)} au ${fd(win.close)}, les tiennes sont prévues pour le ${fd(ap.due)}.`))
   +(P.moved?L(' Досье стоит в начале, чтобы успеть.',' Your application file comes first so you make it.',' Le dossier est placé au début pour être dans les temps.'):'')
   +L(' У других школ даты свои, проверь их в задаче про программы.',' Other schools have their own dates: check them in the programmes task.',' Les autres écoles ont leurs dates : vérifie-les dans la tâche sur les formations.'));
  const cut=all.flatMap(s=>s.tasks).filter(t=>dropped.has(t.k)&&!off.has(t.k)).map(t=>'«'+tx(t.title)+'»');
  if(tgt){const gap=Math.floor(diff(P.finish,tgt)/7);
   if(P.finish>tgt){const need=HOURS.find(h=>h>pace&&build(Object.assign({},ans,{hours:h}),today).plan.finish<=tgt);
    N.push(L(`К ${fd(tgt)} при ${pace} ч в неделю не успеть.`,`At ${pace} h a week you will not make it by ${fd(tgt)}.`,`À ${pace} h par semaine, ce ne sera pas prêt pour le ${fd(tgt)}.`)+(need?L(` Получится, если найдёшь ${need} ч.`,` It works if you can find ${need} h.`,` C’est possible avec ${need} h.`):''))}
   else if(gap>=2)N.push(L(`До срока остаётся запас: ${wks(gap)}. Пригодится на сессию, болезнь и отдых.`,`That leaves ${wks(gap)} to spare before your deadline, for exams, illness and rest.`,`Il reste ${wks(gap)} de marge avant l’échéance, pour les examens, les imprévus et le repos.`))}
  if(cut.length)N.push((ans.due==='fast'||P.finish>tgt?L('В плане только главное. Не вошли: ','The plan keeps only the essentials. Left out: ','Le plan garde l’essentiel. Écarté : '):L('Чтобы уложиться в срок, не вошли необязательные задачи: ','To meet the deadline, these optional tasks were left out: ','Pour tenir l’échéance, ces tâches facultatives ont été écartées : '))+join(cut)+L('. Вернуть можно в «Поправить».','. You can bring them back under Adjust.','. Tu peux les remettre avec « Ajuster ».'));
  return N}
}

/* ---------- черновик → файл маршрута (тот же формат, что docs/route-for-ai.md), сразу с EN и FR ---------- */
function toRoute(b){const B=b.base,P=b.plan,D={en:{},fr:{}},src=window.PF_ROUTE.builtinFile(),TR=window.PF_COURSE_I18N_BUILTIN||{};
 const T=a=>{for(const l of ['en','fr'])if(a[LG[l]]!==a[0])D[l][a[0]]=a[LG[l]];return a[0]};
 const old=s=>{if(typeof s==='string')for(const l of ['en','fr'])if(TR[l]&&TR[l][s])D[l][s]=TR[l][s];return s};
 const use=new Set(P.stages.flatMap(s=>s.tasks.flatMap(t=>t.mat||[]))),stOf=id=>P.stages.findIndex(s=>s.tasks.some(t=>(t.mat||[]).includes(id)))+1;
 const materials=B.reuse.filter(id=>use.has(id)).map(id=>{const m=src.materials.find(x=>x.id===id);return {id,title:old(m.title),url:m.url,lang:m.lang,body:old(m.body),stage:stOf(id)}})
  .concat(B.materials.filter(m=>use.has(m.id)).map(m=>({id:m.id,title:T(m.title),url:m.url,lang:m.lang,body:m.body&&T(m.body),stage:stOf(m.id)})));
 const sh={day:'numeric',month:'short',year:'numeric'},per=l=>[b.today,P.finish].map(d=>fd(d,l,sh).replace(' г.','')).join(' — ');
 const tasks=[];P.stages.forEach((s,i)=>s.tasks.forEach((t,j)=>tasks.push({id:(i+1)+'.'+(j+1),stage:i+1,order:j+1,key:!!t.key,type:t.type,title:T(t.title),
  why:T(t.why||['Пройти внешний курс и получить сертификат.','Take an external course and get a certificate.','Suivre un cours externe et obtenir un certificat.']),
  result:T(t.result||['Сертификат об окончании курса.','Course completion certificate.','Certificat de fin de cours.']),
  steps:(t.steps||[]).map(([a,h])=>({title:T(a),how:T(h)})),
  criteria:(t.criteria||[['Сертификат с именем и датой лежит в рюкзаке','A certificate with your name and date is in the backpack','Un certificat avec ton nom et la date est dans le sac à dos']]).map(T),
  proof:t.key||t.course?'req':'opt',materials:t.mat||[],due:t.due,hours:t.hrs,mode:t.real?'реальная':'учебная',course:t.course?true:undefined,gives:t.gives&&T(t.gives)})));
 const rnd=Math.random().toString(36).slice(2,6),h=b.pace;
 const hard=[];if(b.win&&P.stages.some(s=>s.tasks.some(t=>t.apply))){hard.push({date:b.win.open,title:T(['Mon Master: открыт приём заявок','Mon Master: applications open','Mon Master : ouverture des candidatures'])},{date:b.win.close,title:T(['Mon Master: последний день заявок','Mon Master: last day to apply','Mon Master : dernier jour de candidature'])})}
 return JSON.parse(JSON.stringify({format:'pathfinder-route',formatVersion:1,id:B.id+'-'+B.aim+'-'+b.today.replace(/-/g,'')+'-'+rnd,version:1,lang:'ru',
  title:T(B.title),goal:T(B.goal),goalLong:T(B.goalLong),domain:T(B.domain),finish:{label:T(B.finish),date:P.finish},
  period:{label:T(['ru','en','fr'].map(per)),load:T([`${h} ч в неделю`,`${h} h per week`,`${h} h par semaine`])},
  learner:{name:'',title:T(['Путешественник','Traveller','Voyageur']),about:T(B.about),gen:'начинающего маркетолога',cvAbout:T(B.about),eduHint:T(['Программа, школа, годы учёбы','Programme, school, years','Formation, école, années'])},
  sections:{docs:true,portfolio:true,cv:true},cv:{target:T(B.cv)},
  stages:P.stages.map(s=>({title:T(s.title),short:T(s.short||s.title),what:T(s.what),from:s.from,to:s.to,goal:T(s.goal),topics:s.topics.map(T),result:T(s.result),art:s.art})),
  hardDates:hard,materials,tasks,recurring:[],
  glossary:src.glossary.map(g=>({en:g.en,fr:g.fr,ru:g.ru,text:old(g.text),section:old(g.section)})),
  i18n:D,
  /* из чего собрано: по этим ответам можно пересобрать маршрут */
  guide:{base:B.id,aim:B.aim,baseVersion:B.version,answers:b.ans,built:b.today}}))}

/* ---------- экран ---------- */
const SK='pf-guide';let G=null;
const fresh=()=>({step:1,goal:'',have:[],hours:0,due:'',off:[],on:[],edit:0});
function load(){if(G)return G;try{G=JSON.parse(sessionStorage.getItem(SK))}catch(e){}if(!G||!G.step)G=fresh();return G}
const keep=()=>{try{sessionStorage.setItem(SK,JSON.stringify(G))}catch(e){}};
const reset=()=>{G=fresh();try{sessionStorage.removeItem(SK)}catch(e){}};
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const opt=(attr,on,t,s,tag,multi,more)=>`<button class="gd-o ${on?'on':''}" ${attr} ${multi?`role="checkbox" aria-checked="${!!on}"`:`aria-pressed="${!!on}"`}><span class="gd-ot"><b>${esc(t)}</b>${s?`<small>${esc(s)}</small>`:''}${more?`<small class="gd-by">${esc(more)}</small>`:''}</span>${tag?`<span class="gd-tag">${esc(tag)}</span>`:''}${multi?'<i class="gd-ck" aria-hidden="true"></i>':''}</button>`;
const talk=(img,h,p,lead)=>`<div class="gd-owl">${img}<div class="gd-bub"><h1 id="gdh" tabindex="-1">${esc(h)}</h1>${lead?`<p class="gd-lead">${esc(lead)}</p>`:''}${p?`<p>${esc(p)}</p>`:''}</div></div>`;
const chips=(name,list,on)=>`<div class="gd-chips">${list.map(x=>`<button class="gchip ${on(x)?'on':''}" data-${name}="${x.id}" aria-pressed="${!!on(x)}">${esc(x.t)}</button>`).join('')}</div>`;
const hName=h=>L(`${h} ч`,`${h} h`,`${h} h`);

function html(ctx){const g=load();
 if(ctx.waiting)return `<div class="gd" data-noi18n>${talk(ctx.owlThink,L('Загружаем твой маршрут…','Loading your route…','Chargement de ton parcours…'))}</div>`;
 const back=g.step>1?`<button class="lnk small" data-gd-back>${L('Назад','Back','Retour')}</button>`:'';
 const prog=g.step<=4?`<div class="gd-prog"><span>${L(`Вопрос ${g.step} из 4`,`Question ${g.step} of 4`,`Question ${g.step} sur 4`)}</span><i style="--w:${g.step*25}%"></i></div>`:'';
 /* портфолио готово, когда начинается последний этап (поиск и контракт); срок ещё не выбран, поэтому дата примерная */
 const ready4=h=>{const d=fd(build(Object.assign({},g,{hours:h,due:'free'}),ctx.today).plan.stages.slice(-1)[0].from);return L(`портфолио ≈ к ${d}`,`portfolio ≈ by ${d}`,`portfolio ≈ vers le ${d}`)};
 let b='';
 if(g.step===1&&g.goal&&!ready(g.goal)){
  b=talk(ctx.owlThink,L('Для другой темы проверенного маршрута пока нет','There is no tested route for other topics yet','Il n’y a pas encore de parcours éprouvé pour un autre sujet'),
    L('Пока в PathFinder есть один проверенный маршрут: к профессии Junior Marketing Specialist.','For now, PathFinder has one tested route: to becoming a Junior Marketing Specialist.','Pour l’instant, PathFinder propose un seul parcours éprouvé : celui du métier de Junior Marketing Specialist.'))
   +`<label class="small" for="gdw">${L('Какая тема тебе интересна?','Which topic interests you?','Quel sujet t’intéresse ?')}</label><input class="fld" id="gdw" maxlength="80" value="${esc(ctx.interest||'')}"><button class="btn sec" id="gdws">${L('Передать автору, без имени','Tell the author, no name attached','Transmettre à l’auteur, sans ton nom')}</button>
   <button class="btn pri" data-gd-ungoal>${L('Вернуться к маркетингу','Back to marketing','Revenir au marketing')}</button>
   <button class="btn sec" data-gd-claude>${L('Собрать свой маршрут в чате Claude','Build my own route in a Claude chat','Créer mon parcours dans un chat Claude')}</button>`}
 else if(g.step===1)b=prog+talk(ctx.owl,ctx.forced?L('Привет! Это PathFinder','Hi! This is PathFinder','Bonjour ! Voici PathFinder'):L('Соберём новый маршрут','Let’s build a new route','Créons un nouveau parcours'),L('Ответь на четыре коротких вопроса и получишь план по неделям и список работ, которые покажешь работодателю. Бесплатно и без регистрации. Что ищешь для начала?','Answer four short questions and get a week-by-week plan and a list of work to show employers. Free, no sign-up. What are you looking for first?','Réponds à quatre questions courtes : tu auras un plan semaine par semaine et la liste des travaux à montrer aux employeurs. Gratuit, sans inscription. Que cherches-tu pour commencer ?'),ctx.forced&&L('Твой персональный навигатор от учёбы до первой работы в маркетинге','Your personal navigator from your studies to your first marketing job','Ton guide personnel, des études au premier emploi en marketing'))
  +`<div class="gd-list">${GOALS.map(o=>opt(`data-gd-goal="${o.id}"`,g.goal===o.id,tx(o.t),o.s&&tx(o.s))).join('')}</div>
  ${ctx.forced&&ctx.login?`<p class="gd-login">${L('Уже есть аккаунт?','Already have an account?','Déjà un compte ?')} <button class="lnk" data-gd-login>${L('Войти','Sign in','Se connecter')}</button></p>`:''}${ctx.old?`<button class="lnk small" data-gd-skip>${L('Оставить прежний маршрут','Keep the previous route','Garder l’ancien parcours')}</button>`:''}
  <div class="gd-lang">${['ru','en','fr'].map(l=>`<button class="gchip ${lang()===l?'on':''}" data-gd-lang="${l}" aria-pressed="${lang()===l}">${l.toUpperCase()}</button>`).join('')}</div>${ctx.forced&&window.PF_ABOUT?`<p class="gd-about"><a class="lnk small" href="#about">${PF_ABOUT.link()}</a></p>`:''}`;
 else if(g.step===2)b=prog+talk(ctx.owl,L('Что ты уже знаешь и умеешь?','What do you already know and do?','Que sais-tu déjà faire ?'),L('Отметь один или несколько пунктов. Эти курсы и задачи не войдут в план или станут короче. Если сомневаешься, не отмечай.','Tick one or more. Those courses and tasks will be left out of the plan or made shorter. If in doubt, leave it unticked.','Coche un ou plusieurs points. Ces cours et ces tâches seront retirés du plan ou raccourcis. En cas de doute, ne coche pas.'))
  +`<div class="gd-list two">${haveFor(g.goal).map(o=>opt(`data-gd-have="${o.id}"`,g.have.includes(o.id),tx(o.t),tx(o.s),'',1)).join('')}</div><div class="gd-act one"><button class="btn pri" data-gd-next>${g.have.length?L(`Продолжить, отмечено: ${g.have.length}`,`Continue, ${g.have.length} ticked`,`Continuer, ${g.have.length} coché${g.have.length>1?'s':''}`):L('Пока ничего, начну с нуля','Nothing yet, I start from zero','Rien encore, je pars de zéro')}</button></div>`;
 else if(g.step===3)b=prog+talk(ctx.owl,L('Сколько часов в неделю есть на маршрут?','How many hours a week do you have?','Combien d’heures par semaine as-tu ?'),L('Лучше меньше, но каждую неделю. Под каждым вариантом видно, к какому дню примерно будет готово портфолио.','Less but every week is better. Each option shows roughly when your portfolio will be ready.','Mieux vaut peu mais chaque semaine. Chaque option indique vers quelle date ton portfolio sera prêt.'))
  +`<div class="gd-list two">${HOURS.map((h,i)=>opt(`data-gd-hours="${h}"`,g.hours===h,hName(h),[L('пара вечеров','a couple of evenings','deux soirées'),L('час по будням','an hour on weekdays','une heure en semaine'),L('один полный день','one full day','une journée entière'),L('полтора дня','a day and a half','un jour et demi')][i],0,0,ready4(h))).join('')}</div>`;
 else if(g.step===4)b=prog+talk(ctx.owl,g.goal==='stage'?L('К какому сроку нужна стажировка?','When do you need the internship?','Pour quand te faut-il le stage ?'):g.goal==='job'?L('К какому сроку нужна работа?','When do you need the job?','Pour quand te faut-il l’emploi ?'):L('К какому сроку нужен контракт?','When do you need the contract?','Pour quand te faut-il le contrat ?'))
  +`<div class="gd-list">${dueFor(g.goal).map(o=>opt(`data-gd-due="${o.id}"`,g.due===o.id,tx(o.t),target(o.id,ctx.today)?L('до '+fy(target(o.id,ctx.today)),'by '+fy(target(o.id,ctx.today)),'avant le '+fy(target(o.id,ctx.today))):o.s&&tx(o.s))).join('')}</div>`;
 else b=draft(ctx,g);
 return `<div class="gd" data-noi18n>${b}${back}</div>`}

function draft(ctx,g){const D=build(g,ctx.today),P=D.plan,n=P.stages.length,nt=P.stages.reduce((a,s)=>a+s.tasks.length,0),sh={day:'numeric',month:'short'};
 const edit=g.edit?`<section class="card gd-edit"><h2>${L('Что поправить?','What should change?','Que faut-il ajuster ?')}</h2>
  <h3>${L('Часов в неделю','Hours a week','Heures par semaine')}</h3>${chips('gd-hours',HOURS.map(h=>({id:h,t:hName(h)})),x=>x.id===g.hours)}
  <h3>${L('Срок','Deadline','Échéance')}</h3>${chips('gd-due',dueFor(D.base.aim).map(o=>({id:o.id,t:tx(o.t)})),x=>x.id===g.due)}
  <h3>${L('Уже есть','Already have','Déjà acquis')}</h3>${chips('gd-have',haveFor(D.base.aim).map(o=>({id:o.id,t:tx(o.t)})),x=>g.have.includes(x.id))}
  <h3>${L('Задачи','Tasks','Tâches')}</h3><p class="small muted">${L('Сними галочку, и задача уйдёт из маршрута. Звёздочкой отмечены обязательные.','Untick a task to remove it. Stars mark the required ones.','Décoche une tâche pour la retirer. L’étoile marque les obligatoires.')}</p>
  <div class="gd-tasks">${D.all.flatMap(s=>s.tasks).map(t=>{const gone=D.dropped.has(t.k),on=!D.off.has(t.k)&&!gone;return `<label class="gd-t"><input type="checkbox" data-gd-task="${t.k}" ${on?'checked':''} ${t.lock?'disabled':''}><span>${t.key?'★ ':''}${esc(tx(t.title))}${gone?` <small class="muted">${L('не вошла из-за срока','removed for the deadline','retirée pour l’échéance')}</small>`:''}</span></label>`}).join('')}</div></section>`:'';
 const ts=P.stages.flatMap(s=>s.tasks),show=ts.filter(t=>t.show),cert=ts.filter(t=>t.course).length;
 const proof=show.length?`<section class="card gd-proof"><h2>${L('Что ты сможешь показать работодателю','What you will be able to show employers','Ce que tu pourras montrer aux employeurs')}</h2><ul>${show.map(t=>`<li><span>${esc(tx(t.show))}</span> <small>${L('до','by','avant le')} ${fd(t.due,0,sh)}</small></li>`).join('')}</ul>${cert?`<p class="small muted">${L(`И ${cert} ${plr(cert,'сертификат','сертификата','сертификатов')} о прохождении ${cert===1?'курса':'курсов'}.`,`Plus ${cert} course certificate${cert>1?'s':''}.`,`Et ${cert} certificat${cert>1?'s':''} de cours.`)}</p>`:''}</section>`:'';
 return talk(ctx.owl,L('Вот маршрут под твои ответы','Here is a route that fits your answers','Voici un parcours adapté à tes réponses'),L('Это черновик, его можно менять.','It is a draft, and you can change it.','C’est un brouillon, tu peux le modifier.'))
 +proof+`<section class="card gd-why"><h2>${L('Почему он такой','Why it looks like this','Pourquoi ce parcours')}</h2><ul>${D.notes.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section>${edit}
 <section class="card gd-plan"><h2>${esc(tx(D.base.goal))}</h2><p class="small">${esc(tx(D.base.title))}</p><p class="small muted">${L(`${n} ${plr(n,'этап','этапа','этапов')}, ${nt} ${plr(nt,'задача','задачи','задач')}, финиш ${fy(P.finish)}`,`${n} stages, ${nt} tasks, finish on ${fy(P.finish)}`,`${n} étapes, ${nt} tâches, fin le ${fy(P.finish)}`)}</p>
 <ol>${P.stages.map((s,i)=>`<li><details data-gd-st="${s.k}"><summary><span class="gd-n">${i+1}</span><span class="gd-st"><b>${esc(tx(s.title))}</b><small>${fd(s.from,0,sh)} — ${fd(s.to,0,sh)}</small></span></summary><ul>${s.tasks.map(t=>`<li>${t.key?'★ ':''}${esc(tx(t.title))} <small class="muted">${L('до','by','avant le')} ${fd(t.due,0,sh)}, ${t.hrs<1?Math.round(t.hrs*60)+' '+L('мин','min','min'):num(t.hrs)+' '+L('ч','h','h')}</small></li>`).join('')}</ul></details></li>`).join('')}</ol></section>
 <div class="gd-act"><button class="btn pri" data-gd-start>${L('Начать','Start','Commencer')}</button><button class="btn sec" data-gd-edit aria-expanded="${!!g.edit}">${g.edit?L('Готово','Done','Terminé'):L('Поправить','Adjust','Ajuster')}</button></div>`}

/* ctx: today, forced, old, waiting, login, interest, owl, owlThink; действия onLogin, onSkip, onStart(route), onClaude, onInterest(v), onLang(l), redraw() */
function bind(root,ctx){const g=load(),on=(s,f)=>root.querySelectorAll('['+s+']').forEach(b=>b.onclick=()=>f(b.getAttribute(s),b));
 const step=n=>{g.step=n;keep();ctx.redraw();scrollTo(0,0);const h=document.getElementById('gdh');if(h)h.focus({preventScroll:true})};
 /* перерисовка на месте: страница не прыгает, фокус остаётся на той же кнопке, раскрытые этапы не закрываются */
 const same=(attr,v)=>{keep();const y=scrollY,o=[...document.querySelectorAll('[data-gd-st][open]')].map(d=>d.dataset.gdSt);ctx.redraw();o.forEach(k=>{const d=document.querySelector(`[data-gd-st="${k}"]`);if(d)d.open=true});scrollTo(0,y);const b=attr&&document.querySelector(`[${attr}="${v}"]`);if(b)b.focus({preventScroll:true})};
 on('data-gd-back',()=>{if(g.step===5)g.edit=0;step(g.step-1)});
 on('data-gd-goal',v=>{if(g.goal!==v)g.due='';g.goal=v;if(ready(v)){if(ctx.onStep)ctx.onStep('goal');step(2)}else step(1)});
 on('data-gd-ungoal',()=>{g.goal='';step(1)});
 on('data-gd-next',()=>step(3));
 on('data-gd-have',v=>{g.have=g.have.includes(v)?g.have.filter(x=>x!==v):g.have.concat(v);same('data-gd-have',v)});
 on('data-gd-hours',v=>{g.hours=+v;if(g.step===3)step(4);else same('data-gd-hours',v)});
 on('data-gd-due',v=>{g.due=v;if(g.step===4){if(ctx.onStep)ctx.onStep('draft');step(5)}else same('data-gd-due',v)});
 root.querySelectorAll('[data-gd-task]').forEach(c=>c.onchange=()=>{const k=c.dataset.gdTask;g.off=g.off.filter(x=>x!==k);g.on=g.on.filter(x=>x!==k);(c.checked?g.on:g.off).push(k);same('data-gd-task',k)});
 on('data-gd-edit',()=>{g.edit=g.edit?0:1;keep();ctx.redraw();const e=document.querySelector(g.edit?'.gd-edit':'.gd-why');if(e)e.scrollIntoView({block:'start'})});
 on('data-gd-start',(_,b)=>{b.disabled=true;const v=window.PF_ROUTE.validate(toRoute(build(g,ctx.today)));if(ctx.onStart(v.route)===false)b.disabled=false;else reset()});
 on('data-gd-login',()=>ctx.onLogin());on('data-gd-skip',()=>{reset();ctx.onSkip()});on('data-gd-claude',()=>ctx.onClaude());on('data-gd-lang',l=>ctx.onLang(l));
 const w=root.querySelector('#gdw'),ws=root.querySelector('#gdws');if(w)ws.onclick=()=>{const v=w.value.trim();if(!v){w.focus();return}ws.disabled=true;ctx.onInterest(v).then(()=>{ws.textContent=L('Передано, спасибо','Sent, thank you','Transmis, merci')},()=>{ws.disabled=false;ws.textContent=L('Не отправилось, попробуй ещё раз','Not sent, try again','Échec de l’envoi, réessaie')})}}

window.PF_GUIDE={build,toRoute,html,bind,reset};
})();

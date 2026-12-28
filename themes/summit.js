/* PathFinder · пакет темы «Вершина»: горный пейзаж в шапке, хвойный зелёный днём и лайм на ночной бирюзе.
   Тема отвечает только за внешний вид; логика в index.html, содержание в пакете курса. Формат: Комплект v3, «Формат пакета темы».
   Две версии в одной теме: светлая (фото гор на рассвете) и тёмная (ночные горы, неоновый лайм) — переключаются Авто/Светлая/Тёмная.
   Картинки лежат в themes/summit/; пары [светлая, тёмная] у scene, now, logo и совы. Слот art.now — иллюстрация в карточке «Сейчас».
   Картинки 20.12 (черновик «Modern Explorer»): панорамы scene 2048×768; logo и сова вырезаны кругом с прозрачностью, now — полоса без размытых полей. Запросы — design/summit/prompts.md. */
(window.PF_THEMES=window.PF_THEMES||{}).summit={
 id:'summit', version:2, layout:'dash',
 name:{ru:'Вершина',en:'Summit',fr:'Sommet'},
 note:{ru:'Горы на рассвете, хвоя; ночью — лайм на бирюзе',en:'Mountains at dawn, pine; lime on teal at night',fr:'Montagnes à l’aube, sapin ; citron vert la nuit'},
 /* подписи вариантов в Профиле → «Оформление» */
 modes:{light:{ru:'Горы на рассвете, хвоя',en:'Mountains at dawn, pine',fr:'Montagnes à l’aube, sapin'},dark:{ru:'Ночные горы, лайм на бирюзе',en:'Night mountains, lime on teal',fr:'Montagnes de nuit, citron vert sur sarcelle'}},
 swatch:['#F6F1E7','#2F6A1F','#08191F','#9BE22D'],
 fonts:{url:'https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800&family=Libre+Baskerville:wght@700&display=swap',
  head:'Figtree,system-ui,sans-serif', body:'Figtree,system-ui,sans-serif', hand:'Figtree,system-ui,sans-serif'},
 /* цвета: [светлый, тёмный] */
 colors:{
  bg:['#F6F1E7','#08191F'], paper:['#F6F1E7','#08191F'], card:['#FFFCF6','#0D252C'],
  ink:['#1E2A1B','#ECF5F1'], ink2:['#5C6656','#9DB5AF'],
  acc:['#2F6A1F','#9BE22D'], 'acc-ink':['#FFFFFF','#0A1A06'], 'acc-soft':['#E3EBD6','#183528'], 'pine-light':['#4C8A2E','#C4F26B'],
  ms:['#C7790F','#F5A524'], 'ms-ink':['#A8640A','#F5A524'], 'ms-soft':['#F6E7CC','#3A2C12'],
  brass:['#B08A3E','#E3C36A'], success:['#2F6A1F','#9BE22D'], lav:['#ECE9E0','#132F35'],
  line:['rgba(47,62,40,.22)','rgba(150,225,205,.24)'], soft:['#E6DFD0','rgba(150,225,205,.15)'],
  add:['#2F6A1F','#9BE22D'], 'add-ink':['#FFFFFF','#0A1A06']
 },
 shape:{card:'22px', sheet:'24px', control:'14px', shadow:'0 1px 2px light-dark(rgba(60,52,30,.06),rgba(0,0,0,.4)), 0 10px 26px light-dark(rgba(60,52,30,.09),rgba(0,0,0,.35))'},
 texture:{image:'none', opacity:[0,0]},
 art:{
  logo:['themes/summit/logo-l.webp','themes/summit/logo-d.webp'],
  scene:['themes/summit/scene-l.webp','themes/summit/scene-d.webp'],
  now:['themes/summit/now-l.webp','themes/summit/now-d.webp'],
  owl:{face:['themes/summit/owl-l.webp','themes/summit/owl-d.webp'],hint:'owl-wave',think:'owl-think',chat:'owl-lantern'},
  bag:'backpack',
  seal:{ru:'seal-ru',en:'seal-en',fr:'seal-fr'}
 },
 /* своё оформление поверх общего: только вид, без логики */
 css:`
 h1,h2,h3,.gpct{font-weight:800;letter-spacing:-.015em}
 .wm,.brand b.wm{font-family:"Libre Baskerville",Georgia,serif;font-weight:700;letter-spacing:-.02em}.wm span,.brandt .wm span{color:var(--acc)!important}
 .gc .gowl[src*="owl"]{display:none}
 .slog{letter-spacing:.02em}
 .card,.fcard,.gc,.wkc,.near{border:1px solid var(--soft);background:color-mix(in srgb,var(--card) 90%,transparent);backdrop-filter:blur(6px)}
 :root[data-pf-dark="1"] :is(.card,.fcard,.gc,.wkc,.near){border-color:rgba(150,225,205,.2);box-shadow:inset 0 1px 0 rgba(255,255,255,.04),0 10px 26px rgba(0,0,0,.35)}
 .fcard{border-left-width:1px!important;border-color:var(--soft)!important}
 :root[data-pf-dark="1"] .fcard{border-color:rgba(155,226,45,.28)!important}
 .gc.hero .gpct{width:78px;height:78px;border-radius:50%;display:grid;place-items:center;font-size:21px;background:radial-gradient(closest-side,var(--card) 82%,transparent 83% 100%),conic-gradient(var(--acc) calc(var(--p,0)*1%),var(--soft) 0)}
 :root[data-pf-dark="1"] .gc.hero .gpct{filter:drop-shadow(0 0 8px rgba(155,226,45,.35))}
 @media (max-width:420px){.gc.hero .gtop{flex-wrap:nowrap!important}.gc.hero .gright{flex-direction:column!important;width:auto!important;margin-top:0!important}.gc.hero .gpct{width:66px;height:66px;font-size:17px}}
 .fcard .ey .eyb{display:inline-flex;align-items:center;gap:6px;background:linear-gradient(180deg,var(--pine-light),var(--acc));color:var(--acc-ink);border-radius:999px;padding:5px 14px;font-weight:700;letter-spacing:.02em}
 .fcard .ey .eyb:before{content:"⚡";font-size:13px}
 :root[data-pf-dark="1"] .fcard .ey .eyb{background:color-mix(in srgb,var(--acc) 18%,var(--card));color:var(--acc);border:1px solid color-mix(in srgb,var(--acc) 45%,transparent)}
 .fcard.hasnow .fst{display:none}
 .fcard.hasnow .ey .mono{text-shadow:0 0 6px var(--card),0 0 2px var(--card)}
 .fcard.hasnow h2,.fcard.hasnow .fbar{max-width:66%}
 .btn{border-radius:14px}
 .btn.pri,.pillb,.addb{background:linear-gradient(180deg,var(--pine-light),var(--acc))!important;color:var(--acc-ink)!important;border:0!important;box-shadow:0 4px 12px light-dark(rgba(47,106,31,.28),rgba(155,226,45,.35))}
 .fbar i,.prog i{background:linear-gradient(90deg,var(--acc),var(--pine-light))}
 :root[data-pf-dark="1"] .fbar i{box-shadow:0 0 10px rgba(155,226,45,.55)}
 .nav a.on,.v2 nav a.on{background:linear-gradient(180deg,var(--pine-light),var(--acc));color:var(--acc-ink)}
 :root[data-pf-dark="1"] .nav a.on{background:color-mix(in srgb,var(--acc) 22%,var(--card));color:var(--acc);border:1px solid var(--acc);box-shadow:0 0 14px rgba(155,226,45,.35)}
 .mline b,.v2 .mline b{border-color:color-mix(in srgb,var(--ink2) 45%,transparent)}
 :root[data-pf-dark="1"] .mline b.g{box-shadow:0 0 10px rgba(155,226,45,.5)}
 .mline b.now,.v2 .mline b.now{box-shadow:0 0 0 4px var(--acc-soft)}
 :root[data-pf-dark="1"] .mline b.now{box-shadow:0 0 0 4px rgba(155,226,45,.18),0 0 16px rgba(155,226,45,.6)}
 .scene{filter:saturate(1.05)}
 /* панорамы 2048×768: на телефоне горы поднимаем над карточками (меньше неба, крупнее горы) */
 @media (max-width:959px){.scene{background-size:auto 150%;background-position:center 80%}.d-rhero{height:250px}.d-scene{background-size:auto 112%;background-position:center 100%}}
 .pav{background:var(--acc-soft)}
 
 /* ---- раскладка dash ---- */
 .si{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;flex:none}
 .d-ar{width:16px;height:16px;vertical-align:-3px;margin-left:4px}
 .d-grid{position:relative;z-index:1}.d-c2>*{margin-top:0}
 @media (min-width:1100px){.d-grid{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(320px,1fr);gap:24px;align-items:start}.d-c2{position:sticky;top:76px}}
 .d-home .card{margin:0 0 12px;padding:16px}
 .d-h{display:flex;align-items:center;gap:8px;margin-bottom:10px}.d-h h3{flex:1;margin:0;font-size:17px}.d-hic{color:var(--acc);width:22px;height:22px}
 .d-ey{font-size:14px;font-weight:600;color:var(--ink2)}
 .d-goal{display:flex;align-items:center;gap:12px}.d-gi{color:var(--acc);flex:none;align-self:flex-start;margin-top:4px}.d-gi .si{width:40px;height:40px;stroke-width:1.7}
 .d-gt{flex:1;min-width:0}.d-goal h2{font-size:23px;line-height:1.12;margin:2px 0 4px}.d-sub{font-size:14px;color:color-mix(in srgb,var(--ink) 78%,transparent)}.d-sub .late{color:var(--ms-ink)}
 .d-ring{flex:none;width:80px;height:80px;border-radius:50%;display:grid;place-content:center;text-align:center;background:radial-gradient(closest-side,var(--card) 80%,transparent 81% 100%),conic-gradient(var(--acc) calc(var(--p,0)*1%),var(--soft) 0)}
 /* телефон: пейзаж внутри карточки цели вместо отдельной полосы — сразу видна текущая задача */
 .d-gsc{display:none}
 @media (max-width:959px){
  .scene{display:none}
  body[data-pg="home"] .hello{display:none}
  .d-goal.hassc{position:relative;overflow:hidden;min-height:150px;align-items:flex-end;padding:16px!important}
  .d-goal.hassc>*:not(.d-gsc){position:relative;z-index:1}
  .d-gsc{display:block;position:absolute;inset:0;z-index:0;background:var(--scene-l) 70% 78%/cover no-repeat}
  :root[data-pf-dark="1"] .d-gsc{background-image:var(--scene-d)}
  .d-gsc::after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,color-mix(in srgb,var(--card) 92%,transparent) 0,color-mix(in srgb,var(--card) 70%,transparent) 48%,color-mix(in srgb,var(--card) 10%,transparent) 100%)}
  .d-goal.hassc .d-gi{display:none}
  .d-goal.hassc .d-sub{text-shadow:0 0 6px var(--card)}
  .d-goal.hassc .d-ring{box-shadow:0 2px 12px rgba(0,0,0,.12)}
 }
 .d-ring b{font:800 22px/1 var(--font-head)}.d-ring small{font-size:11px;color:var(--ink2);margin-top:2px}
 .d-dots{position:relative;display:block;width:100%;cursor:pointer;overflow-x:auto;scrollbar-width:none;padding:4px 2px;margin:-4px 0 0}.d-dots::-webkit-scrollbar{display:none}
 .d-track{display:flex;align-items:center;min-width:100%;width:max-content}.d-track i{flex:1;height:3px;min-width:14px;background:var(--soft)}.d-track i.g{background:var(--acc)}
 .d-track b{flex:none;width:27px;height:27px;border-radius:50%;display:grid;place-items:center;font:700 14px var(--font-body);color:color-mix(in srgb,var(--ink) 78%,transparent);border:2px solid color-mix(in srgb,var(--ink2) 60%,transparent);background:var(--card)}
 .d-track b.done{background:var(--acc);border-color:var(--acc);color:var(--acc-ink)}.d-track b.done .si{width:16px;height:16px;stroke-width:3}
 .d-track b.now{width:36px;height:36px;font-size:17px;color:var(--acc);border:3px solid var(--acc);box-shadow:0 0 0 4px var(--acc-soft)}
 .d-track b.fl{border:0;background:none;color:var(--acc);width:24px;box-shadow:none}.d-track b.fl .si{width:24px;height:24px}
 .d-track b{width:34px;height:34px;font-size:15px}.d-track b.now{width:42px;height:42px;font-size:18px}.d-track b.fl{width:28px}.d-track b.fl .si{width:26px;height:26px}
 @media (max-width:520px){.d-dots{-webkit-mask-image:linear-gradient(to right,#000 calc(100% - 22px),transparent);mask-image:linear-gradient(to right,#000 calc(100% - 22px),transparent)}}
 .d-route .d-h .lnk{font-size:14px;white-space:nowrap}
 .d-cap{display:block;width:100%;background:none;border:0;padding:4px 0 0;cursor:pointer;color:inherit;text-align:center;margin-top:4px;font:700 15px var(--font-body)}
 .d-task{position:relative;overflow:hidden;padding:16px 16px 18px!important}.d-task>*:not(.fnow){position:relative;z-index:1}
 .d-task .fnow{width:62%;opacity:.95}
 .d-task::after{content:"";position:absolute;inset:0;z-index:0;pointer-events:none;background:linear-gradient(95deg,var(--card) 0,var(--card) 58%,color-mix(in srgb,var(--card) 75%,transparent) 75%,color-mix(in srgb,var(--card) 25%,transparent) 100%)}
 :root:not([data-pf-dark="1"]) .d-task .fnow{opacity:.8}
 .d-meta span{text-shadow:0 0 6px var(--card),0 0 3px var(--card)}
 .d-badge{display:inline-flex;align-items:center;gap:6px;background:linear-gradient(180deg,var(--pine-light),var(--acc));color:var(--acc-ink);border-radius:999px;padding:6px 16px 6px 12px;font-weight:700;font-size:15px}.d-badge .si{width:18px;height:18px}
 .d-tey{font-size:13px;color:var(--ink2);margin:10px 0 0;font-weight:600}
 .d-task h2{font-size:22px;line-height:1.15;margin:2px 0 6px;max-width:72%}
 .d-desc{font-size:15px;line-height:1.4;margin:0 0 10px;max-width:72%;color:var(--ink)}
 .d-task .d-desc{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
 .d-meta{display:flex;align-items:center;flex-wrap:wrap;gap:6px;font-size:15px;margin-bottom:14px}.d-meta i{width:1px;height:16px;background:var(--line);margin:0 4px}.d-meta .late{color:var(--ms-ink);font-weight:700}.d-meta svg.i{width:15px;height:15px}
 .d-go{width:auto!important;display:inline-flex!important;align-items:center;gap:10px;min-height:50px;padding:0 24px!important;border-radius:999px!important;font-size:17px;font-weight:700}
 .d-all1{display:block;margin-top:10px;min-height:40px}
 /* Главная на компьютере: пейзаж во всю ширину, цель и маршрут на всю сетку, между ними задача и сроки одной высоты.
    d-tall: справа несколько карточек, тогда маршрут встаёт под задачу; d-solo: справа ничего нет */
 .d-lb{display:none}
 /* Маршрут на компьютере: пейзаж во всю ширину, слева текущий этап, справа весь маршрут */
 @media (min-width:1100px){
  main:has(>.d-rhero){display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;align-items:start;align-content:start}
  main:has(>.d-rhero)>*{grid-column:1/-1;margin:0}
  main:has(>.d-rhero)>.d-rhero{position:static;height:150px;overflow:visible;margin:0}
  main:has(>.d-rhero)>.d-rhero .d-scene{inset:72px 0 auto;height:320px}
  main:has(>.d-rhero)>.d-rhero .d-rht{background:none;padding:10px 0}
  main:has(>.d-rhero)>:not(.d-rhero){position:relative;z-index:1}
  main:has(>.d-rhero)>.d-stage{grid-column:1;margin:0!important;max-width:none}main:has(>.d-rhero)>.d-all{grid-column:2;max-width:none}
 }
 @media (min-width:960px){
  .app{position:relative}
  body[data-pg="home"] .scene{position:absolute;left:0;right:0;top:72px;margin:0;height:clamp(300px,38vh,440px)}
  .d-home{margin-top:clamp(64px,30vh - 150px,190px)}
 }
 @media (min-width:1100px){
  .d-home{grid-template:"goal goal" "task side" "route route"/minmax(0,1.6fr) minmax(320px,1fr);gap:20px;align-items:stretch}
  .d-home.d-tall{grid-template:"goal goal" "task side" "route side" 1fr/minmax(0,1.6fr) minmax(320px,1fr);align-items:start}
  .d-home.d-solo{grid-template:"goal" "task" "route"/minmax(0,1fr)}
  .d-home .d-c1{display:contents}.d-home .d-goal{grid-area:goal}.d-home .d-task{grid-area:task}.d-home .d-route{grid-area:route}
  .d-home .d-c2{grid-area:side;position:static;display:flex;flex-direction:column;gap:20px}
  .d-home .card{margin:0;padding:20px 22px!important}
  .d-home:not(.d-tall) .d-ev{flex:1;display:flex;flex-direction:column}.d-home:not(.d-tall) .d-ev .d-more{margin-top:auto;align-self:flex-start}
  .d-home .d-ev li button{padding:9px 0;gap:12px}.d-home .d-et b{font-size:15px}
  .d-home .d-goal h2{font-size:27px}.d-home .d-task h2{font-size:25px}
  .d-home .d-dots{padding:4px 0 30px;margin-bottom:-4px}.d-home .d-track{padding:0 46px}
  .d-home .d-track b{position:relative}
  .d-home .d-lb{display:block;position:absolute;top:calc(100% + 9px);left:50%;transform:translateX(-50%);width:max-content;max-width:104px;text-align:center;font:500 13px/1.25 var(--font-body);color:color-mix(in srgb,var(--ink) 78%,transparent)}
  .d-home .d-track b.now .d-lb{font-weight:700;color:var(--ink)}
  .d-home .d-cap{display:none}
 }
 @media (min-width:1100px) and (max-width:1320px){.d-home .d-dots{padding-bottom:42px}.d-home .d-lb{max-width:82px;font-size:12px}}
 @media (min-width:1100px){.d-home.d-tall .d-track b:not(.now) .d-lb{display:none}}
 .d-bar{height:6px;border-radius:9px;background:var(--soft);overflow:hidden}.d-bar i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,var(--acc),var(--pine-light))}
 .d-ev ul,.d-chk,.d-all ol{list-style:none;margin:8px 0 4px;padding:0}
 .d-chk li button{display:flex;align-items:center;gap:8px;width:100%;background:none;border:0;padding:6px 0;text-align:left;font:500 14.5px/1.25 var(--font-body);color:var(--ink);cursor:pointer}
 .d-ck{flex:none;width:22px;height:22px;border-radius:50%;border:2px solid color-mix(in srgb,var(--ink2) 50%,transparent);display:grid;place-items:center}
 .dn .d-ck{background:var(--acc);border-color:var(--acc);color:var(--acc-ink)}.d-ck .si{width:13px;height:13px;stroke-width:3.2}
 .d-more{font-size:14px}.d-evn{margin:-4px 0 4px;font-size:13.5px;line-height:1.4;color:color-mix(in srgb,var(--ink) 78%,transparent)}.d-et .late{color:var(--ms-ink)!important;font-weight:600}.d-ev .d-chev{width:18px;height:18px;color:var(--ink2)}.d-ev li button:hover b{text-decoration:underline}
 .d-ev li button{display:flex;align-items:center;gap:8px;width:100%;background:none;border:0;padding:5px 0;text-align:left;color:var(--ink);cursor:pointer}
 .d-dt{flex:none;display:block;width:3.1em;padding:4px 0;border-radius:10px;background:var(--acc-soft);text-align:center;font:600 12px/1.1 var(--font-body);color:var(--ink2)}
 .d-dt::first-line{font:800 19px/1.1 var(--font-head);color:var(--ink)}
 .d-et{flex:1;min-width:0}.d-et b{display:block;font:600 14px/1.25 var(--font-body);overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}.d-et small{font-size:13px;color:color-mix(in srgb,var(--ink) 78%,transparent)}
 .d-warn{flex:none;width:22px;height:22px;border-radius:50%;background:var(--ms);color:#fff;display:grid;place-items:center}.d-warn .si{width:16px;height:16px;stroke-width:2.8}
 /* Маршрут */
 .d-rhero{position:relative;margin:-8px -16px 0;height:190px;overflow:hidden}
 .d-scene{position:absolute;inset:0;background:var(--scene-l) center 40%/cover no-repeat;-webkit-mask-image:linear-gradient(to bottom,#000 55%,transparent);mask-image:linear-gradient(to bottom,#000 55%,transparent)}
 :root[data-pf-dark="1"] .d-scene{background-image:var(--scene-d)}
 .d-rht{position:relative;padding:18px 18px 22px;background:linear-gradient(180deg,color-mix(in srgb,var(--bg) 85%,transparent) 0%,transparent 100%)}.d-rht h1{font-size:30px;margin:0;text-shadow:0 1px 10px var(--bg)}.d-rht p{margin:4px 0 0;font-size:15px;font-weight:600;text-shadow:0 1px 12px var(--bg),0 0 4px var(--bg)}
 .d-stage{margin-top:-56px!important;position:relative;padding:18px!important}.d-stage h2{font-size:26px;margin:2px 0 6px}
 .d-prow{display:flex;align-items:center;gap:10px;margin-bottom:6px}.d-prow .d-bar{flex:1;height:8px}.d-prow b{font-size:15px}
 .d-chk li button{padding:8px 0;border-bottom:1px solid var(--soft)}.d-chk small{color:var(--ink2);font-size:13px;white-space:nowrap}
 .d-mat{display:flex;align-items:center;gap:10px;width:100%;margin-top:12px;padding:12px 14px;border-radius:14px;border:1px solid var(--soft);background:var(--acc-soft);color:var(--ink);font:600 15px var(--font-body);cursor:pointer}.d-mat .si{color:var(--acc)}
 .d-all{padding:16px!important}.d-all ol li button{display:flex;align-items:center;gap:12px;width:100%;background:none;border:0;border-bottom:1px solid var(--soft);padding:10px 0;text-align:left;color:var(--ink);cursor:pointer}
 .d-all li:last-child button{border-bottom:0}
 .d-n{flex:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-weight:700;font-size:14px;border:2px solid color-mix(in srgb,var(--ink2) 40%,transparent);color:var(--ink2)}
 .done .d-n{background:var(--acc);border-color:var(--acc);color:var(--acc-ink)}.done .d-n .si{width:15px;height:15px;stroke-width:3}
 .now .d-n{border:3px solid var(--acc);color:var(--acc);box-shadow:0 0 0 3px var(--acc-soft)}
 .d-all b{display:block;font-size:15.5px}.d-all .now b{color:var(--acc)}.d-all small{font-size:13px;color:var(--ink2)}.d-all .d-bar{margin-top:6px;height:5px}
 .d-pc{font-weight:700;font-size:14px;color:var(--ink2)}.done .d-pc{color:var(--acc)}
 /* Рюкзак */
 .d-bhero{display:flex;align-items:center;gap:10px;margin:4px 0 12px}.d-bhero>div{flex:1}.d-bhero h1{font-size:28px;margin:0}.d-bhero p{margin:4px 0 0;color:var(--ink2);font-size:15px}.d-bhero img{width:96px;height:96px;object-fit:contain}
 .d-pills{display:flex;gap:8px;overflow-x:auto;padding:2px 16px 8px;margin:0 -16px;scrollbar-width:none;scroll-padding:0 16px}.d-pills::-webkit-scrollbar{display:none}.d-pills::after{content:"";flex:none;width:8px}
 @media (max-width:959px){.d-pills{-webkit-mask-image:linear-gradient(to right,#000 calc(100% - 36px),transparent);mask-image:linear-gradient(to right,#000 calc(100% - 36px),transparent)}}
 @media (min-width:960px){.d-pills{margin:0;padding:2px 2px 8px}}
 .d-pills button{flex:none;white-space:nowrap;min-height:40px;padding:0 16px;border-radius:999px;border:1px solid var(--soft);background:var(--card);color:var(--ink);font:600 15px var(--font-body);cursor:pointer}
 .d-pills button small{font-weight:500;color:var(--ink2);margin-left:2px}
 .d-pills button[aria-selected=true]{background:linear-gradient(180deg,var(--pine-light),var(--acc));border-color:var(--acc);color:var(--acc-ink)}.d-pills button[aria-selected=true] small{color:inherit;opacity:.8}
 .d-search{display:flex;align-items:center;gap:8px;min-height:48px;padding:0 14px;margin:4px 0 12px;border-radius:999px;border:1px solid var(--soft);background:var(--card);color:var(--ink2)}
 .d-search input{flex:1;border:0;background:none;font:500 16px var(--font-body);color:var(--ink);outline:none;min-width:0}
 .d-search:focus-within{border-color:var(--acc);box-shadow:0 0 0 3px var(--acc-soft)}
 .d-list{list-style:none;padding:4px 14px!important;margin:0 0 12px}
 .d-list li>a,.d-list li>button{display:flex;align-items:center;gap:12px;width:100%;padding:11px 0;border:0;border-bottom:1px solid var(--soft);background:none;text-align:left;color:var(--ink);text-decoration:none;cursor:pointer}
 .d-list li:last-of-type>*{border-bottom:0}
 .d-list b{display:block;font:600 15.5px/1.25 var(--font-body)}.d-list small{display:block;font-size:13px;color:var(--ink2);margin-top:2px}
 .d-ty{flex:none;width:40px;height:40px;border-radius:12px;display:grid;place-items:center}
 .d-ty.doc{background:#F8E1DB;color:#C2412D}.d-ty.link{background:#DDEBF8;color:#2D6CB5}.d-ty.course{background:#DFF0DD;color:#2F7A2A}.d-ty.note{background:#ECE4F7;color:#6E4BB0}.d-ty.crt{background:#F7EACB;color:#A9700A}.d-ty.poll{background:#D9EFEC;color:#1F7A70}.d-ty.user{background:#E3E5F7;color:#4450A8}
 :root[data-pf-dark="1"] .d-ty.doc{background:rgba(239,104,80,.16);color:#FF9A85}:root[data-pf-dark="1"] .d-ty.link{background:rgba(80,160,239,.16);color:#8CC4FF}:root[data-pf-dark="1"] .d-ty.course{background:rgba(155,226,45,.14);color:#B8EE6A}:root[data-pf-dark="1"] .d-ty.note{background:rgba(170,130,240,.16);color:#C8A8FF}:root[data-pf-dark="1"] .d-ty.crt{background:rgba(245,165,36,.16);color:#F5C063}:root[data-pf-dark="1"] .d-ty.poll{background:rgba(60,200,180,.16);color:#7FE0D2}:root[data-pf-dark="1"] .d-ty.user{background:rgba(120,130,240,.18);color:#AEB6FF}
 .d-chev{color:var(--ink2);width:18px;height:18px}
 .d-bfoot{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}.d-bfoot .btn{flex:1 1 auto;width:auto}
 /* тёмная: акцент только на главном */
 :root[data-pf-dark="1"] .d-track b.now{box-shadow:0 0 0 4px rgba(155,226,45,.16),0 0 16px rgba(155,226,45,.55)}
 :root[data-pf-dark="1"] .d-track b.done,:root[data-pf-dark="1"] .dn .d-ck{box-shadow:0 0 8px rgba(155,226,45,.4)}
 :root[data-pf-dark="1"] .d-ring{filter:drop-shadow(0 0 8px rgba(155,226,45,.35))}
 :root[data-pf-dark="1"] .d-badge{background:color-mix(in srgb,var(--acc) 16%,var(--card));color:var(--acc);border:1px solid color-mix(in srgb,var(--acc) 40%,transparent)}
 :root[data-pf-dark="1"] .d-go{box-shadow:0 0 22px rgba(155,226,45,.45)!important}
 :root[data-pf-dark="1"] .d-dt{background:rgba(150,225,205,.1)}
 :root[data-pf-dark="1"] .d-pills button[aria-selected=true]{background:color-mix(in srgb,var(--acc) 18%,var(--card));color:var(--acc)}
 :root[data-pf-dark="1"] .d-mat{background:rgba(150,225,205,.06)}
 @media (min-width:960px){.d-rhero{margin:-8px -40px 0;height:240px}.d-stage,.d-all{max-width:860px}.d-task .fnow{width:55%}}
 `
};

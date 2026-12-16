/* PathFinder · пакет темы «Вершина»: горный пейзаж в шапке, хвойный зелёный днём и лайм на ночной бирюзе.
   Тема отвечает только за внешний вид; логика в index.html, содержание в пакете курса. Формат: Комплект v3, «Формат пакета темы».
   Две версии в одной теме: светлая (фото гор на рассвете) и тёмная (ночные горы, неоновый лайм) — переключаются Авто/Светлая/Тёмная.
   Картинки лежат в themes/summit/; пары [светлая, тёмная] у scene, now, logo и совы. Слот art.now — иллюстрация в карточке «Сейчас».
   Временные картинки вырезаны из макета Александра (design/summit/mockups/); чистые запросы для Grok — design/summit/prompts.md. */
(window.PF_THEMES=window.PF_THEMES||{}).summit={
 id:'summit', version:1,
 name:{ru:'Вершина',en:'Summit',fr:'Sommet'},
 note:{ru:'Горы на рассвете, хвоя; ночью — лайм на бирюзе',en:'Mountains at dawn, pine; lime on teal at night',fr:'Montagnes à l’aube, sapin ; citron vert la nuit'},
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
 .pav{background:var(--acc-soft)}
 `
};

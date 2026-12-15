/* PathFinder · пакет темы «Акварель»: мягкая акварель, шалфей и беж, пейзаж в шапке Главной, сова на карточке цели.
   Тема отвечает только за внешний вид; логика в index.html, содержание в пакете курса. Формат: Комплект v3, «Формат пакета темы».
   Картинки темы лежат в themes/watercolor/. Печать финиша общая, из img/. */
(window.PF_THEMES=window.PF_THEMES||{}).watercolor={
 id:'watercolor', version:1,
 name:{ru:'Акварель',en:'Watercolour',fr:'Aquarelle'},
 note:{ru:'Горы в тумане, шалфей, сова на карточке',en:'Misty mountains, sage, an owl on the card',fr:'Montagnes brumeuses, sauge, une chouette sur la carte'},
 swatch:['#F6F1E6','#5E7254','#C9B79A','#94643D'],
 fonts:{url:'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Source+Sans+3:wght@400;500;600;700&family=Caveat:wght@500;700&display=swap',
  head:'"Cormorant Garamond",Georgia,serif', body:'"Source Sans 3",system-ui,sans-serif', hand:'Caveat,cursive'},
 /* цвета: [светлый, тёмный] */
 colors:{
  bg:['#F6F1E6','#1B1F1A'], paper:['#F6F1E6','#1B1F1A'], card:['#FBF8F0','#242923'],
  ink:['#353B2F','#E9E7DC'], ink2:['#666B5B','#A7AA9B'],
  acc:['#5E7254','#A9BE9B'], 'acc-ink':['#FFFFFF','#18201A'], 'acc-soft':['#E3E8DA','#2D362A'], 'pine-light':['#7A8C6E','#BFD0B2'],
  ms:['#A9774A','#D9A777'], 'ms-ink':['#94643D','#D9A777'], 'ms-soft':['#F0E6D4','#3A3125'],
  brass:['#C9A46A','#D4B07A'], success:['#4E7A52','#8CC293'], lav:['#E8E5EE','#2C2B33'],
  line:['rgba(74,82,62,.26)','rgba(233,231,220,.24)'], soft:['#E4DCCB','rgba(233,231,220,.12)'],
  add:['#5E7254','#A9BE9B'], 'add-ink':['#FFFFFF','#18201A']
 },
 shape:{card:'14px', sheet:'18px', control:'12px', shadow:'0 1px 2px light-dark(rgba(84,72,48,.07),rgba(0,0,0,.3)), 0 8px 22px light-dark(rgba(84,72,48,.08),rgba(0,0,0,.25))'},
 /* бумага для акварели: крупные мягкие пятна */
 texture:{image:"url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='360' height='360'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.012 .02' numOctaves='4' seed='7' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .45 0 0 0 0 .40 0 0 0 0 .28 0 0 0 1.4 -.2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")", size:'360px 360px', opacity:[.06,.04]},
 /* картинки: имя файла в img/ (без .webp) или полный путь */
 art:{
  logo:'themes/watercolor/logo.webp',
  scene:['themes/watercolor/landscape.webp','themes/watercolor/landscape-night.webp'],
  perch:'themes/watercolor/owl-perch.webp',
  route:'themes/watercolor/map.webp', cal:'themes/watercolor/calendar.webp', tip:'themes/watercolor/owl-tip.webp',
  note:'themes/watercolor/journal.webp', port:'themes/watercolor/portfolio.webp', bag:'themes/watercolor/backpack.webp', search:'themes/watercolor/search.webp', files:'themes/watercolor/files.webp', contacts:'themes/watercolor/contacts.webp', glossary:'themes/watercolor/glossary.webp',
  owl:{face:'themes/watercolor/owl-face.webp',hint:'themes/watercolor/owl-wave.webp',think:'themes/watercolor/owl-think.webp',chat:'themes/watercolor/owl-lantern.webp'},
  seal:{ru:'seal-ru',en:'seal-en',fr:'seal-fr'},
  finish:'themes/watercolor/finish.webp',
  week:['themes/watercolor/icon-feather.webp','themes/watercolor/icon-pin.webp','themes/watercolor/icon-scroll.webp']
 },
 /* своё оформление поверх общего: только вид, без логики */
 css:`
 h1,h2,h3,.wm,.gpct{font-weight:600;letter-spacing:.005em;font-variant-numeric:lining-nums}
 .gc.hero h2,.fcard h2{font-size:30px;line-height:1.08}
 h3{font-size:22px}
 .wm span{color:var(--acc)}
 .card,.fcard,.gc,.wkc,.near{border:1px solid var(--soft)}
 .fcard{border-left-width:1px}
 .btn{border-radius:12px}
 .scene{filter:saturate(.95)}
 :root[data-pf-dark="1"] .scene{filter:brightness(.8) saturate(.9)}
 :root[data-pf-dark="1"] .gc .perch{filter:brightness(.88)}
 `
};

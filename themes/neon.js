/* PathFinder · пакет темы «Неон»: тёмная карта с контурными линиями, неоновые контуры, свечение у текущего.
   Тема отвечает только за внешний вид; логика в index.html, содержание в пакете курса. Формат: Комплект v3, «Формат пакета темы».
   Тема всегда тёмная (dark:true): переключатель Светлая/Тёмная на неё не влияет, поэтому оба цвета в парах одинаковые.
   Картинки темы лежат в themes/neon/ (Grok, неон на чёрном, чёрный переведён в прозрачность). Фон topo.webp нарисован кодом.
   Смысл цветов: лайм = пройдено и прогресс, бирюза = текущее, фиолетовый = Рюкзак и второстепенное, жёлтый = внимание. */
(function(){
const c=(v)=>[v,v];
(window.PF_THEMES=window.PF_THEMES||{}).neon={
 id:'neon', version:1, dark:true,
 /* картинки этапов курса (акварель) сюда не подходят: вместо них линейные значки этапов из приложения в светящейся плитке */
 stageArt:'icon',
 name:{ru:'Неон',en:'Neon',fr:'Néon'},
 note:{ru:'Ночная карта, светящиеся контуры, всегда тёмная',en:'Night map, glowing outlines, always dark',fr:'Carte de nuit, contours lumineux, toujours sombre'},
 swatch:['#070C16','#A3E635','#22D3EE','#A855F7'],
 fonts:{url:'https://fonts.googleapis.com/css2?family=Manrope:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap',
  head:'Manrope,system-ui,sans-serif', body:'Inter,system-ui,sans-serif', hand:'Manrope,system-ui,sans-serif'},
 colors:{
  bg:c('#070C16'), paper:c('#070C16'), card:c('#0F1726'),
  ink:c('#EEF2F7'), ink2:c('#9AA6B8'),
  acc:c('#A3E635'), 'acc-ink':c('#0B1405'), 'acc-soft':c('#1B2A14'), 'pine-light':c('#22D3EE'),
  ms:c('#22D3EE'), 'ms-ink':c('#22D3EE'), 'ms-soft':c('#0E2A33'),
  brass:c('#FACC15'), success:c('#A3E635'), lav:c('#1E1631'),
  line:c('rgba(154,166,184,.32)'), soft:c('rgba(148,163,184,.16)'),
  add:c('#A3E635'), 'add-ink':c('#0B1405'),
  vio:c('#A855F7'), warn:c('#FACC15')
 },
 shape:{card:'16px', sheet:'20px', control:'12px', shadow:'0 0 0 1px rgba(148,163,184,.06), 0 10px 28px rgba(0,0,0,.35)'},
 texture:{image:'url("themes/neon/topo.webp")', size:'640px 640px', opacity:[.2,.2]},
 art:{
  logo:'themes/neon/logo.webp',
  scene:'themes/neon/scene.webp',
  perch:'themes/neon/owl-perch.webp',
  route:'themes/neon/map.webp', cal:'themes/neon/calendar.webp', tip:'themes/neon/owl-tip.webp',
  note:'themes/neon/journal.webp', port:'themes/neon/portfolio.webp', bag:'themes/neon/backpack.webp', search:'themes/neon/search.webp', files:'themes/neon/files.webp', contacts:'themes/neon/contacts.webp', glossary:'themes/neon/glossary.webp',
  owl:{face:'themes/neon/owl-face.webp',hint:'themes/neon/owl-wave.webp',think:'themes/neon/owl-think.webp',chat:'themes/neon/owl-lantern.webp'},
  seal:{ru:'seal-ru',en:'seal-en',fr:'seal-fr'},
  finish:'themes/neon/finish.webp',
  week:['themes/neon/icon-pin.webp','themes/neon/icon-target.webp','themes/neon/icon-star.webp']
 },
 css:`
 html{background:var(--bg)}body,.app{background:transparent}
 html::after{mix-blend-mode:screen!important;z-index:-1}
 .tab.on,.v2 .tab.on{background:color-mix(in srgb,var(--acc) 16%,var(--card));border-color:var(--acc);color:var(--acc);box-shadow:0 0 12px color-mix(in srgb,var(--acc) 30%,transparent)}
 .pav{background:transparent;border:2px solid var(--acc);box-shadow:0 0 16px color-mix(in srgb,var(--acc) 45%,transparent),inset 0 0 10px color-mix(in srgb,var(--acc) 25%,transparent)}
 h1,h2,h3,.wm,.gpct{font-weight:800;letter-spacing:-.015em}
 .wm span{color:var(--acc)}
 .card,.fcard,.gc,.wkc,.near{border:1px solid var(--soft);background:color-mix(in srgb,var(--card) 92%,transparent)}
 .fcard{border-left-width:1px}
 .btn{border-radius:12px}
 .btn.pri,.addb{box-shadow:0 0 18px color-mix(in srgb,var(--acc) 45%,transparent)}
 .fbar i,.prog i{box-shadow:0 0 10px color-mix(in srgb,var(--acc) 70%,transparent)}
 .fcard{border-color:color-mix(in srgb,var(--ms) 45%,transparent);box-shadow:0 0 0 1px color-mix(in srgb,var(--ms) 18%,transparent),0 0 26px color-mix(in srgb,var(--ms) 14%,transparent)}
 .gpct{color:var(--acc);text-shadow:0 0 14px color-mix(in srgb,var(--acc) 55%,transparent)}
 .dot.now,.mk.now{box-shadow:0 0 0 3px color-mix(in srgb,var(--ms) 25%,transparent),0 0 16px color-mix(in srgb,var(--ms) 60%,transparent)}
 .dot.done{box-shadow:0 0 10px color-mix(in srgb,var(--acc) 45%,transparent)}
 .mst{--sc:var(--acc)!important}
 .mst.now{--sc:var(--ms)!important}
 .mst:not(.done):not(.now){--sc:#5B6577!important}
 .mst.done .mdot{color:var(--acc-ink);box-shadow:0 0 12px color-mix(in srgb,var(--acc) 55%,transparent)}
 .mst.now .mdot{background:var(--card)!important;box-shadow:0 0 0 4px color-mix(in srgb,var(--ms) 22%,transparent),0 0 20px color-mix(in srgb,var(--ms) 65%,transparent)!important}
 .mst.now .mname{color:var(--ms);text-shadow:0 0 14px color-mix(in srgb,var(--ms) 45%,transparent)}
 .mst.done:before{box-shadow:0 0 8px color-mix(in srgb,var(--acc) 50%,transparent)}
 .mst:not(.done):not(.now) .mname{color:var(--ink2)}
 .here,.mst .here{background:var(--ms)!important;color:#04151A!important;box-shadow:0 0 12px color-mix(in srgb,var(--ms) 50%,transparent)}
 .scene{filter:none}
 .sticon{display:grid!important;place-items:center;box-sizing:border-box;border:1.5px solid color-mix(in srgb,var(--ms) 70%,transparent);border-radius:18px;color:var(--ms);background:color-mix(in srgb,var(--ms) 8%,var(--card));box-shadow:0 0 18px color-mix(in srgb,var(--ms) 30%,transparent),inset 0 0 12px color-mix(in srgb,var(--ms) 15%,transparent)}
 .sticon svg{width:58%;height:58%;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 4px color-mix(in srgb,var(--ms) 70%,transparent))}
 .scene{transform:scaleX(-1);background-size:auto 78%;background-position:right 6% bottom 10%}
 @media (min-width:960px){.scene{background-size:auto 82%;background-position:right 22% bottom 14%;opacity:.85}}
 .gc .perch{filter:drop-shadow(0 0 4px var(--bg)) drop-shadow(0 0 10px var(--bg)) drop-shadow(0 0 18px var(--bg))}
 .rimg,.eimg{background:none!important;padding:0!important}
 nav a[aria-current=page],nav a.on{text-shadow:0 0 12px color-mix(in srgb,var(--acc) 55%,transparent)}
 `
};
})();

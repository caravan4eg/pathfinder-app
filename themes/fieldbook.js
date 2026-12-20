/* PathFinder · пакет темы «Полевой дневник».
   Тема отвечает только за внешний вид: цвета, шрифты, скругления, тени, текстуру и общие картинки.
   Логика — в index.html, содержание — в пакете курса (course.js). Формат описан в Комплекте v3, раздел «Пакет темы». */
(window.PF_THEMES=window.PF_THEMES||{}).fieldbook={
 id:'fieldbook', version:1,
 name:{ru:'Полевой дневник',en:'Field journal',fr:'Carnet de terrain'},
 note:{ru:'Пергамент, хвоя, латунь, акварель',en:'Parchment, pine, brass, watercolour',fr:'Parchemin, pin, laiton, aquarelle'},
 /* подписи вариантов в Профиле → «Оформление» */
 modes:{light:{ru:'Пергамент, хвоя, латунь',en:'Parchment, pine, brass',fr:'Parchemin, pin, laiton'},dark:{ru:'Тёмная бумага, бирюза, медь',en:'Dark paper, teal, copper',fr:'Papier sombre, sarcelle, cuivre'}},
 swatch:['#F5EFE4','#244F47','#C25E28','#D4A359'],
 fonts:{url:'https://fonts.googleapis.com/css2?family=Lora:wght@500;600;700&family=Inter:wght@400;500;600;700&family=Caveat:wght@500;700&display=swap',
  head:'Lora,Georgia,serif', body:'Inter,system-ui,sans-serif', hand:'Caveat,cursive'},
 /* цвета: [светлый, тёмный] */
 colors:{
  bg:['#F5EFE4','#1A1917'], paper:['#F5EFE4','#1A1917'], card:['#FCF9F2','#24221F'],
  ink:['#1E1B18','#ECE7DD'], ink2:['#635C55','#A8A196'],
  acc:['#244F47','#55AC9F'], 'acc-ink':['#FFFFFF','#0F201D'], 'acc-soft':['#DCE6DF','#23332F'], 'pine-light':['#2E6F65','#6FC0B2'],
  ms:['#C25E28','#E5935B'], 'ms-ink':['#A8521C','#E5935B'], 'ms-soft':['#EFE2C6','#3A2C22'],
  brass:['#D4A359','#D4A359'], success:['#2E7D5B','#6FBF97'], lav:['#E6E3EE','#2C2935'],
  line:['rgba(36,41,46,.28)','rgba(236,231,221,.28)'], soft:['#E3DAC9','rgba(236,231,221,.12)'],
  add:['#B4531F','#E5935B'], 'add-ink':['#FFFFFF','#1A1917']
 },
 shape:{card:'16px', sheet:'18px', control:'10px', shadow:'none'},
 texture:{image:"url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .35 0 0 0 0 .27 0 0 0 0 .18 0 0 0 1.6 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")", opacity:[.035,.05]},
 /* картинки: имя файла в img/ (без .webp) или полный путь; чего нет — рисуется кодом */
 art:{
  logo:'icon.png',
  route:'map', cal:'calendar', tip:'owl',
  note:'journal', port:'portfolio', bag:'backpack', search:'search', files:'files', contacts:'contacts', glossary:'glossary',
  owl:{face:'owl-face',hint:'owl-wave',think:'owl-think',chat:'owl-lantern'},
  seal:{ru:'seal-ru',en:'seal-en',fr:'seal-fr'},
  finish:'finish'
 }
};

/* PathFinder · пакет темы «Мастерская»: контрастный вид без иллюстраций.
   Сделан строго по разделу «Формат пакета темы» Комплекта v3 как проверка схемы заказа темы со стороны.
   Своя только эмблема (themes/workshop/logo.svg); сову, пустые состояния и печать приложение рисует кодом. */
(window.PF_THEMES=window.PF_THEMES||{}).workshop={
 id:'workshop', version:1,
 name:{ru:'Мастерская',en:'Workshop',fr:'Atelier'},
 note:{ru:'Графит, кобальт, горчица, чёткие углы',en:'Graphite, cobalt, mustard, sharp corners',fr:'Graphite, cobalt, moutarde, angles nets'},
 swatch:['#ECEAE4','#141414','#2B3BD1','#F5C230'],
 fonts:{url:'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap',
  head:'"Space Grotesk",system-ui,sans-serif', body:'"IBM Plex Sans",system-ui,sans-serif', hand:'"Space Grotesk",system-ui,sans-serif'},
 /* цвета: [светлый, тёмный] */
 colors:{
  bg:['#ECEAE4','#131313'], paper:['#ECEAE4','#131313'], card:['#FFFFFF','#1E1E1E'],
  ink:['#141414','#F3F1EC'], ink2:['#4D4D4D','#B5B2AA'],
  acc:['#2B3BD1','#8C9BFF'], 'acc-ink':['#FFFFFF','#0A0F33'], 'acc-soft':['#E2E5FA','#23264A'], 'pine-light':['#2B3BD1','#8C9BFF'],
  ms:['#E2A400','#F5C230'], 'ms-ink':['#7A5400','#F5C230'], 'ms-soft':['#FBEFC9','#3A2F10'],
  brass:['#E2A400','#F5C230'], success:['#1E7A3C','#5CCB84'], lav:['#E7E4F2','#2A2833'],
  line:['#6B6B6B','#8A8A8A'], soft:['#D6D3CB','#333333'],
  add:['#141414','#F5C230'], 'add-ink':['#F5C230','#141414']
 },
 /* тень может ссылаться на цвета темы: так она сама меняется со светлой на тёмную */
 shape:{card:'4px', sheet:'6px', control:'4px', shadow:'3px 3px 0 var(--ms)'},
 texture:{image:'radial-gradient(circle, light-dark(#000,#fff) 1px, transparent 1.4px)', size:'18px 18px', opacity:[.08,.07]},
 art:{logo:'themes/workshop/logo.svg'}
};

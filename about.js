/* PathFinder · «О приложении»: что это, для кого, какие данные хранятся. Тексты сразу на трёх языках, i18n.js их не трогает. */
(function(){
const lang=()=>(window.PF_I18N&&PF_I18N.lang)||'ru';
const L=(ru,en,fr)=>({ru,en,fr})[lang()];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ul=a=>`<ul class="ab-ul">${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
function html(){const A=window.PF_AUTHOR||{},cnt=window.PF_COUNT;
 const who=A.name?`<p>${L('Автор','Author','Auteur')} : ${esc(A.name)}${A.mail?`, <a href="mailto:${esc(A.mail)}">${esc(A.mail)}</a>`:''}</p>`.replace(' :',lang()==='fr'?' :':':'):'';
 return `<div class="ab" data-noi18n>
 <section class="card"><h2>${L('Маршрут к профессии Junior Marketing Specialist','A route to becoming a Junior Marketing Specialist','Un parcours vers le métier de Junior Marketing Specialist')}</h2>
 <p>${L('Четыре вопроса, и у тебя план по неделям: что изучить, какие работы сделать для портфолио, когда подавать заявки и как искать компанию.','Four questions, and you get a week-by-week plan: what to learn, which portfolio pieces to make, when to apply and how to look for a company.','Quatre questions, et tu as un plan semaine par semaine : quoi apprendre, quels travaux préparer pour ton portfolio, quand candidater et comment chercher une entreprise.')}</p>
 <button class="btn" data-abgo="home">${L('Открыть маршрут','Open the route','Ouvrir le parcours')}</button></section>
 <section class="card"><h3>${L('Для кого','Who it is for','Pour qui')}</h3>${ul([
  L('Ты ищешь во Франции alternance, стажировку или первую работу в маркетинге.','You are looking for an apprenticeship, an internship or a first job in marketing in France.','Tu cherches en France une alternance, un stage ou un premier emploi en marketing.'),
  L('Опыта пока мало, и непонятно, с чего начать и что показать работодателю.','You have little experience and do not know where to start or what to show employers.','Tu as peu d’expérience et tu ne sais pas par où commencer ni quoi montrer aux employeurs.')])}</section>
 <section class="card"><h3>${L('Чего приложение не делает','What it does not do','Ce que l’appli ne fait pas')}</h3>${ul([
  L('Не ищет компании за тебя и не обещает, что тебя возьмут.','It does not find companies for you or promise you a place.','Elle ne cherche pas d’entreprise à ta place et ne garantit pas d’embauche.'),
  L('Не проверяет работы: ты сверяешь их со списком условий.','It does not grade your work: you check it against a list of criteria.','Elle ne corrige pas tes travaux : tu les vérifies avec une liste de critères.'),
  L('Даты приёма могут измениться, сверяй их на официальных сайтах.','Application dates can change, so check them on the official sites.','Les dates de candidature peuvent changer : vérifie-les sur les sites officiels.')])}
 <p class="small muted">${L('Это пробная версия, она бесплатная.','This is a trial version, and it is free.','C’est une version d’essai, gratuite.')}</p>${who}</section>
 <section class="card" id="data"><h3>${L('Твои данные','Your data','Tes données')}</h3>${ul([
  L('Без входа маршрут, файлы и записи остаются в этом браузере.','Without signing in, your route, files and notes stay in this browser.','Sans connexion, ton parcours, tes fichiers et tes notes restent dans ce navigateur.'),
  L('После входа они хранятся в твоём аккаунте в Firebase, сервисе Google: почта, имя, маршрут, записи и файлы. Другие пользователи их не видят.','Once you sign in, they are kept in your account in Firebase, a Google service: email, name, route, notes and files. Other users cannot see them.','Une fois connecté·e, ils sont conservés dans ton compte sur Firebase, un service de Google : e-mail, nom, parcours, notes et fichiers. Les autres utilisateurs ne les voient pas.'),
  L('Мы считаем, сколько людей дошло до каждого шага. Отправляются название шага, язык, день и метка ссылки, по которой ты пришёл или пришла. Имени, почты и номера устройства там нет.','We count how many people reach each step. We send the step name, the language, the day and a tag from the link you followed. No name, email or device number.','Nous comptons combien de personnes atteignent chaque étape. Sont envoyés : le nom de l’étape, la langue, le jour et l’étiquette du lien suivi. Ni nom, ni e-mail, ni identifiant d’appareil.'),
  L('Отзыв и тема, которую ты предлагаешь, приходят автору. Почту в отзыве указывать не обязательно.','Your feedback and the topics you suggest go to the author. Leaving your email is optional.','Ton avis et les sujets que tu proposes sont envoyés à l’auteur. L’e-mail est facultatif.'),
  L('Страницу отдаёт GitHub, шрифты — Google: как любой сайт, они видят IP-адрес. Рекламы нет.','GitHub serves the page and Google serves the fonts: like any website, they see your IP address. There are no ads.','La page est hébergée par GitHub et les polices viennent de Google : comme tout site, ils voient ton adresse IP. Il n’y a pas de publicité.'),
  L('Удалить аккаунт со всеми данными можно в Профиле.','You can delete your account and all its data in Profile.','Tu peux supprimer ton compte et toutes ses données dans le Profil.')])}
 ${cnt?`<label class="ab-ck"><input type="checkbox" id="abOff" ${cnt.on()?'':'checked'}><span>${L('Не считать мои шаги','Do not count my steps','Ne pas compter mes étapes')}</span></label>`:''}</section>
 <section class="card"><h3>${L('Есть что сказать?','Something to say?','Un avis ?')}</h3><p>${L('Напиши, что непонятно или чего не хватает.','Tell us what is unclear or missing.','Dis-nous ce qui n’est pas clair ou ce qui manque.')}</p><button class="btn sec" data-fb>${L('Написать автору','Write to the author','Écrire à l’auteur')}</button></section></div>`}
/* окно отзыва */
function sheet(){return `<div data-noi18n><h2>${L('Написать автору','Write to the author','Écrire à l’auteur')}</h2>
 <label class="small" for="fbT">${L('Что непонятно, мешает или нравится?','What is unclear, in the way, or good?','Qu’est-ce qui est flou, gênant ou réussi ?')}</label><textarea class="fld" id="fbT" rows="5" maxlength="2000"></textarea>
 <label class="small" for="fbM" style="display:block;margin-top:8px">${L('Почта, если нужен ответ (по желанию)','Email if you want a reply (optional)','E-mail si tu veux une réponse (facultatif)')}</label><input class="fld" id="fbM" type="email" autocomplete="email" maxlength="200">
 <p class="small" id="fbE" role="alert" style="color:var(--terra);margin:6px 0 0"></p>
 <button class="btn" id="fbG" style="margin-top:12px">${L('Отправить','Send','Envoyer')}</button><button class="btn sec" style="margin-top:8px" data-close>${L('Отмена','Cancel','Annuler')}</button></div>`}
function bindSheet(el,done){const g=el.querySelector('#fbG'),e=el.querySelector('#fbE');g.onclick=()=>{const t=el.querySelector('#fbT').value.trim(),m=el.querySelector('#fbM').value.trim();
  if(t.length<3){e.textContent=L('Напиши хотя бы пару слов.','Write at least a few words.','Écris au moins quelques mots.');return}
  g.disabled=true;e.textContent='';PF_COUNT.send('feedback',t,m).then(()=>done(L('Спасибо, отправлено','Thank you, sent','Merci, c’est envoyé')),()=>{g.disabled=false;e.textContent=L('Не отправилось. Проверь интернет и попробуй ещё раз.','Not sent. Check your connection and try again.','Échec de l’envoi. Vérifie ta connexion et réessaie.')})}}
/* сводка для автора: #stats, только на русском */
const N={open:'Открыли приложение',goal:'Выбрали цель',draft:'Увидели черновик маршрута',start:'Нажали «Начать»',task:'Открыли задачу',step:'Отметили шаг',done:'Закрыли задачу',back:'Что-то сделали в другой день',week2:'Что-то сделали на второй неделе',login:'Вошли в аккаунт'};
function statsHtml(all){const c=(k,f)=>all.filter(x=>x.e===k&&(!f||f(x))).length,base=c('open'),src=[...new Set(all.map(x=>x.s))].sort();
 return `<div class="ab" data-noi18n><section class="card"><h2>Сколько людей дошло</h2><p class="small muted">Один человек на одном устройстве считается один раз. Твои устройства, где приложение уже стояло, в счёт не идут.</p>
 <table class="ab-t"><tbody>${PF_COUNT.STEPS.map(k=>`<tr><th scope="row">${N[k]}</th><td>${c(k)}</td><td class="muted">${base?Math.round(c(k)/base*100)+' %':''}</td></tr>`).join('')}</tbody></table></section>
 ${src.length?`<section class="card"><h3>Откуда пришли</h3><table class="ab-t"><thead><tr><th>Метка ссылки</th><td>Открыли</td><td>Начали</td><td>Закрыли задачу</td></tr></thead><tbody>${src.map(s=>`<tr><th scope="row">${s?esc(s):'без метки'}</th>${['open','start','done'].map(k=>`<td>${c(k,x=>x.s===s)}</td>`).join('')}</tr>`).join('')}</tbody></table><p class="small muted">Метку добавляй в конец ссылки: ?s=reddit, ?s=linkedin.</p></section>`:''}</div>`}
window.PF_ABOUT={html,sheet,bindSheet,statsHtml,link:()=>L('Что это и что с данными','About and your data','À propos et données')};
})();

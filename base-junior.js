/* =====================================================================
   PathFinder · ОСНОВА МАРШРУТА «Junior Marketing Specialist»
   Проверенный набор этапов и задач, из которого правила собирают маршрут под
   ответы человека (guide.js). Личного и дат здесь нет: сроки считает guide.js.
   Навыки одни для всех, а к чему человек идёт (aims: alternance, стажировка,
   первая работа), меняет поиск, документы и финиш.
   Строка для людей — тройка [RU, EN, FR]. Любое значение может зависеть от
   цели: {alternance:…, stage:…, job:…}; нужный вариант выбирает guide.js.
   Поля задачи: k — код в основе; aim — задача только для этой цели; skip — что
   человек уже умеет/имеет, и тогда задача не нужна; cut — необязательная, чем
   меньше число, тем раньше она уходит из плана, если не хватает времени; apply —
   подача заявок в окно приёма; show — что из задачи можно показать работодателю.

   Состав навыков сверен 26.12.2026 с 13 объявлениями уровня junior (4 «Junior
   Marketing Specialist», 2 CDI, 6 стажировок, 1 alternance; Франция, Бельгия,
   Нидерланды, Египет, удалённо). Сколько объявлений упоминают: рассылки 13, сайт 12,
   соцсети 11, картинки и макеты 9, цифры и отчёты 8, английский 8, SEO 6,
   реклама 6, CRM 6, ИИ-инструменты 4.
   ===================================================================== */
(window.PF_BASES=window.PF_BASES||{}).junior={
 id:'junior',version:1,
 aims:['alternance','stage','job'],
 title:{alternance:['Путь к alternance в маркетинге','Route to a marketing apprenticeship','Vers une alternance en marketing'],
  stage:['Путь к стажировке в маркетинге','Route to a marketing internship','Vers un stage en marketing'],
  job:['Путь к первой работе в маркетинге','Route to a first marketing job','Vers un premier emploi en marketing']},
 goal:['Junior Marketing Specialist','Junior Marketing Specialist','Junior Marketing Specialist'],
 goalLong:{alternance:['Освоить то, что просят у Junior Marketing Specialist, и подписать контракт alternance во Франции','Learn what employers ask of a Junior Marketing Specialist and sign an apprenticeship contract (alternance) in France','Acquérir ce qu’on demande à un Junior Marketing Specialist et signer un contrat d’alternance en France'],
  stage:['Освоить то, что просят у Junior Marketing Specialist, и найти стажировку в маркетинге во Франции','Learn what employers ask of a Junior Marketing Specialist and find a marketing internship in France','Acquérir ce qu’on demande à un Junior Marketing Specialist et trouver un stage en marketing en France'],
  job:['Освоить то, что просят у Junior Marketing Specialist, и найти первую работу в маркетинге во Франции','Learn what employers ask of a Junior Marketing Specialist and find a first marketing job in France','Acquérir ce qu’on demande à un Junior Marketing Specialist et trouver un premier emploi en marketing en France']},
 domain:['цифровой маркетинг','digital marketing','marketing digital'],
 finish:{alternance:['Контракт','Contract','Contrat'],stage:['Стажировка','Internship','Stage'],job:['Работа','Job','Emploi']},
 cv:{alternance:['alternance в цифровом маркетинге','apprenticeship in digital marketing','alternance en marketing digital'],stage:['стажировка в цифровом маркетинге','internship in digital marketing','stage en marketing digital'],job:['первая работа в цифровом маркетинге','first job in digital marketing','premier emploi en marketing digital']},
 about:{alternance:['ищет alternance в цифровом маркетинге','looking for a digital marketing apprenticeship','cherche une alternance en marketing digital'],stage:['ищет стажировку в цифровом маркетинге','looking for a digital marketing internship','cherche un stage en marketing digital'],job:['ищет первую работу в цифровом маркетинге','looking for a first digital marketing job','cherche un premier emploi en marketing digital']},
 /* даты приёма в M1 через Mon Master, сверено 25.12.2026 (letudiant.fr, demarchesadministratives.fr). answer — с какого дня приходят предложения по alternance или ответы дополнительной фазы */
 windowNote:{
  open:['С этого дня на сайте Mon Master можно подавать заявки в M1. К этой дате приготовь список программ, CV и письмо.','From this day you can apply to M1 programmes on the Mon Master site. Have your programme list, CV and letter ready by then.','À partir de ce jour, tu peux candidater en M1 sur le site Mon Master. Prépare d’ici là ta liste de formations, ton CV et ta lettre.'],
  close:['Последний день, когда Mon Master принимает заявки в M1. Лучше подать на несколько дней раньше.','The last day Mon Master accepts M1 applications. It is best to apply a few days earlier.','Dernier jour de candidature en M1 sur Mon Master. Mieux vaut candidater quelques jours avant.']},
 windowMat:['monm','cvl'],
 windows:{alternance:[
  {id:'main',open:'2027-02-08',close:'2027-03-23',answer:'2027-06-10'},
  {id:'extra',open:'2027-06-17',close:'2027-06-23',answer:'2027-07-09'}],stage:[],job:[]},
 /* из встроенного курса берём общие материалы и словарь вместе с их переводами */
 reuse:['ga4','ga4demo','ads','kp','camp','semrush','psi','audit','carrd','gtm','utm','case','monm','li'],
 materials:[
  {id:'wttj',url:'https://www.welcometothejungle.com/fr',lang:'FR',title:['Welcome to the Jungle: вакансии и стажировки','Welcome to the Jungle: jobs and internships','Welcome to the Jungle : emplois et stages']},
  {id:'brevoc',url:'https://academy.brevo.com/',lang:'FR',title:['Brevo Academy: курс по рассылкам','Brevo Academy: email marketing course','Brevo Academy : cours d’emailing']},
  {id:'brevo',url:'https://www.brevo.com/fr/',lang:'FR',title:['Brevo: сервис рассылок','Brevo: email tool','Brevo : outil d’emailing']},
  {id:'canva',url:'https://www.canva.com/',lang:'FR',title:['Canva: картинки и макеты','Canva: visuals and layouts','Canva : visuels et mises en page']},
  {id:'lba',url:'https://labonnealternance.apprentissage.beta.gouv.fr/',lang:'FR',title:['La bonne alternance: вакансии и компании','La bonne alternance: jobs and companies','La bonne alternance : offres et entreprises']},
  {id:'cvl',lang:'FR',title:['Чек-лист CV и письма','CV and letter checklist','Check-list CV et lettre'],body:[
`CV: одна страница на французском, 3 и больше фактов с цифрами или сертификатами, ключевые слова из разбора вакансий, контакты и ссылка на LinkedIn.
Письмо: не длиннее страницы, под конкретную компанию или программу. Порядок: почему вы, что я умею, что я принесу.
Учебные работы так и подписать: «projet personnel» или «simulation».`,
`CV: one page in French, 3 or more facts with numbers or certificates, keywords from your job ad analysis, contact details and a LinkedIn link.
Letter: one page at most, written for one company or programme. Order: why you, what I can do, what I will bring.
Label practice work honestly: “projet personnel” or “simulation”.`,
`CV : une page en français, au moins 3 faits avec des chiffres ou des certificats, les mots-clés de l’analyse des offres, coordonnées et lien LinkedIn.
Lettre : une page maximum, écrite pour une entreprise ou un programme précis. Ordre : pourquoi vous, ce que je sais faire, ce que j’apporte.
Indiquer honnêtement les travaux d’entraînement : « projet personnel » ou « simulation ».`]},
  {id:'mail',lang:'FR',title:['Шаблон отклика и напоминания','Application and follow-up template','Modèle de candidature et de relance'],body:{alternance:[`Отклик
Objet : Candidature alternance marketing digital, rentrée [mois année]
Bonjour [nom],
Je prépare [formation] et je cherche une alternance en marketing digital à partir de [date]. J’ai réalisé [travail] : [résultat chiffré]. Votre [produit / campagne] m’intéresse parce que [raison].
Seriez-vous disponible pour un court échange ? Mon CV et mon portfolio sont joints.

Напоминание через 7 дней
Bonjour [nom],
Je me permets de revenir vers vous au sujet de ma candidature du [date]. Je reste disponible pour un échange cette semaine.`,
`Application
Objet : Candidature alternance marketing digital, rentrée [mois année]
Bonjour [nom],
Je prépare [formation] et je cherche une alternance en marketing digital à partir de [date]. J’ai réalisé [travail] : [résultat chiffré]. Votre [produit / campagne] m’intéresse parce que [raison].
Seriez-vous disponible pour un court échange ? Mon CV et mon portfolio sont joints.

Follow-up after 7 days
Bonjour [nom],
Je me permets de revenir vers vous au sujet de ma candidature du [date]. Je reste disponible pour un échange cette semaine.`,
`Candidature
Objet : Candidature alternance marketing digital, rentrée [mois année]
Bonjour [nom],
Je prépare [formation] et je cherche une alternance en marketing digital à partir de [date]. J’ai réalisé [travail] : [résultat chiffré]. Votre [produit / campagne] m’intéresse parce que [raison].
Seriez-vous disponible pour un court échange ? Mon CV et mon portfolio sont joints.

Relance après 7 jours
Bonjour [nom],
Je me permets de revenir vers vous au sujet de ma candidature du [date]. Je reste disponible pour un échange cette semaine.`],
stage:[`Отклик
Objet : Candidature stage marketing digital, à partir de [mois année]
Bonjour [nom],
Je prépare [formation] et je cherche un stage en marketing digital de [durée] à partir de [date]. J’ai réalisé [travail] : [résultat chiffré]. Votre [produit / campagne] m’intéresse parce que [raison].
Seriez-vous disponible pour un court échange ? Mon CV et mon portfolio sont joints.

Напоминание через 7 дней
Bonjour [nom],
Je me permets de revenir vers vous au sujet de ma candidature du [date]. Je reste disponible pour un échange cette semaine.`,
`Application
Objet : Candidature stage marketing digital, à partir de [mois année]
Bonjour [nom],
Je prépare [formation] et je cherche un stage en marketing digital de [durée] à partir de [date]. J’ai réalisé [travail] : [résultat chiffré]. Votre [produit / campagne] m’intéresse parce que [raison].
Seriez-vous disponible pour un court échange ? Mon CV et mon portfolio sont joints.

Follow-up after 7 days
Bonjour [nom],
Je me permets de revenir vers vous au sujet de ma candidature du [date]. Je reste disponible pour un échange cette semaine.`,
`Candidature
Objet : Candidature stage marketing digital, à partir de [mois année]
Bonjour [nom],
Je prépare [formation] et je cherche un stage en marketing digital de [durée] à partir de [date]. J’ai réalisé [travail] : [résultat chiffré]. Votre [produit / campagne] m’intéresse parce que [raison].
Seriez-vous disponible pour un court échange ? Mon CV et mon portfolio sont joints.

Relance après 7 jours
Bonjour [nom],
Je me permets de revenir vers vous au sujet de ma candidature du [date]. Je reste disponible pour un échange cette semaine.`],
job:[`Отклик
Objet : Candidature [poste], [entreprise]
Bonjour [nom],
Je cherche un premier poste en marketing digital et je suis disponible à partir de [date]. J’ai réalisé [travail] : [résultat chiffré]. Votre [produit / campagne] m’intéresse parce que [raison].
Seriez-vous disponible pour un court échange ? Mon CV et mon portfolio sont joints.

Напоминание через 7 дней
Bonjour [nom],
Je me permets de revenir vers vous au sujet de ma candidature du [date]. Je reste disponible pour un échange cette semaine.`,
`Application
Objet : Candidature [poste], [entreprise]
Bonjour [nom],
Je cherche un premier poste en marketing digital et je suis disponible à partir de [date]. J’ai réalisé [travail] : [résultat chiffré]. Votre [produit / campagne] m’intéresse parce que [raison].
Seriez-vous disponible pour un court échange ? Mon CV et mon portfolio sont joints.

Follow-up after 7 days
Bonjour [nom],
Je me permets de revenir vers vous au sujet de ma candidature du [date]. Je reste disponible pour un échange cette semaine.`,
`Candidature
Objet : Candidature [poste], [entreprise]
Bonjour [nom],
Je cherche un premier poste en marketing digital et je suis disponible à partir de [date]. J’ai réalisé [travail] : [résultat chiffré]. Votre [produit / campagne] m’intéresse parce que [raison].
Seriez-vous disponible pour un court échange ? Mon CV et mon portfolio sont joints.

Relance après 7 jours
Bonjour [nom],
Je me permets de revenir vers vous au sujet de ma candidature du [date]. Je reste disponible pour un échange cette semaine.`]}}],
 stages:[
 {k:'start',art:'st3',title:['Старт','Start','Départ'],
  what:['вакансии, LinkedIn','job ads, LinkedIn','offres, LinkedIn'],
  goal:['Понять, чего ждут работодатели, и увидеть, чего пока не хватает.','See what employers expect and what is still missing.','Comprendre ce qu’attendent les employeurs et ce qui manque encore.'],
  topics:[['как читать вакансии','how to read job ads','lire une offre d’emploi'],['самооценка по требованиям рынка','self-assessment against market requirements','auto-évaluation selon les exigences du marché']],
  result:['Таблица требований рынка с самооценкой и заполненный LinkedIn.','A table of market requirements with a self-assessment, and a complete LinkedIn profile.','Un tableau des exigences du marché avec auto-évaluation et un profil LinkedIn complet.'],
  tasks:[
  {k:'first',type:'Practice',h:.2,real:1,title:['Одна вакансия, три требования','One job ad, three requirements','Une offre, trois exigences'],
   why:['За десять минут увидеть, чего от тебя ждут и с чего начать.','See in ten minutes what employers want and where to start.','Voir en dix minutes ce qu’on attend de toi et par où commencer.'],
   result:['Ссылка на вакансию и три требования: что уже есть, чего пока нет.','A link to the ad and three requirements: what you have, what you lack.','Le lien de l’offre et trois exigences : ce que tu as déjà, ce qui te manque.'],
   steps:[
    [['Найти одну вакансию, которая нравится','Find one ad you like','Trouver une offre qui te plaît'],{alternance:['Открой La bonne alternance, введи «marketing» и свой город. Хватит первой подходящей.','Open La bonne alternance, enter “marketing” and your city. The first good one is enough.','Ouvre La bonne alternance, saisis « marketing » et ta ville. La première qui te convient suffit.'],
     stage:['Открой Welcome to the Jungle, введи «stage marketing» и свой город. Хватит первой подходящей.','Open Welcome to the Jungle, enter “stage marketing” and your city. The first good one is enough.','Ouvre Welcome to the Jungle, saisis « stage marketing » et ta ville. La première qui te convient suffit.'],
     job:['Открой Welcome to the Jungle, введи «marketing junior» и свой город. Хватит первой подходящей.','Open Welcome to the Jungle, enter “marketing junior” and your city. The first good one is enough.','Ouvre Welcome to the Jungle, saisis « marketing junior » et ta ville. La première qui te convient suffit.']}],
    [['Выписать три требования','Write down three requirements','Noter trois exigences'],['Навыки или инструменты, например Canva, SEO или английский.','Skills or tools, such as Canva, SEO or English.','Des compétences ou des outils, par exemple Canva, SEO ou l’anglais.']],
    [['У каждого поставить «есть» или «пока нет»','Mark each one “have it” or “not yet”','Écrire « acquis » ou « pas encore » pour chacune'],['Всё, где «пока нет», и есть твой план: маршрут ведёт к этому.','Everything marked “not yet” is your plan: the route leads there.','Tout ce qui est « pas encore », c’est ton plan : le parcours t’y mène.']]],
   criteria:[['Ссылка на вакансию сохранена','The link to the ad is saved','Le lien de l’offre est enregistré'],['У трёх требований стоит «есть» или «пока нет»','Three requirements are marked “have it” or “not yet”','Trois exigences sont marquées « acquis » ou « pas encore »']],mat:{alternance:['lba'],stage:['wttj'],job:['wttj']}},
  {k:'jobs',key:1,type:'Practice',h:2,real:1,title:['Анализ 10 вакансий','Analyse 10 job ads','Analyser 10 offres'],
   why:['Увидеть, чего работодатели ждут от начинающего маркетолога.','See what employers expect from a junior marketer.','Voir ce que les employeurs attendent d’un profil junior en marketing.'],
   result:['Таблица: требования рынка и самооценка по каждому.','A table of market requirements with a self-assessment for each.','Un tableau des exigences du marché avec une auto-évaluation pour chacune.'],
   steps:[
    [['Найти 10 свежих вакансий','Find 10 recent job ads','Trouver 10 offres récentes'],{alternance:['Сайты: La bonne alternance, Welcome to the Jungle, HelloWork, LinkedIn. Запрос: «alternance marketing digital» и твой город или «télétravail». Только объявления за последние 30 дней.','Sites: La bonne alternance, Welcome to the Jungle, HelloWork, LinkedIn. Search “alternance marketing digital” plus your city or “télétravail”. Only ads from the last 30 days.','Sites : La bonne alternance, Welcome to the Jungle, HelloWork, LinkedIn. Recherche « alternance marketing digital » avec ta ville ou « télétravail ». Seulement les offres des 30 derniers jours.'],
     stage:['Сайты: Welcome to the Jungle, HelloWork, LinkedIn. Запрос: «stage marketing digital» и твой город или «télétravail». Только объявления за последние 30 дней.','Sites: Welcome to the Jungle, HelloWork, LinkedIn. Search “stage marketing digital” plus your city or “télétravail”. Only ads from the last 30 days.','Sites : Welcome to the Jungle, HelloWork, LinkedIn. Recherche « stage marketing digital » avec ta ville ou « télétravail ». Seulement les offres des 30 derniers jours.'],
     job:['Сайты: Welcome to the Jungle, HelloWork, LinkedIn. Запрос: «chargé de marketing junior» и твой город или «télétravail». Только объявления за последние 30 дней.','Sites: Welcome to the Jungle, HelloWork, LinkedIn. Search “chargé de marketing junior” plus your city or “télétravail”. Only ads from the last 30 days.','Sites : Welcome to the Jungle, HelloWork, LinkedIn. Recherche « chargé de marketing junior » avec ta ville ou « télétravail ». Seulement les offres des 30 derniers jours.']}],
    [['Выписать требования и инструменты','List requirements and tools','Relever les exigences et les outils'],['Одна вакансия — одна строка: компания, ссылка, требования, инструменты, языки.','One ad per row: company, link, requirements, tools, languages.','Une offre par ligne : entreprise, lien, exigences, outils, langues.']],
    [['Посчитать, что встречается чаще','Count what comes up most','Compter ce qui revient le plus'],['Второй лист: требование и в скольких вакансиях оно есть. Похожие формулировки объединить: SEO и référencement naturel — одно и то же.','Second sheet: each requirement and how many ads mention it. Merge similar wording: SEO and référencement naturel are the same.','Deuxième feuille : chaque exigence et le nombre d’offres où elle figure. Regrouper les formulations proches : SEO et référencement naturel, c’est pareil.']],
    [['Поставить самооценку','Rate yourself','S’auto-évaluer'],['Есть, частично или нет. «Есть» — только если можно показать работу или сертификат.','Yes, partly or no. “Yes” only if you can show a piece of work or a certificate.','Oui, en partie ou non. « Oui » seulement si tu peux montrer un travail ou un certificat.']]],
   criteria:[['10 вакансий со ссылками','10 ads with links','10 offres avec liens'],['У каждого требования посчитана частота и стоит самооценка','Each requirement has a count and a self-assessment','Chaque exigence a une fréquence et une auto-évaluation']],mat:{alternance:['lba'],stage:['wttj'],job:['wttj']}},
  {k:'schools',aim:'alternance',key:1,type:'Admin',h:2,real:1,skip:'school',title:['Список программ и сроки подачи','Programme list and application dates','Liste des formations et dates de candidature'],
   why:['Контракт alternance подписывают вместе с учебной программой, а у подачи свои даты.','An apprenticeship contract is tied to a study programme, and applications have their own dates.','Un contrat d’alternance est lié à une formation, et les candidatures ont leurs propres dates.'],
   result:['Таблица 5 и больше программ со сроками подачи.','A table of 5 or more programmes with application dates.','Un tableau d’au moins 5 formations avec les dates de candidature.'],
   steps:[
    [['Найти 5 и больше программ с alternance','Find 5 or more programmes with alternance','Trouver au moins 5 formations en alternance'],['Университеты, IAE, школы и CFA. M1 в университете ищи на Mon Master, остальные — на сайтах школ и La bonne alternance.','Universities, IAE, schools and CFA. For a university M1 use Mon Master; for the rest, school websites and La bonne alternance.','Universités, IAE, écoles et CFA. Pour un M1 à l’université, Mon Master ; pour le reste, les sites des écoles et La bonne alternance.']],
    [['Выписать даты и условия','Note dates and conditions','Noter les dates et les conditions'],['Столбцы: программа, город, ритм учёбы и работы, когда открыта подача, последний день, что нужно в досье. Даты сверить на официальном сайте.','Columns: programme, city, work-study rhythm, opening date, last day, documents needed. Check the dates on the official site.','Colonnes : formation, ville, rythme d’alternance, ouverture, dernier jour, pièces demandées. Vérifier les dates sur le site officiel.']]],
   criteria:[['5 и больше программ с alternance','5 or more programmes with alternance','Au moins 5 formations en alternance'],['У каждой записан последний день подачи','Each has its last application day noted','Le dernier jour de candidature est noté pour chacune']],mat:['monm','lba']},
  {k:'linkedin',cut:4,type:'Admin',h:1.5,real:1,skip:'cv',title:['Профиль LinkedIn','LinkedIn profile','Profil LinkedIn'],
   why:['Рекрутер смотрит LinkedIn вместе с CV.','Recruiters check LinkedIn along with your CV.','Le recruteur regarde LinkedIn en même temps que le CV.'],
   result:['Заполненный профиль на французском.','A complete profile in French.','Un profil complet en français.'],
   steps:[
    [['Заполнить фото и заголовок','Add a photo and headline','Ajouter une photo et un titre'],{alternance:['Пример заголовка: «Recherche alternance marketing digital, rentrée [année]».','Headline example: “Recherche alternance marketing digital, rentrée [année]”.','Exemple de titre : « Recherche alternance marketing digital, rentrée [année] ».'],stage:['Пример заголовка: «Recherche stage marketing digital, à partir de [mois]».','Headline example: “Recherche stage marketing digital, à partir de [mois]”.','Exemple de titre : « Recherche stage marketing digital, à partir de [mois] ».'],job:['Пример заголовка: «Marketing digital junior, disponible à partir de [mois]».','Headline example: “Marketing digital junior, disponible à partir de [mois]”.','Exemple de titre : « Marketing digital junior, disponible à partir de [mois] ».']}],
    [['Написать «О себе»','Write the About section','Rédiger la section « Infos »'],['4–6 строк: твоя учёба, что уже сделано, что ищешь.','4–6 lines: your studies, what you have done, what you are looking for.','4 à 6 lignes : ta formation, ce que tu as déjà fait, ce que tu recherches.']],
    [['Включить «Open to work»','Turn on Open to work','Activer « Open to work »'],{alternance:['Тип: alternance. Сертификаты добавляй по мере получения.','Type: apprenticeship. Add certificates as you earn them.','Type : alternance. Ajoute les certificats au fur et à mesure.'],stage:['Тип: стажировка. Сертификаты добавляй по мере получения.','Type: internship. Add certificates as you earn them.','Type : stage. Ajoute les certificats au fur et à mesure.'],job:['Тип: постоянная или временная работа. Сертификаты добавляй по мере получения.','Type: permanent or fixed-term job. Add certificates as you earn them.','Type : CDI ou CDD. Ajoute les certificats au fur et à mesure.']}]],
   criteria:[['Заполнены фото, заголовок, «О себе», образование и языки','Photo, headline, About, education and languages are filled in','Photo, titre, infos, formation et langues sont remplis'],['Включён «Open to work»','Open to work is on','« Open to work » est activé']],mat:['li']}]},
 {k:'content',art:'st5',short:['Контент','Content','Contenu'],title:['Контент и рассылки','Content and email','Contenu et emailing'],
  what:['посты, картинки, письмо','posts, visuals, newsletter','posts, visuels, newsletter'],
  goal:['Сделать то, что начинающему маркетологу поручают чаще всего: посты, картинки и рассылку.','Do what junior marketers are asked to do most: posts, visuals and a newsletter.','Réaliser ce qu’on confie le plus souvent à un junior : des posts, des visuels et une newsletter.'],
  topics:[['одна мысль на пост и понятный призыв','one idea per post and a clear call to action','une idée par post et un appel à l’action clair'],['тема письма, сегмент, открытия и клики','subject line, segment, opens and clicks','objet, segment, ouvertures et clics']],
  result:['Набор постов в одном стиле и отправленная рассылка с цифрами.','A set of posts in one style and a sent newsletter with its numbers.','Une série de posts dans un même style et une newsletter envoyée, chiffres à l’appui.'],
  tasks:[
  {k:'kit',show:['3 поста с картинками в одном стиле','3 posts with visuals in one style','3 posts avec visuels dans un même style'],key:1,type:'Portfolio',h:4,title:['Набор постов для одного бренда','A set of posts for one brand','Une série de posts pour une marque'],
   why:['Соцсети есть в 11 из 13 вакансий, которые мы сверили, картинки и макеты в 9.','Social media appears in 11 of the 13 job ads we checked, visuals in 9.','Les réseaux sociaux figurent dans 11 des 13 offres que nous avons étudiées, les visuels dans 9.'],
   result:['3 поста с картинками в одном стиле, один из них и на английском.','3 posts with visuals in one style, one of them also in English.','3 posts avec visuels dans un même style, dont un aussi en anglais.'],
   steps:[
    [['Выбрать бренд и аудиторию','Pick a brand and an audience','Choisir une marque et un public'],['Местный бизнес, клуб или своя идея. Одной фразой: для кого пишем и что человек должен сделать.','A local business, a club or your own idea. In one sentence: who it is for and what they should do.','Un commerce local, une association ou ton idée. En une phrase : pour qui, et quelle action attendre.']],
    [['Написать 3 текста','Write 3 texts','Écrire 3 textes'],['Первые варианты можно попросить у ИИ, но факты проверь, а текст перепиши своими словами. Один пост сделай и на английском.','You can ask an AI tool for first drafts, but check the facts and rewrite in your own words. Do one post in English too.','Tu peux demander un premier jet à une IA, mais vérifie les faits et réécris avec tes mots. Fais aussi un post en anglais.']],
    [['Сделать 3 картинки','Make 3 visuals','Créer 3 visuels'],['В Canva: одни и те же два цвета и один шрифт. Картинки свои или с разрешённой лицензией.','In Canva: the same two colours and one font. Use your own images or ones you are licensed to use.','Dans Canva : les deux mêmes couleurs et une seule police. Images à toi ou sous licence autorisée.']],
    [['Собрать в один PDF','Put it all in one PDF','Réunir le tout dans un PDF'],['Подписать «projet personnel» и добавить, где помогал ИИ.','Label it “projet personnel” and say where AI helped.','Indiquer « projet personnel » et préciser où l’IA a aidé.']]],
   criteria:[['3 поста: текст, картинка и призыв к действию','3 posts with text, visual and call to action','3 posts avec texte, visuel et appel à l’action'],['Один стиль на всех картинках','One style across all visuals','Un même style pour tous les visuels'],['Один пост есть и на английском','One post is also in English','Un des posts existe aussi en anglais']],mat:['canva']},
  {k:'mailCourse',cut:6,course:1,type:'Learning',h:2,skip:'mailing',title:['Курс Brevo по рассылкам','Brevo email marketing course','Cours d’emailing Brevo'],
   gives:['Как собирать список, писать темы писем и читать цифры. Бесплатно, около 2 часов, есть сертификат.','How to build a list, write subject lines and read the numbers. Free, about 2 hours, with a certificate.','Constituer une liste, écrire un objet, lire les chiffres. Gratuit, environ 2 heures, avec certificat.'],mat:['brevoc']},
  {k:'news',show:['Рассылка с открытиями и кликами','A newsletter with its opens and clicks','Une newsletter avec ouvertures et clics'],key:1,type:'Portfolio',h:3.5,real:1,title:['Рассылка в Brevo','A newsletter in Brevo','Une newsletter avec Brevo'],
   why:['Рассылки упомянуты во всех 13 вакансиях, которые мы сверили.','Email appears in all 13 job ads we checked.','L’emailing figure dans les 13 offres que nous avons étudiées.'],
   result:['Отправленное письмо, открытия, клики и один вывод.','A sent email, its opens and clicks, and one conclusion.','Un e-mail envoyé, ses ouvertures, ses clics et une conclusion.'],
   steps:[
    [['Собрать список с согласия','Build a list with consent','Constituer une liste avec accord'],['5–10 знакомых, которые сами согласились. Чужие адреса без согласия брать нельзя: это RGPD.','5–10 people you know who agreed. Never add addresses without consent: that is GDPR.','5 à 10 proches qui ont donné leur accord. Jamais d’adresse sans consentement : c’est le RGPD.']],
    [['Собрать письмо','Build the email','Créer l’e-mail'],['Две темы на выбор, одна мысль, одна кнопка, ссылка отписки. Подойдёт пост из прошлой задачи.','Two subject lines to choose from, one idea, one button, an unsubscribe link. You can reuse a post from the last task.','Deux objets au choix, une idée, un bouton, un lien de désinscription. Tu peux reprendre un post de la tâche précédente.']],
    [['Проверить и отправить','Test and send','Tester et envoyer'],['Сначала себе: ссылки, ошибки, вид на телефоне. Потом всему списку.','Send it to yourself first: links, typos, look on a phone. Then to the list.','D’abord à toi : liens, fautes, affichage sur mobile. Puis à toute la liste.']],
    [['Через 2 дня записать цифры','Note the numbers after 2 days','Noter les chiffres après 2 jours'],['Доставлено, открыто, нажали. Один вывод: что поменять в следующем письме.','Delivered, opened, clicked. One conclusion: what to change next time.','Délivrés, ouverts, cliqués. Une conclusion : quoi changer la prochaine fois.']]],
   criteria:[['Письмо отправлено людям, которые согласились','The email went to people who agreed','L’e-mail est parti à des personnes d’accord'],['Есть кнопка и ссылка отписки','It has a button and an unsubscribe link','Il contient un bouton et un lien de désinscription'],['Записаны открытия, клики и вывод','Opens, clicks and a conclusion are noted','Ouvertures, clics et conclusion sont notés']],mat:['brevo']}]},
 {k:'ga',art:'st1',short:['Аналитика','Analytics','Analyse'],title:['Веб-аналитика','Web analytics','Analyse web'],
  what:['GA4, выводы с цифрами','GA4, conclusions with numbers','GA4, conclusions chiffrées'],
  goal:['Научиться читать данные сайта и делать выводы с цифрами.','Learn to read site data and draw conclusions with numbers.','Apprendre à lire les données d’un site et à en tirer des conclusions chiffrées.'],
  topics:[['события, отчёты, воронки в GA4','events, reports and funnels in GA4','événements, rapports et entonnoirs dans GA4'],['вывод: цифра, смысл, действие','conclusion: number, meaning, action','conclusion : chiffre, sens, action']],
  result:['Отчёт по реальному интернет-магазину для портфолио.','A report on a real online shop for your portfolio.','Un rapport sur une vraie boutique en ligne pour le portfolio.'],
  tasks:[
  {k:'gaCourse',key:1,course:1,type:'Learning',h:5,skip:'ga',title:['Курс Google Analytics (GA4)','Google Analytics course (GA4)','Cours Google Analytics (GA4)'],
   gives:['Основы GA4 и сертификат Google. Это одно из частых требований в вакансиях.','GA4 basics and a Google certificate, a frequent requirement in job ads.','Les bases de GA4 et un certificat Google, souvent demandé dans les offres.'],mat:['ga4']},
  {k:'gaDemo',show:['Отчёт по данным магазина в GA4','A report on shop data in GA4','Un rapport sur les données d’une boutique dans GA4'],key:1,type:'Practice',h:2.5,title:['Отчёт по демо-магазину GA4','Report on the GA4 demo shop','Rapport sur la boutique démo GA4'],
   why:['Показать работодателю, что ты умеешь делать выводы из данных.','Show an employer you can draw conclusions from data.','Montrer à un employeur que tu sais tirer des conclusions des données.'],
   result:['Отчёт на страницу: 5 отчётов, слабое место воронки, 3 вывода и рекомендация.','A one-page report: 5 reports, the weak point of the funnel, 3 conclusions and a recommendation.','Un rapport d’une page : 5 rapports, le point faible de l’entonnoir, 3 conclusions et une recommandation.'],
   steps:[
    [['Открыть демо-аккаунт GA4','Open the GA4 demo account','Ouvrir le compte de démonstration GA4'],['Нужен только Google-аккаунт. Внутри данные настоящего магазина Google.','You only need a Google account. It holds data from the real Google shop.','Il suffit d’un compte Google. Il contient les données de la vraie boutique Google.']],
    [['Снять 5 отчётов за 28 дней','Capture 5 reports over 28 days','Capturer 5 rapports sur 28 jours'],['Трафик, события, страницы, покупки, технологии. На каждом подписать главную метрику.','Traffic, events, pages, purchases, tech. Label the main metric on each.','Trafic, événements, pages, achats, technologies. Indiquer la métrique principale sur chacun.']],
    [['Найти шаг с самым большим отвалом','Find the step with the biggest drop-off','Trouver l’étape où l’abandon est le plus fort'],['«Исследования», затем «Воронка»: просмотр товара, корзина, оформление, покупка.','Explore, then Funnel: product view, cart, checkout, purchase.','« Explorer », puis « Entonnoir » : vue produit, panier, paiement, achat.']],
    [['Написать 3 вывода и рекомендацию','Write 3 conclusions and a recommendation','Rédiger 3 conclusions et une recommandation'],['Каждый вывод: цифра, что она значит, что сделать.','Each conclusion: the number, what it means, what to do.','Chaque conclusion : le chiffre, ce qu’il signifie, quoi faire.']]],
   criteria:[['5 отчётов с подписанной метрикой и периодом','5 reports with metric and period labelled','5 rapports avec métrique et période indiquées'],['Назван шаг воронки с самым большим отвалом','The funnel step with the biggest drop-off is named','L’étape avec le plus fort abandon est identifiée'],['Три вывода с цифрами и одна рекомендация','Three conclusions with numbers and one recommendation','Trois conclusions chiffrées et une recommandation']],mat:['ga4demo']}]},
 {k:'seo',art:'st4',title:['SEO','SEO','SEO'],
  what:['аудит реального сайта','audit of a real site','audit d’un vrai site'],
  goal:['Освоить основы SEO и сделать первую работу для реального бизнеса.','Learn SEO basics and do a first piece of work for a real business.','Acquérir les bases du SEO et réaliser un premier travail pour une vraie entreprise.'],
  topics:[['скорость, ошибки, поисковые запросы','speed, errors, search queries','vitesse, erreurs, requêtes'],['рекомендации по приоритету','recommendations by priority','recommandations par priorité']],
  result:['PDF-аудит местного бизнеса, который не стыдно показать.','A PDF audit of a local business you can show with confidence.','Un audit PDF d’une entreprise locale que tu peux montrer avec assurance.'],
  tasks:[
  {k:'seoCourse',key:1,course:1,type:'Learning',h:4,skip:'seo',title:['Курс Semrush SEO Fundamentals','Semrush SEO Fundamentals course','Cours Semrush SEO Fundamentals'],
   gives:['Как работает поиск, техническое SEO и ключевые запросы. Нужно для аудита.','How search works, technical SEO and keywords. You need it for the audit.','Le fonctionnement de la recherche, le SEO technique et les mots-clés. Utile pour l’audit.'],mat:['semrush']},
  {k:'audit',show:['SEO-аудит местного бизнеса','An SEO audit of a local business','Un audit SEO d’une entreprise locale'],key:1,type:'Portfolio',h:8,real:1,title:['SEO-аудит местного бизнеса','SEO audit of a local business','Audit SEO d’une entreprise locale'],
   why:['Главная работа портфолио и повод для разговора с работодателем.','The main portfolio piece and a conversation starter with employers.','La pièce maîtresse du portfolio et un sujet de conversation avec les employeurs.'],
   result:['PDF на 8–12 слайдов с рекомендациями по приоритету.','An 8–12 slide PDF with prioritised recommendations.','Un PDF de 8 à 12 diapositives avec des recommandations par priorité.'],
   steps:[
    [['Выбрать бизнес и спросить согласие','Pick a business and ask for consent','Choisir une entreprise et demander son accord'],['Кафе, магазин или школа с сайтом. Нет ответа — подписать «аудит по открытым данным».','A café, shop or school with a website. No reply? Label it “audit based on public data”.','Un café, une boutique ou une école avec un site. Sans réponse, indiquer « audit sur données publiques ».']],
    [['Проверить сайт','Check the site','Analyser le site'],['Скорость на телефоне, 5 технических ошибок, 10 запросов с частотой, 3 конкурента.','Mobile speed, 5 technical errors, 10 queries with volume, 3 competitors.','Vitesse sur mobile, 5 erreurs techniques, 10 requêtes avec volume, 3 concurrents.']],
    [['Собрать PDF','Build the PDF','Monter le PDF'],['По материалу «Структура SEO-аудита». Рекомендации отсортировать: эффект и трудоёмкость.','Follow the SEO audit structure material. Sort recommendations by impact and effort.','Suivre le document sur la structure de l’audit SEO. Trier les recommandations selon l’effet et l’effort.']],
    [['Отправить владельцу','Send it to the owner','L’envoyer au propriétaire'],['Попросить одну-две фразы отзыва: они пригодятся в портфолио.','Ask for one or two sentences of feedback: useful for your portfolio.','Demander une ou deux phrases d’avis : utiles pour le portfolio.']]],
   criteria:[['Скорость, 5 ошибок, 10 запросов и 3 конкурента разобраны','Speed, 5 errors, 10 queries and 3 competitors covered','Vitesse, 5 erreurs, 10 requêtes et 3 concurrents analysés'],['Рекомендации с приоритетом и итоги на одном слайде','Prioritised recommendations and a one-slide summary','Recommandations priorisées et synthèse sur une diapositive'],['Есть согласие владельца или пометка «по открытым данным»','Owner’s consent or a “public data” label','Accord du propriétaire ou mention « données publiques »']],mat:['audit','psi','semrush']}]},
 {k:'file',art:'st7',title:['Досье','Application file','Dossier'],
  what:['CV, письмо, заявки','CV, letter, applications','CV, lettre, candidatures'],
  goal:['Собрать CV и письмо, с которыми можно подавать заявки.','Prepare a CV and letter ready for applications.','Préparer un CV et une lettre prêts pour les candidatures.'],
  topics:[['CV на одну страницу','a one-page CV','un CV d’une page'],['письмо под конкретного адресата','a letter for a specific reader','une lettre pour un destinataire précis']],
  result:['CV и письмо на французском.','A CV and letter in French.','Un CV et une lettre en français.'],
  tasks:[
  {k:'cv',key:1,type:'Portfolio',h:4,hKnown:['cv',1.5],real:1,title:['CV и мотивационное письмо','CV and cover letter','CV et lettre de motivation'],
   why:{alternance:['Без них не подать ни в школу, ни в компанию.','You cannot apply to a school or a company without them.','Sans eux, impossible de postuler à une école ou à une entreprise.'],stage:['Без них на стажировку не откликнуться.','You cannot apply for an internship without them.','Sans eux, impossible de postuler à un stage.'],job:['Без них на вакансию не откликнуться.','You cannot apply for a job without them.','Sans eux, impossible de postuler à un emploi.']},
   result:['CV на одну страницу и письмо на французском.','A one-page CV and a letter in French.','Un CV d’une page et une lettre en français.'],
   steps:[
    [['Собрать или обновить CV','Write or update the CV','Rédiger ou actualiser le CV'],['Одна страница, 3 и больше фактов с цифрами или сертификатами, ключевые слова из разбора вакансий.','One page, 3 or more facts with numbers or certificates, keywords from the job ad analysis.','Une page, au moins 3 faits avec chiffres ou certificats, mots-clés tirés de l’analyse des offres.']],
    [['Написать основу письма','Write a base letter','Rédiger une lettre de base'],['Почему вы, что я умею, что я принесу. Потом менять под каждого адресата.','Why you, what I can do, what I will bring. Then adapt it for each reader.','Pourquoi vous, ce que je sais faire, ce que j’apporte. Ensuite, l’adapter à chaque destinataire.']],
    [['Дать прочитать','Have it read','Faire relire'],['Тому, кто хорошо пишет по-французски. Исправить ошибки.','By someone who writes French well. Fix the mistakes.','Par quelqu’un qui écrit bien en français. Corriger les fautes.']]],
   criteria:[['CV на одной странице с 3 и больше фактами','One-page CV with 3 or more facts','CV d’une page avec au moins 3 faits'],['Письмо не длиннее страницы','Letter of one page at most','Lettre d’une page maximum']],mat:['cvl']},
  {k:'apply',aim:'alternance',key:1,apply:1,type:'Admin',h:4,real:1,skip:'school',title:['Подать заявки в программы','Apply to programmes','Candidater aux formations'],
   why:['Без места в программе контракт alternance не подписать.','Without a place in a programme you cannot sign an apprenticeship contract.','Sans place dans une formation, impossible de signer un contrat d’alternance.'],
   result:['Поданные заявки и подтверждения.','Submitted applications and confirmations.','Candidatures envoyées et confirmations.'],
   steps:[
    [['Сверить даты ещё раз','Check the dates again','Revérifier les dates'],['На официальном сайте каждой программы.','On each programme’s official site.','Sur le site officiel de chaque formation.']],
    [['Загрузить досье','Upload your file','Déposer le dossier'],['CV, письмо под программу, оценки. На Mon Master заявки на alternance подают отдельно от обычных.','CV, a letter for the programme, transcripts. On Mon Master, apprenticeship applications are separate from standard ones.','CV, lettre adaptée, relevés de notes. Sur Mon Master, les candidatures en alternance sont distinctes des autres.']],
    [['Подать с запасом','Apply early','Candidater en avance'],['За несколько дней до конца приёма. Подтверждение положить в рюкзак.','A few days before the deadline. Put the confirmation in your backpack.','Quelques jours avant la clôture. Ranger la confirmation dans le sac à dos.']]],
   criteria:[['Заявки поданы до конца приёма','Applications submitted before the deadline','Candidatures envoyées avant la clôture'],['Подтверждения лежат в рюкзаке','Confirmations are in the backpack','Les confirmations sont dans le sac à dos']],mat:['monm','cvl']}]},
 {k:'ads',art:'st2',short:['Реклама','Ads','Publicité'],title:['Поисковая реклама','Search advertising','Publicité search'],
  what:['Google Ads','Google Ads','Google Ads'],
  goal:['Научиться собирать поисковую кампанию.','Learn to build a search campaign.','Apprendre à construire une campagne search.'],
  topics:[['ключевые слова и ставки','keywords and bids','mots-clés et enchères'],['объявления и бюджет','ads and budget','annonces et budget']],
  result:['Структура кампании, посчитанная до кликов.','A campaign structure worked out down to clicks.','Une structure de campagne chiffrée jusqu’aux clics.'],
  tasks:[
  {k:'adsCourse',cut:3,course:1,type:'Learning',h:5,skip:'ads',title:['Курс Google Ads Search','Google Ads Search course','Cours Google Ads Search'],
   gives:['Поисковые кампании, ключевые слова, ставки и сертификат Google.','Search campaigns, keywords, bids and a Google certificate.','Campagnes search, mots-clés, enchères et un certificat Google.'],mat:['ads']},
  {k:'camp',show:['Структура кампании Google Ads','A Google Ads campaign structure','Une structure de campagne Google Ads'],cut:2,type:'Practice',h:2.5,title:['Структура тестовой кампании','Test campaign structure','Structure d’une campagne test'],
   why:['Собрать кампанию как на работе, но без запуска и денег.','Build a campaign as you would at work, without launching or spending.','Construire une campagne comme au travail, sans la lancer ni dépenser.'],
   result:['Таблица: ключевые слова, объявления, бюджет.','A table: keywords, ads, budget.','Un tableau : mots-clés, annonces, budget.'],
   steps:[
    [['Подобрать 15–20 ключевых слов','Pick 15–20 keywords','Choisir 15 à 20 mots-clés'],['Для бизнеса из аудита, в Keyword Planner. Кампанию не запускать и оплату не вводить.','For the business from your audit, in Keyword Planner. Do not launch the campaign or enter payment details.','Pour l’entreprise de l’audit, dans Keyword Planner. Ne pas lancer la campagne ni saisir de paiement.']],
    [['Написать 2 объявления','Write 2 ads','Rédiger 2 annonces'],['Заголовки до 30 знаков, описания до 90.','Headlines up to 30 characters, descriptions up to 90.','Titres de 30 caractères maximum, descriptions de 90.']],
    [['Посчитать бюджет','Work out the budget','Calculer le budget'],['Клики в день = бюджет, делённый на цену клика. Подписать «simulation».','Clicks per day = budget divided by cost per click. Label it “simulation”.','Clics par jour = budget divisé par le coût par clic. Indiquer « simulation ».']]],
   criteria:[['15–20 слов в двух группах и 5 минус-слов','15–20 keywords in two groups and 5 negative keywords','15 à 20 mots-clés en deux groupes et 5 mots-clés à exclure'],['2 объявления в лимитах, посчитаны клики','2 ads within limits, clicks worked out','2 annonces dans les limites, clics calculés']],mat:['kp','camp']}]},
 {k:'project',art:'st6',short:['Проект','Project','Projet'],title:['Свой проект','Your own project','Ton projet'],
  what:['страница, счётчик, контент','page, tracking, content','page, suivi, contenu'],
  goal:['Запустить настоящую страницу и увидеть на ней первые цифры.','Launch a real page and see its first numbers.','Lancer une vraie page et voir ses premiers chiffres.'],
  topics:[['предложение одной фразой','an offer in one sentence','une offre en une phrase'],['форма, согласие RGPD, аналитика','form, GDPR consent, analytics','formulaire, consentement RGPD, analyse']],
  result:['Работающая страница с заявками, которые видно в GA4.','A live page with sign-ups visible in GA4.','Une page en ligne avec des inscriptions visibles dans GA4.'],
  tasks:[
  {k:'landing',show:['Своя страница с формой','Your own page with a form','Ta propre page avec un formulaire'],key:1,type:'Portfolio',h:6,real:1,title:['Страница с одной кнопкой','A page with one button','Une page avec un seul bouton'],
   why:['Живой проект убеждает сильнее сертификатов.','A live project is more convincing than certificates.','Un projet en ligne convainc plus que des certificats.'],
   result:['Опубликованная страница с работающей формой.','A published page with a working form.','Une page publiée avec un formulaire qui fonctionne.'],
   steps:[
    [['Выбрать тему','Choose a topic','Choisir un sujet'],['Своя идея, клуб, знакомый мастер или бизнес из аудита.','Your own idea, a club, a craftsperson you know or the business from your audit.','Ton idée, une association, un artisan que tu connais ou l’entreprise de l’audit.']],
    [['Написать предложение одной фразой','Write the offer in one sentence','Écrire l’offre en une phrase'],['Кому, что получит, без какой трудности. И три выгоды.','For whom, what they get, without what difficulty. Plus three benefits.','Pour qui, quel bénéfice, sans quelle difficulté. Et trois avantages.']],
    [['Собрать страницу с формой','Build the page with a form','Créer la page avec un formulaire'],['Carrd или похожий конструктор. Галочка согласия RGPD и страница конфиденциальности.','Carrd or a similar builder. Add a GDPR consent box and a privacy page.','Carrd ou un outil similaire. Case de consentement RGPD et page de confidentialité.']],
    [['Проверить с телефона','Check on a phone','Vérifier sur téléphone'],['Всё читается, форма отправляется.','Everything is readable and the form sends.','Tout est lisible et le formulaire s’envoie.']]],
   criteria:[['Страница открывается по ссылке, форма работает','The page opens by link and the form works','La page s’ouvre par lien et le formulaire fonctionne'],['Есть согласие RGPD и страница конфиденциальности','GDPR consent and a privacy page are in place','Consentement RGPD et page de confidentialité présents']],mat:['carrd']},
  {k:'track',key:1,type:'Practice',h:3,real:1,title:['Счётчик GA4 и метки UTM','GA4 tracking and UTM tags','Suivi GA4 et balises UTM'],
   why:['Без цифр проект не покажешь как результат.','Without numbers, a project is not a result.','Sans chiffres, un projet n’est pas un résultat.'],
   result:['GA4 видит визиты и заявки.','GA4 records visits and sign-ups.','GA4 enregistre les visites et les inscriptions.'],
   steps:[
    [['Подключить GA4','Connect GA4','Connecter GA4'],['Через Google Tag Manager или напрямую, если конструктор умеет.','Through Google Tag Manager, or directly if your builder supports it.','Via Google Tag Manager, ou directement si l’outil le permet.']],
    [['Настроить событие заявки','Set up the sign-up event','Configurer l’événement d’inscription'],['generate_lead при отправке формы. Проверить тестовой заявкой в DebugView.','generate_lead when the form is sent. Test it in DebugView.','generate_lead à l’envoi du formulaire. Tester dans DebugView.']],
    [['Сделать ссылки с UTM','Create UTM links','Créer des liens UTM'],['Для двух-трёх каналов, где расскажешь о странице.','For the two or three channels where you will share the page.','Pour les deux ou trois canaux où tu partageras la page.']]],
   criteria:[['Тестовая заявка видна в GA4','A test sign-up shows in GA4','Une inscription test apparaît dans GA4'],['Ссылки с UTM для двух и больше каналов','UTM links for two or more channels','Liens UTM pour au moins deux canaux']],mat:['gtm','utm']},
  {k:'posts',key:1,type:'Practice',h:3,real:1,skip:'social',title:['4 поста и разбор цифр','4 posts and their numbers','4 publications et leurs chiffres'],
   why:['Привести на страницу первых людей и понять, что сработало.','Bring the first people to your page and see what worked.','Amener les premiers visiteurs sur la page et voir ce qui a marché.'],
   result:['4 публикации и вывод с цифрами.','4 posts and a conclusion with numbers.','4 publications et une conclusion chiffrée.'],
   steps:[
    [['Составить план на 2 недели','Plan two weeks','Planifier deux semaines'],['4 темы, канал и дата. Пиши только правду о проекте.','4 topics, channel and date. Only write what is true about the project.','4 sujets, canal et date. N’écris que la vérité sur le projet.']],
    [['Опубликовать со ссылками UTM','Publish with UTM links','Publier avec des liens UTM'],['LinkedIn и ещё один канал.','LinkedIn and one more channel.','LinkedIn et un autre canal.']],
    [['Записать охват, реакции, визиты','Note reach, reactions, visits','Noter portée, réactions, visites'],['Через 7 дней после последнего поста. Один вывод.','7 days after the last post. One conclusion.','7 jours après la dernière publication. Une conclusion.']]],
   criteria:[['Опубликованы 4 поста','4 posts published','4 publications en ligne'],['Записаны цифры и вывод','Numbers and a conclusion noted','Chiffres et conclusion notés']],mat:['utm']}]},
 {k:'search',art:'st8',short:['Отклики','Applying','Candidater'],title:['Портфолио и отклики','Portfolio and applications','Portfolio et candidatures'],
  what:['кейс, 30 компаний, отклики','case study, 30 companies, applications','étude de cas, 30 entreprises, candidatures'],
  goal:['Собрать работы в портфолио и начать разговор с компаниями.','Put your work into a portfolio and start talking to companies.','Réunir tes travaux dans un portfolio et entrer en contact avec des entreprises.'],
  topics:[['кейс с цифрами','a case study with numbers','une étude de cas chiffrée'],['отклик под компанию','an application written for the company','une candidature adaptée à l’entreprise']],
  result:['Портфолио, список 30 компаний и 15 откликов.','A portfolio, a list of 30 companies and 15 applications.','Un portfolio, une liste de 30 entreprises et 15 candidatures.'],
  tasks:[
  {k:'case',show:['Кейс проекта с цифрами','A project case study with numbers','Une étude de cas chiffrée'],key:1,type:'Portfolio',h:4,real:1,title:['Кейс проекта и портфолио','Project case study and portfolio','Étude de cas et portfolio'],
   why:['Работодателю нужно показать, что ты умеешь, за пару минут.','You need to show an employer what you can do in a couple of minutes.','Il faut montrer à un employeur ce que tu sais faire en deux minutes.'],
   result:['Кейс на 1–2 страницы и 3 работы в портфолио.','A 1–2 page case study and 3 pieces in the portfolio.','Une étude de cas de 1 à 2 pages et 3 travaux dans le portfolio.'],
   steps:[
    [['Описать проект по шаблону','Describe the project using the template','Décrire le projet avec le modèle'],['Задача, что сделано, цифры, выводы.','Task, what was done, numbers, conclusions.','Mission, actions, chiffres, conclusions.']],
    [['Выбрать 3 работы','Pick 3 pieces','Choisir 3 travaux'],['Например: набор постов, рассылка, SEO-аудит, страница. Учебное подписать как учебное.','For example: set of posts, newsletter, SEO audit, page. Label practice work as practice.','Par exemple : série de posts, newsletter, audit SEO, page. Indiquer ce qui est un exercice.']],
    [['Открыть по ссылке','Share by link','Partager par lien'],['PDF или страница. Ссылку добавить в CV и LinkedIn.','A PDF or a page. Add the link to your CV and LinkedIn.','Un PDF ou une page. Ajouter le lien au CV et à LinkedIn.']]],
   criteria:[['Кейс с 2 и больше цифрами','Case study with 2 or more numbers','Étude de cas avec au moins 2 chiffres'],['3 работы открываются по ссылке','3 pieces open by link','3 travaux accessibles par lien']],mat:['case']},
  {k:'list',key:1,type:'Admin',h:3,real:1,title:['Список 30 компаний','List of 30 companies','Liste de 30 entreprises'],
   why:['Поиск компании — это много разговоров, нужен запас.','Finding a company takes many conversations, so you need plenty of leads.','Trouver une entreprise demande beaucoup d’échanges, il faut de la réserve.'],
   result:['Таблица 30 компаний с контактами.','A table of 30 companies with contacts.','Un tableau de 30 entreprises avec contacts.'],
   steps:[
    [['Собрать 30 компаний','Collect 30 companies','Réunir 30 entreprises'],{alternance:['La bonne alternance, LinkedIn, список партнёров школы, знакомые.','La bonne alternance, LinkedIn, the school’s partner list, people you know.','La bonne alternance, LinkedIn, partenaires de l’école, connaissances.'],stage:['Welcome to the Jungle, LinkedIn, список партнёров школы, знакомые.','Welcome to the Jungle, LinkedIn, the school’s partner list, people you know.','Welcome to the Jungle, LinkedIn, partenaires de l’école, connaissances.'],job:['Welcome to the Jungle, HelloWork, LinkedIn, знакомые.','Welcome to the Jungle, HelloWork, LinkedIn, people you know.','Welcome to the Jungle, HelloWork, LinkedIn, connaissances.']}],
    [['Найти человека, а не общий адрес','Find a person, not a general address','Trouver une personne, pas une adresse générique'],['Имя, должность, ссылка на профиль.','Name, position, profile link.','Nom, fonction, lien vers le profil.']]],
   criteria:[['30 компаний: сайт, контакт, почему подходит','30 companies: site, contact, why it fits','30 entreprises : site, contact, pourquoi elle convient']],mat:{alternance:['lba'],stage:['wttj'],job:['wttj']}},
  {k:'send',key:1,type:'Practice',h:5,real:1,title:['15 откликов','15 applications','15 candidatures'],
   why:['Ответят не все, поэтому нужны регулярные отклики.','Not everyone replies, so keep applying regularly.','Tout le monde ne répond pas, il faut candidater régulièrement.'],
   result:['15 откликов с датой и статусом.','15 applications with date and status.','15 candidatures avec date et statut.'],
   steps:[
    [['Написать под каждую компанию','Write for each company','Écrire à chaque entreprise'],['Одна фраза о компании и одна о том, чем поможешь. Приложить CV и ссылку на портфолио.','One sentence about the company and one about how you can help. Attach your CV and portfolio link.','Une phrase sur l’entreprise et une sur ce que tu peux apporter. Joindre le CV et le lien du portfolio.']],
    [['Вести таблицу','Keep a table','Tenir un tableau'],['Компания, дата, канал, статус, следующий шаг.','Company, date, channel, status, next step.','Entreprise, date, canal, statut, prochaine étape.']]],
   criteria:[['15 откликов с датой и статусом','15 applications with date and status','15 candidatures avec date et statut'],['Письмо адаптировано под компанию','The letter is adapted to each company','La lettre est adaptée à chaque entreprise']],mat:{alternance:['mail','lba'],stage:['mail','wttj'],job:['mail','wttj']}},
  {k:'mock',cut:5,type:'Practice',h:3,skip:'talk',title:['Рассказ о себе и 2 пробных собеседования','Self-introduction and 2 mock interviews','Présentation et 2 entretiens d’entraînement'],
   why:['Потренироваться там, где отказ не страшен.','Practise where a refusal does not matter.','S’entraîner là où un refus est sans conséquence.'],
   result:['Рассказ о себе на 2 минуты и заметки по собеседованиям.','A 2-minute self-introduction and interview notes.','Une présentation de 2 minutes et des notes d’entretien.'],
   steps:[
    [['Подготовить рассказ на 2 минуты','Prepare a 2-minute introduction','Préparer une présentation de 2 minutes'],['Кто я, что умею (2 факта), что ищу, вопрос собеседнику. Записать на телефон и переслушать.','Who I am, what I can do (2 facts), what I want, a question for them. Record it and listen back.','Qui je suis, ce que je sais faire (2 faits), ce que je cherche, une question. S’enregistrer et réécouter.']],
    [['Провести 2 пробных собеседования','Do 2 mock interviews','Faire 2 entretiens d’entraînement'],['С другом, в карьерном центре или в компании не из первых в списке.','With a friend, a career centre or a company lower on your list.','Avec un ami, un service carrière ou une entreprise moins prioritaire.']]],
   criteria:[['Рассказ не длиннее 2 минут','Introduction of 2 minutes at most','Présentation de 2 minutes maximum'],['Записаны трудные вопросы и что улучшить','Hard questions and improvements noted','Questions difficiles et améliorations notées']],mat:[]}]},
 {k:'contract',art:'st9',title:{alternance:['Контракт','Contract','Contrat'],stage:['Стажировка','Internship','Stage'],job:['Первая работа','First job','Premier emploi']},minDays:42,
  what:['собеседования, договор','interviews, contract','entretiens, contrat'],
  goal:['Довести разговоры с компаниями до подписанного договора.','Take the conversations with companies through to a signed contract.','Mener les échanges avec les entreprises jusqu’à la signature.'],
  topics:[['напоминания и собеседования','follow-ups and interviews','relances et entretiens'],{alternance:['документы школы и компании','school and company paperwork','documents de l’école et de l’entreprise'],stage:['convention de stage','convention de stage','convention de stage'],job:['условия договора','contract terms','conditions du contrat']}],
  result:{alternance:['Подписанный contrat d’apprentissage или contrat de professionnalisation.','A signed contrat d’apprentissage or contrat de professionnalisation.','Un contrat d’apprentissage ou de professionnalisation signé.'],stage:['Подписанная convention de stage.','A signed convention de stage.','Une convention de stage signée.'],job:['Подписанный трудовой договор.','A signed employment contract.','Un contrat de travail signé.']},
  tasks:[
  {k:'funnel',key:1,type:'Practice',h:6,real:1,title:['Напоминания и собеседования','Follow-ups and interviews','Relances et entretiens'],
   why:['Многие ответы приходят только после напоминания.','Many replies only come after a follow-up.','Beaucoup de réponses n’arrivent qu’après une relance.'],
   result:['Таблица: отклик, ответ, собеседование, предложение.','A table: application, reply, interview, offer.','Un tableau : candidature, réponse, entretien, proposition.'],
   steps:[
    [['Напомнить через 7 дней','Follow up after 7 days','Relancer après 7 jours'],['Коротко и вежливо, по шаблону.','Short and polite, using the template.','Court et poli, avec le modèle.']],
    [['Каждую неделю добавлять 3 компании','Add 3 companies every week','Ajouter 3 entreprises chaque semaine'],['Чтобы поиск не останавливался, пока ждёшь ответов.','So the search keeps moving while you wait for replies.','Pour que la recherche continue en attendant les réponses.']],
    [['После собеседования записать вывод','Note a takeaway after each interview','Noter un bilan après chaque entretien'],['Что спросили, где было трудно, что исправить.','What they asked, what was hard, what to fix.','Les questions, les difficultés, ce qu’il faut améliorer.']]],
   criteria:[['У каждого отклика есть статус и следующий шаг','Every application has a status and next step','Chaque candidature a un statut et une prochaine étape'],['Прошло хотя бы одно собеседование','At least one interview took place','Au moins un entretien a eu lieu']],mat:['mail']},
  {k:'sign',aim:'alternance',key:1,lock:1,type:'Admin',h:2,real:1,title:['Подписать контракт','Sign the contract','Signer le contrat'],
   why:['Это и есть цель маршрута.','This is the goal of the route.','C’est le but du parcours.'],
   result:['Подписанный контракт alternance.','A signed apprenticeship contract.','Un contrat d’alternance signé.'],
   steps:[
    [['Согласовать ритм и даты','Agree on rhythm and dates','Convenir du rythme et des dates'],['Дни учёбы и работы у школы и компании совпадают. Контракт обычно может начаться не раньше чем за 3 месяца до начала учёбы: уточнить в школе.','School and work days match on both sides. A contract can usually start no earlier than 3 months before classes: check with the school.','Les jours d’école et de travail concordent. Le contrat peut en général débuter au plus tôt 3 mois avant les cours : vérifier avec l’école.']],
    [['Проверить условия и подписать','Check the terms and sign','Vérifier les conditions et signer'],['Должность, зарплата, адрес, наставник. Непонятное спросить до подписи.','Position, pay, address, mentor. Ask about anything unclear before signing.','Poste, salaire, adresse, maître d’apprentissage. Poser les questions avant de signer.']],
    [['Передать документы в школу','Send the documents to the school','Transmettre les documents à l’école'],['Копию положить в рюкзак.','Keep a copy in your backpack.','Garder une copie dans le sac à dos.']]],
   criteria:[['Контракт подписан','The contract is signed','Le contrat est signé'],['Документы переданы в школу','The documents are with the school','Les documents sont transmis à l’école']],mat:[]},
  {k:'conv',aim:'stage',key:1,lock:1,type:'Admin',h:2,real:1,title:['Подписать convention de stage','Sign the convention de stage','Signer la convention de stage'],
   why:['Без convention стажировка во Франции не может начаться.','An internship in France cannot start without a convention.','Sans convention, un stage ne peut pas commencer.'],
   result:['Convention, подписанная компанией, вузом и тобой.','A convention signed by the company, your school and you.','Une convention signée par l’entreprise, l’établissement et toi.'],
   steps:[
    [['Проверить условия в вузе','Check the rules with your school','Vérifier les règles avec l’établissement'],['Нужны зачисление и согласие преподавателя, который ведёт стажировку. Предел: 924 часа в одной организации за учебный год.','You need to be enrolled and have your internship tutor’s approval. The limit is 924 hours in one organisation per academic year.','Il faut être inscrit·e et avoir l’accord de l’enseignant référent. Plafond : 924 heures dans un même organisme par année d’enseignement.']],
    [['Согласовать задачи и даты','Agree on tasks and dates','Convenir des missions et des dates'],['Что делать, график, наставник, оплата. Если стажировка длиннее 2 месяцев, оплата обязательна.','Tasks, hours, tutor, pay. Pay is mandatory when the internship lasts more than 2 months.','Missions, horaires, tuteur, gratification. Elle est obligatoire au-delà de 2 mois de stage.']],
    [['Собрать подписи до первого дня','Collect signatures before day one','Réunir les signatures avant le premier jour'],['Компания, вуз и ты. Копию положить в рюкзак.','The company, the school and you. Keep a copy in your backpack.','L’entreprise, l’établissement et toi. Garder une copie dans le sac à dos.']]],
   criteria:[['Есть все подписи','All signatures are in place','Toutes les signatures sont là'],['Копия лежит в рюкзаке','A copy is in the backpack','Une copie est dans le sac à dos']],mat:[]},
  {k:'hire',aim:'job',key:1,lock:1,type:'Admin',h:2,real:1,title:['Подписать трудовой договор','Sign the employment contract','Signer le contrat de travail'],
   why:['Это и есть цель маршрута.','This is the goal of the route.','C’est le but du parcours.'],
   result:['Подписанный договор: CDI или CDD.','A signed contract: CDI or CDD.','Un contrat signé : CDI ou CDD.'],
   steps:[
    [['Сравнить предложение с рынком','Compare the offer with the market','Comparer l’offre au marché'],['Зарплата до вычетов в похожих вакансиях, адрес, график, удалённые дни.','Gross pay in similar ads, location, hours, remote days.','Salaire brut des offres proches, lieu, horaires, télétravail.']],
    [['Прочитать договор и спросить','Read the contract and ask','Lire le contrat et poser ses questions'],['Тип договора, испытательный срок, обязанности. Непонятное спросить до подписи.','Type of contract, trial period, duties. Ask about anything unclear before signing.','Type de contrat, période d’essai, missions. Poser les questions avant de signer.']],
    [['Подписать','Sign','Signer'],['Копию положить в рюкзак.','Keep a copy in your backpack.','Garder une copie dans le sac à dos.']]],
   criteria:[['Договор подписан','The contract is signed','Le contrat est signé'],['Копия лежит в рюкзаке','A copy is in the backpack','Une copie est dans le sac à dos']],mat:[]}]}
 ]
};

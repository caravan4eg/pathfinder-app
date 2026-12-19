/* PathFinder — interface languages RU / EN / FR.
   Only the interface is translated; route content (stages, tasks, materials, notes) stays as written.
   Works on the rendered page: exact sentences, then patterns with numbers and dates, then phrases. */
(function(){
const KEY='pf-lang';
let lang='ru';try{lang=localStorage.getItem(KEY)||'ru'}catch(e){}
if(!['ru','en','fr'].includes(lang))lang='ru';
const CYR='А-Яа-яЁё';
/* ---------- course pack translation (course.<lang>.js) ---------- */
const CT=(window.PF_COURSE_I18N&&window.PF_COURSE_I18N[lang])||null;
if(CT&&window.PF_COURSE){const SKIP=new Set(['mode','id','ru','gen','name','en','fr','type','kind','k','date','d','from','to','url']);
 (window.PF_COURSE.stages||[]).forEach(s=>{if(s.city)s.cityRu=s.city});
 const w=o=>{if(Array.isArray(o)){for(let i=0;i<o.length;i++){if(typeof o[i]==='string'){if(CT[o[i]])o[i]=CT[o[i]]}else w(o[i])}}else if(o&&typeof o==='object'){for(const k in o){if(SKIP.has(k))continue;const v=o[k];if(typeof v==='string'){if(CT[v])o[k]=CT[v]}else w(v)}}};
 w(window.PF_COURSE)}

/* ---------- months & days ---------- */
const MS={'янв':0,'февр':1,'фев':1,'мар':2,'апр':3,'мая':4,'май':4,'июн':5,'июл':6,'авг':7,'сент':8,'сен':8,'окт':9,'нояб':10,'ноя':10,'дек':11};
const MG={'января':0,'февраля':1,'марта':2,'апреля':3,'мая':4,'июня':5,'июля':6,'августа':7,'сентября':8,'октября':9,'ноября':10,'декабря':11};
const MN={'Январь':0,'Февраль':1,'Март':2,'Апрель':3,'Май':4,'Июнь':5,'Июль':6,'Август':7,'Сентябрь':8,'Октябрь':9,'Ноябрь':10,'Декабрь':11};
const ABR={en:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],fr:['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.']};
const FULL={en:['January','February','March','April','May','June','July','August','September','October','November','December'],fr:['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre']};
const WD={'пн':0,'вт':1,'ср':2,'чт':3,'пт':4,'сб':5,'вс':6};
const WDT={en:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],fr:['lun.','mar.','mer.','jeu.','ven.','sam.','dim.']};
const DAYS1={ru:['П','В','С','Ч','П','С','В'],en:['M','T','W','T','F','S','S'],fr:['L','M','M','J','V','S','D']};

/* ---------- whole sentences ---------- */
const EX={
'Новый маршрут':['New route','Nouveau parcours'],
'Загрузить файл':['Load file','Charger un fichier'],
'Поправить':['Adjust','Modifier'],
'Поправить маршрут':['Adjust the route','Modifier le parcours'],
'Скопировать задание':['Copy the task','Copier la consigne'],
'Открыть Claude':['Open Claude','Ouvrir Claude'],
'Что поменять?':['What should change?','Que faut-il changer ?'],
'Скопируй задание для Claude.':['Copy the task for Claude.','Copie la consigne pour Claude.'],
'Скопируй задание вместе с маршрутом.':['Copy the task together with the route.','Copie la consigne avec le parcours.'],
'Открой Claude, вставь задание и ответь на вопросы.':['Open Claude, paste the task and answer its questions.','Ouvre Claude, colle la consigne et réponds à ses questions.'],
'Сова-Claude спросит про цель, срок и время, проверит, что ты уже знаешь, и покажет план. Есть свой план или список тем? Пришли ему: он возьмёт их за основу. Попроси поправить, если что-то не так.':['Claude, as the owl, asks about your goal, deadline and time, checks what you already know and shows a plan. Have your own plan or topic list? Send it: Claude will build on it. Ask for changes if something is off.','Claude, en chouette, te pose des questions sur ton objectif, ton échéance et ton temps, vérifie ce que tu sais déjà et propose un plan. Tu as ton propre plan ou une liste de thèmes ? Envoie-les : il s’en servira comme base. Demande des changements si besoin.'],
'Скопируй его ответ целиком и вставь сюда.':['Copy its whole answer and paste it here.','Copie toute sa réponse et colle-la ici.'],
'Не удалось загрузить задание, нужна сеть':['Couldn’t load the task, you need a connection','Impossible de charger la consigne, il faut du réseau'],
'Новый маршрут собирает Claude в разговоре: расспросит о цели и сроке, проверит, что ты уже знаешь, и предложит маршрут. Поправить маршрут можно так же, отметки сохранятся. У каждого маршрута свой прогресс.':['Claude builds a new route in conversation: it asks about your goal and deadline, checks what you already know and proposes a route. You can adjust a route the same way and keep your progress. Each route has its own progress.','Claude construit un nouveau parcours en discutant : il te pose des questions sur ton objectif et ton échéance, vérifie ce que tu sais déjà et propose un parcours. Tu peux modifier un parcours de la même façon sans perdre ta progression. Chaque parcours a sa propre progression.'],
'Выберите файл .json с маршрутом или вставьте ответ ИИ целиком: лишний текст вокруг маршрута уберётся сам.':['Choose a route .json file or paste the AI’s whole answer: extra text around the route is removed automatically.','Choisis un fichier .json de parcours ou colle toute la réponse de l’IA : le texte autour est retiré automatiquement.'],
'Например: сдвинуть финиш на месяц, убрать рекламу, добавить английский':['E.g. move the finish by a month, drop ads, add English','Par ex. : décaler l’arrivée d’un mois, retirer la pub, ajouter l’anglais'],
'Маршруты':['Routes','Parcours'],
'Загрузить маршрут':['Load a route','Charger un parcours'],
'Инструкция для ИИ':['Instructions for AI','Instructions pour l’IA'],
'Скачать файл':['Download file','Télécharger le fichier'],
'Открыть':['Open','Ouvrir'],
'открыт':['open','ouvert'],
'пример':['example','exemple'],
'Удалить':['Delete','Supprimer'],
'Удалить маршрут?':['Delete this route?','Supprimer ce parcours ?'],
'Отмена':['Cancel','Annuler'],
'Проверить':['Check','Vérifier'],
'Проверить снова':['Check again','Vérifier à nouveau'],
'Сохранить и открыть':['Save and open','Enregistrer et ouvrir'],
'Сохранить и обновить':['Save and update','Enregistrer et mettre à jour'],
'Только сохранить':['Save only','Enregistrer seulement'],
'Маршрут сохранён':['Route saved','Parcours enregistré'],
'Маршрут удалён':['Route deleted','Parcours supprimé'],
'Скопировано':['Copied','Copié'],
'Скопировать инструкцию':['Copy instructions','Copier les instructions'],
'Скопировать список для ИИ':['Copy the list for the AI','Copier la liste pour l’IA'],
'Скопируйте текст':['Copy the text','Copiez le texte'],
'Маршрут собирает ИИ: дайте ему инструкцию и расскажите о цели, сроках и нагрузке. Его ответ загрузите сюда файлом или текстом. У каждого маршрута свой прогресс.':['An AI builds the route: give it the instructions and tell it about the goal, deadlines and workload. Load its answer here as a file or text. Each route keeps its own progress.','Une IA construit le parcours : donne-lui les instructions et parle-lui de l’objectif, des délais et de la charge. Charge sa réponse ici, en fichier ou en texte. Chaque parcours garde sa propre progression.'],
'Выберите файл .json, который собрал ИИ, или вставьте его ответ целиком: лишний текст вокруг маршрута уберётся сам.':['Choose the .json file the AI made, or paste its whole answer: extra text around the route is removed automatically.','Choisis le fichier .json créé par l’IA ou colle toute sa réponse : le texte autour du parcours est retiré automatiquement.'],
'Маршрут удобнее всего собирать с ИИ (Claude, ChatGPT, Gemini). Так:':['The easiest way to build a route is with an AI (Claude, ChatGPT, Gemini):','Le plus simple est de construire le parcours avec une IA (Claude, ChatGPT, Gemini) :'],
'Скопируйте инструкцию и вставьте её в новый чат с ИИ.':['Copy the instructions and paste them into a new AI chat.','Copie les instructions et colle-les dans une nouvelle discussion avec l’IA.'],
'Ответьте на его вопросы: цель, срок, сколько часов в неделю, что уже умеет ученик, на каком языке маршрут.':['Answer its questions: goal, deadline, hours per week, what the learner already knows, the route’s language.','Réponds à ses questions : objectif, échéance, heures par semaine, ce que l’apprenant sait déjà, langue du parcours.'],
'Ответ ИИ (блок JSON) сохраните файлом или скопируйте целиком и загрузите здесь кнопкой «Загрузить маршрут».':['Save the AI’s answer (a JSON block) as a file or copy it whole, then load it here with “Load a route”.','Enregistre la réponse de l’IA (un bloc JSON) en fichier ou copie-la en entier, puis charge-la ici avec « Charger un parcours ».'],
'Если проверка найдёт ошибки, перешлите их ИИ: он исправит.':['If the check finds errors, send them to the AI: it will fix them.','Si la vérification trouve des erreurs, envoie-les à l’IA : elle les corrigera.'],
'Чтобы ИИ видел пример, приложите к инструкции файл любого маршрута: кнопка «Скачать файл» в списке маршрутов.':['To give the AI an example, attach any route’s file to the instructions: “Download file” in the route list.','Pour donner un exemple à l’IA, joins le fichier d’un parcours : « Télécharger le fichier » dans la liste.'],
'Такой маршрут уже есть.':['This route already exists.','Ce parcours existe déjà.'],
'Он заменится новой версией, отметки сохранятся у задач с теми же кодами.':['It will be replaced by the new version; progress is kept for tasks with the same codes.','Il sera remplacé par la nouvelle version ; la progression reste sur les tâches aux mêmes codes.'],
'Не удалось загрузить инструкцию, нужна сеть':['Couldn’t load the instructions, you need a connection','Impossible de charger les instructions, il faut du réseau'],
'Не хватает места в браузере: удалите ненужные маршруты':['Not enough browser storage: delete routes you don’t need','Pas assez de place dans le navigateur : supprime les parcours inutiles'],
'Текст маршрута':['Route text','Texte du parcours'],
'Файл маршрута':['Route file','Fichier du parcours'],
'Определение и пример':['Definition and example','Définition et exemple'],
'Всё твоё на шести полках. Новое кладётся кнопкой «+», а что и когда ты сделала, видно в Журнале на Маршруте.':['Everything of yours on six shelves. Add new things with “+”; what you did and when is in the Log on the Route.','Tout ce qui est à toi, sur six étagères. Ajoute avec « + » ; ce que tu as fait et quand se trouve dans le Journal du Parcours.'],
'Всё твоё на шести полках':['Everything of yours on six shelves','Tout ce qui est à toi, sur six étagères'],
'что дал курс и твои находки':['from the course, plus your finds','fourni par le cours et tes trouvailles'],
'сданное, сертификаты, CV':['submitted work, certificates, CV','travaux rendus, certificats, CV'],
'отобрано для работодателя':['picked for employers','choisi pour les employeurs'],
'пока пусто':['empty for now','vide pour l’instant'],
'термины EN · FR · RU':['terms EN · FR · RU','termes EN · FR · RU'],
'заметки, вопросы, идеи':['notes, questions, ideas','notes, questions, idées'],
'люди и следующий шаг':['people and the next step','personnes et prochaine étape'],
'Недавнее':['Recent','Récent'],
'+ Новый термин':['+ New term','+ Nouveau terme'],
'+ Новая заметка':['+ New note','+ Nouvelle note'],
'+ Новый контакт':['+ New contact','+ Nouveau contact'],
'Мои термины':['My terms','Mes termes'],
'Такого термина нет. Добавь его кнопкой «+».':['No such term. Add it with “+”.','Ce terme n’existe pas. Ajoute-le avec « + ».'],
'Найти термин: EN, FR или RU':['Find a term: EN, FR or RU','Chercher un terme : EN, FR ou RU'],
'Найти термин':['Find a term','Chercher un terme'],
'Найти на полке…':['Search this shelf…','Chercher sur l’étagère…'],
'Найти на полке':['Search this shelf','Chercher sur l’étagère'],
'Отметь в «Моих работах» то, что хочешь показывать. Демо сюда не попадает.':['Mark in “My work” what you want to show. Demo items don’t go here.','Coche dans « Mes travaux » ce que tu veux montrer. La démo n’y va pas.'],
'Материалов пока нет.':['No materials yet.','Pas encore de supports.'],
'Зачтённые работы и сертификаты появятся здесь.':['Accepted work and certificates will appear here.','Les travaux validés et les certificats apparaîtront ici.'],
'Работа лежит в Рюкзаке, на полке «Мои работы».':['Your work is in the Backpack, on the “My work” shelf.','Ton travail est dans le Sac à dos, étagère « Mes travaux ».'],
'Сохранено в Рюкзаке, на полке «Мои работы». Изменения сохраняются сами.':['Saved in the Backpack, on the “My work” shelf. Changes save automatically.','Enregistré dans le Sac à dos, étagère « Mes travaux ». Les modifications s’enregistrent toutes seules.'],
'Черновик на полке «Мои работы»':['Draft is on the “My work” shelf','Brouillon sur l’étagère « Mes travaux »'],
'Записать: термин, вопрос, мысль':['Write down: a term, a question, a thought','Noter : un terme, une question, une idée'],
'Открытые вопросы:':['Open questions:','Questions ouvertes :'],
'Новые термины записывай в глоссарий.':['Add new terms to the glossary.','Ajoute les nouveaux termes au glossaire.'],
'Этапы, задачи, материалы, работы, записи':['Stages, tasks, materials, work, notes','Étapes, tâches, supports, travaux, notes'],
'Добавить в рюкзак':['Add to backpack','Ajouter au sac à dos'],
'Что добавить?':['What to add?','Que veux-tu ajouter ?'],
'Ляжет на полку «Материалы», к своему этапу.':['Goes to the “Materials” shelf, under its stage.','Va sur l’étagère « Supports », avec son étape.'],
'Положено в «Материалы»':['Added to “Materials”','Ajouté aux « Supports »'],
'Своя находка':['Your own find','Ta trouvaille'],
'Ссылка (по желанию)':['Link (optional)','Lien (facultatif)'],
'Записи':['Notes','Notes'],
'Работы':['Work','Travaux'],
'Галочка отмечает следующий шаг задачи. Нажми на задачу, чтобы открыть её.':['The tick marks the task’s next step. Tap a task to open it.','La coche valide l’étape suivante de la tâche. Touche une tâche pour l’ouvrir.'],
'Пройди курс и загрузи сертификат':['Take the course and upload the certificate','Suis le cours et dépose le certificat'],
'все шаги готовы — покажи ассистенту':['all steps done — show the assistant','toutes les étapes sont faites — montre-les à l’assistant'],
'Все шаги готовы — покажи ассистенту':['All steps done — show the assistant','Toutes les étapes sont faites — montre-les à l’assistant'],
'насыщеннее — больше дел за день · рамка — сегодня · нажми на день, чтобы увидеть дела':['darker — more done that day · outline — today · tap a day to see what you did','plus foncé — plus d’activité ce jour-là · contour — aujourd’hui · touche un jour pour voir ce que tu as fait'],
'Это ориентир: уроки и задания даёт сам курс, отмечать шаги не нужно. Результат загрузи в последнем шаге.':['This is a guide: the course gives the lessons and tasks, no need to tick steps. Upload the result in the last step.','C’est un repère : le cours donne les leçons et les exercices, inutile de cocher les étapes. Dépose le résultat à la dernière étape.'],
'Журнал пишется сам: что ты сделала и когда. Нажми на запись, чтобы открыть задачу или этап.':['The log writes itself: what you did and when. Tap an entry to open its task or stage.','Le journal s’écrit tout seul : ce que tu as fait et quand. Touche une entrée pour ouvrir la tâche ou l’étape.'],
'В этот день записей нет.':['Nothing recorded that day.','Rien d’enregistré ce jour-là.'],
'На этой неделе':['This week','Cette semaine'],'Загрузить':['Upload','Déposer'],'Весь журнал':['Full log','Tout le journal'],'Пройдено':['Done','Terminé'],'Что делала':['What I did','Ce que j’ai fait'],'Записи в блокноте':['Notebook entries','Entrées du carnet'],'сегодня':['today','aujourd’hui'],
'Шаг отмечен ✓':['Step ticked ✓','Étape cochée ✓'],'Все шаги готовы — покажи работу ассистенту':['All steps done — show your work to the assistant','Toutes les étapes sont faites — montre ton travail à l’assistant'],'Отметить шаг':['Tick the step','Cocher l’étape'],'Шаги готовы':['Steps done','Étapes faites'],'Все шаги готовы':['All steps done','Toutes les étapes sont faites'],
'Спроси про задачу, маршрут, сроки или CV — ассистент видит, на каком ты этапе и что лежит в рюкзаке.':['Ask about a task, the route, deadlines or your CV — the assistant sees your stage and what is in your backpack.','Pose une question sur une tâche, le parcours, les délais ou le CV — l’assistant voit ton étape et le contenu de ton sac.'],
'Спроси про задачу, маршрут или сроки — ассистент видит, на каком ты этапе и что лежит в рюкзаке.':['Ask about a task, the route or deadlines — the assistant sees your stage and what is in your backpack.','Pose une question sur une tâche, le parcours ou les délais — l’assistant voit ton étape et le contenu de ton sac.'],
'Это оформление всегда тёмное. Светлая и тёмная тема есть в других оформлениях.':['This look is always dark. Light and dark modes are available in the other looks.','Ce style est toujours sombre. Les modes clair et sombre existent dans les autres styles.'],
'«Авто» — как в системе или в Claude. Выбор запоминается за тобой.':['“Auto” follows your system or Claude. Your choice is remembered.','« Auto » suit le système ou Claude. Ton choix est gardé.'],
'Переводятся интерфейс и курс, если у курса есть перевод. Твои записи и внешние материалы остаются на своём языке. Выбор запоминается за тобой, пока не сменишь его здесь.':['The interface and the course are translated when the course has a translation. Your own notes and external materials stay in their language. Your choice is remembered until you change it here.','L’interface et le cours sont traduits quand le cours a une traduction. Tes notes et les ressources externes restent dans leur langue. Ton choix est gardé jusqu’à ce que tu le changes ici.'],
'Здесь твоя неделя: текущая задача и что ещё сделать. Начни с «Продолжить».':['Your week is here: the current task and what is left. Start with “Continue”.','Voici ta semaine : la tâche en cours et ce qu’il reste à faire. Commence par « Continuer ».'],
'Это весь путь к цели: 9 этапов. Ты там, где метка «Ты здесь». Нажми на этап — увидишь его задачи.':['This is the whole path to the goal: 9 stages. You are where the “You are here” mark is. Tap a stage to see its tasks.','Voici tout le chemin vers l’objectif : 9 étapes. Tu es là où se trouve « Tu es ici ». Touche une étape pour voir ses tâches.'],
'Этап пройден, когда выполнены обязательные задачи':['A stage is complete when its required tasks are done','Une étape est validée quand ses tâches obligatoires sont faites'],
'. После этого — итоги этапа.':['. Then comes the stage review.','. Ensuite vient le bilan de l’étape.'],
'Прочитай, зачем это и что должно получиться, потом иди по плану. Когда готово — покажи работу ассистенту.':['Read why this matters and what you should end up with, then follow the plan. When it’s ready, show your work to the assistant.','Lis pourquoi c’est utile et ce que tu dois obtenir, puis suis le plan. Quand c’est prêt, montre ton travail à l’assistant.'],
'Всё твоё в одном месте: материалы маршрута, документы и то, что покажешь работодателю.':['Everything of yours in one place: route materials, documents and what you’ll show employers.','Tout ce qui est à toi au même endroit : supports du parcours, documents et ce que tu montreras aux employeurs.'],
'Записи для себя: термины, заметки, контакты. Новая запись — кнопкой «+». Журнал пишется сам.':['Notes for yourself: terms, notes, contacts. Add one with the “+” button. The log writes itself.','Tes notes : termes, notes, contacts. Ajoute-en une avec le bouton « + ». Le journal s’écrit tout seul.'],
'Журнал пишется сам, записи не меняются.':['The log writes itself; entries can’t be changed.','Le journal s’écrit tout seul ; les entrées ne se modifient pas.'],
'Задач со сроком на этой неделе нет — работа над задачами этапа.':['No tasks due this week — keep working on the stage tasks.','Aucune tâche à rendre cette semaine — avance sur les tâches de l’étape.'],
'Недели по датам. Задачи стоят в неделе своего срока.':['Weeks by date. Each task sits in the week of its deadline.','Semaines par date. Chaque tâche est placée dans la semaine de son échéance.'],
'Неделя перегружена. Начни с обязательных ★, а обычные задачи перенеси на свободную неделю: «перенести» или перетащи.':['This week is overloaded. Start with the required ★ tasks and move the others to a free week: “move” or drag.','Semaine trop chargée. Commence par les tâches obligatoires ★ et déplace les autres vers une semaine libre : « déplacer » ou glisse-les.'],
'Добавляй по ходу работы. Сразу видно, чего ещё не хватает.':['Add things as you work. You’ll see right away what is still missing.','Ajoute au fil du travail. Tu vois tout de suite ce qui manque encore.'],
'Ассистент посмотрит работу примерно за полминуты. Всё в порядке — работа ляжет в рюкзак. Если чего-то не хватает, он подскажет, что поправить: на это будет 14 дней.':['The assistant will check your work in about half a minute. If all is well, it goes into your backpack. If something is missing, it will tell you what to fix — you’ll have 14 days.','L’assistant vérifie ton travail en une demi-minute environ. Si tout va bien, il rejoint ton sac à dos. S’il manque quelque chose, il te dira quoi corriger : tu auras 14 jours.'],
'Это ориентир: уроки и задания даёт сам курс, отмечать шаги не нужно.':['This is a guide: the course gives the lessons and exercises, no need to tick steps.','C’est un repère : le cours fournit leçons et exercices, inutile de cocher les étapes.'],
'Уроки и тесты — на сайте курса. Пройди его там и сохрани сертификат.':['Lessons and tests are on the course website. Take it there and save the certificate.','Leçons et tests sont sur le site du cours. Suis-le là-bas et garde le certificat.'],
'Начни с первого. Остальное поможет разобраться глубже.':['Start with the first one. The rest helps you go deeper.','Commence par le premier. Le reste t’aidera à approfondir.'],
'Это учебная работа. В портфолио и CV она будет подписана как учебная, а не как реальный проект с клиентом.':['This is a practice project. In your portfolio and CV it will be labelled as practice, not as a real client project.','C’est un travail d’entraînement. Dans le portfolio et le CV, il sera indiqué comme exercice, pas comme un vrai projet client.'],
'Работа лежит в рюкзаке, во вкладке «Документы».':['Your work is in the backpack, under “Documents”.','Ton travail est dans le sac à dos, onglet « Documents ».'],
'Скачай сертификат или сделай скриншот и покажи его ассистенту ниже.':['Download the certificate or take a screenshot and show it to the assistant below.','Télécharge le certificat ou fais une capture d’écran et montre-la à l’assistant ci-dessous.'],
'Время, проходной балл и правила пересдачи — на странице экзамена. Прочитай до начала.':['Time limit, pass mark and retake rules are on the exam page. Read them before you start.','Durée, note de passage et règles de repassage sont sur la page de l’examen. Lis-les avant de commencer.'],
'Ссылку ассистент не открывает: если важно содержимое, приложите и скриншот.':['The assistant can’t open links: if the content matters, add a screenshot too.','L’assistant n’ouvre pas les liens : si le contenu compte, ajoute aussi une capture d’écran.'],
'Ничего не найдено. Попробуйте другое слово или спросите ассистента.':['Nothing found. Try another word or ask the assistant.','Rien trouvé. Essaie un autre mot ou demande à l’assistant.'],
'Спросите про задачу, маршрут, сроки, CV — ассистент видит, на каком вы этапе и что лежит в рюкзаке.':['Ask about a task, the route, deadlines or your CV — the assistant sees your stage and what is in your backpack.','Pose une question sur une tâche, le parcours, les délais, le CV — l’assistant voit ton étape et le contenu de ton sac.'],
'Ассистент соберёт черновик только из того, что подтверждено: профиль и зачтённые работы. Потом его можно править.':['The assistant builds a draft only from what is confirmed: your profile and approved work. You can edit it afterwards.','L’assistant prépare un brouillon uniquement à partir de ce qui est validé : profil et travaux acceptés. Tu pourras le modifier ensuite.'],
'Изменения сохраняются сами. Из профиля и зачтённых работ ассистент собирает CV.':['Changes save automatically. The assistant builds your CV from your profile and approved work.','Les modifications s’enregistrent toutes seules. L’assistant construit le CV à partir du profil et des travaux validés.'],
'Использовать демо-данные (только для проверки, документ будет помечен «ДЕМО»)':['Use demo data (for testing only; the document will be marked “DEMO”)','Utiliser les données de démo (test uniquement, le document sera marqué « DÉMO »)'],
'Отметьте в «Документах» то, что хотите показывать. Демо сюда не попадает.':['Mark in “Documents” what you want to show. Demo items don’t appear here.','Marque dans « Documents » ce que tu veux montrer. Les éléments de démo n’apparaissent pas ici.'],
'Зачтённые работы и сертификаты появятся здесь':['Approved work and certificates will appear here','Les travaux validés et les certificats apparaîtront ici'],
'Контакты понадобятся с этапа «Нетворкинг». Добавить — кнопкой «+» внизу.':['You’ll need contacts from the “Networking” stage on. Add them with the “+” button.','Les contacts serviront à partir de l’étape « Réseautage ». Ajoute-les avec le bouton « + ».'],
'Совы-подсказки на экранах и «Первые шаги» на главной.':['Owl tips on the screens and “First steps” on Home.','Conseils de la chouette sur les écrans et « Premiers pas » sur l’accueil.'],
'Можно будет снизить нагрузку на период (сессия, отпуск, завал на работе): внутренние сроки растянутся, жёсткие останутся на месте. Появится в следующих версиях.':['You’ll be able to lighten the load for a period (exams, holidays, busy work): internal deadlines will stretch, fixed ones stay. Coming in a later version.','Tu pourras alléger la charge pour une période (partiels, vacances, rush au travail) : les délais internes s’allongent, les dates fixes restent. Dans une prochaine version.'],
'Режим разработки: задачи с прошедшим сроком считаются сданными, этапы с прошедшей датой итогов — пройденными. Всё это помечено «демо» и не попадает в портфолио и CV.':['Development mode: tasks past their deadline count as submitted, stages past their review date as complete. All of this is marked “demo” and never goes into the portfolio or CV.','Mode développement : les tâches dont l’échéance est passée comptent comme rendues, les étapes dont le bilan est passé comme validées. Tout cela est marqué « démo » et n’entre ni dans le portfolio ni dans le CV.'],
'Сбросить демо может только владелец маршрута: это изменит данные у всех.':['Only the route owner can reset the demo: it changes the data for everyone.','Seul·e le/la propriétaire du parcours peut réinitialiser la démo : cela modifie les données pour tout le monde.'],
'Общий маршрут.':['Shared route.','Parcours partagé.'],
' Данные хранятся в Claude и одинаковы на всех устройствах. Их видят и меняют все, кому владелец дал права редактора (сейчас — папа и Анна). Изменения появляются у других сразу.':[' Data is stored in Claude and is the same on every device. Everyone the owner made an editor can see and change it (now: Dad and Anna). Changes appear for others right away.',' Les données sont stockées dans Claude et identiques sur tous les appareils. Toute personne ayant les droits d’éditeur peut les voir et les modifier (pour l’instant : papa et Anna). Les changements apparaissent aussitôt chez les autres.'],
'Только этот браузер. Чтобы данные были общими и не терялись, открой PathFinder в Claude по приглашению владельца.':['This browser only. To share data and keep it safe, open PathFinder in Claude from the owner’s invitation.','Ce navigateur uniquement. Pour partager les données et ne pas les perdre, ouvre PathFinder dans Claude via l’invitation du propriétaire.'],
'Данные хранятся только на этом устройстве и работают без интернета. Общий доступ с других устройств появится позже.':['Data is stored on this device only and works offline. Access from other devices will come later.','Les données sont stockées uniquement sur cet appareil et fonctionnent hors ligne. L’accès depuis d’autres appareils viendra plus tard.'],
'Только просмотр.':['View only.','Lecture seule.'],
"Аккаунт":["Account","Compte"],
"Войти":["Sign in","Se connecter"],
"Выйти":["Sign out","Se déconnecter"],
"Вы не вошли: данные хранятся только в этом браузере. Войдите, чтобы маршрут хранился в вашем аккаунте и был одинаковым на телефоне и компьютере.":["You’re not signed in: your data is stored only in this browser. Sign in to keep your route in your account and the same on your phone and computer.","Vous n’êtes pas connecté·e : les données restent uniquement dans ce navigateur. Connectez-vous pour garder votre parcours dans votre compte, identique sur téléphone et ordinateur."],
"Вы вошли как":["Signed in as","Connecté·e en tant que"],
"Данные хранятся в вашем аккаунте и одинаковы на всех устройствах, где вы вошли. Без интернета изменения сохраняются здесь и уходят в аккаунт, когда связь вернётся.":["Your data is stored in your account and is the same on every device where you’re signed in. Offline, changes are saved here and sent to your account when you’re back online.","Vos données sont stockées dans votre compte et identiques sur tous les appareils où vous êtes connecté·e. Hors ligne, les modifications sont gardées ici et envoyées au compte au retour de la connexion."],
"Загружаю данные аккаунта…":["Loading your account data…","Chargement des données du compte…"],
"Аккаунт пока не отвечает. Работаю с копией на этом устройстве.":["Your account isn’t responding yet. Working with the copy on this device.","Le compte ne répond pas encore. Je travaille avec la copie de cet appareil."],
"Не удалось загрузить данные аккаунта. Изменения сохраняются только на этом устройстве.":["Couldn’t load your account data. Changes are saved on this device only.","Impossible de charger les données du compte. Les modifications sont gardées sur cet appareil uniquement."],
"Нет доступа к данным аккаунта. Изменения сохраняются только на этом устройстве.":["No access to your account data. Changes are saved on this device only.","Pas d’accès aux données du compte. Les modifications sont gardées sur cet appareil uniquement."],
"Нет связи. Изменения сохранены на этом устройстве и уйдут в аккаунт, когда связь вернётся.":["No connection. Changes are saved on this device and will reach your account when you’re back online.","Pas de connexion. Les modifications sont gardées sur cet appareil et partiront vers le compte au retour de la connexion."],
"Вход в PathFinder":["Sign in to PathFinder","Connexion à PathFinder"],
"Создать аккаунт":["Create account","Créer un compte"],
"Маршрут будет храниться в аккаунте и станет одинаковым на всех ваших устройствах. Данные с этого устройства перенесутся в новый аккаунт.":["Your route will be stored in your account and be the same on all your devices. Data from this device moves into the new account.","Votre parcours sera stocké dans votre compte, identique sur tous vos appareils. Les données de cet appareil seront transférées dans le nouveau compte."],
"После входа маршрут хранится в вашем аккаунте и одинаков на телефоне и компьютере.":["Once signed in, your route is stored in your account and is the same on your phone and computer.","Une fois connecté·e, votre parcours est stocké dans votre compte, identique sur téléphone et ordinateur."],
"Войти через Google":["Sign in with Google","Se connecter avec Google"],
"или по почте":["or with email","ou par e-mail"],
"Имя":["Name","Prénom"],
"Почта":["Email","E-mail"],
"Пароль":["Password","Mot de passe"],
"Не меньше 6 символов.":["At least 6 characters.","Au moins 6 caractères."],
"Уже есть аккаунт? Войти":["Already have an account? Sign in","Déjà un compte ? Se connecter"],
"Нет аккаунта? Создать":["No account? Create one","Pas de compte ? En créer un"],
"Забыли пароль?":["Forgot password?","Mot de passe oublié ?"],
"Вы вошли":["Signed in","Connecté·e"],
"Неверная почта или пароль.":["Wrong email or password.","E-mail ou mot de passe incorrect."],
"Эта почта уже зарегистрирована. Войдите или восстановите пароль.":["This email is already registered. Sign in or reset your password.","Cet e-mail est déjà inscrit. Connectez-vous ou réinitialisez le mot de passe."],
"Пароль слишком короткий: нужно не меньше 6 символов.":["Password too short: at least 6 characters.","Mot de passe trop court : au moins 6 caractères."],
"Проверьте адрес почты.":["Check the email address.","Vérifiez l’adresse e-mail."],
"Введите пароль.":["Enter your password.","Saisissez le mot de passe."],
"Введите почту.":["Enter your email.","Saisissez votre e-mail."],
"Нет связи с интернетом. Попробуйте ещё раз.":["No internet connection. Please try again.","Pas de connexion Internet. Réessayez."],
"Слишком много попыток. Подождите немного и попробуйте снова.":["Too many attempts. Wait a little and try again.","Trop de tentatives. Patientez un peu et réessayez."],
"Этот способ входа выключен в настройках Firebase.":["This sign-in method is turned off in Firebase settings.","Ce mode de connexion est désactivé dans Firebase."],
"Браузер заблокировал окно входа. Разрешите всплывающие окна и попробуйте снова.":["The browser blocked the sign-in window. Allow pop-ups and try again.","Le navigateur a bloqué la fenêtre de connexion. Autorisez les fenêtres pop-up et réessayez."],
"Не получилось войти. Попробуйте ещё раз.":["Couldn’t sign in. Please try again.","Connexion impossible. Réessayez."],
"Не удалось загрузить вход. Проверьте интернет.":["Couldn’t load sign-in. Check your internet connection.","Impossible de charger la connexion. Vérifiez Internet."],
"Введите почту, и мы пришлём ссылку для нового пароля.":["Enter your email and we’ll send a link to set a new password.","Saisissez votre e-mail, nous enverrons un lien pour un nouveau mot de passe."],
"Письмо со ссылкой для нового пароля отправлено. Проверьте почту.":["We sent a link to set a new password. Check your email.","Un lien pour un nouveau mot de passe a été envoyé. Vérifiez vos e-mails."],
"Выйти из аккаунта?":["Sign out?","Se déconnecter ?"],
"Маршрут останется в аккаунте: войдите снова, и он вернётся. На этом устройстве после выхода будут демо-данные.":["Your route stays in your account: sign in again to get it back. After signing out this device shows demo data.","Votre parcours reste dans le compte : reconnectez-vous pour le retrouver. Après la déconnexion, cet appareil affiche les données de démo."],
"Данные с этого устройства перенесены в аккаунт":["Data from this device moved to your account","Données de cet appareil transférées vers le compte"],
"Фото профиля":["Profile photo","Photo de profil"],
"Добавить фото":["Add photo","Ajouter une photo"],
"Фото из аккаунта Google":["Photo from your Google account","Photo du compte Google"],
"Выбрать другое фото":["Choose another photo","Choisir une autre photo"],
"Убрать фото":["Remove photo","Retirer la photo"],
"Фото сохранено ✓":["Photo saved ✓","Photo enregistrée ✓"],
"Фото убрано":["Photo removed","Photo retirée"],
"Не получилось открыть картинку":["Couldn’t open the image","Impossible d’ouvrir l’image"],

' Маршрут общий, но вносить изменения можно только с правами редактора — попроси владельца выдать их.':[' The route is shared, but only editors can make changes — ask the owner for editor rights.',' Le parcours est partagé, mais seuls les éditeurs peuvent le modifier — demande ces droits au propriétaire.'],
'Подключаюсь к общему маршруту…':['Connecting to the shared route…','Connexion au parcours partagé…'],
'Общий маршрут пока не отвечает. Работаю с копией в этом браузере.':['The shared route isn’t responding yet. Working with the copy in this browser.','Le parcours partagé ne répond pas encore. Je travaille avec la copie de ce navigateur.'],
'Не удалось подключиться к общему маршруту. Данные сохраняются только в этом браузере.':['Couldn’t connect to the shared route. Data is saved in this browser only.','Impossible de se connecter au parcours partagé. Les données sont enregistrées dans ce navigateur uniquement.'],
'Общий маршрут ещё не создан — его создаст владелец при первом входе.':['The shared route doesn’t exist yet — the owner creates it on first sign-in.','Le parcours partagé n’existe pas encore — le propriétaire le crée à sa première connexion.'],
'Нет связи с общим маршрутом. Изменения сохранены на этом устройстве и уйдут, когда связь вернётся.':['No connection to the shared route. Changes are saved on this device and will sync when you’re back online.','Pas de connexion au parcours partagé. Les changements sont gardés sur cet appareil et partiront au retour du réseau.'],
'Общий маршрут пока не отвечает — показываю копию с этого устройства.':['The shared route isn’t responding — showing the copy from this device.','Le parcours partagé ne répond pas — j’affiche la copie de cet appareil.'],
'Не удалось подключиться к общему маршруту. Изменения сохраняются только на этом устройстве.':['Couldn’t connect to the shared route. Changes are saved on this device only.','Impossible de se connecter au parcours partagé. Les changements restent sur cet appareil.'],
'Только просмотр: изменения не попадут в общий маршрут. Попроси владельца дать права редактора.':['View only: changes won’t reach the shared route. Ask the owner for editor rights.','Lecture seule : les changements n’iront pas dans le parcours partagé. Demande les droits d’éditeur au propriétaire.'],
'Ассистент сейчас недоступен. Попробуйте позже.':['The assistant is unavailable right now. Try again later.','L’assistant n’est pas disponible pour le moment. Réessaie plus tard.'],
'Ассистент сейчас недоступен.':['The assistant is unavailable right now.','L’assistant n’est pas disponible pour le moment.'],
'Не получилось собрать. Попробуйте ещё раз.':['Couldn’t build it. Please try again.','Impossible de le générer. Réessaie.'],
'Слишком много запросов подряд — попробуйте через несколько минут.':['Too many requests in a row — try again in a few minutes.','Trop de demandes d’affilée — réessaie dans quelques minutes.'],
'Ассистент не ответил. Попробуйте ещё раз.':['The assistant didn’t answer. Please try again.','L’assistant n’a pas répondu. Réessaie.'],
'Тест бесплатный, 50 минут:':['The test is free, 50 minutes:','Le test est gratuit, 50 minutes :'],
'EN и FR — в версии MVP.':['',''],
'Обязательное в этапе сделано. Можно подвести итоги или доделать остальное.':['The required tasks of this stage are done. You can do the review or finish the rest.','L’obligatoire de cette étape est fait. Tu peux faire le bilan ou finir le reste.'],
'насыщеннее — больше дел за день · рамка — сегодня':['darker — more done that day · outline — today','plus foncé — plus d’activité ce jour-là · contour — aujourd’hui'],
'Цель изменилась — обсудить маршрут с ассистентом':['The goal changed — discuss the route with the assistant','L’objectif a changé — en parler avec l’assistant'],
'Записать в блокнот: термин, вопрос, мысль':['Write in the notebook: a term, a question, a thought','Noter dans le carnet : un terme, une question, une idée'],
'Открытые вопросы из блокнота:':['Open questions from the notebook:','Questions ouvertes du carnet :'],
'Поиск по маршруту и рюкзаку…':['Search the route and backpack…','Rechercher dans le parcours et le sac…'],
'Этапы, задачи, материалы, документы, блокнот':['Stages, tasks, materials, documents, notebook','Étapes, tâches, supports, documents, carnet'],
'Например: «бюджет», «LinkedIn», «CTR», «Mon Master».':['For example: “budget”, “LinkedIn”, “CTR”, “Mon Master”.','Par exemple : « budget », « LinkedIn », « CTR », « Mon Master ».'],
'Профиль на французском, дополнительный язык — английский.':['Profile in French, additional language — English.','Profil en français, langue supplémentaire : anglais.'],
'Совет ассистента':['Assistant’s tip','Conseil de l’assistant'],
'Ритм за 4 недели':['Last 4 weeks','Rythme sur 4 semaines'],
'Ритм занятий':['Study rhythm','Rythme de travail'],
'Маршрут к контракту':['Route to the contract','Parcours vers le contrat'],
'задачи по неделям':['tasks by week','tâches par semaine'],
'9 этапов · 9 ноя 2026 — 31 авг 2027 · 4–5 ч в неделю':['9 stages · 9 Nov 2026 — 31 Aug 2027 · 4–5 h a week','9 étapes · 9 nov. 2026 — 31 août 2027 · 4–5 h par semaine'],
'9 ноя 2026 — 31 авг 2027':['9 Nov 2026 — 31 Aug 2027','9 nov. 2026 — 31 août 2027'],
'Маршрут: 9 этапов, 9 ноя 2026 — 31 авг 2027, 4–5 ч в неделю':['Route: 9 stages, 9 Nov 2026 — 31 Aug 2027, 4–5 h a week','Parcours : 9 étapes, 9 nov. 2026 — 31 août 2027, 4–5 h par semaine'],
'L3 Marketing, communication et digital, Université Horizon, 2024–2027; бакалавриат…':['L3 Marketing, communication et digital, Université Horizon, 2024–2027; bachelor…','L3 Marketing, communication et digital, Université Horizon, 2024–2027 ; licence…'],
'Canva, Excel, подработки, волонтёрство, языки…':['Canva, Excel, part-time jobs, volunteering, languages…','Canva, Excel, petits boulots, bénévolat, langues…'],
'https://… (Google Диск, пост, сайт, сертификат)':['https://… (Google Drive, post, website, certificate)','https://… (Google Drive, post, site, certificat)'],
'+ Своя находка или черновик':['+ Own find or draft','+ Trouvaille ou brouillon'],
'Например, 5 € в день.':['For example, €5 a day.','Par exemple, 5 € par jour.'],
'(откроется на сайте)':['(opens on the website)','(s’ouvre sur le site)'],
'Ещё неделя: итоги через 7 дней':['One more week: review in 7 days','Une semaine de plus : bilan dans 7 jours'],
'Нужен термин на всех трёх языках: EN, FR, RU':['The term is needed in all three languages: EN, FR, RU','Il faut le terme dans les trois langues : EN, FR, RU'],
'Место в браузере закончилось — уберите старые файлы':['Browser storage is full — remove old files','Plus de place dans le navigateur — supprime d’anciens fichiers'],
'Слишком большая запись — уберите часть файлов':['This entry is too large — remove some files','Entrée trop volumineuse — retire quelques fichiers'],
'Хранилище заполнено — напишите владельцу':['Storage is full — contact the owner','Stockage plein — préviens le propriétaire'],
'Отмечено. Следующий шаг можно задать в контакте':['Done. You can set the next step in the contact','C’est noté. Tu peux définir l’étape suivante dans le contact'],
'PDF сохраняется только в общем маршруте. Для проверки приложите скриншоты страниц':['PDFs are kept only in the shared route. For the check, attach page screenshots','Les PDF ne sont gardés que dans le parcours partagé. Pour la vérification, joins des captures des pages'],
'PDF сохранён. Ассистент пока не читает PDF — для проверки добавьте скриншоты ключевых страниц':['PDF saved. The assistant can’t read PDFs yet — add screenshots of the key pages','PDF enregistré. L’assistant ne lit pas encore les PDF — ajoute des captures des pages clés'],
};

/* ---------- phrases (inside composed text) ---------- */
const PH=[
['Мои работы','My work','Mes travaux'],['Материалы','Materials','Supports'],['ссылка','link','lien'],['находка','find','trouvaille'],['работа','work','travail'],['Записано: ','Saved: ','Noté : '],
['Все материалы для твоего пути','All materials for your journey','Tous les supports de ton parcours'],['Поиск в рюкзаке…','Search the backpack…','Rechercher dans le sac…'],['Поиск в рюкзаке','Search the backpack','Rechercher dans le sac'],['Фильтр рюкзака','Backpack filter','Filtre du sac'],['Ничего не нашлось','Nothing found','Aucun résultat'],['Мой рюкзак','My backpack','Mon sac à dos'],
['Показать на карте','Show on map','Voir sur la carte'],['Мой маршрут','My route','Mon parcours'],['Моя цель','My goal','Mon objectif'],['к цели','to goal','de l’objectif'],['Текущая задача','Current task','Tâche en cours'],['Ближайшие события','Upcoming events','Prochains événements'],['Все события','All events','Tous les événements'],['Все задачи','All tasks','Toutes les tâches'],['Ближайшие 4 недели свободны','The next 4 weeks are free','Les 4 prochaines semaines sont libres'],
['Весь маршрут','Whole route','Tout le parcours'],['текущий этап','current stage','étape en cours'],['пройден','done','terminée'],['материалы','materials','supports'],['Ссылки','Links','Liens'],['Заметки','Notes','Notes'],['Портфолио','Portfolio','Portfolio'],['обязательная','required','obligatoire'],['важно','important','important'],
['Отправить (Enter)','Send (Enter)','Envoyer (Entrée)'],['Отправить','Send','Envoyer'],['находка','find','trouvaille'],['черновик','draft','brouillon'],['Тема','Theme','Thème'],['Авто','Auto','Auto'],['Светлая','Light','Clair'],['Тёмная','Dark','Sombre'],
['Все','All','Toutes'],['Без привязки','No link','Sans lien'],['Привязка записи','Entry link','Lien de la note'],['Привязка','Linked to','Lié à'],['убрать','remove','retirer'],['изменить','change','changer'],['Текущий этап','Current stage','Étape en cours'],['Фильтр записей','Filter entries','Filtrer les notes'],['На этом этапе записей пока нет.','No entries for this stage yet.','Pas encore de notes pour cette étape.'],['Записей без привязки нет.','No unlinked entries.','Aucune note sans lien.'],['— весь этап','— whole stage','— toute l’étape'],
['На этом этапе документов пока нет. Сними «Только текущий этап», чтобы увидеть все.','No documents for this stage yet. Turn off “Current stage only” to see them all.','Pas encore de documents pour cette étape. Décoche « Étape en cours seulement » pour tout voir.'],['На этом отрезке пути материалов нет','No materials on this part of the route','Aucune ressource sur cette partie du parcours'],['Закрыть','Close','Fermer'],
['Только текущий этап','Current stage only','Étape en cours seulement'],['Обозначения','Legend','Légende'],
['эта неделя','this week','cette semaine'],
['Главное меню','Main menu','Menu principal'],['Главная','Home','Accueil'],['Маршрут','Route','Parcours'],['Рюкзак','Backpack','Sac à dos'],['Профиль','Profile','Profil'],['Блокнот','Notebook','Carnet'],
['Ассистент — есть новый совет','Assistant — new tip','Assistant — nouveau conseil'],['Ассистент','Assistant','Assistant'],['Поиск по маршруту и рюкзаку','Search the route and backpack','Rechercher dans le parcours et le sac'],['Поиск по всему маршруту','Search the whole route','Rechercher dans tout le parcours'],['Поиск','Search','Recherche'],
['Добавить в блокнот','Add to notebook','Ajouter au carnet'],['Новая запись в блокнот','New notebook entry','Nouvelle note'],['Новая запись','New entry','Nouvelle entrée'],['Добавить язык','Add language','Ajouter une langue'],['Добавить ссылку','Add link','Ajouter un lien'],['добавить файл или ссылку','add a file or link','ajouter un fichier ou un lien'],['Своя находка или черновик','Own find or draft','Trouvaille ou brouillon'],['Добавить','Add','Ajouter'],
['Контракт · 31 авг','Contract · 31 Aug','Contrat · 31 août'],['Контракт','Contract','Contrat'],['От идеи к результату','From idea to result','De l’idée au résultat'],['От цели к результату','From goal to result','De l’objectif au résultat'],['Назад','Back','Retour'],['Закрыть','Close','Fermer'],['Отмена','Cancel','Annuler'],['Сохранить','Save','Enregistrer'],['Удалить','Delete','Supprimer'],['Изменить','Edit','Modifier'],['Понятно','Got it','Compris'],['скрыть','hide','masquer'],['очистить','clear','effacer'],['Очистить','Clear','Effacer'],['Этапы','Stages','Étapes'],['Задачи','Tasks','Tâches'],['выбор','select','choisir'],['открыть','open','ouvrir'],['закрыть','close','fermer'],['Попробуйте','Try','Essayez'],['Оформление','Appearance','Apparence'],['Оформление меняет цвета, шрифты и картинки. Курс и ваши данные не меняются.','Appearance changes colours, fonts and pictures. Your course and data stay the same.','L’apparence change les couleurs, les polices et les images. Le cours et vos données ne changent pas.'],['Открыть','Open','Ouvrir'],['пока пусто','empty for now','vide pour l’instant'],['Печать финиша маршрута','Route finish seal','Sceau de fin de parcours'],['Печать финиша','Finish seal','Sceau de fin'],['Ставится на Главной и на последнем этапе, когда пройден весь маршрут. Язык печати меняется вместе с языком интерфейса.','Appears on Home and on the last stage once the whole route is completed. The seal follows the interface language.','Apparaît sur l’Accueil et sur la dernière étape une fois tout le parcours accompli. Le sceau suit la langue de l’interface.'],['Маршрут пройден','Route completed','Parcours accompli'],['Черновик документа','Document draft','Brouillon du document'],['бюджет','budget','budget'],['Ближайшие сроки','Upcoming deadlines','Échéances proches'],['Что искать','What to search','Que chercher'],['Результаты','Results','Résultats'],['В этой категории ничего не найдено. Посмотрите во вкладке «Все».','Nothing in this category. Check the “All” tab.','Rien dans cette catégorie. Regardez l’onglet « Toutes ».'],['подробнее','more','plus'],
['Цель этапа','Stage goal','Objectif de l’étape'],['Цель','Goal','Objectif'],['в графике','on track','dans les temps'],['отстаю на этап','a stage behind','une étape de retard'],['впереди графика','ahead of schedule','en avance'],['до конца августа','by the end of August','d’ici fin août'],
['Сейчас','Now','En ce moment'],['Следующая задача','Next task','Tâche suivante'],['Продолжить','Continue','Continuer'],['Открыть задачу','Open task','Ouvrir la tâche'],['Спросить ассистента','Ask the assistant','Demander à l’assistant'],['Ближайшее','Coming up','À venir'],['Календарь','Calendar','Calendrier'],['Схема','Map','Schéma'],
['Первые шаги','First steps','Premiers pas'],['Открыть задачу','Open a task','Ouvrir une tâche'],['Отметить шаг','Tick a step','Cocher une étape'],['Прикрепить документ','Attach a document','Joindre un document'],['Регулярные дела','Regular tasks','Tâches régulières'],['Контакты: следующие шаги','Contacts: next steps','Contacts : prochaines étapes'],
['дней с делами за 4 недели','active days in 4 weeks','jours actifs sur 4 semaines'],['дней с делами','active days','jours actifs'],['дня с делами','active days','jours actifs'],['день с делами','active day','jour actif'],
['нет записей','nothing','rien'],['Подвести итоги этапа','Review the stage','Faire le bilan de l’étape'],['Подвести итоги','Review','Faire le bilan'],['Задачи этапа выполнены','Stage tasks are done','Tâches de l’étape terminées'],
['жёсткий срок','fixed deadline','date fixe'],['жёсткий','fixed','fixe'],['пересдача','retake','à reprendre'],['просрочено','overdue','en retard'],['сегодня','today','aujourd’hui'],['завтра','tomorrow','demain'],
['Итоги этапа','Stage review','Bilan de l’étape'],['Итог этапа','Stage outcome','Résultat de l’étape'],['Открыть итоги этапа','Open the stage review','Ouvrir le bilan'],['Открыть этап','Open stage','Ouvrir l’étape'],['Задачи этапа','Stage tasks','Tâches de l’étape'],['Документы этапа','Stage documents','Documents de l’étape'],['Что предстоит освоить','What you’ll learn','Ce que tu vas apprendre'],['Что освоено','What you learned','Ce que tu as appris'],
['Что планировали','What we planned','Ce qui était prévu'],['Ещё не сделано','Not done yet','Pas encore fait'],['Всё сделано','All done','Tout est fait'],['Сделано','Done','Fait'],['Комментарий ассистента','Assistant’s comment','Commentaire de l’assistant'],['Комментария нет','No comment','Pas de commentaire'],['Что решили','Decision','Décision'],['Решение:','Decision:','Décision :'],['Сильная сторона.','Strength.','Point fort.'],['Пробел.','Gap.','Lacune.'],['Риск.','Risk.','Risque.'],['Взять ещё неделю','Take one more week','Prendre une semaine de plus'],['этап пройден','stage complete','étape validée'],
['Зачем это нужно','Why it matters','Pourquoi c’est utile'],['Что должно получиться','What you should end up with','Ce que tu dois obtenir'],['Что даст курс','What the course gives','Ce qu’apporte le cours'],['Где проходить','Where to take it','Où le suivre'],['Материалы для работы','Materials','Supports de travail'],['План выполнения','Plan','Plan d’action'],
['Готово? Покажи ассистенту','Ready? Show the assistant','Prêt·e ? Montre-le à l’assistant'],['Прошла курс? Покажи сертификат','Finished the course? Show the certificate','Cours terminé ? Montre le certificat'],['Готово — показать ассистенту','Done — show the assistant','C’est prêt — montrer à l’assistant'],['Твоя работа','Your work','Ton travail'],['На что посмотрит ассистент','What the assistant checks','Ce que l’assistant regarde'],['Вернуться к маршруту','Back to the route','Retour au parcours'],['нужно добавить','to add','à ajouter'],['добавлено','added','ajouté'],
['Пройди обучение','Take the course','Suis le cours'],['Потренируйся на практике','Practise','Entraîne-toi'],['Сдай экзамен','Pass the exam','Passe l’examen'],['Сохрани результат','Save the result','Garde le résultat'],['Скриншот, фото или ссылка.','Screenshot, photo or link.','Capture, photo ou lien.'],['Файл: скриншот или фото','File: screenshot or photo','Fichier : capture ou photo'],['Или ссылка','Or a link','Ou un lien'],['Выбрать файлы','Choose files','Choisir des fichiers'],
['Модули курса — на сайте курса. Новые термины записывай в блокнот.','Course modules are on the course website. Write new terms in the notebook.','Les modules sont sur le site du cours. Note les nouveaux termes dans le carnet.'],
['Новые термины записывай в блокнот.','Write new terms in the notebook.','Note les nouveaux termes dans le carnet.'],['Модули курса — на','Course modules are on','Les modules du cours sont sur'],
['В дорогу','For the road','Pour la route'],['Документы','Documents','Documents'],['Портфолио','Portfolio','Portfolio'],['Собрать CV или письмо','Build a CV or letter','Créer un CV ou une lettre'],['Собрать черновик','Build a draft','Créer un brouillon'],['материалов','materials','supports'],['документов','documents','documents'],['в портфолио','in portfolio','dans le portfolio'],['В портфолио','In portfolio','Dans le portfolio'],['текущий','current','en cours'],['демо-документ','demo document','document démo'],['Материал','Material','Support'],
['Журнал','Log','Journal'],['Глоссарий','Glossary','Glossaire'],['Заметки','Notes','Notes'],['Контакты','Contacts','Contacts'],['нажми на динамик, чтобы услышать','tap the speaker to listen','touche le haut-parleur pour écouter'],
['новые задачи','new tasks','nouvelles tâches'],['показано ассистенту','shown to assistant','montré à l’assistant'],['итоги','review','bilan'],
['заметка','note','note'],['термин','term','terme'],['вопрос','question','question'],['идея','idea','idée'],['контакт','contact','contact'],['открыт','open','ouverte'],['Есть ответ','Answered','Réponse trouvée'],
['Имя (обязательно)','Name (required)','Nom (obligatoire)'],['Компания, где встретились','Company, where you met','Entreprise, lieu de rencontre'],['Как связаться','How to reach','Comment le/la joindre'],['Следующий шаг: например, отправить follow-up','Next step: e.g. send a follow-up','Prochaine étape : par ex. envoyer une relance'],['Когда','When','Quand'],['Заметка о встрече (по желанию)','Meeting note (optional)','Note de rencontre (facultatif)'],['Определение и пример','Definition and example','Définition et exemple'],['Текст','Text','Texte'],['Напишите вопрос','Write your question','Écris ta question'],['Название (по желанию)','Title (optional)','Titre (facultatif)'],
['Где хранятся данные','Where your data is stored','Où sont stockées les données'],['Путешественник','Traveller','Voyageur'],['Профиль путешественника','Traveller profile','Profil du voyageur'],['Языки и уровень CEFR','Languages and CEFR level','Langues et niveau CECRL'],['Сертификат по английскому EF SET (по желанию)','EF SET English certificate (optional)','Certificat d’anglais EF SET (facultatif)'],['Образование','Education','Formation'],['Навыки и опыт на входе','Starting skills and experience','Compétences et expérience de départ'],['Убрать язык','Remove language','Retirer la langue'],['уровень','level','niveau'],['Уровень','Level','Niveau'],['родной','native','natif'],['другой','other','autre'],
['Английский','English','Anglais'],['Французский','French','Français'],['Русский','Russian','Russe'],['Польский','Polish','Polonais'],['Испанский','Spanish','Espagnol'],['Немецкий','German','Allemand'],['Итальянский','Italian','Italien'],['Язык интерфейса','Interface language','Langue de l’interface'],['Язык','Language','Langue'],
['Режим нагрузки','Workload mode','Charge de travail'],['Обычный','Normal','Normale'],['Облегчённый','Light','Allégée'],['Половинный','Half','Réduite de moitié'],['Пауза','Pause','Pause'],['скоро','soon','bientôt'],['Подсказки','Tips','Conseils'],['Показать подсказки заново','Show tips again','Réafficher les conseils'],['Демо-данные','Demo data','Données de démo'],['Сбросить демо','Reset demo','Réinitialiser la démo'],['Оформление','Appearance','Apparence'],
['готово','done','fait'],['Готово','Done','Fait'],['в работе','in progress','en cours'],['не начата','not started','pas commencée'],['доработать','needs work','à retravailler'],['ждёт ассистента','waiting for assistant','en attente de l’assistant'],['обязательная','required','obligatoire'],['перенесена','moved','déplacée'],['снята','dropped','retirée'],['Обозначения','Legend','Légende'],
['пройден','passed','validée'],['впереди','ahead','à venir'],['ты здесь','you are here','tu es ici'],['Ты здесь','You are here','Tu es ici'],['учебная','practice','exercice'],['реальная','real','réel'],['курс','course','cours'],['практика','practice','pratique'],['работа','work','travail'],['документ','document','document'],['демо','demo','démo'],['памятка','guide','fiche'],
['Эта неделя','This week','Cette semaine'],['следующая','next','suivante'],['Сегодня','Today','Aujourd’hui'],['перенести','move','déplacer'],['Перенести срок','Move deadline','Déplacer l’échéance'],['свободно','free','libre'],['тесно','tight','chargé'],['пауза · каникулы','pause · holidays','pause · vacances'],['половина нагрузки · сессия','half load · exam session','demi-charge · partiels'],['сессия S6 · пауза','S6 exams · pause','partiels S6 · pause'],['пауза','pause','pause'],['каникулы','holidays','vacances'],
['Этап','Stage','Étape'],['Задача','Task','Tâche'],['Письмо','Letter','Lettre'],['Под что: вакансия или программа','For what: job or programme','Pour quoi : offre ou programme'],['Например: M1 MCC Université Horizon, alternance','For example: M1 MCC Université Horizon, alternance','Par exemple : M1 MCC Université Horizon, alternance'],
['Скопировано','Copied','Copié'],['Не удалось скопировать','Couldn’t copy','Copie impossible'],['Записано в блокнот','Saved to notebook','Noté dans le carnet'],['Запись пустая','The entry is empty','L’entrée est vide'],['Нужно имя','Name is required','Il faut un nom'],['Нужно название','Title is required','Il faut un titre'],['Напишите, какой следующий шаг','Write what the next step is','Indique l’étape suivante'],['Нужна ссылка, начинается с https://','A link is needed, starting with https://','Il faut un lien commençant par https://'],['Озвучка недоступна в этом браузере','Speech isn’t available in this browser','La lecture audio n’est pas disponible dans ce navigateur'],['Подсказки снова включены','Tips are back on','Les conseils sont réactivés'],['Сохранено','Saved','Enregistré'],['Удалено','Deleted','Supprimé'],['Ссылка прикреплена','Link attached','Lien joint'],['Файл прикреплён','File attached','Fichier joint'],['Черновик в «Документах»','Draft saved in “Documents”','Brouillon dans « Documents »'],['Демо сброшено','Demo reset','Démo réinitialisée'],['Срок перенесён на','Deadline moved to','Échéance déplacée au'],['Не удалось загрузить','Couldn’t upload','Échec du chargement de'],['Не удалось прочитать','Couldn’t read','Impossible de lire'],['Точно удалить?','Delete for sure?','Supprimer vraiment ?'],
['Послушать','Listen','Écouter'],['термина','terms','termes'],['терминов','terms','termes'],['подведены','done','fait'],['около','about','env.'],
];
PH.sort((a,b)=>b[0].length-a[0].length);
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const PHRE=PH.map(p=>[new RegExp(`(^|[^${CYR}])${esc(p[0])}(?![${CYR}])`,'g'),p]);

/* ---------- patterns ---------- */
const pl={en:(n,a,b)=>n==1?a:b,fr:(n,a,b)=>n<2?a:b};
const DT=`\\d{1,2} [A-Za-zéûÀ-ÿ]+\\.?`;
const P=[
[/^(\d+) (?:открытый вопрос|открытых вопроса|открытых вопросов)$/g,(m,n)=>[`${n} open ${pl.en(+n,'question','questions')}`,`${n} ${pl.fr(+n,'question ouverte','questions ouvertes')}`]],
[/Шаг (\d+) из (\d+):/g,(m,a,b)=>[`Step ${a} of ${b}:`,`Étape ${a} sur ${b} :`]],
[/Сделала шаг — поставь галочку в кружке\. Готово (\d+) из (\d+)\./g,(m,a,b)=>[`Done a step? Tick its circle. Done ${a} of ${b}.`,`Étape faite ? Coche son cercle. Fait ${a} sur ${b}.`]],
[/^(\d+) (?:задача|задачи|задач)$/g,(m,n)=>[`${n} ${pl.en(+n,'task','tasks')}`,`${n} ${pl.fr(+n,'tâche','tâches')}`]],
[/Загрузить результат: /g,()=>['Upload the result: ','Déposer le résultat : ']],
[/Шаг (\d+) выполнен: /g,(m,a)=>[`Step ${a} done: `,`Étape ${a} faite : `]],
[/(\d+)\s*(?:неделя|недели|недель) до итогов/g,(m,n)=>[`${n} ${pl.en(+n,'week','weeks')} to the review`,`${n} ${pl.fr(+n,'semaine','semaines')} avant le bilan`]],
[/итоги на этой неделе/g,()=>['review this week','bilan cette semaine']],
[/(\d+) из (\d+) задач/g,(m,a,b)=>[`${a} of ${b} tasks`,`${a} sur ${b} tâches`]],
[/готово (\d+) из (\d+)/g,(m,a,b)=>[`done ${a} of ${b}`,`fait ${a} sur ${b}`]],
[/сдано (\d+) из (\d+)/g,(m,a,b)=>[`submitted ${a} of ${b}`,`rendu ${a} sur ${b}`]],
[/Сделано (\d+) из (\d+)/g,(m,a,b)=>[`Done ${a} of ${b}`,`Fait ${a} sur ${b}`]],
[/Отмечай шаги по ходу — нажми на номер\./g,()=>['Tick steps as you go — tap the number.','Coche les étapes au fur et à mesure — touche le numéro.']],
[/занято ([\d.,]+) ч из ([\d.,–]+)/g,(m,a,b)=>[`booked ${a} h of ${b}`,`occupé ${a} h sur ${b}`]],
[/([\d.,]+) ч из ([\d.,–]+)/g,(m,a,b)=>[`${a} h of ${b}`,`${a} h sur ${b}`]],
[/около ([\d.,]+) ч/g,(m,a)=>[`about ${a} h`,`env. ${a} h`]],
[/(^|[ ·])([\d.,]+) ч(?![А-Яа-яЁё])/g,(m,p,a)=>[`${p}${a} h`,`${p}${a} h`]],
[/из 0 \(пауза\)/g,()=>['of 0 (pause)','sur 0 (pause)']],
[/(\d+) (?:записей|записи|запись)/g,(m,n)=>[`${n} ${pl.en(+n,'entry','entries')}`,`${n} ${pl.fr(+n,'entrée','entrées')}`]],
[/20–30 минут/g,()=>['20–30 minutes','20–30 minutes']],
[/Этап (\d+) · /g,(m,n)=>[`Stage ${n} · `,`Étape ${n} · `]],
[/Демо: /g,()=>['Demo: ','Démo : ']],
[/Итоги — /g,()=>['Review — ','Bilan — ']],
[/Итоги · /g,()=>['Review · ','Bilan · ']],
[/воскресенье/g,()=>['Sunday','dimanche']],
[/шаги: (\d+) из (\d+)/g,(m,a,b)=>[`steps: ${a} of ${b}`,`étapes : ${a} sur ${b}`]],
[/шаги (\d+) из (\d+)/g,(m,a,b)=>[`steps ${a} of ${b}`,`étapes ${a} sur ${b}`]],
[/(\d+) этапов/g,(m,n)=>[`${n} stages`,`${n} étapes`]],
[/Этап (\d) из 9/g,(m,n)=>[`Stage ${n} of 9`,`Étape ${n} sur 9`]],
[/этап (\d) из 9/g,(m,n)=>[`stage ${n} of 9`,`étape ${n} sur 9`]],
[/Недели этапа: (\d+)/g,(m,n)=>[`Stage weeks: ${n}`,`Semaines de l’étape : ${n}`]],
[/Прошедшие недели · (\d+)/g,(m,n)=>[`Past weeks · ${n}`,`Semaines passées · ${n}`]],
[/Шаг (\d+) выполнен:/g,(m,n)=>[`Step ${n} done:`,`Étape ${n} faite :`]],
[/Добавить:/g,()=>['Add:','Ajouter :']],
[/Перенести срок:/g,()=>['Move deadline:','Déplacer l’échéance :']],
[/Пройдено (\d+)% пути/g,(m,n)=>[`${n}% of the way done`,`${n} % du chemin parcouru`]],
[/пройдено (\d+)/g,(m,n)=>[`${n} done`,`${n} validées`]],
[/· идёт (\d+) · впереди (\d+)/g,(m,a,b)=>[`· now ${a} · ${b} ahead`,`· en cours ${a} · ${b} à venir`]],
[/· текущий (\d+)-й · впереди (\d+)/g,(m,a,b)=>[`· current: ${a}${['th','st','nd','rd'][(+a%10<4&&(+a<11||+a>13))?+a%10:0]} · ${b} ahead`,`· en cours : ${a}${+a===1?'re':'e'} · ${b} à venir`]],
[/(\d+) важн(?:ые|ых|ая) дат(?:ы|а)?/g,(m,n)=>[`${n} key dates`,`${n} dates clés`]],
[/осталось обязательных: (\d+)/g,(m,n)=>[`required left: ${n}`,`obligatoires restantes : ${n}`]],
[/(\d+) (?:терминов|термина|термин)/g,(m,n)=>[`${n} terms`,`${n} termes`]],
[/(\d+) (?:заметок|заметки|заметка)/g,(m,n)=>[`${n} notes`,`${n} notes`]],
[/(\d+) (?:контактов|контакта|контакт)/g,(m,n)=>[`${n} contacts`,`${n} contacts`]],
[/Итоги — (DT), воскресенье, 20–30 минут/g,(m,d)=>[`Review — ${d}, Sunday, 20–30 minutes`,`Bilan — ${d}, dimanche, 20–30 minutes`]],
[/итоги (DT)/g,(m,d)=>[`review ${d}`,`bilan ${d}`]],
[/Итоги (DT)/g,(m,d)=>[`Review ${d}`,`Bilan ${d}`]],
[/Этап пройден (DT)/g,(m,d)=>[`Stage completed ${d}`,`Étape validée le ${d}`]],
[/Готово (DT)/g,(m,d)=>[`Done ${d}`,`Fait le ${d}`]],
[/готово (DT)/g,(m,d)=>[`done ${d}`,`fait le ${d}`]],
[/просрочено · (DT)/g,(m,d)=>[`overdue · ${d}`,`en retard · ${d}`]],
[/начнётся (DT)/g,(m,d)=>[`starts ${d}`,`commence le ${d}`]],
[/(^|[^А-Яа-яЁё])до (DT)/g,(m,p,d)=>[`${p}by ${d}`,`${p}avant le ${d}`]],
[/(^|[^А-Яа-яЁё])с (DT)/g,(m,p,d)=>[`${p}from ${d}`,`${p}à partir du ${d}`]],
[/Итоги этапа — /g,()=>['Stage review — ','Bilan de l’étape — ']],
[/Итоги этапа «/g,()=>['Stage review «','Bilan de l’étape «']],
[/Для прохождения этапа «(\d+)» осталось выполнить (\d+) задач[уи]?:/g,(m,s,n)=>[`To complete stage «${s}», ${n} ${pl.en(+n,'task is','tasks are')} left:`,`Pour valider l’étape «${s}», il reste ${n} ${pl.fr(+n,'tâche','tâches')} :`]],
[/Обязательные задачи этапа «(\d+)» выполнены\. Ещё не сделано:/g,(m,s)=>[`Required tasks of stage «${s}» are done. Not done yet:`,`Les tâches obligatoires de l’étape «${s}» sont faites. Pas encore fait :`]],
[/— их можно взять с собой в следующий этап\./g,()=>['— you can take them to the next stage.','— tu peux les emporter dans l’étape suivante.']],
[/Все задачи этапа «(\d+)» выполнены\./g,(m,s)=>[`All tasks of stage «${s}» are done.`,`Toutes les tâches de l’étape «${s}» sont faites.`]],
[/Все задачи этапа «(\d+)» готовы — пора подводить итоги\./g,(m,s)=>[`All tasks of stage «${s}» are done — time for the review.`,`Toutes les tâches de l’étape «${s}» sont faites — place au bilan.`]],
[/Обязательное в этапе «(\d+)» сделано\. Можно подвести итоги или доделать остальное\./g,(m,s)=>[`The required part of stage «${s}» is done. You can do the review or finish the rest.`,`L’obligatoire de l’étape «${s}» est fait. Tu peux faire le bilan ou finir le reste.`]],
[/Этап «(\d+)» пройден\./g,(m,s)=>[`Stage «${s}» is complete.`,`L’étape «${s}» est validée.`]],
[/Этап пока не пройден: осталось выполнить/g,()=>['The stage isn’t complete yet: still to do','L’étape n’est pas encore validée : reste à faire']],
[/Обычную задачу можно один раз перенести в следующий этап — /g,()=>['An ordinary task can be moved once to the next stage — ','Une tâche ordinaire peut être déplacée une fois vers l’étape suivante — ']],
[/→ задача переедет в этап /g,()=>['→ the task will move to stage ','→ la tâche passera à l’étape ']],
[/Знания из курса пригодятся в задаче ([\d.]+)/g,(m,n)=>[`You’ll use the course in task ${n}`,`Ce cours te servira dans la tâche ${n}`]],
[/На этой неделе главное — /g,()=>['This week the main thing is ','Cette semaine, l’essentiel : ']],
[/, около ([\d.,]+) ч\./g,(m,a)=>[`, about ${a} h.`,`, env. ${a} h.`]],
[/До итогов этапа \((DT)\) (\d+) обязательн(?:ая|ые|ых) задач[аи]?\./g,(m,d,n)=>[`${n} required ${pl.en(+n,'task','tasks')} before the stage review (${d}).`,`${n} ${pl.fr(+n,'tâche obligatoire','tâches obligatoires')} avant le bilan (${d}).`]],
[/ просрочена с (DT) — это около ([\d.,]+) ч\. Закрой её первой, потом будет легче держать ритм\./g,(m,d,h)=>[` is overdue since ${d} — about ${h} h. Finish it first; keeping pace will be easier.`,` est en retard depuis le ${d} — env. ${h} h. Termine-la d’abord, ce sera plus facile de garder le rythme.`]],
[/Сделано на этой неделе:/g,()=>['Done this week:','Fait cette semaine :']],
[/Спросить ассистента: /g,()=>['Ask the assistant: ','Demander à l’assistant : ']],
[/Следующий этап: /g,()=>['Next stage: ','Étape suivante : ']],
[/Дальше: /g,()=>['Next: ','Ensuite : ']],
[/взята с собой из этапа /g,()=>['carried over from stage ','reprise de l’étape ']],
[/взята с собой в этап /g,()=>['carried over to stage ','reportée à l’étape ']],
[/перенесена в этап /g,()=>['moved to stage ','déplacée vers l’étape ']],
[/(\d+) доделан[аы]? в этапе /g,(m,n)=>[`${n} finished in stage `,`${n} terminée(s) à l’étape `]],
[/доделана в этапе /g,()=>['finished in stage ','terminée à l’étape ']],
[/доделывается в этапе /g,()=>['being finished in stage ','en cours à l’étape ']],
[/Маршрут: этап (\d) из 9, /g,(m,n)=>[`Route: stage ${n} of 9, `,`Parcours : étape ${n} sur 9, `]],
[/\. Открыть$/g,()=>['. Open','. Ouvrir']],
[/Срок перенесён на /g,()=>['Deadline moved to ','Échéance déplacée au ']],
[/Цель: /g,()=>['Goal: ','Objectif : ']],
[/Задача ([\d.]+)/g,(m,n)=>[`Task ${n}`,`Tâche ${n}`]],
[/(^|[^\d.])(\d+) из (\d+)$/g,(m,p,a,b)=>[`${p}${a} of ${b}`,`${p}${a} sur ${b}`]],
[/(\d+)\. Аудитория/g,(m,n)=>[`${n}. Audience`,`${n}. Audience`]],
];
const P2=P.map(([re,f])=>[new RegExp(re.source.replace(/DT/g,DT),re.flags),f]);

/* ---------- protection of route content ---------- */
let PROT=null;
function prot(){if(PROT)return PROT;const set=new Set();const ui=new Set([...PH.map(p=>p[0]),...Object.keys(EX)]);
 const walk=v=>{if(typeof v==='string'){const t=v.trim();if(t.length>=4&&/[А-Яа-яЁё]/.test(t)&&!ui.has(t))set.add(t)}else if(Array.isArray(v))v.forEach(walk);else if(v&&typeof v==='object')Object.values(v).forEach(walk)};
 try{const d=window.__pf&&window.__pf();if(d){walk(d.STAGES);walk(d.T);walk(d.M);walk(d.DEMO);walk(d.S.notes);walk(d.S.journal);walk(d.S.items);walk(d.S.reviews);walk(d.S.profile)}}catch(e){}
 PROT=[...set].sort((a,b)=>b.length-a.length);return PROT}
let CONTENT=null;
function content(){if(CONTENT)return CONTENT;CONTENT=new Set(prot().map(v=>v.trim()));return CONTENT}

/* ---------- translate one string ---------- */
const li=lang==='en'?0:1;
function months(s){
 s=s.replace(/(\d{1,2}) (января|февраля|марта|апреля|мая|июня|июля|августа|сентября|октября|ноября|декабря)(?![А-Яа-яЁё])/g,(m,d,mo)=>`${d} ${FULL[lang][MG[mo]]}`);
 s=s.replace(/(Январь|Февраль|Март|Апрель|Май|Июнь|Июль|Август|Сентябрь|Октябрь|Ноябрь|Декабрь)(?:\s+(\d{4}))?(?![А-Яа-яЁё])/g,(m,mo,y)=>{const t=FULL[lang][MN[mo]];return (lang==='en'?t:t)+(y?' '+y:'')});
 s=s.replace(/(\d{1,2}) (янв|февр|фев|мар|апр|мая|май|июн|июл|авг|сент|сен|окт|нояб|ноя|дек)\.?(?![А-Яа-яЁё])/g,(m,d,mo)=>`${d} ${ABR[lang][MS[mo]]}`);
 s=s.replace(/(^|[^А-Яа-яЁё])(пн|вт|ср|чт|пт|сб|вс)(?![А-Яа-яЁё])/g,(m,p,w)=>p+WDT[lang][WD[w]]);
 s=s.replace(/до конца августа (\d{4})/g,(m,y)=>lang==='en'?`by the end of August ${y}`:`d’ici fin août ${y}`);
 return s}
function tr(text){
 if(lang==='ru'||!text||!/[А-Яа-яЁё]/.test(text))return text;
 const lead=text.match(/^\s*/)[0],trail=text.match(/\s*$/)[0],core=text.trim();
 if(EX[core])return lead+EX[core][li]+trail;
 if(CT&&CT[core])return lead+CT[core]+trail;
 if(content().has(core))return text;
 const masks=[];let s=core;
 s=s.replace(/«([^«»]+)»/g,(m,x)=>{if(EX[x])return '«'+EX[x][li]+'»';masks.push(x);return '«'+(masks.length-1)+'»'});
 for(const p of prot()){if(s.includes(p)){s=s.split(p).join(''+masks.length+'');masks.push(p)}}
 s=months(s);
 for(const [re,f] of P2)s=s.replace(re,(...a)=>f(...a)[li]);
 for(const [re,p] of PHRE)s=s.replace(re,(m,pre)=>pre+p[li+1]);
 if(/[А-Яа-яЁё]/.test(s))return text;
 s=s.replace(/(\d+)/g,(m,i)=>CT&&CT[masks[+i]]||masks[+i]);
 return lead+s+trail}

/* ---------- walk the DOM ---------- */
const ATTR=['aria-label','placeholder','title'];
function walk(root){if(lang==='ru'||!root)return;
 if(root.nodeType===3){const v=tr(root.nodeValue);if(v!==root.nodeValue)root.nodeValue=v;return}
 if(root.nodeType!==1)return;
 if(/^(SCRIPT|STYLE|TEXTAREA)$/.test(root.tagName))return;
 if(root.closest&&root.closest('[data-noi18n]'))return;
 ATTR.forEach(a=>{const v=root.getAttribute&&root.getAttribute(a);if(v&&/[А-Яа-яЁё]/.test(v)){const t=tr(v);if(t!==v)root.setAttribute(a,t)}});
 if(root.tagName==='INPUT'&&(root.type==='button'||root.type==='submit')&&root.value)root.value=tr(root.value);
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,{acceptNode:n=>n.nodeType===1?(/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.tagName)||n.hasAttribute('data-noi18n')?2:1):1});
 let n;while(n=w.nextNode()){if(n.nodeType===3){if(/[А-Яа-яЁё]/.test(n.nodeValue)&&!(n.parentElement&&n.parentElement.closest('.bub,.msg,.cvdoc,.txtv,[contenteditable]'))){const v=tr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v}}else ATTR.forEach(a=>{const v=n.getAttribute(a);if(v&&/[А-Яа-яЁё]/.test(v)){const t=tr(v);if(t!==v)n.setAttribute(a,t)}})}}
let mo=null;
function start(){document.documentElement.lang=lang;if(lang==='ru')return;walk(document.body);
 mo=new MutationObserver(list=>{for(const m of list){if(m.type==='childList')m.addedNodes.forEach(walk);else if(m.type==='characterData')walk(m.target)}});
 mo.observe(document.body,{childList:true,subtree:true,characterData:true})}
window.PF_I18N={get lang(){return lang},tr,days:()=>DAYS1[lang],
 set(l){try{localStorage.setItem(KEY,l)}catch(e){}location.reload()},
 hello(d,m,name){const TL={а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'e',ж:'zh',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'kh',ц:'ts',ч:'ch',ш:'sh',щ:'shch',ъ:'',ы:'y',ь:'',э:'e',ю:'yu',я:'ya'};const o=String(name);let t=o.toLowerCase().replace(/[а-яё]/g,c=>TL[c]);if(o[0]&&o[0]!==o[0].toLowerCase())t=t.charAt(0).toUpperCase()+t.slice(1);name=t;return lang==='en'?`Hi, ${name} · ${d} ${FULL.en[m]}`:lang==='fr'?`Bonjour, ${name} · ${d} ${FULL.fr[m]}`:null},
 aiNote(){return lang==='en'?'\n\nЯзык ответа: английский (English). Если в задании явно указан язык документа (CV, письмо) — сам документ пиши на нём, а пояснения и комментарии — на английском.':lang==='fr'?'\n\nЯзык ответа: французский (français). Если в задании явно указан язык документа (CV, письмо) — сам документ пиши на нём, а пояснения и комментарии — на французском.':''},
 start};
})();

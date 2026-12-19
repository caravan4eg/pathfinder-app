# PathFinder

Учебный маршрут «от идеи к результату». Приложение ставится на телефон (PWA) и работает без интернета.

- `index.html` — оболочка приложения (логика)
- `course.js`, `course.fr.js` — пакет курса и его перевод
- `i18n.js` — языки интерфейса RU / EN / FR
- `themes/` — пакеты оформления: Акварель, Вершина (светлая и тёмная), Неон, Полевой дневник
- `img/` — иллюстрации
- `cloud/` — вход и хранение в аккаунте (Firebase): `config.js` с ключами проекта, `firebase.js` — собранный SDK
- `tools/cloud/` — исходник `src.js` для `cloud/firebase.js` (`npm install && npm run build`), правила доступа `firestore.rules`
- `manifest.webmanifest`, `sw.js`, `icon-*.png` — установка на телефон и работа без сети

После изменения любых файлов: `python3 tools/mksw.py .` — обновляет версию кэша, чтобы телефоны получили новую версию.

Без входа данные хранятся в браузере устройства (localStorage). После входа (Профиль → Аккаунт: Google или почта с паролем) они лежат в Firestore в `users/<uid>/…` и синхронизируются между устройствами; копия остаётся на устройстве для работы без сети. Если в `cloud/config.js` поставить `null`, вход выключается.

Проверка на локальном Firebase: в `tools/cloud` запустить `firebase emulators:start --only auth,firestore --project demo-pathfinder`, в консоли браузера `localStorage.setItem('pf-emu','127.0.0.1')`.

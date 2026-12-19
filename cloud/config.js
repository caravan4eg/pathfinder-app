/* PathFinder: настройки Firebase для входа и хранения данных в аккаунте.
   Эти ключи не секретные: они всегда видны в коде сайта. Чужие данные закрывают
   правила доступа Firestore (tools/cloud/firestore.rules), а не ключи.
   Пока здесь null, вход выключен и приложение работает как раньше, в этом браузере.
   Взять из консоли Firebase: Project settings → General → Your apps → firebaseConfig. */
window.PF_FIREBASE = null;

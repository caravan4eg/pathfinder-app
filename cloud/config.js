/* PathFinder: настройки Firebase для входа и хранения данных в аккаунте.
   Эти ключи не секретные: они всегда видны в коде сайта. Чужие данные закрывают
   правила доступа Firestore (tools/cloud/firestore.rules), а не ключи.
   Если здесь null, вход выключен и приложение работает как раньше, в этом браузере.
   Взять из консоли Firebase: Project settings → General → Your apps → firebaseConfig. */
window.PF_FIREBASE = {
  apiKey: "AIzaSyAT2R4D_PT_hicMRrBCFhGCrqS_O0eJ-uU",
  authDomain: "pathfinder-app-cf36e.firebaseapp.com",
  projectId: "pathfinder-app-cf36e",
  storageBucket: "pathfinder-app-cf36e.firebasestorage.app",
  messagingSenderId: "626855028511",
  appId: "1:626855028511:web:ac9b878af49b4cb286322a"
};
/* Кто отвечает за приложение: показывается на экране «О приложении». Пусто — строки нет. */
window.PF_AUTHOR = {name: '', mail: ''};

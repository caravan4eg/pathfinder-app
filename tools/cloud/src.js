/* PathFinder: вход и хранение данных в Firebase.
   Собирается в cloud/firebase.js (npm run build в этой папке) и грузится из index.html,
   только когда человек входит или уже входил на этом устройстве.
   Наружу отдаёт start(config) → объект с тем же видом db/user, что у window.claude.use(),
   поэтому слой синхронизации в index.html работает с ним без изменений.
   Данные каждого человека лежат в users/<uid>/… (правила доступа: tools/cloud/firestore.rules). */
import {initializeApp} from 'firebase/app';
import {
  getAuth, onAuthStateChanged, GoogleAuthProvider, signInWithPopup, signInWithRedirect, getRedirectResult,
  signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail, updateProfile,
  signOut, connectAuthEmulator, useDeviceLanguage, deleteUser, EmailAuthProvider,
  reauthenticateWithCredential, reauthenticateWithPopup
} from 'firebase/auth';
import {
  initializeFirestore, persistentLocalCache, persistentMultipleTabManager, memoryLocalCache,
  doc, getDoc, setDoc, deleteDoc, collection, getDocs, onSnapshot, connectFirestoreEmulator, terminate, clearIndexedDbPersistence
} from 'firebase/firestore';

/* коды ошибок Firestore → коды, которые понимает слой синхронизации */
const CODES = {'permission-denied': 'invalid_argument', 'resource-exhausted': 'quota_exceeded', 'unavailable': 'unavailable', 'deadline-exceeded': 'unavailable'};
const mapErr = e => { const x = new Error(e && e.message || String(e)); x.code = CODES[e && e.code] || (e && e.code) || 'unknown'; x.raw = e; throw x; };
const wrap = s => ({id: s.id, exists: s.exists(), data: () => s.data(), metadata: s.metadata});

export function start(config, opts = {}) {
  const app = initializeApp(config);
  const auth = getAuth(app);
  try { useDeviceLanguage(auth); } catch (e) {}
  let fs;
  try {
    fs = initializeFirestore(app, {
      ignoreUndefinedProperties: true,
      localCache: opts.memory ? memoryLocalCache() : persistentLocalCache({tabManager: persistentMultipleTabManager()})
    });
  } catch (e) {
    fs = initializeFirestore(app, {ignoreUndefinedProperties: true, localCache: memoryLocalCache()});
  }
  if (opts.emulator) {
    connectAuthEmulator(auth, 'http://' + opts.emulator + ':9099', {disableWarnings: true});
    connectFirestoreEmulator(fs, opts.emulator, 8080);
  }

  let user = null;
  const base = () => 'users/' + user.uid + '/';

  const db = {
    doc(path) {
      const ref = () => doc(fs, base() + path);
      return {
        get: () => getDoc(ref()).then(wrap, mapErr),
        set: data => setDoc(ref(), data).catch(mapErr),
        onSnapshot: (cb, err) => onSnapshot(ref(), s => cb(wrap(s)), err || (() => {}))
      };
    },
    collection(name) {
      const ref = () => collection(fs, base() + name);
      return {
        get: () => getDocs(ref()).then(q => ({docs: q.docs.map(wrap)}), mapErr),
        onSnapshot: (cb, err) => onSnapshot(ref(), q => cb({docChanges: () => q.docChanges().map(c => ({type: c.type, doc: wrap(c.doc)}))}), err || (() => {}))
      };
    }
  };
  const who = () => user && {
    uid: user.uid, email: user.email || '', name: user.displayName || '', photo: user.photoURL || '',
    google: user.providerData.some(p => p.providerId === 'google.com'),
    password: user.providerData.some(p => p.providerId === 'password')
  };
  const me = {
    id: async () => user && user.uid,
    isOwner: async () => true,
    can: async () => true,
    info: who
  };

  const api = {
    get user() { return who(); },
    /* cb(user|null) — сразу, как только Firebase узнал, вошёл ли человек */
    onUser(cb) { return onAuthStateChanged(auth, u => { user = u; cb(who()); }); },
    use: async name => name === 'db' ? db : name === 'user' ? me : null,
    async google() {
      const p = new GoogleAuthProvider();
      p.setCustomParameters({prompt: 'select_account'});
      try { await signInWithPopup(auth, p); }
      catch (e) {
        const c = e && e.code;
        if (c === 'auth/popup-blocked' || c === 'auth/operation-not-supported-in-this-environment' || c === 'auth/web-storage-unsupported') {
          await signInWithRedirect(auth, p); return;
        }
        throw e;
      }
    },
    redirectResult: () => getRedirectResult(auth).catch(e => { throw e; }),
    emailIn: (email, pw) => signInWithEmailAndPassword(auth, email, pw),
    async emailUp(email, pw, name) {
      const r = await createUserWithEmailAndPassword(auth, email, pw);
      if (name) { try { await updateProfile(r.user, {displayName: name}); } catch (e) {} }
      return r;
    },
    reset: email => sendPasswordResetEmail(auth, email),
    /* удаление аккаунта: сначала подтверждаем, что это он (пароль или Google), потом стираем все данные, потом сам аккаунт */
    async remove(routeIds, pw) {
      const u = auth.currentUser;
      if (u.providerData.some(p => p.providerId === 'password')) await reauthenticateWithCredential(u, EmailAuthProvider.credential(u.email, pw || ''));
      else await reauthenticateWithPopup(u, new GoogleAuthProvider());
      const at = 'users/' + u.uid + '/', parts = ['pf', 'pf_tasks', 'pf_lists'];
      const ids = new Set(routeIds);
      (await getDocs(collection(fs, at + 'pf_routes'))).docs.forEach(d => ids.add(d.id));
      const cols = [...parts, ...[...ids].flatMap(id => parts.map(p => 'routes/' + id + '/' + p)), 'pf_prefs', 'pf_routes'];
      for (const c of cols) await Promise.all((await getDocs(collection(fs, at + c))).docs.map(d => deleteDoc(d.ref)));
      await deleteUser(u);
    },
    /* выход: копия данных этого аккаунта на устройстве стирается */
    async out() {
      await signOut(auth);
      try { await terminate(fs); await clearIndexedDbPersistence(fs); } catch (e) {}
    }
  };
  return api;
}

import {loadProfile, saveProfile, getStudent, setStudent, clearStudent} from './student-store.js';
const el = id => document.getElementById(id);
const gate = el('auth-gate'), app = el('learning-app'), status = el('auth-status');
const signInButton = el('google-sign-in'), profileForm = el('student-profile-form');
const signinPanel = el('signin-panel'), profilePanel = el('profile-panel');
let sdk, auth, signedUser, appLoaded = false, transition = 0, signingOut = false;
let profileMode = 'register';
function inform(message, error = false) {
  status.textContent = message;
  status.classList.toggle('auth-error', error);
}
function hideLearning() {
  app.hidden = true; app.inert = true; gate.hidden = false;
  const modal = el('modal'); if (modal?.open) modal.close();
}
function showSignIn(message = '', error = false) {
  hideLearning(); signinPanel.hidden = false; profilePanel.hidden = true;
  signInButton.disabled = !auth || signingOut;
  inform(message, error);
}
function showProfile(profile = null, mode = 'register') {
  hideLearning(); signinPanel.hidden = true; profilePanel.hidden = false;
  profileMode = mode;
  el('profile-title').textContent = mode === 'edit' ? 'Kemas kini profil' : 'Lengkapkan profil anda';
  el('student-name').value = profile?.name || '';
  el('student-form').value = profile ? String(profile.form) : '';
  el('profile-save').textContent = mode === 'edit' ? 'Simpan profil' : 'Mula belajar';
  el('profile-cancel').hidden = mode !== 'edit';
  inform('');
  el('student-name').focus();
}
async function enter(profile) {
  if (!signedUser || signingOut) return;
  const uid = signedUser.uid;
  setStudent(uid, profile);
  el('profile-label').textContent = profile.name + ' · T' + profile.form;
  try {
    if (!appLoaded) {
      await import('./app.js');
      appLoaded = true;
    }
    if (!signedUser || signedUser.uid !== uid || signingOut) return;
    gate.hidden = true; app.inert = false; app.hidden = false;
    inform('');
  } catch {
    clearStudent(); showSignIn('CheckMath tidak dapat dimuatkan. Muat semula halaman.', true);
  }
}
async function observeUser(user) {
  const serial = ++transition;
  if (signingOut) return;
  // Jangan benarkan paparan daripada sesi atau akaun terdahulu.
  hideLearning();
  signedUser = null;
  const prior = getStudent();
  clearStudent();
  if (!user) {
    if (appLoaded) { location.reload(); return; }
    showSignIn(); return;
  }
  try {
    const {claims} = await user.getIdTokenResult();
    if (serial !== transition || signingOut) return;
    if (claims.firebase?.sign_in_provider !== 'google.com' ||
        !user.providerData.some(p => p.providerId === 'google.com')) {
      showSignIn('Hanya akaun Google dibenarkan.', true);
      await sdk.signOut(auth); return;
    }
    signedUser = user;
    if (appLoaded && prior?.uid !== user.uid) { location.reload(); return; }
    const profile = loadProfile(user.uid);
    if (profile) await enter(profile);
    else showProfile();
  } catch {
    if (serial !== transition) return;
    showSignIn('Identiti Google belum dapat disahkan. Sila log masuk semula.', true);
  }
}
function loginMessage(error) {
  switch (error?.code) {
    case 'auth/popup-closed-by-user': return 'Log masuk dibatalkan. Cuba lagi apabila bersedia.';
    case 'auth/popup-blocked': return 'Tetingkap log masuk disekat. Benarkan tetingkap timbul atau buka CheckMath melalui pelayar biasa.';
    case 'auth/unauthorized-domain': return 'Domain ini belum diluluskan oleh pentadbir. Hubungi pentadbir CheckMath.';
    case 'auth/operation-not-allowed': return 'Log masuk Google belum diaktifkan oleh pentadbir.';
    case 'auth/network-request-failed': return 'Sambungan internet diperlukan. Cuba sekali lagi.';
    case 'auth/configuration-not-found': return 'Konfigurasi Firebase Authentication belum tersedia (auth/configuration-not-found). Hubungi pentadbir CheckMath.';
    case 'auth/invalid-api-key': return 'Konfigurasi web Firebase tidak sah (auth/invalid-api-key). Hubungi pentadbir CheckMath.';
    case 'auth/app-not-authorized': return 'Aplikasi atau domain belum diluluskan (auth/app-not-authorized). Hubungi pentadbir CheckMath.';
    default: {
      const code=typeof error?.code==='string' && /^auth\/[a-z0-9-]{1,80}$/.test(error.code) ? ' ('+error.code+')' : '';
      return 'Google Sign-In tidak berjaya'+code+'. Cuba semula atau hubungi pentadbir.';
    }
  }
}
signInButton.addEventListener('click', async () => {
  if (!auth || signingOut) return;
  signInButton.disabled = true; inform('Membuka log masuk Google…');
  try {
    const provider = new sdk.GoogleAuthProvider();
    provider.setCustomParameters({prompt:'select_account'});
    await sdk.signInWithPopup(auth, provider);
  } catch (error) { showSignIn(loginMessage(error), true); }
});
profileForm.addEventListener('submit', async e => {
  e.preventDefault();
  if (!signedUser || signingOut) return;
  try {
    const profile = saveProfile(signedUser.uid, {name:el('student-name').value,form:el('student-form').value});
    if (profileMode === 'edit') { location.reload(); return; }
    await enter(profile);
  } catch { inform('Profil tidak dapat disimpan. Isi nama panggilan, pilih tingkatan dan pastikan storan pelayar dibenarkan.', true); }
});
el('profile-cancel').addEventListener('click', () => {
  if (signedUser && appLoaded && getStudent()) { gate.hidden = true; app.hidden = false; app.inert = false; }
});
el('edit-profile').addEventListener('click', () => {
  if (signedUser && getStudent()) showProfile(getStudent(),'edit');
});
async function logout() {
  if (!auth || signingOut) return;
  signingOut = true; ++transition; signedUser = null; clearStudent();
  showSignIn('Sedang log keluar…'); signInButton.disabled = true;
  try { await sdk.signOut(auth); location.reload(); }
  catch {
    signingOut = false;
    inform('Log keluar belum berjaya. Tekan Log keluar sekali lagi atau tutup tab ini.', true);
    el('retry-logout').hidden = false;
  }
}
el('profile-logout').addEventListener('click', logout);
el('app-logout').addEventListener('click', logout);
el('retry-logout').addEventListener('click', logout);
async function init() {
  hideLearning();
  const cfg = window.MATHMATE_CONFIG?.googleAuthConfig;
  if (!cfg || !['apiKey','authDomain','projectId','appId'].every(k => typeof cfg[k] === 'string' && cfg[k].trim())) {
    showSignIn('Log masuk Google belum diaktifkan. Konfigurasi rasmi daripada pentadbir diperlukan.', true);
    return;
  }
  inform('Menyediakan log masuk Google…');
  try {
    // SDK pengguna sahaja; tiada analitik, akses pentadbir atau kunci rahsia.
    const [appSdk, authSdk] = await Promise.all([
      import('https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js'),
      import('https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js')
    ]);
    sdk = authSdk;
    auth = sdk.getAuth(appSdk.initializeApp(cfg));
    await sdk.setPersistence(auth, sdk.browserSessionPersistence);
    sdk.onAuthStateChanged(auth, observeUser, () => showSignIn('Semakan sesi gagal. Muat semula halaman.', true));
  } catch { auth = null; showSignIn('Sambungan log masuk tidak dapat disediakan. Semak internet atau hubungi pentadbir.', true); }
}
init();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('./sw.js').then(r=>r.update()).catch(()=>{});

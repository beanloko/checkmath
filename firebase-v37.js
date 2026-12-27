import {applicationFields,mayContribute,mayAdmin,STATUSES} from './teacher-access-v37.js';
// Public Firebase web app configuration supplied by the project owner.
const conf={apiKey:"AIzaSyBl3rxhYAr9Az9C36K1XbNTuhABYLcoLe8",authDomain:"checkmath-d05a0.firebaseapp.com",projectId:"checkmath-d05a0",storageBucket:"checkmath-d05a0.firebasestorage.app",messagingSenderId:"13436763843",appId:"1:13436763843:web:f1309f98aa357a27c8ac76"};
let connector;
export async function connect(){if(!connector)connector=(async()=>{const b='https://www.gstatic.com/firebasejs/11.10.0/';const [a,h,f]=await Promise.all([import(b+'firebase-app.js'),import(b+'firebase-auth.js'),import(b+'firebase-firestore.js')]);const app=a.getApps().length?a.getApp():a.initializeApp(conf);return {h,f,auth:h.getAuth(app),db:f.getFirestore(app)}})().catch(e=>{connector=null;throw e});return connector}
export async function watchTeacher(cb){const {h,auth}=await connect();return h.onAuthStateChanged(auth,u=>cb(u&&u.providerData.some(p=>p.providerId==='google.com')?u:null))}
export async function signInTeacher(){const {h,auth}=await connect(),p=new h.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});return h.signInWithPopup(auth,p)}
export async function signOutTeacher(){const {h,auth}=await connect();await h.signOut(auth)}
const path=form=>['checkmathBanks','v2','forms',String(form),'questions'];
export async function readQuestions(form){const {db,f}=await connect();const q=f.query(f.collection(db,...path(form)),f.orderBy('createdAt','desc'),f.limit(250));const s=await f.getDocs(q);return s.docs.map(d=>({id:d.id,data:d.data()}))}
export async function readOwnQuestions(form){const {db,f,auth}=await connect();if(!auth.currentUser)throw Error('Log masuk dahulu.');const q=f.query(f.collection(db,...path(form)),f.where('ownerId','==',auth.currentUser.uid),f.limit(250));const s=await f.getDocs(q);return s.docs.map(d=>({id:d.id,data:d.data()}))}
export async function publishQuestion(raw){const {db,f,auth}=await connect();if(!auth.currentUser)throw Error('Log masuk dahulu.');if(!mayContribute(await getTeacherProfile()))throw Error('Akaun guru belum diluluskan.');const d=await f.addDoc(f.collection(db,...path(raw.form)),{...raw,ownerId:auth.currentUser.uid,createdAt:f.serverTimestamp()});return d.id}
export async function withdrawQuestion(form,id){const {db,f}=await connect();await f.deleteDoc(f.doc(db,...path(form),id))}
export function firebaseMessage(e){const code=e?.code||'';if(e?.message==='Akaun guru belum diluluskan.'||e?.message==='Akses pentadbir diperlukan.')return e.message;if(code.includes('unauthorized-domain'))return 'Domain belum dibenarkan dalam Firebase Authentication.';if(code.includes('operation-not-allowed'))return 'Google Login belum diaktifkan dalam Firebase Authentication.';if(code.includes('popup-closed'))return 'Tetingkap Google ditutup. Cuba lagi.';if(code.includes('popup-blocked'))return 'Benarkan tetingkap timbul Google.';if(code.includes('permission-denied'))return 'Akses ditolak. Semak kelulusan guru dan peraturan Firestore v3.7.';return 'Firebase tidak tersedia atau sambungan gagal. Semak konfigurasi dan cuba semula.'}

function requireGoogle(auth){const u=auth.currentUser;if(!u||!u.emailVerified||!u.providerData.some(p=>p.providerId==='google.com'))throw Error('Log masuk melalui akaun Google yang disahkan dahulu.');return u;}
export async function getTeacherProfile(){const {db,f,auth}=await connect(),u=requireGoogle(auth);const snap=await f.getDocFromServer(f.doc(db,'checkmathTeachers',u.uid));return snap.exists()?snap.data():null;}
export async function watchTeacherProfile(uid,cb,onError){const {db,f,auth}=await connect();if(requireGoogle(auth).uid!==uid)throw Error('Sesi berubah.');return f.onSnapshot(f.doc(db,'checkmathTeachers',uid),{includeMetadataChanges:true},snap=>{if(!snap.metadata.fromCache&&!snap.metadata.hasPendingWrites)cb(snap.exists()?snap.data():null)},onError);}
export async function applyTeacher(fields){
 const {db,f,auth}=await connect(),u=requireGoogle(auth);
 const ref=f.doc(db,'checkmathTeachers',u.uid);
 await f.runTransaction(db,async tx=>{const snap=await tx.get(ref);if(snap.exists())throw Error('Permohonan sudah wujud. Semak status akaun.');
 tx.set(ref,{...applicationFields(fields.name,fields.school,fields.subject),email:u.email,status:'pending',createdAt:f.serverTimestamp()});});
}
export async function getAdminProfile(){const {db,f,auth}=await connect(),u=requireGoogle(auth);const snap=await f.getDocFromServer(f.doc(db,'checkmathAdmins',u.uid));return snap.exists()?snap.data():null;}
export async function watchAdmin(uid,cb,onError){const {db,f,auth}=await connect();if(requireGoogle(auth).uid!==uid)throw Error('Sesi berubah.');return f.onSnapshot(f.doc(db,'checkmathAdmins',uid),{includeMetadataChanges:true},snap=>{if(!snap.metadata.fromCache&&!snap.metadata.hasPendingWrites)cb(snap.exists()?snap.data():null)},onError);}
async function requireAdmin(){if(!mayAdmin(await getAdminProfile()))throw Error('Akses pentadbir diperlukan.');}
export async function listTeachers(after=null){await requireAdmin();const {db,f}=await connect();const ops=[f.orderBy('createdAt','desc'),f.limit(100)];if(after)ops.push(f.startAfter(after));const snap=await f.getDocsFromServer(f.query(f.collection(db,'checkmathTeachers'),...ops));return {rows:snap.docs.map(d=>({id:d.id,data:d.data()})),cursor:snap.docs.at(-1)||null,more:snap.docs.length===100};}
export async function reviewTeacher(uid,status,note){
 if(!STATUSES.includes(status)||status==='pending')throw Error('Status tidak sah.');
 await requireAdmin();const {db,f,auth}=await connect();
 const ref=f.doc(db,'checkmathTeachers',uid),reviewer=requireGoogle(auth).uid;
 await f.runTransaction(db,async tx=>{const snap=await tx.get(ref);if(!snap.exists())throw Error('Permohonan tidak ditemui.');tx.update(ref,{status,reviewNote:String(note||'').trim().slice(0,250),reviewedBy:reviewer,reviewedAt:f.serverTimestamp()})});
}
export async function adminQuestions(form,after=null){await requireAdmin();const {db,f}=await connect();const ops=[f.orderBy('createdAt','desc'),f.limit(100)];if(after)ops.push(f.startAfter(after));const s=await f.getDocsFromServer(f.query(f.collection(db,...path(form)),...ops));return {rows:s.docs.map(d=>({id:d.id,data:d.data()})),cursor:s.docs.at(-1)||null,more:s.docs.length===100};}
export async function adminWithdraw(form,id){await requireAdmin();await withdrawQuestion(form,id);}

import {chooseProfile,updateProfile,rememberSession,restoreSession,forgetSession,getStudent,setStudent,clearStudent,normalizeProfile} from './student-store-v35.js';
const el=id=>document.getElementById(id);
const gate=el('auth-gate'),app=el('learning-app'),status=el('auth-status'),form=el('student-profile-form');
let appLoaded=false,mode='start',busy=false;
function inform(message,error=false){status.textContent=message;status.classList.toggle('auth-error',error);}
function hideLearning(){app.hidden=true;app.inert=true;gate.hidden=false;const modal=el('modal');if(modal?.open)modal.close();}
function showProfile(profile=null,edit=false){
 hideLearning();mode=edit?'edit':'start';
 el('profile-title').textContent=edit?'Kemas kini profil':'Selamat datang ke CheckMath!';
 el('student-name').value=profile?.name||'';el('student-form').value=profile?String(profile.form):'';
 el('profile-save').textContent=edit?'Simpan profil':'Mula belajar';el('profile-cancel').hidden=!edit;
 inform('');el('profile-save').disabled=false;el('student-name').focus();
}
async function enter(profile){
 setStudent(profile.uid,profile);const remembered=rememberSession(profile.uid);
 el('profile-label').textContent=profile.name+' · T'+profile.form;
 try{
   if(!appLoaded){await import('./app-v35.js');appLoaded=true;}
   gate.hidden=true;app.inert=false;app.hidden=false;inform('');
   if(!remembered)el('profile-label').title='Pelayar tidak membenarkan simpanan kekal. Profil mungkin perlu dimasukkan semula.';
 }catch{clearStudent();forgetSession();hideLearning();inform('CheckMath tidak dapat dimuatkan. Muat semula halaman.',true);}
}
form.addEventListener('submit',async e=>{
 e.preventDefault();if(busy)return;
 const p=normalizeProfile({name:el('student-name').value,form:el('student-form').value});
 if(!p){inform('Masukkan nama pelajar dan pilih tingkatan.',true);return;}
 busy=true;el('profile-save').disabled=true;
 try{
   if(mode==='edit'&&getStudent()){
     const old=getStudent();
     if(p.name!==old.name&&!confirm('Tukar nama profil daripada '+old.name+' kepada '+p.name+'? Rekod kemajuan profil yang sama akan dikekalkan.'))return;
     if(p.form!==old.form&&!confirm('Tukar tingkatan profil daripada Tingkatan '+old.form+' kepada Tingkatan '+p.form+'? Akses silibus akan diselaraskan. Rekod lama kekal disimpan.'))return;
     const updated=updateProfile(old.uid,p);
     if(!rememberSession(updated.uid))throw Error('Pelayar tidak dapat menyimpan sesi. Sila gunakan profil asal.');
     location.reload();return;
   }
   await enter(chooseProfile(p));
 }catch(e){inform(e.message||'Profil tidak dapat disimpan. Cuba lagi.',true);}
 finally{busy=false;el('profile-save').disabled=false;}
});
el('profile-cancel').addEventListener('click',()=>{if(appLoaded&&getStudent()){gate.hidden=true;app.hidden=false;app.inert=false;}});
el('edit-profile').addEventListener('click',()=>{const p=getStudent();if(p)showProfile(p,true);});
el('app-logout').addEventListener('click',()=>{if(!confirm('Tukar pelajar? Kemajuan profil semasa kekal disimpan pada pelayar ini.'))return;hideLearning();clearStudent();forgetSession();location.reload();});
const prior=restoreSession();
if(prior)enter(prior);else showProfile();
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').then(r=>r.update()).catch(()=>{});

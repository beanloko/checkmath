// Profil pelajar setempat: tiada akaun, e-mel atau pelayan pengesahan.
const REGISTRY='checkmath-local-v1:profiles';
const SESSION='checkmath-local-v1:active';
const REMEMBERED='checkmath-local-v1:remembered-profile';
let current=null;
export function normalizeProfile(value){
  if(!value||typeof value.name!=='string')return null;
  const name=value.name.trim().replace(/\s+/g,' ');
  const form=Number(value.form);
  if(!name||name.length>60||![1,2,3,4,5].includes(form))return null;
  return {name,form};
}
function sameProfile(a,b){return a.form===b.form&&a.name.normalize('NFKC').toLocaleLowerCase('ms-MY')===b.name.normalize('NFKC').toLocaleLowerCase('ms-MY');}
function freshId(){return globalThis.crypto?.randomUUID?.()||'local-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);}
function registry(storage){
 try{const records=JSON.parse(storage.getItem(REGISTRY));return Array.isArray(records)?records.filter(p=>p&&typeof p.uid==='string'&&normalizeProfile(p)).map(p=>({uid:p.uid,...normalizeProfile(p)})):[];}
 catch{return [];}
}
export function studentKey(uid,key){
 if(typeof uid!=='string'||!uid||uid.length>128)throw Error('ID profil tidak sah.');
 return 'checkmath-local-v1:'+encodeURIComponent(uid)+':'+key;
}
export function chooseProfile(value,storage){
 const profile=normalizeProfile(value);
 if(!profile)throw Error('Masukkan nama dan tingkatan yang sah.');
 try{
   storage=storage??globalThis.localStorage;
   const records=registry(storage);
   const existing=records.find(p=>sameProfile(p,profile));
   if(existing)return {...existing};
   const record={uid:freshId(),...profile};
   storage.setItem(REGISTRY,JSON.stringify([...records,record]));
   return record;
 }catch{return {uid:freshId(),...profile};}
}
export function updateProfile(uid,value,storage){
 const profile=normalizeProfile(value);if(!profile)throw Error('Masukkan nama dan tingkatan yang sah.');
 storage=storage??globalThis.localStorage;
 const records=registry(storage);
 if(records.some(p=>p.uid!==uid&&sameProfile(p,profile)))throw Error('Nama dan tingkatan ini sudah digunakan. Pilih nama panggilan lain.');
 const record={uid,...profile};
 storage.setItem(REGISTRY,JSON.stringify([...records.filter(p=>p.uid!==uid),record]));
 return record;
}
// ID profil yang sama kekal selepas tab atau aplikasi ditutup.
// Sesi lama v3.3 masih dibaca untuk kesinambungan kemajuan.
export function rememberSession(uid,storage,session){
 let persisted=false;
 try{storage=storage??globalThis.localStorage;if(registry(storage).some(p=>p.uid===uid)){storage.setItem(REMEMBERED,uid);persisted=true;}}catch{}
 try{(session??globalThis.sessionStorage).setItem(SESSION,uid);}catch{}
 return persisted;
}
export function restoreSession(storage,session){
 try{
   storage=storage??globalThis.localStorage;
   const records=registry(storage);
   let tabUid=null;try{tabUid=(session??globalThis.sessionStorage).getItem(SESSION);}catch{}
   let remembered=null;try{remembered=storage.getItem(REMEMBERED);}catch{}
   return records.find(p=>p.uid===tabUid)||records.find(p=>p.uid===remembered)||null;
 }catch{return null;}
}
export function forgetSession(storage,session){
 try{(storage??globalThis.localStorage).removeItem(REMEMBERED);}catch{}
 try{(session??globalThis.sessionStorage).removeItem(SESSION);}catch{}
}
export function setStudent(uid,profile){const valid=normalizeProfile(profile);if(!valid)throw Error('Profil belum lengkap.');studentKey(uid,'profile');current={uid,...valid};}
export function getStudent(){return current?{...current}:null;}
export function readStudentData(key,fallback,storage){
 if(!current)return fallback;
 try{return JSON.parse((storage??globalThis.localStorage).getItem(studentKey(current.uid,key)))??fallback;}catch{return fallback;}
}
export function writeStudentData(key,value,storage){
 if(!current)return false;
 try{(storage??globalThis.localStorage).setItem(studentKey(current.uid,key),JSON.stringify(value));return true;}catch{return false;}
}
export function clearStudent(){current=null;}

// Had kandungan berdasarkan tingkatan yang didaftarkan pada profil pelajar.
export function allowedForms(){const max=getStudent()?.form||0;return Array.from({length:max},(_,i)=>i+1);}
export function canAccessForm(form){return allowedForms().includes(Number(form));}

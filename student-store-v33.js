// Profil pelajar setempat: tiada akaun, e-mel atau pelayan pengesahan.
const REGISTRY='checkmath-local-v1:profiles';
const SESSION='checkmath-local-v1:active';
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
export function rememberSession(uid,storage){
 try{(storage??globalThis.sessionStorage).setItem(SESSION,uid);return true;}catch{return false;}
}
export function restoreSession(storage,session){
 try{const uid=(session??globalThis.sessionStorage).getItem(SESSION);if(!uid)return null;return registry(storage??globalThis.localStorage).find(p=>p.uid===uid)||null;}catch{return null;}
}
export function forgetSession(storage){
 try{(storage??globalThis.sessionStorage).removeItem(SESSION);}catch{}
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

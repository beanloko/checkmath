// Rekod pembelajaran disimpan mengikut ID akaun sah, bukan nama atau e-mel.
let current = null;
export function normalizeProfile(value) {
  if (!value || typeof value.name !== 'string') return null;
  const name = value.name.trim();
  const form = Number(value.form);
  if (!name || name.length > 60 || ![1, 2, 3, 4, 5].includes(form)) return null;
  return {name, form};
}
export function studentKey(uid, key) {
  if (typeof uid !== 'string' || !uid || uid.length > 128) throw new Error('ID akaun tidak sah.');
  return 'checkmath-v3.2:' + encodeURIComponent(uid) + ':' + key;
}
export function loadProfile(uid, storage = globalThis.localStorage) {
  try { return normalizeProfile(JSON.parse(storage.getItem(studentKey(uid, 'profile')))); }
  catch { return null; }
}
export function saveProfile(uid, value, storage = globalThis.localStorage) {
  const valid = normalizeProfile(value);
  if (!valid) throw new Error('Masukkan nama dan tingkatan yang sah.');
  storage.setItem(studentKey(uid, 'profile'), JSON.stringify(valid));
  return valid;
}
export function setStudent(uid, profile) {
  const valid = normalizeProfile(profile);
  if (!valid) throw new Error('Profil belum lengkap.');
  studentKey(uid, 'profile');
  current = {uid, ...valid};
}
export function getStudent() { return current ? {...current} : null; }
export function readStudentData(key, fallback, storage = globalThis.localStorage) {
  if (!current) return fallback;
  try { return JSON.parse(storage.getItem(studentKey(current.uid, key))) ?? fallback; }
  catch { return fallback; }
}
export function writeStudentData(key, value, storage = globalThis.localStorage) {
  if (!current) return false;
  try { storage.setItem(studentKey(current.uid, key), JSON.stringify(value)); return true; }
  catch { return false; }
}
export function clearStudent() { current = null; }

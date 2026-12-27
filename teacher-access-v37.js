export const STATUSES=['pending','approved','rejected','suspended'];
export const STATUS_LABELS={pending:'Menunggu kelulusan',approved:'Diluluskan',rejected:'Ditolak',suspended:'Digantung'};
export function applicationFields(name,school,subject){
 const fields={name:String(name||'').trim(),school:String(school||'').trim(),subject:String(subject||'').trim()};
 for(const [k,max] of Object.entries({name:80,school:120,subject:80}))if(!fields[k]||fields[k].length>max||/[<>@]|https?:|www\./i.test(fields[k]))throw Error('Lengkapkan nama guru, sekolah dan mata pelajaran tanpa pautan atau maklumat pelajar.');
 return fields;
}
export function teacherGate(profile){return profile&&STATUSES.includes(profile.status)?profile.status:profile?'blocked':'unregistered'}
export const mayContribute=p=>teacherGate(p)==='approved';
export const mayAdmin=profile=>profile?.active===true;

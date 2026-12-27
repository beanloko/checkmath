import {chapters} from './curriculum.js';
import {normalizeContribution} from './contribution-v37.js';
import {watchTeacher,signInTeacher,signOutTeacher,publishQuestion,readOwnQuestions,withdrawQuestion,firebaseMessage,getTeacherProfile,watchTeacherProfile,applyTeacher} from './firebase-v37.js';
import {applicationFields,teacherGate,STATUS_LABELS,mayContribute} from './teacher-access-v37.js';
const $=id=>document.getElementById(id),v=id=>$(id).value;
let user=null,role=null,busy=false,listVersion=0,epoch=0,stop=null;
const status=(msg)=>{$('teacher-status').textContent=msg};
const opt=(el,val,label)=>{const o=document.createElement('option');o.value=val;o.textContent=label;el.append(o)};
for(let n=1;n<=5;n++)opt($('teacher-grade'),n,'Tingkatan '+n);
function updateChapters(){const el=$('teacher-chapter');el.replaceChildren();chapters.filter(c=>c.form===+v('teacher-grade')).forEach(c=>opt(el,c.id,c.title));updateLessons()}
function updateLessons(){const el=$('teacher-lesson');el.replaceChildren();chapters.find(c=>c.id===+v('teacher-chapter'))?.lessons.forEach(l=>opt(el,l.code,l.code+' '+(l.title||l.name||'')))}
function payload(){return {form:+v('teacher-grade'),chapterId:+v('teacher-chapter'),code:v('teacher-lesson'),difficulty:v('teacher-difficulty'),kind:v('teacher-kind'),prompt:v('teacher-prompt').trim(),answer:v('teacher-answer').trim(),hint:v('teacher-hint').trim(),solution:v('teacher-solution').trim(),options:v('teacher-options').split(/\r?\n/).map(s=>s.trim()).filter(Boolean),diagram:v('teacher-diagram'),diagramA:+v('teacher-a')||0,diagramB:+v('teacher-b')||0}}
function preview(q){$('teacher-preview-box').hidden=false;$('teacher-preview-prompt').textContent=q.prompt;const root=$('teacher-preview-details');root.replaceChildren();for(const text of [...(q.options||[]),'Jawapan: '+q.answer,'Petunjuk: '+q.hint,...q.steps.map(s=>s.join(': ')),...(q.visual?['Rajah: '+q.visual.type+' · '+q.visual.labels.join(' × ')]:[])]){let p=document.createElement('p');p.textContent=text;root.append(p)}}
async function load(){if(!user||!mayContribute(role))return;let ver=++listVersion,form=+v('teacher-grade'),root=$('teacher-list');root.textContent='Memuatkan…';try{const rows=await readOwnQuestions(form);if(ver!==listVersion||!user||!mayContribute(role))return;root.replaceChildren();if(!rows.length)root.textContent='Belum ada soalan sumbangan.';
for(const row of rows){let q;try{q=normalizeContribution(row.data,row.id)}catch{continue}let item=document.createElement('div');item.className='teacher-question';let p=document.createElement('p');p.textContent=q.prompt;item.append(p);let small=document.createElement('p');small.className='teacher-note';small.textContent='Diterbitkan · '+q.code+' · '+q.difficulty;item.append(small);let b=document.createElement('button');b.className='ghost';b.textContent='Tarik balik';b.type='button';b.onclick=async()=>{if(!confirm('Tarik balik soalan ini daripada bank? Ujian yang sudah dimulakan kekal.'))return;b.disabled=true;try{await withdrawQuestion(form,row.id);status('Soalan ditarik balik.');await load()}catch(e){status(firebaseMessage(e));b.disabled=false}};item.append(b);root.append(item)}
}catch(e){if(ver===listVersion)root.textContent=firebaseMessage(e)}}
$('teacher-grade').onchange=()=>{updateChapters();load()};$('teacher-chapter').onchange=updateLessons;$('teacher-diagram').onchange=()=>{$('teacher-dimensions').hidden=v('teacher-diagram')==='none'};
updateChapters();
$('teacher-preview').onclick=()=>{try{preview(normalizeContribution(payload()));status('Pratonton sedia. Sila semak ketepatan sebelum menerbitkan.')}catch(e){status(e.message)}};
$('teacher-form').onsubmit=async e=>{e.preventDefault();if(!user||!mayContribute(role)||busy)return;let raw,q;try{raw=payload();q=normalizeContribution(raw);if(!$('teacher-attest').checked)throw Error('Sahkan soalan asli dan sesuai.');}catch(e){status(e.message);return}if(!confirm('Terbitkan soalan ini secara automatik kepada pelajar?'))return;busy=true;$('teacher-publish').disabled=true;try{let id=await publishQuestion(raw);status('Soalan diterbitkan ke bank bersama. ID: '+id);preview(q);for(let k of ['prompt','answer','hint','solution','options'])$('teacher-'+k).value='';$('teacher-attest').checked=false;await load()}catch(e){status(firebaseMessage(e))}finally{busy=false;$('teacher-publish').disabled=false}};
$('teacher-signin').onclick=async()=>{try{$('teacher-signin').disabled=true;status('Membuka Google Login…');await signInTeacher()}catch(e){status(firebaseMessage(e))}finally{$('teacher-signin').disabled=false}};
$('teacher-logout').onclick=async()=>{try{await signOutTeacher()}catch(e){status(firebaseMessage(e))}};

function showRole(profile,failed=false){
 const was=mayContribute(role);role=profile;
 const gate=failed?'blocked':teacherGate(profile);
 $('teacher-application').hidden=gate!=='unregistered';
 $('teacher-review').hidden=gate==='unregistered'||gate==='approved';
 $('teacher-workspace').hidden=gate!=='approved';
 $('teacher-reg-email').textContent=user?.email||'';
 if(gate==='approved'){status('Akaun guru diluluskan. Soalan diterbitkan secara automatik.');if(!was)load();return}
 ++listVersion;$('teacher-list').replaceChildren();$('teacher-preview-box').hidden=true;
 const descriptions={pending:'Pentadbir akan menyemak permohonan anda.',rejected:'Permohonan tidak diluluskan. Hubungi pentadbir jika perlu.',suspended:'Akses sumbangan digantung. Hubungi pentadbir.',blocked:'Status tidak dapat disahkan. Semak sambungan dan cuba lagi.'};
 $('teacher-review-badge').className='portal-badge '+gate;
 $('teacher-review-badge').textContent=STATUS_LABELS[gate]||'Akses disekat';
 $('teacher-review-title').textContent=STATUS_LABELS[gate]||'Status belum disahkan';
 $('teacher-review-desc').textContent=descriptions[gate]||'';
 $('teacher-review-note').textContent=profile?.reviewNote?'Catatan pentadbir: '+profile.reviewNote:'';
 if(!failed)status('');
}
async function refreshRole(){if(!user)return;const e=epoch;try{const p=await getTeacherProfile();if(e===epoch)showRole(p)}catch(err){if(e===epoch){showRole(null,true);status(firebaseMessage(err))}}}
$('teacher-check-status').onclick=refreshRole;
$('teacher-refresh').onclick=load;
$('teacher-application-form').onsubmit=async e=>{
 e.preventDefault();if(!user||role||!$('teacher-reg-consent').checked)return;
 const gen=epoch;const b=$('teacher-reg-submit');b.disabled=true;
 try{await applyTeacher(applicationFields(v('teacher-reg-name'),v('teacher-reg-school'),v('teacher-reg-subject')));if(gen===epoch)await refreshRole()}catch(err){if(gen===epoch)status(err.code?firebaseMessage(err):err.message)}finally{b.disabled=false}
};
watchTeacher(async u=>{
 const gen=++epoch;stop?.();stop=null;user=u;role=null;++listVersion;
 for(const id of ['teacher-workspace','teacher-review','teacher-application'])$(id).hidden=true;
 $('teacher-login').hidden=!!u;$('teacher-logout').hidden=!u;$('teacher-signin').disabled=false;
 $('teacher-list').replaceChildren();$('teacher-form').reset();$('teacher-application-form').reset();$('teacher-preview-box').hidden=true;updateChapters();
 if(!u){status('');return}status('Menyemak status akaun guru…');
 await refreshRole();
 if(gen!==epoch)return;
 try{const unsub=await watchTeacherProfile(u.uid,p=>{if(gen===epoch)showRole(p)},err=>{if(gen===epoch){showRole(null,true);status(firebaseMessage(err))}});if(gen===epoch)stop=unsub;else unsub()}catch(err){if(gen===epoch){showRole(null,true);status(firebaseMessage(err))}}
}).catch(e=>{status(firebaseMessage(e));$('teacher-signin').disabled=false});

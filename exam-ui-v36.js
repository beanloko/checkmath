import {makeExamVariant,applyExamVariant} from './contribution-v36.js';
import {readStudentData,writeStudentData,canAccessForm} from './student-store-v36.js';
import {examSets} from './exam-bank.js';
import {matchAnswer} from './engine.js';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key='exams';
let attempts=readStudentData(key,{});
let variants=readStudentData('examVariants',{});
let selected=null, paperId=null, screen='list', localForm=0, sectionIndex=0, printScheme=false;
let interval;
const save=()=>writeStudentData(key,attempts);
const button=(action,label,cls='primary',attrs='')=>'<button type="button" class="'+cls+'" data-exam="'+action+'" '+attrs+'>'+label+'</button>';
const descriptions={
 1:['KP2027 · Fokus asas dan aplikasi','Operasi nombor, nisbah dan perkadaran, algebra, persamaan, sukatan, geometri dan pengendalian data.','Format latihan mengadaptasi UASA 2025; format rasmi KP2027 belum disahkan untuk sesi ini.'],
 2:['KSSM · Fokus perkaitan dan aplikasi','Pola, pemfaktoran, rumus, geometri 2D/3D, koordinat, graf, kadar perubahan, transformasi, statistik dan kebarangkalian.','Berpandukan struktur UASA Matematik 2025; variasi sekolah mungkin berbeza.'],
 3:['KSSM · Fokus penyelesaian masalah','Indeks, bentuk piawai, kewangan, skala, trigonometri, bulatan, pelan, lokus dan garis lurus.','Berpandukan struktur UASA Matematik 2025; variasi sekolah mungkin berbeza.'],
 4:['KSSM · Persediaan awal SPM','Kuadratik, asas nombor, logik, set, graf rangkaian, ketaksamaan, graf gerakan, statistik, kebarangkalian dan pengurusan kewangan.','Format 100 markah rekaan CheckMath; bukan format UASA rasmi Tingkatan 4.'],
 5:['KSSM · Percubaan SPM 1449','Kertas 1 merangkumi soalan menengah rendah dan menengah atas. Kertas 2 memberi penekanan kepada aplikasi algebra, graf, statistik, kebarangkalian dan matematik pengguna termasuk ubahan, matriks, insurans dan percukaian.','Struktur 1449 mulai 2021; set latihan tidak meramalkan soalan sebenar SPM.']
};
const setObj=()=>examSets.find(s=>s.id===selected&&s.form===localForm&&canAccessForm(s.form));
const basePaper=()=>setObj()?.papers.find(p=>p.id===paperId);
const paper=()=>{const p=basePaper();return p?applyExamVariant(p,variants[attemptKey()]):null};
function freezeVariant(){const k=attemptKey();if(!Object.hasOwn(variants,k)){variants[k]=attempts[k]?{}:makeExamVariant(basePaper(),localForm);writeStudentData('examVariants',variants);}}
const attemptKey=()=>selected+'-'+paperId;
const state=()=>attempts[attemptKey()];
const activeGroup=(sec,g,a)=>!sec.choose||Number(a.choice)===g;
const itemId=(s,g,q)=>s+'-'+g+'-'+q;
const fmtM=m=>m+' markah';
const answerDisplay=q=>q.options?.find(o=>matchAnswer(q,o))|| (q.kind==='tuple'?'('+q.answer+')':q.kind==='set'?'{'+q.answer+'}':q.kind==='standard'?q.answer.replace('*',' × '):q.kind==='number'&&q.answer.length>14&&Number.isFinite(Number(q.answer))?String(Number(Number(q.answer).toFixed(8))):q.answer);
const timeText=minutes=>Math.floor(minutes/60)+' jam'+(minutes%60?' '+minutes%60+' minit':'');
function counts(p,a){
 let answered=0,required=0,score=0;
 p.sections.forEach((sec,si)=>sec.groups.forEach((g,gi)=>{
   if(!activeGroup(sec,gi,a))return;
   g.parts.forEach((q,qi)=>{required++;let val=a.answers[itemId(si,gi,qi)];if(String(val??'').trim())answered++;if(matchAnswer(q,val))score+=q.marks;});
 }));
 return {answered,required,score};
}
function numberOf(p,si,gi){return p.sections.slice(0,si).reduce((n,s)=>n+s.groups.length,0)+gi+1}
function resultCount(set){
 return set.papers.map(p=>{let a=attempts[set.id+'-'+p.id];return a?.submitted?counts(applyExamVariant(p,variants[set.id+'-'+p.id]),a).score+'/'+p.total:a?'Sedang dijawab':'Belum bermula'}).join(' · ');
}
const evidence={1:'KP2027 masih baharu. Tiada siri UASA KP2027 terdahulu untuk menentukan kekerapan; fokus berdasarkan kandungan kurikulum.',2:'Jadual SPM 2021–2024 (bukan statistik UASA) menunjukkan kecenderungan memusat muncul dalam kelima-lima sesi yang dianalisis, dan pola/jujukan serta kecerunan turut muncul berulang.',3:'Dalam jadual SPM 2021–2024, indeks, bentuk piawai, matematik pengguna dan sudut/tangen bulatan muncul berulang. Kekerapan SPM bukan ramalan ujian sekolah.',4:'Analisis PTRS SPM 2021–2023 menunjukkan set, graf rangkaian, graf gerakan, kebarangkalian gabungan dan kewangan berulang; keutamaan ini digunakan sebagai persediaan SPM, bukan statistik peperiksaan sekolah.',5:'Analisis PTRS SPM 2021–2023 menunjukkan matriks dan serakan data terkumpul muncul berulang dalam Kertas 2. Kedua-duanya disertakan dalam setiap set Kertas 2, bersama topik lain bagi liputan yang seimbang.'};
function list(form){
 let d=descriptions[form],sets=examSets.filter(s=>s.form===form);
 return '<div class="page-heading"><div><div class="eyebrow">Peperiksaan · Tingkatan '+form+'</div><h1>'+(form===5?'Persediaan SPM':'Ujian akhir tahun')+'</h1><p>Pilih set tetap untuk simulasi peperiksaan.</p></div></div>'+
 '<section class="exam-hero card"><div><span class="pill">'+esc(d[0])+'</span><h2>'+sets.length+' set soalan spot '+(form===5?'SPM':'akhir tahun')+'</h2><p>'+esc(d[1])+'</p><p class="exam-small">'+esc(d[2])+'</p></div><div class="exam-hero-count" aria-hidden="true">'+sets.length+'<small>set ujian</small></div></section>'+
 '<div class="exam-set-grid">'+sets.map((s,i)=>'<article class="card exam-set-card"><div class="exam-set-top"><span class="exam-set-num">'+(i+1)+'</span><span class="pill">'+(form===5?'Percubaan SPM':'Akhir tahun')+'</span></div><h3>Set '+(i+1)+'</h3><p>'+ (form===5?'Kertas 1 · 40 markah<br>Kertas 2 · 100 markah':'31 soalan utama · 100 markah<br>2 jam')+'</p><div class="exam-status">'+esc(resultCount(s))+'</div>'+button('open','Buka set','primary full','data-set="'+s.id+'"')+'</article>').join('')+'</div>'+
 '<section class="card"><h2>Analisis fokus ulang kaji</h2><p>'+esc(d[1])+'</p><div class="info">'+esc(evidence[form])+'</div><ul class="rule-list"><li>Set disusun untuk meliputi pelbagai tajuk, dengan soalan objektif dan aplikasi berstruktur.</li><li>Kertas ujian baharu boleh mengandungi sumbangan guru yang sepadan. Soalan kekal selepas kertas dibuka; latihan mengikut bab kekal rawak.</li><li>Penilaian automatik berdasarkan jawapan akhir setiap bahagian kecil. Guru perlu menilai jalan kerja bagi markah kaedah.</li></ul><p class="source-note">Soalan asli CheckMath. Sumber format: <a href="https://www.moe.gov.my/index.php/pentaksiran-berasaskan-sekolah" target="_blank" rel="noopener">KPM – UASA 2025</a> · <a href="https://gurubesar.my/wp-content/uploads/2024/12/MATEMATIK.pdf" target="_blank" rel="noopener">Format SPM 1449 mulai 2021 (salinan dokumen LP)</a> · <a href="https://www.pustakayakin.com/Analisis_SPM2021-2024/Tingkatan1-3/Jadual_Analisis_Ting1-3_K1.pdf" target="_blank" rel="noopener">Analisis topik SPM 2021–2024, Pustaka Yakin</a>. · <a href="https://gurubesar.my/wp-content/uploads/2025/09/Modul-PTRS-Matematik-SPM-2025-Soalan.pdf#page=7" target="_blank" rel="noopener">PTRS, analisis SPM 2021–2023</a>. Analisis berasaskan jadual topik terbitan pihak ketiga dan struktur silibus; tiada dataset lengkap ujian akhir tahun sekolah. Bukan jaminan soalan sebenar.</p></section>';
}
function choosePaper(){
 let s=setObj();return button('back','Kembali ke senarai set','back')+'<div class="page-heading"><div><div class="eyebrow">Tingkatan '+s.form+'</div><h1>Set '+s.set+' · '+(s.form===5?'Percubaan SPM':'Ujian akhir tahun')+'</h1><p>Pilih kertas untuk dijawab atau dicetak.</p></div></div><div class="exam-set-grid">'+s.papers.map(p=>{
 let a=attempts[s.id+'-'+p.id];return '<article class="card"><h2>'+esc(p.name)+'</h2><p>'+fmtM(p.total)+' · '+timeText(p.duration)+'</p><p class="muted">'+(p.id==='k1'?'40 soalan objektif':p.id==='k2'?'10 + 5 + pilih 1 daripada 2 soalan':'20 objektif, 5 respons ringkas, 6 berstruktur')+'</p><div class="actions">'+button('paper',a?.submitted?'Lihat keputusan':a?'Sambung ujian':'Mula ujian','primary','data-paper="'+p.id+'"')+button('print','Cetak soalan','secondary','data-paper="'+p.id+'"')+'</div></article>';
 }).join('')+'</div><div class="info">Jawapan disimpan pada peranti. Skema hanya dipaparkan selepas ujian dihantar.</div>';
}
function examPart(q,pid,answer,show,visual){
 let options=q.options;
 const prompt='<div class="exam-prompt">'+esc(q.prompt)+(q.source==='teacher'?' <small>(Sumbangan guru)</small>':'')+(q.unit?' <small class="muted">('+esc(q.unit)+')</small>':'')+'</div>'+visual(q.visual);
 let input=options?'<div class="exam-choices">'+options.map((o,i)=>'<label class="exam-choice '+(show&&matchAnswer(q,o)?'right-choice':'')+'"><input type="radio" name="ans-'+pid+'" data-exam-answer="'+pid+'" value="'+esc(o)+'" '+(answer===o?'checked':'')+' '+(show?'disabled':'')+'><span class="exam-letter">'+String.fromCharCode(65+i)+'</span><span>'+esc(o)+'</span></label>').join('')+'</div>':'<label class="exam-answer-label"><span>Jawapan akhir</span><input type="text" maxlength="180" autocomplete="off" data-exam-answer="'+pid+'" value="'+esc(answer||'')+'" '+(show?'readonly':'')+' placeholder="'+(q.kind==='tuple'?'Contoh: (2, 3)':q.kind==='set'?'Contoh: 2, 3, 5':'Masukkan jawapan')+'"></label>';
 if(show){
 let ok=matchAnswer(q,answer);input+='<div class="exam-feedback '+(ok?'good':'bad')+'"><b>'+(ok?'Betul':'Semak semula')+' · '+(ok?q.marks:0)+'/'+q.marks+'</b><p>Jawapan rujukan: '+esc(answerDisplay(q))+(q.unit?' '+esc(q.unit):'')+'</p><ol>'+q.steps.map(([l,v])=>'<li><b>'+esc(l)+'</b><div>'+esc(v)+'</div></li>').join('')+'</ol></div>';
 }
 return prompt+input;
}
function questionGroup(p,sec,si,g,gi,a,visual,show,printing=false){
 const no=numberOf(p,si,gi),selected=activeGroup(sec,gi,a);
 let choice=sec.choose&&!printing?'<label class="exam-c-choice"><input type="radio" name="exam-c-choice" data-exam-choose="'+gi+'" '+(selected?'checked':'')+' '+(show?'disabled':'')+'> Pilih soalan '+no+'</label>':'';
 let title='<div class="exam-question-head"><b>Soalan '+no+'</b><span>'+fmtM(g.marks)+'</span></div>';
 if(show&&sec.choose&&!selected&&!printing)return '<article class="card exam-question">'+title+'<p class="muted">Soalan pilihan tidak dijawab. Tiada markah ditolak.</p></article>';
 let parts=g.parts.map((q,qi)=>{
 let id=itemId(si,gi,qi),answer=a.answers[id]||'';
 return '<div class="exam-part">'+(g.parts.length>1?'<div class="exam-subhead"><b>('+String.fromCharCode(97+qi)+')</b><span>'+fmtM(q.marks)+'</span></div>':'')+
 (printing?'<div class="exam-prompt">'+esc(q.prompt)+(q.source==='teacher'?' <small>(Sumbangan guru)</small>':'')+(q.unit?' ('+esc(q.unit)+')':'')+'</div>'+visual(q.visual)+(q.options?'<div class="exam-print-options">'+q.options.map((o,i)=>'<div>'+String.fromCharCode(65+i)+'. '+esc(o)+'</div>').join('')+'</div>':'<div class="exam-lines"></div>')+(printScheme?'<div class="exam-feedback good"><b>Jawapan: '+esc(answerDisplay(q))+(q.unit?' '+esc(q.unit):'')+'</b><ol>'+q.steps.map(([l,v])=>'<li>'+esc(l)+': '+esc(v)+'</li>').join('')+'</ol></div>':''):examPart(q,id,answer,show,visual))+'</div>';
 }).join('');
 return '<article class="card exam-question">'+title+choice+(g.context?'<p class="exam-context">'+esc(g.context)+'</p>':'')+parts+'</article>';
}
function resultPanel(p,a){
 let c=counts(p,a),pct=Math.round(c.score/p.total*100),topicMap={};
 p.sections.forEach((sec,si)=>sec.groups.forEach((g,gi)=>{if(!activeGroup(sec,gi,a))return;g.parts.forEach((q,qi)=>{
 let k=g.topic||q.topic,t=topicMap[k]??={earned:0,max:0};t.max+=q.marks;if(matchAnswer(q,a.answers[itemId(si,gi,qi)]))t.earned+=q.marks;
 })}));
 let weakest=Object.entries(topicMap).filter(([,t])=>t.earned<t.max).sort((a,b)=>(a[1].earned/a[1].max)-(b[1].earned/b[1].max)).slice(0,6);
 return '<section class="card summary-card"><div class="summary-score">'+c.score+'<span> / '+p.total+'</span></div><h2>Keputusan latihan · '+pct+'%</h2><p class="muted">'+c.answered+' daripada '+c.required+' respons diisi. Skor berdasarkan jawapan akhir, bukan pemarkahan rasmi jalan kerja.</p><div class="actions">'+button('restart','Cuba semula','secondary')+button('print-scheme','Cetak skema','ghost')+'</div></section>'+(weakest.length?'<section class="card"><h2>Topik untuk diulang kaji</h2>'+weakest.map(([k,t])=>'<div class="progress-row"><div class="chapter-body"><h3>'+esc(k)+'</h3><div class="bar-track"><div class="bar-fill" style="width:'+Math.round(t.earned/t.max*100)+'%"></div></div></div><b>'+t.earned+'/'+t.max+'</b></div>').join('')+'</section>':'');
}
function testPage(visual){
 let p=paper(),a=state(),show=!!a.submitted,c=counts(p,a);
 let sel=p.sections[sectionIndex]||p.sections[0],si=p.sections.indexOf(sel);
 let elapsed=Date.now()-a.started,left=Math.max(0,p.duration*60000-elapsed);
 return button('papers','Kembali ke pilihan kertas','back')+'<div class="page-heading"><div><div class="eyebrow">Set '+setObj().set+' · '+p.name+'</div><h1>'+(show?'Semak keputusan':'Jawab kertas ujian')+'</h1><p>'+fmtM(p.total)+' · '+timeText(p.duration)+'</p></div>'+button('print','Cetak soalan','ghost','data-paper="'+p.id+'"')+'</div>'+
 (show?resultPanel(p,a):'<section class="card exam-running"><div><strong id="exam-timer">'+clock(left)+'</strong><small class="muted">Masa latihan berbaki</small></div><div><b id="exam-progress">'+c.answered+' / '+c.required+' respons diisi</b><div class="bar-track"><div class="bar-fill" id="exam-progress-fill" style="width:'+Math.round(c.answered/Math.max(1,c.required)*100)+'%"></div></div></div>'+button('submit','Hantar ujian','primary')+'</section><div class="info">Kira di atas kertas dahulu. Jawab setiap bahagian, kemudian hantar untuk melihat skema. Masa ialah panduan; ujian tidak dihantar secara automatik.</div>')+
 '<div class="tabs exam-tabs">'+p.sections.map((sec,i)=>button('section',esc(sec.name),'tab '+(i===si?'active':''),'data-section="'+i+'"')).join('')+'</div><section class="card exam-section-head"><h2>'+esc(sel.name)+'</h2><p>'+esc(sel.instruction)+'</p></section>'+
 sel.groups.map((g,gi)=>questionGroup(p,sel,si,g,gi,a,visual,show)).join('')+
 '<div class="actions">'+(si>0?button('section','Bahagian sebelumnya','secondary','data-section="'+(si-1)+'"'):'')+(si<p.sections.length-1?button('section','Bahagian seterusnya','primary','data-section="'+(si+1)+'"'):!show?button('submit','Hantar ujian','primary'):'')+'</div>';
}
function clock(ms){let n=Math.ceil(ms/1000);return [Math.floor(n/3600),Math.floor(n/60)%60,n%60].map(n=>String(n).padStart(2,'0')).join(':')}
function updateProgress(){const p=paper(),a=state();if(!p||!a)return;let c=counts(p,a),el=document.querySelector('#exam-progress');if(el)el.textContent=c.answered+' / '+c.required+' respons diisi';let bar=document.querySelector('#exam-progress-fill');if(bar)bar.style.width=Math.round(c.answered/Math.max(1,c.required)*100)+'%';}
function printPage(visual){
 let p=paper(),s=setObj(),a=state()||{answers:{},choice:0};
 return '<div class="exam-print-controls actions">'+button('close-print','Kembali','ghost')+button('do-print','Cetak / Simpan PDF','primary')+'</div><div class="exam-print-doc"><h1>CheckMath · '+(printScheme?'Skema latihan':'Kertas soalan')+'</h1><h2>Tingkatan '+s.form+' · Set '+s.set+' · '+esc(p.name)+'</h2><p><b>Masa:</b> '+timeText(p.duration)+' &nbsp; <b>Markah:</b> '+p.total+'</p><p>Soalan latihan asli. '+(printScheme?'Skor jawapan akhir setiap bahagian kecil; markah kaedah perlu dinilai guru.':'Jawab mengikut arahan setiap bahagian. Tunjukkan jalan kerja pada kertas.')+'</p>'+p.sections.map((sec,si)=>'<section class="exam-print-section"><h2>'+esc(sec.name)+'</h2><p>'+esc(sec.instruction)+'</p>'+sec.groups.map((g,gi)=>questionGroup(p,sec,si,g,gi,a,visual,printScheme,true)).join('')+'</section>').join('')+'</div>';
}
let previousScreen='papers';
export function resetExamScreen(){screen='list';selected=null;paperId=null;sectionIndex=0;}
export function examView(form,visual){
 if(!canAccessForm(form)){resetExamScreen();localForm=0;return '<div class="card">Tingkatan ini tidak tersedia untuk profil anda.</div>'; }
 if(localForm!==form){resetExamScreen();localForm=form}
 if(screen==='list')return list(form);
 if(screen==='papers')return choosePaper();
 if(screen==='print')return printPage(visual);
 if(!paper()||!state()){resetExamScreen();return list(form)}
 return testPage(visual);
}
export function examAction(btn,refresh){
 const act=btn.dataset.exam;
 if(!act)return false;
 if(!canAccessForm(localForm))return true;
 if(act!=='open'&&act!=='back'&&!setObj())return true;
 if(['paper','print'].includes(act)&&!setObj()?.papers.some(p=>p.id===btn.dataset.paper))return true;
 const go=(scroll=true)=>{refresh();if(scroll)window.scrollTo({top:0,behavior:'instant'})};
 switch(act){
 case 'open':if(!examSets.some(s=>s.id===btn.dataset.set&&s.form===localForm&&canAccessForm(s.form)))break;selected=btn.dataset.set;screen='papers';go();break;
 case 'back':resetExamScreen();go();break;
 case 'papers':screen='papers';go();break;
 case 'paper':paperId=btn.dataset.paper;freezeVariant();if(!state()){attempts[attemptKey()]={started:Date.now(),answers:{},choice:0,submitted:false};save()}screen='test';sectionIndex=0;go();break;
 case 'section':sectionIndex=Number(btn.dataset.section);go();break;
 case 'submit':{let a=state();if(!a||a.submitted)break;let c=counts(paper(),a);if(!confirm('Hantar ujian sekarang? '+c.answered+' daripada '+c.required+' respons diisi. Jawapan kosong dikira belum betul.'))break;a.submitted=true;save();sectionIndex=0;go();break;}
 case 'restart':if(confirm('Cuba semula kertas ini? Jawapan dan skor terdahulu bagi kertas ini akan diganti.')){attempts[attemptKey()]={started:Date.now(),answers:{},choice:0,submitted:false};save();sectionIndex=0;go();}break;
 case 'print':previousScreen=screen;paperId=btn.dataset.paper;freezeVariant();printScheme=false;screen='print';go();break;
 case 'print-scheme':previousScreen=screen;printScheme=true;screen='print';go();break;
 case 'close-print':screen=previousScreen;go();break;
 case 'do-print':window.print();break;
 }
 return true;
}
export function examInput(el){
 if(!el.matches('[data-exam-answer]'))return false;
 let a=state();if(!paper()||!a||a.submitted)return true;
 a.answers[el.dataset.examAnswer]=el.value.slice(0,180);save();updateProgress();return true;
}
export function examChange(el,refresh){
 if(el.matches('[data-exam-choose]')){let a=state();if(paper()&&a&&!a.submitted){a.choice=Number(el.dataset.examChoose);save();updateProgress();}return true;}
 if(el.matches('[data-exam-answer]'))return examInput(el);
 return false;
}
export function clearExamProgress(){attempts={};variants={};writeStudentData('examVariants',variants);save();resetExamScreen();}
if(typeof window!=='undefined')interval=setInterval(()=>{let t=document.querySelector('#exam-timer'),p=paper(),a=state();if(t&&p&&a)t.textContent=clock(Math.max(0,p.duration*60000-(Date.now()-a.started)));},1000);

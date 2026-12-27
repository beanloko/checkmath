import {refreshBank,practiceWithTeacher} from './contribution-v37.js';
import {getStudent, readStudentData, writeStudentData, allowedForms, canAccessForm} from './student-store-v37.js';
import {examView,examAction,examInput,examChange,resetExamScreen,clearExamProgress} from './exam-ui-v37.js';
import {chapters,generateQuestion,generatePracticeSet,chapterCounts,templateCount} from './curriculum.js';
import {grade} from './engine.js';
const $=(s)=>document.querySelector(s);
const esc=(s)=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const save=(k,v)=>writeStudentData(k,v);
const load=(k,d)=>readStudentData(k,d);
let log=load('progress',[]),read=load('read',[]),seen=new Set(load('seen',[]));
let formLevel=Number(getStudent()?.form||1);if(!canAccessForm(formLevel))formLevel=1;
let page='home',chapterId=chapters.find(c=>c.form===formLevel).id,tab='notes',lessonCode=null,question=null,reveal=1,showHint=false,result=null,work='',answer='',photo=null,photoStatus='',ocrBusy=false,consent=false,quizNumber=1;
const endpoint=window.MATHMATE_CONFIG?.ocrEndpoint||'';
let lessonQuestion=null,quizQuestions=[],quizResults=[],sessionFinished=false;
const formChapters=()=>chapters.filter(c=>canAccessForm(c.form)&&c.form===formLevel);
const chapterAllowed=id=>formChapters().some(c=>c.id===Number(id));
const curriculumLabel=()=>formLevel===1?'KP2027':'KSSM';
const visibleLog=()=>log.filter(x=>formChapters().some(c=>c.id===x.ch));
function storeSeen(){if(seen.size>7000)seen=new Set([...seen].slice(-5000));save('seen',[...seen]);}
async function syncBank(f){await Promise.race([refreshBank(f),new Promise(resolve=>setTimeout(resolve,2200))]);}
function startSet(){if(!chapterAllowed(chapterId))return;clearAttempt();quizQuestions=practiceWithTeacher(chapterId,lessonCode,seen,10);quizResults=[];quizNumber=1;sessionFinished=false;question=quizQuestions[0];storeSeen();}
function levelSelector(){return '<section class="level-switch"><div class="level-head"><div><b>Pilih tingkatan</b><small>'+curriculumLabel()+' · '+chapterCounts[formLevel]+' tajuk</small></div><span class="level-current">Tingkatan '+formLevel+'</span></div><div class="level-options" aria-label="Pilih tingkatan" style="grid-template-columns:repeat('+allowedForms().length+',minmax(0,1fr))">'+allowedForms().map(n=>'<button type="button" data-action="choose-form" data-form="'+n+'" class="level-option '+(n===formLevel?'active':'')+'" aria-pressed="'+(n===formLevel)+'"><span class="level-num">'+n+'</span><span>Tingkatan '+n+'</span></button>').join('')+'</div></section>';}

const stats=()=>{let l=visibleLog();return {attempts:l.length,correct:l.filter(x=>x.correct).length,topics:new Set(l.filter(x=>x.correct).map(x=>x.ch)).size};};
const getChapter=id=>chapters.find(c=>c.id===Number(id))||chapters[0];
function progress(ch){let l=log.filter(x=>x.ch===ch),right=l.filter(x=>x.correct).length;return {attempts:l.length,correct:right,pct:l.length?Math.round(right/l.length*100):0};}
function newQuestion(ch=chapterId,code=lessonCode){let q=generateQuestion(ch,code,seen);storeSeen();return q;}
function clearAttempt(){result=null;work='';answer='';photo=null;photoStatus='';showHint=false;consent=false;ocrBusy=false;reveal=1;}
function changePage(p,opts={}){
  if(!canAccessForm(formLevel)||(opts.chapterId!=null&&!chapterAllowed(opts.chapterId)))return;
  page=p;Object.assign(stateProxy,opts);
  if(p==='practice')startSet();
  
  if(p==='chapter'&&tab==='learn'){lessonQuestion=newQuestion(chapterId,lessonCode);reveal=1;}
  render();window.scrollTo({top:0,behavior:'instant'});
}
const stateProxy={set chapterId(v){chapterId=Number(v)},set tab(v){tab=v},set lessonCode(v){lessonCode=v}};
function button(action,label,cls='primary',attrs=''){return '<button type="button" class="'+cls+'" data-action="'+action+'" '+attrs+'>'+label+'</button>';}
const sourceNote=()=>'<p class="source-note">Kandungan asli berpandukan '+(formLevel===1?'KP2027 Matematik Tingkatan 1':'bab Matematik KSSM Tingkatan '+formLevel)+'. Sesi 2027. Nota ringkas dan latihan bukan soalan rasmi KPM. <a href="https://www.moe.gov.my/index.php/dokumen-kurikulum-persekolahan-2027" target="_blank" rel="noopener">Rujukan KPM</a>.</p>';
function statCards(){let s=stats();return '<div class="stat-grid"><div class="stat"><span class="stat-icon" style="background:#eeeaff;color:#6551d8">▤</span><div><strong>'+s.topics+' / '+chapterCounts[formLevel]+'</strong><small>Tajuk dicuba & betul</small></div></div><div class="stat"><span class="stat-icon" style="background:#e3f5ec;color:#258a62">✓</span><div><strong>'+s.correct+'</strong><small>Jawapan betul</small></div></div><div class="stat"><span class="stat-icon" style="background:#fff1da;color:#cc842e">%</span><div><strong>'+(s.attempts?Math.round(s.correct/s.attempts*100)+'%':'—')+'</strong><small>Ketepatan jawapan</small></div></div></div>';}
function chapterCards(){return '<div class="chapter-grid">'+formChapters().map(ch=>{let p=progress(ch.id);return '<button class="chapter-card" data-action="open-chapter" data-ch="'+ch.id+'"><div class="chapter-icon" style="background:'+ch.light+';color:'+ch.color+'">'+ch.icon+'</div><div class="chapter-body"><div class="chapter-meta">Tajuk '+ch.number+' · '+ch.lessons.length+' subtopik</div><h3>'+esc(ch.short)+'</h3><p>'+esc(ch.desc)+'</p><div class="bar-track" aria-label="Ketepatan '+p.pct+'%"><div class="bar-fill" style="background:'+ch.color+';width:'+p.pct+'%"></div></div><div class="chapter-progress"><span>'+(p.attempts?p.correct+' / '+p.attempts+' betul':read.includes(ch.id)?'Nota dibaca':'Belum bermula')+'</span><span>'+(p.attempts?p.pct+'%':'')+'</span></div></div></button>';}).join('')+'</div>'}
function learningNotice(){
  return '<aside class="learning-notice" aria-labelledby="learning-notice-title"><span class="learning-notice-icon" aria-hidden="true">✓</span><div><h2 id="learning-notice-title">Tip belajar hari ini</h2><p>Cuba kira di atas kertas dahulu. Semak setiap langkah, kenal pasti kesilapan dan cuba semula dengan soalan baharu.</p></div></aside>';
}
function home(){return '<section class="hero"><div class="hero-text"><div class="eyebrow">Belajar · Faham · Praktis</div><h1>Matematik jadi lebih mudah.</h1><p>Fahami konsep satu demi satu. Cuba soalan baharu dan semak jalan kerja sendiri.</p>'+button('start','Mula belajar','light-btn')+'</div><div class="hero-art" aria-hidden="true"><div class="tile t1">√</div><div class="tile t2">x²</div><div class="tile t3">=</div></div></section><section class="card exam-home-link"><div><h2>Kertas ujian</h2><p>'+ (formLevel===5?'5 set percubaan SPM · Kertas 1 dan 2':'3 set soalan spot akhir tahun · 100 markah') +'</p></div>'+button('exams','Buka kertas ujian','primary')+'</section>'+learningNotice()+statCards()+'<div class="section-head"><h2>Pilih tajuk</h2><span class="muted" style="font-size:13px">'+chapterCounts[formLevel]+' tajuk '+curriculumLabel()+'</span></div>'+chapterCards()+sourceNote();}
function allChapters(){return '<div class="page-heading"><div><div class="eyebrow">Kandungan '+curriculumLabel()+' · Tingkatan '+formLevel+'</div><h1>Semua tajuk</h1><p>Mulakan dengan nota, kemudian cuba pembelajaran interaktif.</p></div></div>'+chapterCards()+sourceNote();}
function lessonPicker(ch,selected){return '<div class="lesson-picker"><button type="button" data-action="select-skill" data-code="" class="'+(!selected?'active':'')+'">Semua subtopik</button>'+ch.lessons.map(l=>'<button type="button" data-action="select-skill" data-code="'+l.code+'" class="'+(selected===l.code?'active':'')+'">'+esc(l.code)+' '+esc(l.title)+'</button>').join('')+'</div>';}
function chapter(){
 let ch=getChapter(chapterId);
 let header=button('chapters','‹ Semua tajuk','back')+'<div class="page-title"><div class="chapter-icon" style="background:'+ch.light+';color:'+ch.color+'">'+ch.icon+'</div><div><div class="eyebrow">Tajuk '+ch.number+' · '+esc(ch.field)+'</div><h1>'+esc(ch.title)+'</h1></div></div><div class="tabs" role="tablist"><button class="tab '+(tab==='notes'?'active':'')+'" data-action="chapter-tab" data-tab="notes">Nota</button><button class="tab '+(tab==='learn'?'active':'')+'" data-action="chapter-tab" data-tab="learn">Langkah interaktif</button><button class="tab" data-action="practice-chapter">Latihan</button></div>';
 if(tab==='notes')return header+ch.lessons.map(l=>'<article class="card"><div class="lesson-head"><span class="code">'+l.code+'</span><h3>'+esc(l.title)+'</h3></div><p>'+esc(l.body)+'</p><ul class="rule-list">'+l.rules.map(r=>'<li>'+esc(r)+'</li>').join('')+'</ul><div class="example-box"><b>Contoh</b>'+esc(l.example)+'</div>'+button('learn-skill','Lihat cara penyelesaian','secondary','data-code="'+l.code+'"')+'</article>').join('')+'<div class="actions">'+button('mark-read',read.includes(ch.id)?'✓ Nota ditanda dibaca':'Tandakan nota dibaca','ghost')+button('practice-chapter','Cuba latihan topik ini')+'</div>'+sourceNote();
 if(!lessonQuestion)lessonQuestion=newQuestion(chapterId,lessonCode);
 let q=lessonQuestion,all=reveal>=q.steps.length;
 return header+'<div class="card"><p class="muted">Pilih kemahiran dan buka setiap langkah satu demi satu.</p>'+lessonPicker(ch,lessonCode)+'</div><div class="question-layout"><section class="card question-card"><div class="qmeta"><span class="pill">'+esc(q.code)+' · '+esc(q.topic)+(q.source==='teacher'?' · Sumbangan guru':'')+'</span><span class="muted" style="font-size:12px">CONTOH</span></div><div class="qtext">'+esc(q.prompt)+'</div>'+visual(q.visual)+'<div class="tip">💡 '+esc(q.hint)+'</div>'+button('new-example','Contoh lain','ghost')+'</section><section class="card"><div class="section-head" style="margin:0 0 10px"><h2>Jalan kerja</h2><span class="muted" style="font-size:13px">'+Math.min(reveal,q.steps.length)+' / '+q.steps.length+'</span></div><div class="bar-track"><div class="bar-fill" style="width:'+100*Math.min(reveal,q.steps.length)/q.steps.length+'%"></div></div>'+steps(q,reveal)+(all?'<div class="answer-block"><small>Jawapan</small><strong>'+esc(displayAnswer(q))+'</strong></div><div class="actions">'+button('practice-chapter','Cuba sendiri')+'</div>':'<div class="step-hidden">Langkah seterusnya belum dibuka.</div><div class="actions">'+button('reveal','Dedahkan langkah seterusnya','primary')+'</div>')+'</section></div>';
}
function displayAnswer(q){if(q.kind==='standard')return q.answer.replace('*',' × ');if(q.kind==='tuple')return '('+q.answer+')';if(q.kind!=='number')return q.answer;let n=Number(q.answer),v=q.answer.length>13&&Number.isFinite(n)?'≈ '+Number(n.toFixed(8)):q.answer;return q.unit==='RM'?'RM '+v:v+(q.unit?' '+q.unit:'');}
function steps(q,count=q.steps.length){return q.steps.slice(0,count).map(([label,eq],i)=>'<div class="step"><div class="step-index">'+(i+1)+'</div><div><h3>'+esc(label)+'</h3><div class="equation">'+esc(eq)+'</div></div></div>').join('');}
function visual(v){
 if(!v)return '';
 let content='';
 if(v.type==='triangle'||v.type==='rightTriangle'||v.type==='rectangle'){
  let cls=v.type==='triangle'?'triangle-shape':v.type==='rightTriangle'?'right-triangle':'rect-shape';
  content='<div class="diagram '+(v.type==='rightTriangle'?'right-d':v.type==='rectangle'?'rect-d':'')+'"><div class="'+cls+'"></div>'+v.labels.map((x,i)=>'<span class="dl l'+i+'">'+esc(x)+'</span>').join('')+'</div><div class="visual-label">Rajah ilustrasi, tidak mengikut skala</div>';
 }else if(v.type==='angle'){content='<div class="angle-d"><div class="angle-ray" style="transform:rotate(-'+v.angle+'deg)"></div><span class="angle-n">'+v.angle+'°</span></div><div class="visual-label">Sudut pada garis lurus</div>';}
 else if(v.type==='bars'){let max=Math.max(...v.values);content='<div class="charts">'+v.values.map(n=>'<div class="chart-item"><strong>'+n+'</strong><div class="chart-bar" style="height:'+Math.round(n/max*83)+'%"></div></div>').join('')+'</div><div class="chart-labels">'+v.labels.map(l=>'<span>'+esc(l)+'</span>').join('')+'</div><div class="visual-label">Bilangan buku dibaca</div>';}
 else if(v.type==='numberline'){let low=Math.floor(Math.min(0,v.a,v.b)),high=Math.ceil(Math.max(0,v.a,v.b)),ticks=Array.from({length:high-low+1},(_,i)=>low+i);content='<div class="numberline">'+ticks.map(n=>'<div class="tick '+(n===0?'active':'')+'"><span></span>'+n+'</div>').join('')+'</div><div class="visual-label">Garis nombor (nilai bertambah ke kanan)</div>';}
 return content?'<div class="visual">'+content+'</div>':'';
}
function answerPlaceholder(q){return q.kind==='ratio'?'Contoh: 2:3':q.kind==='algebra'?'Contoh: 3x+5':q.kind==='inequality'?'Contoh: x > 4':q.kind==='set'?'Contoh: 2,3,5':q.kind==='tuple'?'Contoh: (2, 3)':q.kind==='standard'?'Contoh: 4.5×10^3':q.kind==='text'?'Jawapan mengikut arahan soalan':'Contoh: 12 atau 3/4';}
function practice(){
 if(!quizQuestions.length)startSet();
 if(sessionFinished)return setSummary();
 const q=question,ch=getChapter(chapterId),isDone=!!result;
 return '<div class="page-heading"><div><div class="eyebrow">Latihan rawak · '+curriculumLabel()+' · Tingkatan '+formLevel+'</div><h1>Uji kefahaman</h1><p>Kira atas kertas dahulu. Kemudian semak langkah dan jawapan.</p></div>'+button('restart-set','Set 10 soalan baharu','ghost')+'</div><div class="card"><label for="chapter-select"><b>Pilih tajuk latihan</b></label><select id="chapter-select" style="margin-top:8px">'+formChapters().map(c=>'<option value="'+c.id+'" '+(c.id===chapterId?'selected':'')+'>Tajuk '+c.number+' — '+esc(c.short)+'</option>').join('')+'</select>'+lessonPicker(ch,lessonCode)+quizProgress()+'</div><div class="question-layout"><div><section class="card question-card"><div class="qmeta"><span class="pill">'+esc(q.code)+' · '+esc(q.topic)+(q.source==='teacher'?' · Sumbangan guru':'')+'</span><span class="muted" style="font-size:13px">Soalan '+quizNumber+' / 10</span></div><div class="qtext">'+esc(q.prompt)+'</div>'+visual(q.visual)+'<p class="muted" style="font-size:14px">Tulis setiap langkah di atas kertas. Masukkan jawapan akhir secara berasingan.</p><div class="actions">'+button('hint',showHint?'Sembunyikan petunjuk':'Perlukan petunjuk?','secondary')+'</div>'+(showHint?'<div class="tip">💡 '+esc(q.hint)+'</div>':'')+'</section>'+(result?resultPanel(q):'<section class="card"><h3>Tip sebelum menyemak</h3><ul class="rule-list"><li>Tulis satu operasi pada setiap baris.</li><li>Pastikan nombor, tanda dan unit jelas.</li><li>Ambil gambar kertas sahaja, tanpa nama atau wajah.</li></ul></section>')+'</div><section class="card"><h2>Hantar jalan kerja</h2><div class="upload-box">'+(photo?'<img alt="Pratonton gambar jalan kerja" src="'+photo+'"><div class="actions" style="justify-content:center">'+button('remove-photo','Buang gambar','ghost')+'</div>':'<div class="upload-symbol">▣</div><b>Ambil gambar kertas</b><p>Gunakan kamera atau pilih foto yang jelas.</p><div class="actions" style="justify-content:center">'+button('camera','Ambil gambar','primary')+button('gallery','Galeri','ghost')+'</div>')+'<input id="camera-input" type="file" accept="image/*" capture="environment"><input id="gallery-input" type="file" accept="image/*"></div>'+(photo?ocrPanel():'')+'<form id="answer-form"><div class="input-group"><label for="work">Jalan kerja (satu baris setiap langkah)</label><textarea id="work" placeholder="Contoh: 5 + 3 = 8" rows="5" '+(isDone?'readonly':'')+'>'+esc(work)+'</textarea><p>'+(photo?'Semak transkripsi foto dan betulkan jika perlu.':'Boleh taip jalan kerja atau salin daripada kertas.')+'</p></div><div class="input-group"><label for="answer">Jawapan akhir '+(q.unit?'('+esc(q.unit)+')':'')+'</label><input id="answer" type="text" value="'+esc(answer)+'" placeholder="'+esc(answerPlaceholder(q))+'" autocomplete="off" '+(isDone?'readonly':'')+'><p>Untuk pecahan, gunakan /. Untuk kuasa dua, gunakan ^2.</p></div><button type="submit" class="primary full" '+(isDone?'disabled':'')+'>Semak jawapan & langkah</button></form>'+(isDone?'<div class="actions">'+button('next-question',quizNumber===10?'Lihat keputusan set':'Soalan seterusnya','primary')+button('learn-current','Ulang langkah konsep','secondary')+'</div>':'')+'<p class="source-note">Semakan matematik ialah latihan kendiri, bukan markah sekolah. Langkah yang tidak dikenali ditanda untuk pengesahan.</p></section></div>';
}
function quizProgress(){let done=quizResults.length;return '<div class="set-progress"><div class="set-meta"><b>Set latihan: 10 soalan</b><span>'+done+'/10 disemak</span></div><div class="quiz-grid" aria-label="Kemajuan set">'+Array.from({length:10},(_,i)=>'<span class="quiz-dot '+(quizResults[i]?(quizResults[i].correct?'correct':'incorrect'):i===quizNumber-1?'current':'')+'">'+(quizResults[i]?(quizResults[i].correct?'✓':'×'):i+1)+'</span>').join('')+'</div><div class="bar-track"><div class="bar-fill" style="width:'+done*10+'%"></div></div></div>';}
function setSummary(){let n=quizResults.filter(x=>x.correct).length,ch=getChapter(chapterId);return '<div class="page-heading"><div><div class="eyebrow">Tingkatan '+formLevel+' · '+curriculumLabel()+'</div><h1>Keputusan set latihan</h1><p>'+esc(ch.title)+'</p></div></div><section class="card summary-card"><div class="summary-score">'+n+'<span>/ 10</span></div><h2>'+ (n===10?'Syabas! Semua jawapan betul.':'Set latihan selesai!')+'</h2><p class="muted">'+(10-n)+' soalan untuk diulang kaji.</p>'+quizProgress()+'<div class="actions">'+button('restart-set','Cuba set 10 soalan baharu')+button('learn-current','Ulang kaji nota','secondary')+'</div></section><section class="card"><h2>Semakan 10 soalan</h2>'+quizResults.map((r,i)=>'<details class="review-item"><summary><span class="'+(r.correct?'tag-good':'tag-bad')+'">'+(r.correct?'✓':'×')+'</span> Soalan '+(i+1)+' · '+esc(r.q.topic)+'</summary><p>'+esc(r.q.prompt)+'</p><p class="muted">Jawapan kamu: '+esc(r.answer)+'</p>'+steps(r.q)+'<div class="answer-block"><small>Jawapan rujukan</small><strong>'+esc(displayAnswer(r.q))+'</strong></div></details>').join('')+'</section>';}
function ocrPanel(){let native=Boolean(window.Tesseract),avail=Boolean(endpoint||native);return '<div class="info">'+(endpoint?'Pengecaman gambar akan menghantar foto kepada pelayan yang ditetapkan. Foto tidak disimpan oleh aplikasi.':native?'Pengecaman OCR berjalan pada peranti tanpa menghantar foto. Tulisan tangan dan simbol matematik mungkin tersalah baca; semak transkripsi dahulu.':'Pengecaman tulisan tangan automatik belum disambungkan dalam versi ini. Gambar kekal pada peranti. Salin langkah ke ruang di bawah.')+'</div>'+(endpoint?'<label class="consent"><input type="checkbox" id="consent" '+(consent?'checked':'')+'>Saya telah memastikan gambar hanya mengandungi jalan kerja dan bersetuju menghantar foto untuk pengecaman.</label>':'')+(avail?button('ocr',ocrBusy?'Sedang membaca foto…':'Baca teks daripada gambar','secondary full',ocrBusy?'disabled':''):'')+(photoStatus?'<p class="tip" role="status">'+esc(photoStatus)+'</p>':'');}
function resultPanel(q){
 let r=result,cl=r.correct?'good':'bad',title=r.correct?'Jawapan akhir betul!':'Jawapan akhir belum tepat.';
 return '<section class="card"><h2>Maklum balas</h2><div class="result-status '+cl+'"><b>'+title+'</b><p>'+(r.correct?'Bagus! Semak juga setiap langkah—jawapan betul tidak semestinya membuktikan jalan kerja betul.':'Jangan risau. Bandingkan jalan kerja kamu dengan penyelesaian di bawah.')+'</p></div><h3>Semakan jalan kerja</h3>'+(r.lines.length?r.lines.map(l=>'<div class="line-result '+l.status+'"><b>'+(l.status==='ok'?'✓':l.status==='wrong'?'✕':'?')+' '+esc(l.line)+'</b><small>'+esc(l.message)+'</small></div>').join(''):'<div class="tip">Tiada jalan kerja ditaip. Aplikasi hanya dapat menyemak jawapan akhir.</div>')+'<div class="section-head"><h3>Jalan kerja yang betul</h3></div>'+steps(q)+'<div class="answer-block"><small>Jawapan</small><strong>'+esc(displayAnswer(q))+'</strong></div><p class="source-note">Cara lain yang sah mungkin berbeza daripada contoh ini.</p></section>';
}
function progressPage(){
 let s=stats();
 return '<div class="page-heading"><div><div class="eyebrow">Rekod pembelajaran</div><h1>Kemajuan saya</h1><p>Lihat ketepatan jawapan dan nota yang telah dibaca, tersimpan pada peranti ini.</p></div></div>'+statCards()+'<section class="card"><h2>Mengikut tajuk</h2><div class="progress-grid">'+formChapters().map(c=>{let p=progress(c.id);return '<div class="progress-row"><div class="chapter-icon" style="background:'+c.light+';color:'+c.color+'">'+c.icon+'</div><div class="chapter-body"><h3>'+esc(c.short)+'</h3><small class="muted">'+(p.attempts?p.correct+' / '+p.attempts+' betul':'Belum dicuba')+' · '+(read.includes(c.id)?'Nota dibaca':'Nota belum ditanda')+'</small><div class="bar-track"><div class="bar-fill" style="background:'+c.color+';width:'+p.pct+'%"></div></div></div></div>';}).join('')+'</div></section><section class="card"><h2>Latihan terkini</h2>'+(visibleLog().length?'<ul class="recent">'+[...visibleLog()].reverse().slice(0,12).map(x=>'<li><div><b>'+esc(x.topic)+'</b><small>'+new Date(x.time).toLocaleString('ms-MY',{dateStyle:'medium',timeStyle:'short'})+'</small></div><span class="'+(x.correct?'tag-good':'tag-bad')+'">'+(x.correct?'Betul':'Cuba lagi')+'</span></li>').join('')+'</ul>':'<div class="empty">Belum ada latihan disemak.</div>')+'<div class="actions">'+button('practice-now','Buat latihan')+'</div></section>'+sourceNote();
}
function render(){
  if(!getStudent()||!canAccessForm(formLevel))return;
  $('#main').innerHTML=levelSelector()+(page==='home'?home():page==='chapters'?allChapters():page==='chapter'?chapter():page==='practice'?practice():page==='exams'?examView(formLevel,visual):progressPage());
  $('.curriculum').textContent=curriculumLabel();
  document.querySelectorAll('.nav').forEach(b=>b.classList.toggle('active',b.dataset.page===(page==='chapter'?'chapters':page)));
}
function toast(msg){let old=$('.toast');if(old)old.remove();let t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.textContent=msg;document.body.append(t);setTimeout(()=>t.remove(),3500);}
function settings(){
 $('#modal-content').innerHTML='<div class="modal-head"><h2>Tetapan CheckMath</h2><button data-action="close-modal" aria-label="Tutup">×</button></div><div class="modal-body"><p><b>Versi kurikulum:</b> Tingkatan 1 KP2027'+(getStudent().form>1?' · KSSM Tingkatan 2'+(getStudent().form>2?'–'+getStudent().form:''):'')+' (sesi 2027). Akses berdasarkan tingkatan profil.</p><p style="margin-top:10px"><b>Privasi:</b> kemajuan disimpan pada peranti mengikut profil pelajar. Gambar hanya berada dalam memori sehingga dibuang atau soalan ditukar. Pengecaman awan tidak aktif tanpa pelayan yang ditetapkan.</p><p style="margin-top:10px"><b>Pasang pada telefon:</b> pada pelayar yang menyokong, gunakan Tambah ke skrin utama atau Pasang aplikasi. Versi aplikasi natif memerlukan binaan Android/iOS.</p><p style="margin-top:10px"><b>Bank latihan:</b> '+templateCount+' jenis penjana soalan dengan parameter rawak, 10 soalan setiap set.</p><div class="actions">'+button('reset-progress','Padam kemajuan profil pada peranti','ghost danger')+'</div></div>';
 $('#modal').showModal();
}
document.addEventListener('click',async e=>{
 if(!getStudent()||document.getElementById('learning-app').inert)return;
 const b=e.target.closest('button');if(!b)return;
 if(b.id==='brand'){changePage('home');return;}
 if(b.id==='settings'){settings();return;}
 if(b.dataset.page){const f=formLevel;if(['practice','exams'].includes(b.dataset.page)){await syncBank(f);if(formLevel!==f)return;}if(b.dataset.page==='exams')resetExamScreen();changePage(b.dataset.page,{lessonCode:null});return;}
 if(b.dataset.exam){if(['paper','print'].includes(b.dataset.exam)){let f=formLevel;await syncBank(f);if(formLevel!==f||page!=='exams')return;}examAction(b,render);return;}
 const a=b.dataset.action;if(!a)return;
 switch(a){
 case 'choose-form':{
  let f=Number(b.dataset.form);if(!canAccessForm(f)||f===formLevel)break;
  resetExamScreen();
  formLevel=f;refreshBank(f);save('formLevel',formLevel);chapterId=formChapters()[0].id;lessonCode=null;tab='notes';lessonQuestion=null;clearAttempt();
  if(page==='practice'){startSet();render();window.scrollTo({top:0,behavior:'smooth'});}else changePage(page==='progress'?'progress':page==='home'?'home':page==='exams'?'exams':'chapters');
  break;
 }
 case 'restart-set':if(page==='practice'){await syncBank(formLevel);if(page!=='practice')break;if(quizResults.length>0&&!sessionFinished&&!confirm('Mulakan set baharu? Keputusan yang disemak kekal dalam rekod.'))break;startSet();render();window.scrollTo({top:0,behavior:'smooth'});}break;
 case 'exams':await syncBank(formLevel);resetExamScreen();changePage('exams');break;
 case 'start': {let c=formChapters().find(x=>!read.includes(x.id))||formChapters()[0];changePage('chapter',{chapterId:c.id,tab:'notes',lessonCode:null});break;}
 case 'chapters':changePage('chapters');break;
 case 'open-chapter':changePage('chapter',{chapterId:b.dataset.ch,tab:'notes',lessonCode:null});break;
 case 'chapter-tab':tab=b.dataset.tab;lessonCode=null;if(tab==='learn'){lessonQuestion=newQuestion(chapterId,lessonCode);reveal=1;}render();break;
 case 'learn-skill':tab='learn';lessonCode=b.dataset.code;lessonQuestion=newQuestion(chapterId,lessonCode);reveal=1;render();window.scrollTo({top:0,behavior:'smooth'});break;
 case 'practice-chapter':await syncBank(formLevel);changePage('practice',{chapterId,lessonCode});break;
 case 'mark-read':if(!read.includes(chapterId)){read.push(chapterId);save('read',read);render();toast('Nota telah ditanda dibaca.');}break;
 case 'select-skill':lessonCode=b.dataset.code||null;if(page==='practice'){startSet();}else{lessonQuestion=newQuestion(chapterId,lessonCode);reveal=1;}render();break;
 case 'new-example':lessonQuestion=newQuestion(chapterId,lessonCode);reveal=1;render();break;
 case 'reveal':reveal=Math.min(reveal+1,lessonQuestion.steps.length);render();break;
 case 'hint':showHint=!showHint;render();break;
 case 'practice-now':await syncBank(formLevel);changePage('practice',{lessonCode:null});break;
 case 'next-question':if(!result)break;if(quizNumber===10){sessionFinished=true;render();window.scrollTo({top:0,behavior:'smooth'});break;}clearAttempt();quizNumber++;question=quizQuestions[quizNumber-1];render();window.scrollTo({top:0,behavior:'smooth'});break;
 case 'learn-current':changePage('chapter',{chapterId,tab:sessionFinished?'notes':'learn',lessonCode:sessionFinished?null:question.code});break;
 case 'camera':$('#camera-input')?.click();break;
 case 'gallery':$('#gallery-input')?.click();break;
 case 'remove-photo':photo=null;photoStatus='';consent=false;render();break;
 case 'ocr':readPhoto();break;
 case 'close-modal':$('#modal').close();break;
 case 'reset-progress':if(confirm('Padam semua rekod latihan, ujian dan nota profil ini pada peranti ini?')){log=[];read=[];seen=new Set();save('progress',log);save('read',read);save('seen',[]);clearExamProgress();$('#modal').close();render();toast('Rekod telah dipadam.');}break;
 }
});
document.addEventListener('change',async e=>{
 if(!getStudent()||document.getElementById('learning-app').inert)return;
 if(examChange(e.target,render))return;
 if(e.target.id==='chapter-select'){if(!chapterAllowed(e.target.value)){render();return;}chapterId=Number(e.target.value);lessonCode=null;startSet();render();}
 if(e.target.id==='consent')consent=e.target.checked;
 if(e.target.id==='camera-input'||e.target.id==='gallery-input'){let file=e.target.files?.[0];if(file)await setPhoto(file);}
});
document.addEventListener('input',e=>{if(!getStudent()||document.getElementById('learning-app').inert)return;if(examInput(e.target))return;if(e.target.id==='work')work=e.target.value;if(e.target.id==='answer')answer=e.target.value;});
document.addEventListener('submit',e=>{
 if(!getStudent()||document.getElementById('learning-app').inert)return;
 if(e.target.id!=='answer-form')return;e.preventDefault();if(result||!chapterAllowed(chapterId)||!question)return;
 if(!answer.trim()){toast('Masukkan jawapan akhir dahulu.');$('#answer')?.focus();return;}
 if(work.length>8000||answer.length>180){toast('Jalan kerja atau jawapan terlalu panjang.');return;}
 result=grade(question,work,answer);quizResults.push({q:question,answer,correct:result.correct});
 log.push({ch:chapterId,topic:question.topic,correct:result.correct,time:Date.now()});if(log.length>1200)log=log.slice(-1200);save('progress',log);render();setTimeout(()=>document.querySelector('.result-status')?.scrollIntoView({behavior:'smooth',block:'center'}),30);
});
async function setPhoto(file){
 const uid=getStudent()?.uid;if(!uid)return;
 if(!file.type.startsWith('image/')||file.size>20*1024*1024){toast('Pilih fail gambar yang sah (maksimum 20 MB).');return;}
 try{const url=URL.createObjectURL(file);const img=new Image();await new Promise((res,rej)=>{img.onload=res;img.onerror=rej;img.src=url;});URL.revokeObjectURL(url);let scale=Math.min(1,1600/Math.max(img.width,img.height));const can=document.createElement('canvas');can.width=Math.max(1,Math.round(img.width*scale));can.height=Math.max(1,Math.round(img.height*scale));const ctx=can.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,can.width,can.height);ctx.drawImage(img,0,0,can.width,can.height);if(getStudent()?.uid!==uid)return;photo=can.toDataURL('image/jpeg',.84);photoStatus='';consent=false;render();}catch{toast('Gambar tidak dapat dibuka. Cuba JPEG atau PNG.');}
}
async function readPhoto(){
 if(!photo||ocrBusy)return;if(endpoint&&!consent){toast('Tandakan persetujuan sebelum menghantar gambar.');return;}
 const original=photo, qid=question.id;ocrBusy=true;photoStatus='';render();
 try{
 let text='';
 if(endpoint){let uri=new URL(endpoint,location.href);if(uri.protocol!=='https:'&&!['localhost','127.0.0.1'].includes(uri.hostname))throw Error('Pelayan perlu menggunakan HTTPS.');const response=await fetch(uri,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({image:photo,consent:true})});if(!response.ok)throw Error('Pelayan tidak dapat membaca gambar.');const data=await response.json();text=String(data.transcription||'');}
 else if(window.Tesseract){let worker;try{let base=new URL('./ocr/',location.href).href;worker=await window.Tesseract.createWorker('eng',1,{workerPath:base+'worker.min.js',corePath:base+'tesseract-core-lstm.js',langPath:base,workerBlobURL:false,cacheMethod:'none'});await worker.setParameters({tessedit_pageseg_mode:'6'});const rec=await worker.recognize(photo);text=rec.data.text||'';}finally{if(worker)await worker.terminate();}}
 else throw Error('Pengecaman automatik belum disambungkan.');
 if(!getStudent()||photo!==original||question.id!==qid||page!=='practice')return;
 if(!text.trim())throw Error('Tiada teks jelas dikesan. Cuba gambar lain atau taip jalan kerja.');
 work=text.slice(0,8000);let last=work.trim().split(/\n/).filter(Boolean).at(-1)||'';let candidate=last.includes('=')?last.split('=').at(-1).trim():last.trim();answer=(candidate.length<=90?candidate:'');photoStatus='Teks dikesan. Semak dan betulkan nombor atau simbol dan jawapan akhir sebelum menyemak.';
 }catch(err){if(photo===original&&question.id===qid)photoStatus=err.message||'Gambar tidak dapat diproses. Cuba kaedah manual.';}
 finally{if(photo===original&&question.id===qid){ocrBusy=false;render();}}
}
render();
refreshBank(formLevel);

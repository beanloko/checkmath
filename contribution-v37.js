import {chapters,generatePracticeSet} from './curriculum.js';
import {matchAnswer,evaluate} from './engine.js';
const banks=new Map(),pending=new Map(),last=new Map();
const safe=(v,max)=>typeof v==='string'&&v.trim().length>0&&v.length<=max&&!/(?:https?:|www\.|@|<\s*[a-z/!]|\b(?:porn|porno|seks|lucah|bunuh diri|dadah|judi|whatsapp|telegram)\b)/i.test(v);
const shuffle=arr=>{let a=[...arr];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
export function normalizeContribution(raw,id='preview'){
 const ch=chapters.find(c=>c.id===Number(raw?.chapterId)&&c.form===Number(raw?.form)),l=ch?.lessons.find(l=>l.code===raw?.code);
 if(!l||!['number','algebra','ratio','set','tuple','standard','inequality','text'].includes(raw.kind)||!['easy','medium','hard'].includes(raw.difficulty))throw Error('Tingkatan, topik atau jenis soalan tidak sah.');
 if(!safe(raw.prompt,500)||!safe(raw.answer,120)||!safe(raw.solution,1200)||!safe(raw.hint,180))throw Error('Lengkapkan soalan, jawapan, petunjuk dan jalan kerja. Pautan, maklumat peribadi dan kandungan tidak sesuai dilarang.');
 let steps=raw.solution.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
 if(steps.length<2||steps.length>10||steps.some(s=>s.length>200))throw Error('Masukkan 2–10 langkah, satu baris setiap langkah (maksimum 200 aksara).');
 let answer=raw.answer.trim();
 if(raw.kind==='number'){try{let n=evaluate(answer);if(!Number.isFinite(n))throw Error();answer=String(n)}catch{throw Error('Jawapan nombor tidak sah.');}}
 if(raw.kind==='inequality'&&!/^x\s*(?:[<>]=?|[≤≥])\s*-?\d+(?:\.\d+)?$/i.test(answer))throw Error('Gunakan format seperti x > 3.');
 const q={id:'teacher-'+id,ch:ch.id,form:ch.form,code:l.code,topic:ch.short,prompt:raw.prompt.trim(),answer,kind:raw.kind,unit:'',hint:raw.hint.trim(),steps:steps.map((s,i)=>['Langkah '+(i+1),s]),visual:null,relation:null,options:null,source:'teacher',difficulty:raw.difficulty};
 if(!matchAnswer(q,answer))throw Error('Jawapan tidak boleh disemak. Pilih jenis jawapan yang sesuai.');
 const options=raw.options;
 if(!Array.isArray(options)||![0,4].includes(options.length))throw Error('Masukkan empat pilihan atau tiada pilihan.');
 if(options.length){if(new Set(options).size!==4||options.some(o=>!safe(o,120))||options.filter(o=>matchAnswer(q,o)).length!==1)throw Error('Empat pilihan berbeza diperlukan dan hanya satu jawapan betul.');q.options=options.map(s=>s.trim());}
 if(['rectangle','rightTriangle'].includes(raw.diagram)){
 let a=Number(raw.diagramA),b=Number(raw.diagramB);if(!Number.isFinite(a)||!Number.isFinite(b)||a<=0||b<=0||a>10000||b>10000)throw Error('Dimensi rajah tidak sah.');
 q.visual={type:raw.diagram,labels:raw.diagram==='rectangle'?[String(a),String(b)]:[String(a),String(b),'?']};
 }else if(raw.diagram!=='none')throw Error('Rajah tidak sah.');
 return q;
}
export function setBank(form,docs){const out=[];for(const d of docs){try{const q=normalizeContribution(d.data,d.id);if(q.form===Number(form))out.push(q)}catch{}}banks.set(Number(form),out);return out}
export const bankFor=form=>banks.get(Number(form))||[];
export async function refreshBank(form,force=false){
 form=Number(form);if(![1,2,3,4,5].includes(form))return [];
 if(pending.has(form))return pending.get(form);
 if(!force&&Date.now()-(last.get(form)||0)<60000)return bankFor(form);
 let req=(async()=>{try{const {readQuestions}=await import('./firebase-v37.js');const docs=await readQuestions(form);last.set(form,Date.now());return setBank(form,docs)}catch{return bankFor(form)}finally{pending.delete(form)}})();pending.set(form,req);return req;
}
export function practiceWithTeacher(ch,code,seen,count=10){
 const c=chapters.find(c=>c.id===Number(ch));let pool=bankFor(c?.form).filter(q=>q.ch===Number(ch)&&(!code||q.code===code));
 let n=shuffle(pool.filter(q=>!seen.has(q.id))).slice(0,Math.min(3,count));if(!n.length)n=shuffle(pool).slice(0,1);
 n=n.map(q=>({...q,options:null}));n.forEach(q=>seen.add(q.id));return shuffle([...generatePracticeSet(ch,code,seen,count-n.length),...n]);
}
export function makeExamVariant(paper,form){
 const pool=shuffle(bankFor(form)),used=new Set(),items={};
 for(let si=0;si<paper.sections.length;si++){let sec=paper.sections[si];if(sec.choose)continue;
 for(const {g,gi} of shuffle(sec.groups.map((g,gi)=>({g,gi})))){if(Object.keys(items).length>=3)break;if(g.context||g.parts.length!==1)continue;
 const b=g.parts[0],q=pool.find(q=>!used.has(q.id)&&q.ch===b.ch&&!!q.options===!!b.options);
 if(q){used.add(q.id);items[si+'-'+gi]={...q,marks:b.marks};}
 }}
 return items;
}
export function applyExamVariant(paper,items){
 if(!items||!Object.keys(items).length)return paper;
 return {...paper,sections:paper.sections.map((s,si)=>({...s,groups:s.groups.map((g,gi)=>{const q=items[si+'-'+gi];return q&&g.parts.length===1&&!g.context&&q.ch===g.parts[0].ch&&q.marks===g.parts[0].marks&&!!q.options===!!g.parts[0].options?{...g,topic:q.topic,parts:[q]}:g})}))};
}

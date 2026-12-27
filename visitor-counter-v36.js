import {connect} from './firebase-v36.js';

// Session-only marker, not a persistent visitor ID. Count no personal data.
const sessionKey='checkmath:visitor-session:v1';
const output=document.getElementById('visitor-total');
function display(n){
  if(!Number.isSafeInteger(n)||n<0)throw Error('Invalid counter');
  output.textContent=n.toLocaleString('ms-MY');
  output.title='Jumlah sesi pelayar sejak kaunter diaktifkan; bukan bilangan individu unik.';
}
function sessionState(){
  try{return {available:true,counted:sessionStorage.getItem(sessionKey)==='1'}}
  catch{return {available:false,counted:false}}
}
async function countVisit(){
  const {db,f}=await connect();
  const ref=f.doc(db,'checkmathStats','visitors');
  const state=sessionState();
  if(!state.available||state.counted){
    const doc=await f.getDocFromServer(ref);
    display(doc.exists()?doc.data().total:0);
    return;
  }
  const count=await f.runTransaction(db,async tx=>{
    const doc=await tx.get(ref);
    const total=doc.exists()?doc.data().total:0;
    if(!Number.isSafeInteger(total)||total<0||total>=Number.MAX_SAFE_INTEGER)throw Error('Invalid counter');
    const next=total+1;
    if(doc.exists())tx.update(ref,{total:next});
    else tx.set(ref,{total:next});
    return next;
  });
  try{sessionStorage.setItem(sessionKey,'1')}catch{/* Counter still works without local marker. */}
  display(count);
}
if(output){
  const timeout=setTimeout(()=>{output.textContent='Belum tersedia';output.title='Kiraan langsung belum dapat diperoleh.'},8000);
  countVisit().catch(()=>{
    output.textContent='Belum tersedia';
    output.title='Kiraan langsung belum tersedia. Semak sambungan atau peraturan Firebase.';
  }).finally(()=>clearTimeout(timeout));
}

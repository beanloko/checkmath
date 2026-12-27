// Small safe parser (no eval, no executable student input).
export function normalize(s){return String(s??'').toLowerCase().replace(/²/g,'^2').replace(/³/g,'^3').normalize('NFKC').replace(/[−–—]/g,'-').replace(/[×·]/g,'*').replace(/÷/g,'/').replace(/[≤]/g,'<=').replace(/[≥]/g,'>=').replace(/²/g,'^2').replace(/³/g,'^3').replace(/\s/g,'');}
function mathText(s){return String(s??'').toLowerCase().replace(/[−–—]/g,'-').replace(/[×·]/g,'*').replace(/÷/g,'/').replace(/²/g,'^2').replace(/³/g,'^3').replace(/√\s*\(([^()]+)\)/g,'sqrt($1)').replace(/√\s*(\d+(?:\.\d+)?)/g,'sqrt($1)').replace(/∛\s*\((-?\d+(?:\.\d+)?)\)/g,'cbrt($1)').replace(/∛\s*(-?\d+(?:\.\d+)?)/g,'cbrt($1)').replace(/\s/g,'');}
export function evaluate(input,x=0){
  let s=mathText(input);if(!s||s.length>140)throw Error('ungkapan');
  let toks=s.match(/sqrt|cbrt|\d+(?:\.\d+)?|\.\d+|[x()+\-*/^]/g);
  if(!toks||toks.join('')!==s)throw Error('simbol tidak disokong');
  let expanded=[];
  for(let i=0;i<toks.length;i++){
    let t=toks[i],p=toks[i-1];
    if(i&&(/^(\d|\.)/.test(p)||p==='x'||p===')')&& (t==='x'||t==='('||t==='sqrt'||t==='cbrt'||(p===')'&&/^(\d|\.)/.test(t))))expanded.push('*');
    expanded.push(t);
  }
  toks=expanded; let i=0;
  function primary(){let t=toks[i++];if(t==='('){let v=add();if(toks[i++]!==')')throw Error('kurungan');return v;}if(t==='sqrt'||t==='cbrt'){if(toks[i++]!=='(')throw Error('punca');let v=add();if(toks[i++]!==')')throw Error('punca');return t==='sqrt'?Math.sqrt(v):Math.cbrt(v);}if(t==='x')return x;if(t&&/^\d|^\./.test(t))return Number(t);throw Error('nilai');}
  function power(){let v=primary();if(toks[i]==='^'){i++;v=v**unary();}return v;}
  function unary(){if(toks[i]==='+'){i++;return unary();}if(toks[i]==='-'){i++;return -unary();}return power();}
  function mult(){let v=unary();while(toks[i]==='*'||toks[i]==='/'){let op=toks[i++],r=unary();v=op==='*'?v*r:v/r;}return v;}
  function add(){let v=mult();while(toks[i]==='+'||toks[i]==='-'){let op=toks[i++],r=mult();v=op==='+'?v+r:v-r;}return v;}
  let result=add();if(i!==toks.length||!Number.isFinite(result)||Math.abs(result)>1e15)throw Error('nilai tidak sah');return result;
}
const equal=(a,b)=>Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<1e-7*Math.max(1,Math.abs(a),Math.abs(b));
function numeric(s){let t=String(s).trim().replace(/^\s*(?:x|jawapan|ans|fstb|gstk|min|median|mod|julat)\s*=\s*/i,'').replace(/^\s*rm\s*/i,'').replace(/\s*(?:cm³|cm\^3|cm3|cm²|cm2|cm\^2|m\/s²|m\/s\^2|km\/j|m\/s|cm|kg|km|minit|responden|biji|buku|rm|m|%|°)\s*$/i,'');if(/x/i.test(t))throw Error('pemboleh ubah');return evaluate(t);}
function algebra(s){return [-9,-3,0,1,4,11].map(x=>evaluate(s,x));}
function ineq(s){let t=normalize(s);let m=t.match(/^(-?\d+(?:\.\d+)?)([<>]=?)x$/);if(m)return 'x'+({'<':'>','>':'<','<=':'>=','>=':'<='}[m[2]])+m[1];return t;}
function linearRoot(a,b){let f=x=>evaluate(a,x)-evaluate(b,x),c=f(0),m=f(1)-c;if(!equal(f(-3),c-3*m)||!equal(f(4),c+4*m)||equal(m,0))throw Error('bukan linear');return -c/m;}
export function matchAnswer(q,value){
  let a=String(value).trim();if(!a)return false;
  try{
    if(q.kind==='number')return equal(numeric(a),Number(q.answer));
    if(q.kind==='ratio'){let parse=s=>normalize(s).split(':').map(Number);let x=parse(a),y=parse(q.answer);return x.length===y.length&&x.every((n,i)=>n===y[i]);}
    if(q.kind==='set'){let parse=s=>[...new Set(String(s).replace(/[{}()]/g,'').replace(/\bx\s*=\s*/gi,'').replace(/\batau\b/gi,',').split(/[,;\s]+/).filter(Boolean).map(x=>numeric(x)))].sort((a,b)=>a-b);let x=parse(a),y=parse(q.answer);return x.length===y.length&&x.every((n,i)=>equal(n,y[i]));}
    if(q.kind==='tuple'){let parse=s=>String(s).trim().replace(/^\(/,'').replace(/\)$/,'').split(/[,;]/).map(n=>numeric(n));let x=parse(a),y=parse(q.answer);return x.length===y.length&&x.every((n,i)=>equal(n,y[i]));}
    if(q.kind==='standard'){const t=normalize(a).replace(/e([+-]?\d+)$/,'*10^$1').replace(/10\^\(([+-]?\d+)\)$/,'10^$1');const m=t.match(/^([0-9]+(?:\.[0-9]+)?)\*10\^([+-]?\d+)$/);return !!m&&Number(m[1])>=1&&Number(m[1])<10&&equal(Number(m[1])*10**Number(m[2]),evaluate(q.answer));}
    if(q.kind==='algebra'){let x=algebra(a),y=algebra(q.answer);return x.every((n,i)=>equal(n,y[i]));}
    if(q.kind==='inequality')return ineq(a)===ineq(q.answer);
    if(q.kind==='text')return normalize(a).replace(/^nombor/,'')===normalize(q.answer);
  }catch{}
  return false;
}
export function assessLine(q,line){
  const n=normalize(line);
  if(!n)return {status:'unknown',message:'Baris kosong.'};
  if(q.steps.some(([_,s])=>normalize(s)===n))return {status:'ok',message:'Sepadan dengan langkah contoh.'};
  if(matchAnswer(q,line))return {status:'ok',message:'Sepadan dengan jawapan yang dikehendaki.'};
  const sides=line.split('=').map(x=>x.trim());
  if(sides.length>=2&&!/[<>≤≥]/.test(line)){
    try{
      if(q.relation?.type==='eq'&&sides.length===2&&/[xX]/.test(line)){
        return equal(linearRoot(sides[0],sides[1]),q.relation.root)?{status:'ok',message:'Persamaan setara dengan persamaan asal.'}:{status:'wrong',message:'Persamaan ini mengubah nilai penyelesaian. Semak operasi kedua-dua belah.'};
      }
      if(q.kind==='algebra'&&/[xX]/.test(line)){
        let arrays=sides.map(algebra);return arrays.every(z=>z.every((n,j)=>equal(n,arrays[0][j])))?{status:'ok',message:'Ungkapan setara.'}:{status:'wrong',message:'Ungkapan di kedua-dua belah tidak setara.'};
      }
      const vals=sides.map(numeric);
      return vals.every(v=>equal(v,vals[0]))?{status:'ok',message:'Pengiraan ini sah; kesesuaian dengan soalan masih perlu disemak.'}:{status:'wrong',message:'Nilai di kedua-dua belah tanda sama tidak sepadan.'};
    }catch{}
  }
  return {status:'unknown',message:'Langkah ini belum dapat disahkan secara automatik. Bandingkan dengan contoh di bawah.'};
}
export function grade(q,work,answer){
 const lines=String(work??'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean).slice(0,30).map(line=>({line,...assessLine(q,line)}));
 return {correct:matchAnswer(q,answer),lines,wrong:lines.filter(l=>l.status==='wrong').length,unknown:lines.filter(l=>l.status==='unknown').length};
}

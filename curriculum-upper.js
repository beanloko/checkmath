// Original compact learning content mapped to KSSM chapter headings for Forms 2–5.
export const upperChapters=[];
export const upperTemplates={};
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const C=a=>a[R(0,a.length-1)];
const rnd=(v,d=2)=>Number(v.toFixed(d));
const sq=x=>x*x;
const sum=a=>a.reduce((s,x)=>s+x,0);
const fmt=a=>a.join(', ');
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const Q=(prompt,answer,formula,sub,final,opts={})=>({prompt,answer:String(answer),steps:[['Kenal pasti konsep',formula],['Gantikan dan kira',sub],['Dapatkan jawapan',String(final??answer)]],...opts});
const L=(title,body,rules,example,...generators)=>({title,body,rules,example,generators});
const palette=[['#6b5ce7','#eeeaff'],['#2b956e','#e3f5ec'],['#d0791d','#fff1da'],['#497bd5','#e6efff'],['#b55384','#fbe6f1'],['#087e8c','#dff4f4'],['#8b5acf','#f0e7ff'],['#417fbe','#e5f1ff']];
function add(form,num,title,field,icon,lessons){
 const id=form*100+num,[color,light]=palette[(num-1)%palette.length];
 const ls=lessons.map((l,i)=>({code:num+'.'+(i+1),title:l.title,body:l.body,rules:l.rules,example:l.example}));
 upperChapters.push({id,form,number:num,title,short:title,field,icon,color,light,desc:ls.map(l=>l.title).join(' · '),curriculum:'KSSM',lessons:ls});
 upperTemplates[id]=lessons.flatMap((l,i)=>l.generators.map(fn=>()=>{const v=fn();let code=num+'.'+(i+1);return {ch:id,code,topic:l.title,kind:'number',unit:'',visual:null,relation:null,...v,hint:v.hint||v.steps[0][1],id:id+'-'+code+'-'+v.prompt};}));
}
const N='Nombor dan Operasi',A='Perkaitan dan Algebra',G='Sukatan dan Geometri',D='Statistik dan Kebarangkalian',F='Matematik Pengguna';
// TINGKATAN 2
add(2,1,'Pola dan Jujukan',A,'⋯',[
L('Pola nombor','Pola ialah aturan yang berulang atau berubah secara teratur. Banding beza atau nisbah antara sebutan.', ['Beza sepunya d = sebutan berikut − sebutan semasa.','Jujukan geometri didarab dengan nisbah tetap.'], '5, 9, 13, 17 mempunyai beza 4.',
()=>{let a=R(1,30),d=R(2,15);return Q('Cari sebutan seterusnya: '+fmt([a,a+d,a+2*d,a+3*d])+', …',a+4*d,'Cari beza antara dua sebutan',(a+d)+' − '+a+' = '+d,(a+3*d)+' + '+d+' = '+(a+4*d));},
()=>{let a=R(2,9),r=R(2,4);return Q('Cari sebutan keempat jujukan '+fmt([a,a*r,a*r*r])+', …',a*r**3,'Nisbah sepunya = sebutan kedua ÷ sebutan pertama',a*r+' ÷ '+a+' = '+r,a*r*r+' × '+r+' = '+a*r**3);}),
L('Sebutan ke-n','Gunakan peraturan algebra untuk mencari sebutan tanpa menyenaraikan semuanya.',['Jujukan aritmetik: Tₙ = a + (n − 1)d.','a ialah sebutan pertama.'],'a=3, d=5: T₆=3+5(5)=28.',
()=>{let a=R(2,20),d=R(2,12),n=R(5,25);return Q('Jujukan bermula '+a+', '+(a+d)+', '+(a+2*d)+'. Cari sebutan ke-'+n+'.',a+(n-1)*d,'Tₙ = a + (n − 1)d',a+' + ('+n+' − 1) × '+d,a+(n-1)*d);})
]);
add(2,2,'Pemfaktoran dan Pecahan Algebra',A,'x²',[
L('Pengembangan dan pemfaktoran','Pengembangan menghapuskan kurungan; pemfaktoran menulis ungkapan sebagai hasil darab.',['a(b+c)=ab+ac.','Keluarkan faktor sepunya terbesar.','a²−b²=(a−b)(a+b).'],'6x+9=3(2x+3).',
()=>{let a=R(2,9),b=R(2,15),c=R(2,12);return Q('Kembangkan '+a+'('+b+'x + '+c+').',a*b+'x+'+a*c,'Darab setiap sebutan dengan nombor di luar kurungan',a+' × '+b+'x + '+a+' × '+c,a*b+'x + '+a*c,{kind:'algebra'});},
()=>{let a=R(2,10),b=R(2,9);return Q('Dalam pemfaktoran '+a*b+'x + '+a+' = '+a+'(kx + 1), cari k.',b,'Banding pekali x',a+'k = '+a*b,'k = '+b);}),
L('Pecahan algebra','Ringkaskan pecahan dengan membatalkan faktor yang sama pada pengangka dan penyebut.',['Penyebut tidak boleh sifar.','Untuk tambah atau tolak, gunakan penyebut sepunya.'],'(6x+9)/3=2x+3.',
()=>{let a=R(2,10),b=R(2,9),c=R(1,8);return Q('Permudahkan ('+a*b+'x + '+a*c+')/'+a+'.',b+'x+'+c,'Bahagikan setiap sebutan pengangka dengan penyebut',a*b+'x/'+a+' + '+a*c+'/'+a,b+'x + '+c,{kind:'algebra'});},
()=>{let a=R(1,8),b=R(1,8),d=R(2,9);return Q('Cari pekali x bagi '+a+'x/'+d+' + '+b+'x/'+d+'.', (a+b)/d,'Penyebut sama: tambah pengangka', '('+a+' + '+b+')x/'+d,'Pekali = '+(a+b)+'/'+d);})
]);
add(2,3,'Rumus Algebra',A,'ƒ',[
L('Membentuk rumus','Rumus menunjukkan hubungan antara pemboleh ubah. Gantikan nilai untuk menghitung kuantiti tertentu.',['Kenal pasti pemboleh ubah.','Ikut tertib operasi.'],'A=pl; p=8 dan l=3 maka A=24.',
()=>{let a=R(2,15),x=R(2,20),b=R(2,20);return Q('Diberi y = '+a+'x + '+b+'. Jika x='+x+', cari y.',a*x+b,'Gantikan x dalam rumus',a+' × '+x+' + '+b,a*x+b);}),
L('Menukar perkara rumus','Asingkan pemboleh ubah sasaran melalui operasi songsang.',['Tambah/tolak pada kedua-dua belah.','Bahagi atau darab dengan nilai yang sama.'],'v=u+at → a=(v−u)/t.',
()=>{let a=R(2,10),b=R(2,20),x=R(3,20);return Q('Diberi y = '+a+'x + '+b+' dan y = '+(a*x+b)+'. Cari x.',x,'x = (y − b)/a','('+ (a*x+b)+' − '+b+')/'+a,'x = '+x);})
]);
add(2,4,'Poligon',G,'⬡',[
L('Poligon sekata','Poligon ialah bentuk tertutup yang terdiri daripada segmen garis. Poligon sekata mempunyai sisi dan sudut yang sama.',['Jumlah sudut pedalaman = (n−2)×180°.','Sudut pedalaman sekata = jumlah/n.'],'Heksagon: 4×180°=720°.',
()=>{let n=R(4,18);return Q('Cari jumlah sudut pedalaman poligon '+n+' sisi.',(n-2)*180,'(n − 2) × 180°','('+n+' − 2) × 180',(n-2)*180,{unit:'°'});}),
L('Sudut peluaran','Jumlah satu sudut peluaran pada setiap bucu poligon cembung ialah 360°.',['Sudut peluaran poligon sekata = 360°/n.','Sudut pedalaman + sudut peluaran = 180°.'],'Pentagon sekata: sudut luar 72°.',
()=>{let n=C([3,4,5,6,8,9,10,12,15,18,20,24,30,36]);return Q('Cari sudut peluaran poligon sekata '+n+' sisi.',360/n,'360° ÷ bilangan sisi','360 ÷ '+n,360/n,{unit:'°'});},
()=>{let n=C([3,4,5,6,8,9,10,12,15,18,20,24,30,36]);return Q('Sudut peluaran poligon sekata ialah '+360/n+'°. Berapa sisi?',n,'n = 360° ÷ sudut peluaran','360 ÷ '+360/n,n);})
]);
add(2,5,'Bulatan',G,'○',[
L('Lilitan dan luas','Jejari ialah jarak dari pusat ke lilitan. Diameter ialah dua kali jejari.',['Lilitan C=2πr.','Luas A=πr².'],'r=7 cm: lilitan 44 cm jika π=22/7.',
()=>{let r=R(1,20)*7;return Q('Jejari bulatan '+r+' cm. Cari lilitan menggunakan π=22/7.',44*r/7,'C = 2πr','2 × 22/7 × '+r,44*r/7,{unit:'cm'});},
()=>{let r=R(1,16)*7;return Q('Cari luas bulatan berjejari '+r+' cm. Guna π=22/7.',22*r*r/7,'A = πr²','22/7 × '+r+'²',22*r*r/7,{unit:'cm²'});}),
L('Lengkok dan sektor','Sektor ialah kawasan yang dibatasi dua jejari dan satu lengkok. Pecahannya mengikut sudut pusat.',['Panjang lengkok = θ/360° × 2πr.','Luas sektor = θ/360° × πr².'],'Sektor 90° ialah suku bulatan.',
()=>{let r=R(1,12)*7,t=C([30,45,60,90,120,180]);return Q('Jejari '+r+' cm, sudut pusat '+t+'°. Cari panjang lengkok (2 tempat perpuluhan, π=22/7).',rnd(t/360*44*r/7),'θ/360 × 2πr',t+'/360 × 2 × 22/7 × '+r,rnd(t/360*44*r/7),{unit:'cm'});})
]);
add(2,6,'Bentuk Geometri Tiga Dimensi',G,'▣',[
L('Luas permukaan','Luas permukaan ialah hasil tambah luas semua muka luar. Bentangan membantu mengenal pasti muka.',['Kubus: 6s².','Kuboid: 2(pl+pt+lt).'],'Kubus sisi 4 cm: A=96 cm².',
()=>{let s=R(2,25);return Q('Cari luas permukaan kubus bersisi '+s+' cm.',6*s*s,'6s²','6 × '+s+'²',6*s*s,{unit:'cm²'});},
()=>{let p=R(3,12),l=R(2,10),t=R(2,9);return Q('Kuboid '+p+' cm × '+l+' cm × '+t+' cm. Cari luas permukaan.',2*(p*l+p*t+l*t),'2(pl+pt+lt)','2 × ('+p*l+' + '+p*t+' + '+l*t+')',2*(p*l+p*t+l*t),{unit:'cm²'});}),
L('Isi padu','Isi padu mengukur ruang yang diisi objek.',['Prisma: luas keratan rentas × panjang.','Silinder: πr²t.','Piramid dan kon: 1/3 × luas tapak × tinggi.'],'Kuboid 5×4×3=60 cm³.',
()=>{let p=R(3,15),l=R(2,13),t=R(2,10);return Q('Cari isi padu kuboid '+p+' cm × '+l+' cm × '+t+' cm.',p*l*t,'V = p × l × t',p+' × '+l+' × '+t,p*l*t,{unit:'cm³'});},
()=>{let r=R(1,10)*7,t=R(3,15);return Q('Cari isi padu silinder jejari '+r+' cm dan tinggi '+t+' cm (π=22/7).',22*r*r*t/7,'V = πr²t','22/7 × '+r+'² × '+t,22*r*r*t/7,{unit:'cm³'});})
]);
add(2,7,'Koordinat',G,'⊕',[
L('Jarak','Koordinat (x,y) menentukan kedudukan titik pada satah Cartes.',['Jarak mengufuk = |x₂−x₁|.','Jarak dua titik = √((x₂−x₁)²+(y₂−y₁)²).'],'(1,2) ke (4,6): jarak 5.',
()=>{let x=R(-10,10),y=R(-10,10),d=R(2,20);return Q('Cari jarak antara ('+x+','+y+') dan ('+(x+d)+','+y+').',d,'Jarak mengufuk = |x₂ − x₁|','|'+(x+d)+' − ('+x+')|',d);},
()=>{let x=R(-10,10),y=R(-10,10),k=R(1,8);return Q('Cari jarak antara ('+x+','+y+') dan ('+(x+3*k)+','+(y+4*k)+').',5*k,'d = √((Δx)² + (Δy)²)','√('+sq(3*k)+' + '+sq(4*k)+')',5*k);}),
L('Titik tengah','Titik tengah membahagikan segmen kepada dua bahagian sama panjang.',['Purata koordinat x.','Purata koordinat y.'],'Titik tengah (2,4),(6,8) ialah (4,6).',
()=>{let a=R(-10,10),b=R(-10,10),c=R(-10,10),d=R(-10,10);return Q('Cari titik tengah bagi ('+a+','+b+') dan ('+c+','+d+'). Jawab (x,y).',((a+c)/2)+','+((b+d)/2),'M = ((x₁+x₂)/2, (y₁+y₂)/2)','(('+a+'+'+c+')/2, ('+b+'+'+d+')/2)','('+((a+c)/2)+', '+((b+d)/2)+')',{kind:'tuple'});})
]);
add(2,8,'Graf Fungsi',A,'ƒ',[
L('Fungsi','Fungsi memasangkan setiap nilai input dengan satu nilai output.',['f(x) bermaksud nilai output bagi input x.','Gantikan x dengan input yang diberi.'],'f(x)=2x+1; f(4)=9.',
()=>{let a=R(2,12),b=R(-8,12),x=R(-9,12);return Q('Diberi f(x) = '+a+'x + ('+b+'). Cari f('+x+').',a*x+b,'Gantikan x dengan input',a+' × ('+x+') + ('+b+')',a*x+b);}),
L('Jadual dan graf','Graf fungsi diperoleh dengan memplot pasangan (x,f(x)) dan menghubungkan titik sesuai.',['Pintasan-y diperoleh apabila x=0.','Graf linear ialah garis lurus.'],'y=3x+5 memotong paksi-y pada 5.',
()=>{let a=R(2,12),b=R(-15,15);return Q('Cari pintasan-y graf y = '+a+'x + ('+b+').',b,'Di paksi-y, x = 0',a+' × 0 + ('+b+')',b);},
()=>{let a=R(1,10),x=R(-10,10);return Q('Graf y = '+a+'x². Apakah koordinat titik pada x='+x+'?',x+','+a*x*x,'Gantikan nilai x',a+' × ('+x+')²','('+x+', '+a*x*x+')',{kind:'tuple'});})
]);
add(2,9,'Laju dan Pecutan',G,'↗',[
L('Laju','Laju ialah kadar perubahan jarak mengikut masa.',['Laju = jarak/masa.','Samakan unit sebelum mengira.'],'120 km dalam 2 jam = 60 km/j.',
()=>{let v=R(25,95),t=R(2,6);return Q('Sebuah bas bergerak '+v*t+' km dalam '+t+' jam. Cari laju purata.',v,'Laju = jarak ÷ masa',v*t+' ÷ '+t,v,{unit:'km/j'});}),
L('Pecutan','Pecutan ialah kadar perubahan halaju. Pecutan negatif menunjukkan halaju menurun bagi arah yang sama.',['a=(v−u)/t.','Unit lazim m/s².'],'u=5, v=20, t=3: a=5 m/s².',
()=>{let u=R(1,15),a=R(1,8),t=R(2,10);return Q('Halaju meningkat dari '+u+' m/s ke '+(u+a*t)+' m/s dalam '+t+' s. Cari pecutan.',a,'a = (v − u)/t','('+(u+a*t)+' − '+u+')/'+t,a,{unit:'m/s²'});},
()=>{let v=R(4,15),a=R(1,6),t=R(2,10);return Q('Halaju awal '+v+' m/s, pecutan '+a+' m/s² selama '+t+' s. Cari halaju akhir.',v+a*t,'v = u + at',v+' + '+a+' × '+t,v+a*t,{unit:'m/s'});})
]);
add(2,10,'Kecerunan Garis Lurus',G,'∕',[
L('Kecerunan','Kecerunan menunjukkan kadar perubahan y berbanding x.',['m=(y₂−y₁)/(x₂−x₁).','Garis mengufuk mempunyai m=0; garis mencancang tidak tertakrif.'],'(1,2),(3,8): m=3.',
()=>{let x=R(-8,8),y=R(-8,8),d=R(2,8),m=R(-6,8);return Q('Cari kecerunan melalui ('+x+','+y+') dan ('+(x+d)+','+(y+m*d)+').',m,'m = perubahan y ÷ perubahan x','('+(y+m*d)+' − ('+y+'))/('+ (x+d)+' − ('+x+'))',m);}),
L('Kecerunan daripada graf','Perubahan koordinat dapat dibaca pada dua titik garis.',['Naik ke kanan: positif.','Turun ke kanan: negatif.'],'Naik 6 unit bagi 3 unit ke kanan: m=2.',
()=>{let x=R(2,15),y=R(1,18);return Q('Garis turun '+y+' unit bagi '+x+' unit ke kanan. Cari kecerunan.',-y/x,'m = Δy / Δx','−'+y+'/'+x,'−'+y+'/'+x);})
]);
add(2,11,'Transformasi Isometri',G,'↔',[
L('Translasi dan pantulan','Isometri mengekalkan bentuk dan saiz. Translasi mengalih titik; pantulan membalik titik pada garis cermin.',['Translasi (a,b): (x,y)→(x+a,y+b).','Pantulan paksi-x: (x,y)→(x,−y).','Pantulan paksi-y: (−x,y).'],'(2,3) ditranslasi (4,−1) menjadi (6,2).',
()=>{let x=R(-10,10),y=R(-10,10),a=R(-8,8),b=R(-8,8);return Q('Titik ('+x+','+y+') ditranslasi oleh vektor ('+a+','+b+'). Cari imej.',(x+a)+','+(y+b),'Tambah komponen vektor','('+x+' + ('+a+'), '+y+' + ('+b+'))','('+(x+a)+', '+(y+b)+')',{kind:'tuple'});},
()=>{let x=R(-15,15),y=R(-15,15);return Q('Pantulkan titik ('+x+','+y+') pada paksi-x. Cari imej.',x+','+(-y),'Pantulan paksi-x: (x,−y)','x kekal; y bertukar tanda','('+x+', '+(-y)+')',{kind:'tuple'});}),
L('Putaran','Putaran menggunakan pusat, sudut dan arah tertentu.',['90° lawan jam sekitar asalan: (−y,x).','180° sekitar asalan: (−x,−y).'],'(2,3) diputar 90° lawan jam menjadi (−3,2).',
()=>{let x=R(-15,15),y=R(-15,15);return Q('Putar ('+x+','+y+') 90° lawan arah jam pada asalan.',(-y)+','+x,'(x,y) → (−y,x)','Tukar kedudukan dan tanda y','('+(-y)+', '+x+')',{kind:'tuple'});})
]);
add(2,12,'Sukatan Kecenderungan Memusat',D,'▥',[
L('Min dan median','Min ialah purata; median ialah nilai tengah selepas disusun.',['Min = jumlah/bilangan.','Jika bilangan genap, puratakan dua nilai tengah.'],'2,4,6,8: min dan median = 5.',
()=>{let a=Array.from({length:5},()=>R(2,25));return Q('Cari min bagi data '+fmt(a)+'.',sum(a)/a.length,'Min = jumlah ÷ bilangan',sum(a)+' ÷ '+a.length,sum(a)/a.length);},
()=>{let a=Array.from({length:6},()=>R(1,30)).sort((x,y)=>x-y);return Q('Cari median bagi '+fmt(a)+'.', (a[2]+a[3])/2,'Median ialah purata nilai ke-3 dan ke-4','('+a[2]+' + '+a[3]+')/2',(a[2]+a[3])/2);}),
L('Mod dan jadual kekerapan','Mod ialah nilai dengan kekerapan tertinggi. Min data berjajaran menggunakan jumlah hasil darab nilai dengan kekerapan.',['Min = Σfx/Σf.','Data boleh mempunyai lebih daripada satu mod.'],'Nilai 2 (3 kali) dan 5 (2 kali): min=3.2.',
()=>{let a=R(2,12),b=R(2,9),c=R(2,9);return Q('Nilai '+a+' muncul '+b+' kali dan '+(a+3)+' muncul '+c+' kali. Cari min (2 tempat perpuluhan).',rnd((a*b+(a+3)*c)/(b+c)),'Min = Σfx / Σf','('+a+'×'+b+' + '+(a+3)+'×'+c+')/('+b+'+'+c+')',rnd((a*b+(a+3)*c)/(b+c)));})
]);
add(2,13,'Kebarangkalian Mudah',D,'P',[
L('Ruang sampel dan peristiwa','Kebarangkalian bagi hasil yang sama mungkin ditentukan daripada bilangan hasil yang dikehendaki.',['P(A)=n(A)/n(S).','0 ≤ P(A) ≤ 1.'],'3 bola biru daripada 10: P=3/10.',
()=>{let a=R(2,20),b=R(2,20);return Q('Bekas mengandungi '+a+' bola merah dan '+b+' bola biru. Satu diambil secara rawak. Cari P(merah).',a/(a+b),'P = hasil dikehendaki / jumlah',a+'/('+a+'+'+b+')',a+'/'+(a+b));}),
L('Pelengkap peristiwa','Pelengkap A terdiri daripada hasil bukan A.',['P(bukan A)=1−P(A).','Jumlah kebarangkalian semua hasil = 1.'],'P(hujan)=0.3 → P(tidak hujan)=0.7.',
()=>{let a=R(1,19),b=R(a+1,30);return Q('P(A) = '+a+'/'+b+'. Cari P(bukan A).',(b-a)/b,'P(A pelengkap) = 1 − P(A)','1 − '+a+'/'+b,(b-a)+'/'+b);})
]);
// TINGKATAN 3
add(3,1,'Indeks',N,'aⁿ',[
L('Hukum indeks','Indeks menunjukkan bilangan faktor yang sama.',['aᵐ×aⁿ=aᵐ⁺ⁿ.','aᵐ/aⁿ=aᵐ⁻ⁿ, a≠0.','(aᵐ)ⁿ=aᵐⁿ.'],'2³×2⁴=2⁷.',
()=>{let a=R(2,7),m=R(2,10),n=R(2,10);return Q('Nyatakan indeks k jika '+a+'^'+m+' × '+a+'^'+n+' = '+a+'^k.',m+n,'Darab asas sama: tambah indeks',m+' + '+n,m+n);},
()=>{let a=R(2,9),m=R(8,15),n=R(2,7);return Q('Cari k: '+a+'^'+m+' ÷ '+a+'^'+n+' = '+a+'^k.',m-n,'Bahagi asas sama: tolak indeks',m+' − '+n,m-n);}),
L('Indeks negatif dan pecahan','Indeks negatif ialah songsangan; indeks pecahan menyatakan punca kuasa.',['a⁻ⁿ=1/aⁿ.','a^(1/n)=punca kuasa n bagi a.'],'16^(1/2)=4.',
()=>{let a=R(2,16);return Q('Hitung ('+a*a+')^(1/2).',a,'Kuasa 1/2 ialah punca kuasa dua','√'+a*a,a);},
()=>{let a=R(2,12);return Q('Hitung '+a+'^(-2).',1/(a*a),'a⁻² = 1/a²','1/'+a+'²','1/'+a*a);})
]);
add(3,2,'Bentuk Piawai',N,'10ⁿ',[
L('Angka bererti','Angka bererti bermula daripada digit bukan sifar pertama. Pembundaran melihat digit berikutnya.',['Jika digit berikutnya ≥5, bundar naik.','Jika kurang 5, kekalkan digit.'],'3.746 kepada 3 angka bererti = 3.75.',
()=>{let a=R(1000,9999);return Q('Bundarkan '+a+' kepada 2 angka bererti.', Math.round(a/100)*100,'Kekalkan dua digit bererti pertama','Bundar kepada ratus terdekat',Math.round(a/100)*100);}),
L('Bentuk piawai','Nombor positif dalam bentuk piawai ditulis a×10ⁿ dengan 1≤a<10.',['Alih titik perpuluhan; kira pergerakan.','Eksponen positif untuk nombor besar dan negatif untuk nombor kecil.'],'45000=4.5×10⁴.',
()=>{let a=R(11,98)/10,n=R(3,7);return Q('Tulis '+Math.round(a*10**n)+' dalam bentuk piawai (gunakan contoh 4.5×10^3).',a+'*10^'+n,'a berada antara 1 dan 10','Alih titik perpuluhan '+n+' tempat',a+' × 10^'+n,{kind:'standard'});},
()=>{let a=R(12,98)/10,n=R(2,6);return Q('Tulis '+a+' × 10^(-'+n+') sebagai perpuluhan.',a*10**(-n),'Eksponen negatif: alih titik ke kiri','Alih '+n+' tempat',Number((a*10**(-n)).toFixed(n+1)));})
]);
add(3,3,'Matematik Pengguna: Simpanan, Pelaburan, Kredit dan Hutang',F,'RM',[
L('Faedah simpanan','Pengiraan faedah dalam contoh rekaan membantu memahami perubahan nilai wang.',['Faedah mudah I=Prt.','Jumlah A=P+I.','Faedah kompaun A=P(1+r)ⁿ bagi pengkompaunan tahunan.'],'RM1000, 3% setahun, 2 tahun: faedah mudah RM60.',
()=>{let p=R(5,80)*100,r=R(1,6),t=R(1,5);return Q('Contoh rekaan: simpanan RM'+p+' mendapat faedah mudah '+r+'% setahun selama '+t+' tahun. Cari faedah.',p*r*t/100,'I = P × r × t',p+' × '+r+'/100 × '+t,p*r*t/100,{unit:'RM'});},
()=>{let p=R(5,40)*100,r=R(1,5),n=R(2,4);return Q('Contoh rekaan: RM'+p+' dengan faedah kompaun tahunan '+r+'% selama '+n+' tahun. Cari jumlah (2 tempat perpuluhan).',rnd(p*(1+r/100)**n),'A=P(1+r)ⁿ',p+' × (1+'+r+'/100)^'+n,rnd(p*(1+r/100)**n),{unit:'RM'});}),
L('Kredit, hutang dan pulangan','Kredit dan hutang mempunyai kos dan tanggungjawab; kira jumlah dan beza menggunakan data yang diberi dalam soalan pembelajaran.',['Jumlah bayar = pokok + caj diberi.','Pulangan peratus = (nilai akhir − kos awal)/kos awal × 100%.'],'RM200 meningkat RM20: pulangan 10%.',
()=>{let p=R(5,40)*100,r=R(1,15);return Q('Contoh rekaan: nilai aset meningkat daripada RM'+p+' kepada RM'+(p+p*r/100)+'. Cari peratus kenaikan.',r,'Peratus = perubahan / nilai awal × 100','('+p*r/100+'/'+p+') × 100',r,{unit:'%'});})
]);
add(3,4,'Lukisan Berskala',G,'▱',[
L('Skala','Skala membandingkan ukuran lukisan dengan ukuran sebenar dalam unit yang sama.',['Skala 1:n bermaksud 1 unit lukisan mewakili n unit sebenar.','Tukar unit dahulu.'],'Skala 1:100; 3 cm mewakili 3 m.',
()=>{let n=R(2,20)*10,l=R(2,15);return Q('Lukisan berskala 1:'+n+' mempunyai panjang '+l+' cm. Cari panjang sebenar dalam cm.',n*l,'Ukuran sebenar = ukuran lukisan × n',l+' × '+n,n*l,{unit:'cm'});}),
L('Ukuran lukisan','Gunakan nisbah skala untuk memperoleh ukuran yang sepadan.',['Ukuran lukisan = ukuran sebenar/n untuk skala 1:n.','Luas berubah mengikut kuasa dua faktor skala.'],'6 m pada skala 1:200 menjadi 3 cm.',
()=>{let n=R(2,20)*10,l=R(2,15);return Q('Ukuran sebenar '+n*l+' cm. Skala 1:'+n+'. Cari ukuran lukisan.',l,'Lukisan = sebenar ÷ n',n*l+' ÷ '+n,l,{unit:'cm'});})
]);
add(3,5,'Nisbah Trigonometri',G,'sin',[
L('Sinus, kosinus dan tangen','Dalam segi tiga bersudut tegak, kenal pasti sisi bertentangan, bersebelahan dan hipotenus relatif kepada sudut.',['sin θ = bertentangan/hipotenus.','kos θ = bersebelahan/hipotenus.','tan θ = bertentangan/bersebelahan.'],'Sisi 3,4,5: jika bertentangan 3, sin θ=3/5.',
()=>{let [a,b,c]=C([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]),k=R(1,10),op=C(['sin','kos','tan']);let u=op==='kos'?b:a,v=op==='tan'?b:c;return Q('Segi tiga tegak: sisi bertentangan '+a*k+', bersebelahan '+b*k+', hipotenus '+c*k+'. Cari '+op+' θ.',u/v,'Gunakan nisbah '+op,u*k+'/'+v*k,u+'/'+v);}),
L('Mencari panjang sisi','Gunakan nisbah trigonometri dan susun semula rumus untuk mencari panjang tidak diketahui.',['Bertentangan = hipotenus × sin θ.','Bersebelahan = hipotenus × kos θ.'],'Hipotenus 10 dan sudut 30°: sisi bertentangan 5.',
()=>{let h=R(2,40)*2;return Q('Hipotenus '+h+' cm, sudut 30°. Cari panjang sisi bertentangan (sin 30°=0.5).',h/2,'Bertentangan = h × sin θ',h+' × 0.5',h/2,{unit:'cm'});})
]);
add(3,6,'Sudut dan Tangen bagi Bulatan',G,'◉',[
L('Sudut dalam bulatan','Sudut pusat ialah dua kali sudut pada lilitan yang mencangkum lengkok sama.',['Sudut dalam semibulatan 90°.','Sudut bertentangan segi empat kitaran berjumlah 180°.'],'Sudut pusat 100° → sudut lilitan 50°.',
()=>{let a=R(20,170)*2;return Q('Sudut di pusat '+a+'°. Cari sudut di lilitan yang mencangkum lengkok sama.',a/2,'Sudut lilitan = ½ sudut pusat',a+' ÷ 2',a/2,{unit:'°'});},
()=>{let a=R(30,150);return Q('Dalam segi empat kitaran, satu sudut ialah '+a+'°. Cari sudut bertentangan.',180-a,'Sudut bertentangan berjumlah 180°','180 − '+a,180-a,{unit:'°'});}),
L('Tangen','Tangen menyentuh bulatan pada satu titik dan berserenjang dengan jejari pada titik sentuhan.',['Jejari dan tangen membentuk 90°.','Dua panjang tangen dari titik luar yang sama adalah sama.'],'PA dan PB tangen dari P: PA=PB.',
()=>{let a=R(10,80);return Q('Tangen membentuk segi tiga tegak dengan jejari. Jika satu sudut tirus '+a+'°, cari sudut tirus yang lain.',90-a,'Sudut tirus segi tiga tegak berjumlah 90°','90 − '+a,90-a,{unit:'°'});})
]);
add(3,7,'Pelan dan Dongakan',G,'▤',[
L('Pelan','Pelan ialah pandangan dari atas objek.',['Lebar dan panjang kelihatan pada pelan.','Tinggi dilihat pada dongakan.'],'Kuboid 8×5×3: pelan 8×5.',
()=>{let p=R(4,18),l=R(3,15),t=R(2,12);return Q('Kuboid panjang '+p+' cm, lebar '+l+' cm, tinggi '+t+' cm. Cari luas pelan dari atas.',p*l,'Pelan = panjang × lebar',p+' × '+l,p*l,{unit:'cm²'});}),
L('Dongakan','Dongakan depan dan sisi menunjukkan bentuk objek apabila dilihat secara mendatar.',['Dongakan depan biasanya panjang × tinggi.','Dongakan sisi biasanya lebar × tinggi.'],'Kuboid 8×5×3: dongakan depan 8×3.',
()=>{let p=R(4,18),l=R(3,15),t=R(2,12);return Q('Kuboid panjang '+p+' cm, lebar '+l+' cm, tinggi '+t+' cm. Cari luas dongakan sisi yang menunjukkan lebar dan tinggi.',l*t,'Luas = lebar × tinggi',l+' × '+t,l*t,{unit:'cm²'});})
]);
add(3,8,'Lokus dalam Dua Dimensi',G,'◎',[
L('Lokus titik','Lokus ialah himpunan titik yang memenuhi suatu syarat.',['Jarak tetap dari satu titik menghasilkan bulatan.','Titik sama jarak dari dua titik membentuk pembahagi dua serenjang.'],'Lokus titik 3 cm dari P ialah bulatan jejari 3 cm.',
()=>{let a=R(2,25);return Q('Lokus titik yang sentiasa '+a+' cm dari P ialah sebuah bulatan. Berapakah diameter bulatan?',a*2,'Jejari = jarak tetap dari P','Diameter = 2 × '+a,a*2,{unit:'cm'});}),
L('Persilangan lokus','Titik yang memenuhi dua syarat terletak pada persilangan kedua-dua lokus.',['Titik sama jarak dari A dan B berada pada pembahagi dua serenjang AB.','Lukis kedua-dua lokus dan tentukan titik persilangan.'],'Jika A=(0,0), B=(6,0), pembahagi dua ialah x=3.',
()=>{let a=R(-15,15),b=a+2*R(2,15);return Q('A=('+a+',0), B=('+b+',0). Titik pada pembahagi dua serenjang AB mempunyai koordinat x berapa?',(a+b)/2,'x = (xA + xB)/2','('+a+' + '+b+')/2',(a+b)/2);})
]);
add(3,9,'Garis Lurus',A,'y=',[
L('Persamaan garis','Bentuk y=mx+c menunjukkan kecerunan m dan pintasan-y c.',['m=Δy/Δx.','c ialah nilai y apabila x=0.'],'y=3x+2: m=3, c=2.',
()=>{let m=R(-8,9)||2,c=R(-15,15),x=R(-8,10);return Q('Garis y='+m+'x + ('+c+'). Cari y apabila x='+x+'.',m*x+c,'Gantikan x dalam y=mx+c',m+'×('+x+') + ('+c+')',m*x+c);}),
L('Garis selari dan serenjang','Garis selari mempunyai kecerunan sama. Bagi garis serenjang yang tidak mencancang atau mengufuk, hasil darab kecerunan ialah −1.',['m₁=m₂ untuk selari.','m₂=−1/m₁ untuk serenjang.'],'m₁=2, m₂=−1/2.',
()=>{let m=C([-8,-7,-6,-5,-4,-3,-2,2,3,4,5,6,7,8]),c=R(-20,20);return Q('Cari kecerunan garis serenjang dengan y='+m+'x + ('+c+').',-1/m,'m₂ = −1/m₁','−1/('+m+')','−1/('+m+')');})
]);
// TINGKATAN 4
add(4,1,'Fungsi dan Persamaan Kuadratik dalam Satu Pemboleh Ubah',A,'x²',[
L('Fungsi kuadratik','Fungsi kuadratik berbentuk f(x)=ax²+bx+c, a≠0; grafnya ialah parabola.',['Jika a>0, graf membuka ke atas.','Jika a<0, graf membuka ke bawah.','Pintasan-y ialah c.'],'f(x)=x²+2x+3: f(2)=11.',
()=>{let a=R(1,5),b=R(-6,9),c=R(-10,12),x=R(-6,8);return Q('Diberi f(x)='+a+'x² + ('+b+')x + ('+c+'). Cari f('+x+').',a*x*x+b*x+c,'Gantikan nilai x dalam f(x)',a+'×('+x+')² + ('+b+')×('+x+') + ('+c+')',a*x*x+b*x+c);},
()=>{let a=R(1,5),h=R(-8,8),k=R(-15,15);return Q('Graf f(x)='+a+'(x − ('+h+'))² + ('+k+'). Cari nilai minimum f(x).',k,'Kuasa dua minimum ialah 0','x = '+h+' memberi ('+h+' − ('+h+'))² = 0',k);}),
L('Persamaan kuadratik','Untuk mencari punca, tulis persamaan dengan sebelah kanan sifar dan faktor jika sesuai.',['Jika ab=0, a=0 atau b=0.','Punca boleh disemak dengan penggantian.'],'(x−2)(x+3)=0 → x=2 atau −3.',
()=>{let a=R(-10,10),b=R(-10,10);while(b===a)b=R(-10,10);return Q('Selesaikan (x − ('+a+'))(x − ('+b+')) = 0. Masukkan kedua-dua punca dipisah koma.',a+','+b,'Salah satu faktor mesti sama dengan sifar','x − ('+a+') = 0 atau x − ('+b+') = 0','x = '+a+' atau '+b,{kind:'set'});})
]);
add(4,2,'Asas Nombor',N,'₂',[
L('Nilai tempat dan penukaran asas','Asas b menggunakan digit 0 hingga b−1. Nilai tempat ialah kuasa asas itu.',['Untuk tukar ke asas 10, darab setiap digit dengan nilai tempat.','Untuk tukar dari asas 10, bahagi berturut-turut dengan asas baharu.'],'1011₂=8+2+1=11.',
()=>{let b=R(2,9),a=R(1,b-1),c=R(0,b-1),d=R(0,b-1);return Q('Tukar '+a+c+d+' dalam asas '+b+' kepada asas 10.',a*b*b+c*b+d,'Digit × nilai tempat',a+'×'+b+'² + '+c+'×'+b+' + '+d,a*b*b+c*b+d);},
()=>{let n=R(10,127),b=R(2,8);return Q('Tukar '+n+' asas 10 ke asas '+b+'. Jawab digit sahaja.',n.toString(b),'Bahagi berturut-turut dengan '+b+' dan catat baki','Baca baki dari bawah ke atas',n.toString(b),{kind:'text'});}),
L('Operasi dalam asas nombor','Tambah dan tolak menggunakan nilai tempat dalam asas yang sama.',['Bawa ke lajur seterusnya apabila hasil mencapai asas.','Boleh semak dengan penukaran ke asas 10.'],'11₂+1₂=100₂.',
()=>{let a=R(4,40),b=R(3,30),base=R(2,8);return Q('Dalam asas '+base+', hitung '+a.toString(base)+' + '+b.toString(base)+'. Jawab dalam asas '+base+' (digit sahaja).',(a+b).toString(base),'Tukar ke asas 10, tambah, tukar balik',a+' + '+b+' = '+(a+b),(a+b).toString(base),{kind:'text'});})
]);
add(4,3,'Penaakulan Logik',A,'∴',[
L('Pernyataan dan penafian','Pernyataan ialah ayat yang boleh ditentukan benar atau palsu. Penafian menukar nilai kebenaran.',['Pernyataan majmuk “dan” benar hanya jika kedua-duanya benar.','“Atau” benar jika sekurang-kurangnya satu benar.'],'“7 nombor perdana” benar; penafiannya palsu.',
()=>{let a=R(2,100),b=R(2,10),c=R(2,10);let ans=(a%2===0&&b<c)?'benar':'palsu';return Q('Tentukan benar atau palsu: “'+a+' ialah nombor genap DAN '+b+' < '+c+'”.',ans,'Kedua-dua pernyataan mesti benar',a+' genap: '+(a%2===0?'benar':'palsu')+'; '+b+' < '+c+': '+(b<c?'benar':'palsu'),ans,{kind:'text'});}),
L('Implikasi dan hujah','Implikasi p→q dibaca jika p maka q. Hujah deduktif yang sah menghasilkan kesimpulan daripada premis.',['Implikasi palsu hanya apabila p benar dan q palsu.','Bezakan akas, songsangan dan kontrapositif.'],'Jika nombor gandaan 4, maka nombor itu genap.',
()=>{let a=R(2,9),n=R(3,60),b=R(2,9),p=n%a===0,q=n%b===0,ans=p&&!q?'palsu':'benar';return Q('Bagi n='+n+', tentukan nilai kebenaran implikasi “Jika n gandaan '+a+', maka n gandaan '+b+'”.',ans,'Implikasi p→q palsu hanya jika p benar dan q palsu','p: '+(p?'benar':'palsu')+'; q: '+(q?'benar':'palsu'),ans,{kind:'text'});},
()=>{let n=R(3,30),a=R(2,10);return Q('Premis: Semua gandaan '+a+' boleh dibahagi '+a+' tanpa baki. '+(a*n)+' ialah gandaan '+a+'. Apakah hasil bahagi?',n,'Gunakan premis untuk menentukan pembahagian',a*n+' ÷ '+a,n);})
]);
add(4,4,'Operasi Set',A,'∪',[
L('Kesatuan dan persilangan','Kesatuan mengandungi ahli dalam mana-mana set; persilangan mengandungi ahli yang sama.',['A∪B: ahli A atau B.','A∩B: ahli kedua-duanya.','n(A∪B)=n(A)+n(B)−n(A∩B).'],'A={1,2}, B={2,3}; A∩B={2}.',
()=>{let a=R(8,25),b=R(8,25),c=R(2,Math.min(a,b));return Q('n(A)='+a+', n(B)='+b+', n(A∩B)='+c+'. Cari n(A∪B).',a+b-c,'n(A∪B)=n(A)+n(B)−n(A∩B)',a+' + '+b+' − '+c,a+b-c);},
()=>{let a=R(1,20),b=R(21,40),c=R(41,60);return Q('A={'+a+', '+b+'}, B={'+b+', '+c+'}. Senaraikan ahli A∪B (pisah koma).',[a,b,c].join(','),'Kesatuan merangkumi semua unsur tanpa ulangan',fmt([a,b,b,c]),fmt([a,b,c]),{kind:'set'});}),
L('Pelengkap set','Pelengkap A mengandungi ahli set semesta yang tidak berada dalam A.',['n(A′)=n(ξ)−n(A).','Lakaran Venn membantu membezakan kawasan.'],'n(ξ)=20, n(A)=8 → n(A′)=12.',
()=>{let n=R(15,80),a=R(1,n-1);return Q('Set semesta mempunyai '+n+' ahli dan A mempunyai '+a+'. Cari n(A′).',n-a,'n(A′)=n(ξ)−n(A)',n+' − '+a,n-a);})
]);
add(4,5,'Rangkaian dalam Teori Graf',A,'⌘',[
L('Bucu dan tepi','Graf dalam teori graf terdiri daripada bucu yang dihubungkan oleh tepi.',['Darjah bucu ialah bilangan tepi yang bersambung.','Jumlah darjah semua bucu = 2 × bilangan tepi bagi graf tak terarah.'],'6 tepi → jumlah darjah 12.',
()=>{let e=R(4,40);return Q('Graf tak terarah mempunyai '+e+' tepi. Cari jumlah darjah semua bucu.',2*e,'Jumlah darjah = 2e','2 × '+e,2*e);},
()=>{let e=R(4,40);return Q('Jumlah darjah bucu graf tak terarah ialah '+2*e+'. Berapa tepi?',e,'e = jumlah darjah / 2',2*e+' ÷ 2',e);}),
L('Rangkaian berpemberat','Pemberat pada tepi boleh mewakili jarak, masa atau kos dalam model.',['Jumlah pemberat di sepanjang laluan.','Banding semua laluan yang dibenarkan untuk memilih paling pendek.'],'A-B-C: 5+3=8 unit.',
()=>{let a=R(3,18),b=R(3,18),c=R(6,35);return Q('Rangkaian: A–B='+a+' km, B–C='+b+' km, A–C='+c+' km. Cari jarak laluan terpendek A ke C.',Math.min(a+b,c),'Banding laluan terus dan laluan melalui B',c+' berbanding '+a+' + '+b+' = '+(a+b),Math.min(a+b,c),{unit:'km'});})
]);
add(4,6,'Ketaksamaan Linear dalam Dua Pemboleh Ubah',A,'≤',[
L('Ketaksamaan dua pemboleh ubah','Ketaksamaan dua pemboleh ubah menentukan rantau penyelesaian dalam satah.',['Gantikan titik (x,y) untuk semak.','Sempadan penuh untuk ≤ atau ≥; putus-putus untuk < atau >.'],'(2,3) memenuhi x+y≤6.',
()=>{let x=R(1,10),y=R(1,10),a=R(1,5),b=R(1,5),c=R(8,45),lhs=a*x+b*y;return Q('Adakah titik ('+x+','+y+') memenuhi '+a+'x + '+b+'y ≤ '+c+'? Jawab ya atau tidak.',lhs<=c?'ya':'tidak','Gantikan koordinat pada sebelah kiri',a+'×'+x+' + '+b+'×'+y+' = '+lhs,lhs<=c?'ya':'tidak',{kind:'text'});}),
L('Maksimum dan kekangan','Masalah kekangan boleh diterjemah kepada ketaksamaan dan disemak pada titik yang dibenarkan.',['Kenal pasti kuantiti yang dihadkan.','Nilai maksimum integer tidak melebihi sempadan.'],'2x+y≤10 dan y=4 → x≤3.',
()=>{let a=R(2,6),b=R(2,10),x=R(3,20),c=a*x+b;return Q('Diberi '+a+'x + y ≤ '+c+', y='+b+' dan x integer bukan negatif. Cari x maksimum.',x,'x ≤ (c−y)/a','('+c+' − '+b+')/'+a,x);})
]);
add(4,7,'Graf Gerakan',G,'↗',[
L('Graf jarak-masa','Kecerunan graf jarak-masa mewakili laju. Garis mendatar bermaksud jarak tidak berubah.',['Laju = perubahan jarak/perubahan masa.','Gunakan unit pada paksi.'],'100 km dalam 2 jam: 50 km/j.',
()=>{let v=R(20,90),t=R(2,6),s=R(0,50);return Q('Pada graf jarak-masa, jarak berubah dari '+s+' km ke '+(s+v*t)+' km dalam '+t+' jam. Cari laju.',v,'Laju = Δjarak / Δmasa','('+(s+v*t)+' − '+s+')/'+t,v,{unit:'km/j'});}),
L('Graf laju-masa','Kecerunan graf laju-masa memberikan pecutan, manakala luas di bawah graf memberikan jarak apabila laju tidak negatif.',['Pecutan = Δlaju/Δmasa.','Luas segi empat = laju × masa.','Luas segi tiga = ½ × tapak × tinggi.'],'Laju 6 m/s selama 5 s: jarak 30 m.',
()=>{let v=R(4,35),t=R(3,20);return Q('Graf laju-masa mendatar pada '+v+' m/s selama '+t+' s. Cari jarak.',v*t,'Luas di bawah graf = laju × masa',v+' × '+t,v*t,{unit:'m'});},
()=>{let v=R(2,30)*2,t=R(2,20);return Q('Laju meningkat secara seragam dari 0 kepada '+v+' m/s dalam '+t+' s. Cari jarak.',v*t/2,'Luas segi tiga = ½ × tapak × tinggi','0.5 × '+t+' × '+v,v*t/2,{unit:'m'});})
]);
add(4,8,'Sukatan Serakan Data Tak Terkumpul',D,'σ',[
L('Julat dan julat antara kuartil','Serakan menunjukkan kedudukan data tersebar. Julat ialah beza nilai maksimum dan minimum.',['Julat = maksimum − minimum.','JAK = Q₃ − Q₁.'],'Q₁=4, Q₃=9 → JAK=5.',
()=>{let a=Array.from({length:7},()=>R(1,50));return Q('Cari julat data '+fmt(a)+'.',Math.max(...a)-Math.min(...a),'Julat = maksimum − minimum',Math.max(...a)+' − '+Math.min(...a),Math.max(...a)-Math.min(...a));},
()=>{let a=R(1,30),b=a+R(2,25);return Q('Q₁='+a+' dan Q₃='+b+'. Cari julat antara kuartil.',b-a,'JAK=Q₃−Q₁',b+' − '+a,b-a);}),
L('Varians dan sisihan piawai','Varians populasi ialah purata kuasa dua sisihan daripada min; sisihan piawai ialah punca varians.',['σ²=Σ(x−μ)²/N.','σ=√varians.'],'Varians 9 → sisihan piawai 3.',
()=>{let a=R(2,30),d=R(1,12);return Q('Data populasi: '+fmt([a-d,a,a+d])+'. Cari varians (2 tempat perpuluhan).',rnd(2*d*d/3),'Min = '+a+'; varians = Σ(x−μ)²/N','('+d+'² + 0² + '+d+'²)/3',rnd(2*d*d/3));},
()=>{let s=R(2,28);return Q('Varians data ialah '+s*s+'. Cari sisihan piawai.',s,'σ = √varians','√'+s*s,s);})
]);
add(4,9,'Kebarangkalian Peristiwa Bergabung',D,'P∩',[
L('Peristiwa bebas dan bersandar','Peristiwa bebas tidak mempengaruhi kebarangkalian peristiwa lain. Tanpa pemulangan, jumlah objek berubah.',['Bebas: P(A∩B)=P(A)P(B).','Bersandar: P(A∩B)=P(A)P(B|A).'],'Dua pilih bebas dengan P=1/2: kebarangkalian kedua-dua 1/4.',
()=>{let a=R(1,9),b=R(1,9);return Q('Dua aktiviti bebas mempunyai P(A)='+a+'/10 dan P(B)='+b+'/10. Cari P(A dan B).',a*b/100,'P(A∩B)=P(A)×P(B)',a+'/10 × '+b+'/10',a*b+'/100');},
()=>{let a=R(3,14),b=R(2,12),n=a+b;return Q('Bekas: '+a+' bola hijau, '+b+' bola putih. Dua bola dipilih tanpa pemulangan. Cari P(kedua-duanya hijau).',a*(a-1)/(n*(n-1)),'Selepas bola hijau pertama diambil, kedua-dua bilangan berkurang',a+'/'+n+' × '+(a-1)+'/'+(n-1),a*(a-1)+'/'+(n*(n-1)));}),
L('Kesatuan peristiwa','Peristiwa A atau B merangkumi A, B atau kedua-duanya.',['P(A∪B)=P(A)+P(B)−P(A∩B).','Peristiwa saling eksklusif mempunyai persilangan sifar.'],'0.4+0.3−0.1=0.6.',
()=>{let a=R(2,6),b=R(2,4),c=R(0,Math.min(a,b));return Q('P(A)='+a+'/10, P(B)='+b+'/10, P(A∩B)='+c+'/10. Cari P(A∪B).',(a+b-c)/10,'Tambah dan tolak persilangan',a+'/10 + '+b+'/10 − '+c+'/10',(a+b-c)+'/10');})
]);
add(4,10,'Matematik Pengguna: Pengurusan Kewangan',F,'RM',[
L('Belanjawan','Belanjawan membandingkan pendapatan dan perbelanjaan. Contoh adalah latihan matematik rekaan, bukan cadangan kewangan.',['Aliran tunai bersih = pendapatan − perbelanjaan.','Lebihan jika hasil positif; defisit jika negatif.'],'RM1200−RM950=RM250.',
()=>{let p=R(10,35)*100,b=R(3,18)*100,c=R(2,8)*100;return Q('Contoh belanjawan rekaan: pendapatan RM'+p+', dua perbelanjaan RM'+b+' dan RM'+c+'. Cari aliran tunai bersih.',p-b-c,'Aliran tunai bersih = pendapatan − jumlah perbelanjaan',p+' − ('+b+' + '+c+')',p-b-c,{unit:'RM'});}),
L('Matlamat kewangan','Dalam contoh perancangan, matlamat yang mempunyai jumlah dan tempoh boleh dihitung secara matematik.',['Jumlah = amaun setiap tempoh × bilangan tempoh.','Amaun setiap tempoh = jumlah sasaran ÷ tempoh.'],'Sasaran RM600 selama 6 bulan: RM100 sebulan.',
()=>{let a=R(2,15)*20,t=R(3,18);return Q('Dalam contoh rekaan, sasaran RM'+a*t+' dibahagi sama rata selama '+t+' bulan. Cari amaun bulanan.',a,'Amaun = jumlah ÷ bilangan bulan',a*t+' ÷ '+t,a,{unit:'RM'});})
]);
// TINGKATAN 5
add(5,1,'Ubahan',A,'∝',[
L('Ubahan langsung','Jika y berubah langsung dengan x, y=kx. k ialah pemalar ubahan.',['k=y/x.','Boleh juga berubah langsung dengan kuasa x.'],'y=12 apabila x=3: k=4.',
()=>{let k=R(2,15),x=R(2,12),z=R(13,30);return Q('y berubah langsung dengan x. Jika y='+k*x+' apabila x='+x+', cari y apabila x='+z+'.',k*z,'y=kx dan k=y/x',k*x+'/'+x+' = '+k+'; y='+k+'×'+z,k*z);}),
L('Ubahan songsang dan bergabung','Dalam ubahan songsang, y=k/x. Ubahan bergabung menggunakan lebih daripada satu pemboleh ubah.',['Songsang: k=xy.','Gabungan langsung: y=kxz.'],'y=12 apabila x=4: k=48; jika x=8, y=6.',
()=>{let a=R(2,10),b=R(2,10),c=R(2,12),k=a*b*c;return Q('y berubah songsang dengan x. Jika y='+b*c+' apabila x='+a+', cari y apabila x='+b+'.',k/b,'k=xy; y=k/x',a+'×'+b*c+' = '+k+'; '+k+' ÷ '+b,k/b);},
()=>{let k=R(2,8),x=R(2,10),z=R(2,10);return Q('y berubah langsung dengan x dan z, pemalar ubahan '+k+'. Cari y jika x='+x+', z='+z+'.',k*x*z,'y = kxz',k+'×'+x+'×'+z,k*x*z);})
]);
add(5,2,'Matriks',A,'▦',[
L('Matriks dan operasi','Matriks ialah susunan unsur dalam baris dan lajur.',['Tambah matriks sama peringkat secara unsur demi unsur.','Darab skalar pada setiap unsur.','Darab matriks: hasil darab baris dengan lajur.'],'(2 3)+(4 1)=(6 4).',
()=>{let a=R(-9,9),b=R(-9,9),c=R(-9,9),d=R(-9,9),k=R(2,8);return Q('Matriks A=['+a+', '+b+'; '+c+', '+d+']. Cari unsur baris 2 lajur 1 bagi '+k+'A.',k*c,'Darab setiap unsur dengan skalar',k+' × ('+c+')',k*c);},
()=>{let a=R(1,9),b=R(1,9),c=R(1,9),d=R(1,9);return Q('A ialah baris ['+a+', '+b+'], B ialah lajur ['+c+'; '+d+']. Cari AB (nilai tunggal).',a*c+b*d,'Darab baris dengan lajur, kemudian tambah',a+'×'+c+' + '+b+'×'+d,a*c+b*d);}),
L('Penentu dan matriks songsang','Matriks persegi 2×2 mempunyai penentu ad−bc. Songsang wujud apabila penentu bukan sifar.',['det A=ad−bc.','A⁻¹=(1/det A)[d,−b;−c,a].'],'[3,1;2,4] mempunyai penentu 10.',
()=>{let a=R(1,12),b=R(-6,6),c=R(-6,6),d=R(1,12);return Q('Cari penentu matriks ['+a+', '+b+'; '+c+', '+d+'].',a*d-b*c,'det = ad − bc',a+'×'+d+' − ('+b+'×'+c+')',a*d-b*c);})
]);
add(5,3,'Matematik Pengguna: Insurans',F,'▣',[
L('Asas insurans','Insurans ialah perlindungan terhadap risiko mengikut terma polisi. Soalan menggunakan andaian rekaan.',['Premium ialah amaun yang dibayar untuk perlindungan.','Kira premium menggunakan kadar yang diberikan.'],'Kadar rekaan 2% × RM1000 = RM20.',
()=>{let p=R(10,80)*1000,r=R(1,5);return Q('Polisi rekaan mengenakan premium '+r+'% daripada nilai diinsuranskan RM'+p+'. Cari premium.',p*r/100,'Premium = kadar × nilai',r+'/100 × '+p,p*r/100,{unit:'RM'});}),
L('Deduktibel dan koinsurans','Deduktibel ialah bahagian kerugian yang ditanggung sendiri sebelum manfaat mengikut terma contoh.',['Dalam contoh mudah, bayaran = kerugian layak − deduktibel.','Had dan syarat sebenar bergantung pada polisi.'],'Tuntutan layak RM500, deduktibel RM100 → RM400.',
()=>{let a=R(5,50)*100,b=R(1,4)*100;return Q('Dalam polisi rekaan tanpa had lain, kerugian layak RM'+a+' dan deduktibel RM'+b+'. Cari bayaran selepas deduktibel.',a-b,'Bayaran contoh = kerugian layak − deduktibel',a+' − '+b,a-b,{unit:'RM'});})
]);
add(5,4,'Matematik Pengguna: Percukaian',F,'%',[
L('Tujuan dan jenis cukai','Cukai membiayai perkhidmatan awam. Latihan di sini menggunakan kadar rekaan yang diberi, bukan kadar semasa.',['Cukai contoh = nilai dikenakan cukai × kadar.','Jumlah termasuk cukai = nilai + cukai.'],'Kadar rekaan 5% pada RM200 memberi cukai RM10.',
()=>{let p=R(5,100)*20,r=R(2,12);return Q('Kadar cukai rekaan '+r+'% dikenakan pada nilai RM'+p+'. Cari cukai.',rnd(p*r/100),'Cukai = nilai × kadar',p+' × '+r+'/100',rnd(p*r/100),{unit:'RM'});}),
L('Pengiraan berperingkat','Kiraan berperingkat menggunakan kadar yang diberikan bagi setiap bahagian nilai yang dikenakan cukai.',['Kira setiap bahagian menggunakan kadar masing-masing.','Tambah semua hasil.'],'RM1000 pada 2% dan RM200 pada 5% = RM30.',
()=>{let p=R(5,25)*100,q=R(1,15)*100,r=R(1,4),s=R(5,9);return Q('Jadual cukai rekaan: RM'+p+' pertama dikenakan '+r+'%, baki RM'+q+' dikenakan '+s+'%. Cari jumlah cukai.',(p*r+q*s)/100,'Jumlah = cukai bahagian pertama + cukai baki',p+'×'+r+'/100 + '+q+'×'+s+'/100',(p*r+q*s)/100,{unit:'RM'});})
]);
add(5,5,'Kekongruenan, Pembesaran dan Gabungan Transformasi',G,'◇',[
L('Kekongruenan dan keserupaan','Bentuk kongruen sama bentuk dan saiz; bentuk serupa mempunyai sudut sepadan sama dan sisi sepadan berkadar.',['Sisi sepadan kongruen sama panjang.','Bagi bentuk serupa, nisbah sisi sepadan sama.'],'Faktor skala 2: sisi 3 menjadi 6.',
()=>{let k=R(2,8),a=R(3,18);return Q('Dua bentuk serupa dengan faktor skala '+k+'. Sisi asal '+a+' cm. Cari sisi imej.',k*a,'Sisi imej = k × sisi asal',k+' × '+a,k*a,{unit:'cm'});}),
L('Pembesaran dan gabungan transformasi','Pembesaran menggunakan pusat dan faktor skala. Gabungan transformasi dilakukan mengikut turutan.',['Luas imej = k² × luas objek.','Pembesaran berpusat asalan: (x,y)→(kx,ky).','Lakukan transformasi pertama dahulu.'],'k=3, luas asal 5 → luas imej 45.',
()=>{let k=R(2,7),a=R(5,50);return Q('Luas objek '+a+' cm² dibesarkan dengan faktor '+k+'. Cari luas imej.',a*k*k,'Luas imej = k² × luas asal',k+'² × '+a,a*k*k,{unit:'cm²'});},
()=>{let x=R(-8,8),y=R(-8,8),k=R(2,5),a=R(-5,5),b=R(-5,5);return Q('Titik ('+x+','+y+') dibesarkan faktor '+k+' dari asalan, kemudian ditranslasi ('+a+','+b+'). Cari imej akhir.',(k*x+a)+','+(k*y+b),'Pembesaran dahulu, kemudian translasi','('+k*x+','+k*y+') + ('+a+','+b+')','('+(k*x+a)+', '+(k*y+b)+')',{kind:'tuple'});})
]);
add(5,6,'Nisbah dan Graf Fungsi Trigonometri',G,'sin',[
L('Nilai trigonometri 0° hingga 360°','Sudut rujukan dan kuadran menentukan tanda sinus, kosinus dan tangen.',['Sinus positif di kuadran I dan II.','Kosinus positif di kuadran I dan IV.','Tangen positif di kuadran I dan III.'],'sin 150°=sin 30°=0.5.',
()=>{let angle=C([30,45,60,120,135,150,210,225,240,300,315,330]),fn=C(['sin','kos','tan']),v=fn==='sin'?Math.sin(angle*Math.PI/180):fn==='kos'?Math.cos(angle*Math.PI/180):Math.tan(angle*Math.PI/180);let ans=rnd(v,3);return Q('Cari '+fn+' '+angle+'° kepada 3 tempat perpuluhan.',ans,'Kenal pasti sudut rujukan dan tanda kuadran',fn+'('+angle+'°) = '+v.toFixed(6),ans);}),
L('Graf fungsi trigonometri','Graf sin dan kos berulang setiap 360°, graf tan berulang setiap 180°.',['Amplitud |a| bagi y=a sin x atau y=a kos x.','Julat sin dan kos asas ialah −1 hingga 1.'],'y=3 sin x mempunyai amplitud 3.',
()=>{let a=R(1,15),fn=C(['sin','kos']);return Q('Cari amplitud bagi graf y='+a+' '+fn+' x.',a,'Amplitud = |pekali fungsi sinus/kosinus|','|'+a+'|',a);})
]);
add(5,7,'Sukatan Serakan Data Terkumpul',D,'σ',[
L('Data terkumpul dan titik tengah','Data terkumpul dipaparkan mengikut selang kelas. Titik tengah mewakili nilai setiap kelas dalam pengiraan anggaran.',['Titik tengah = (had bawah + had atas)/2.','Min anggaran = Σfx/Σf.'],'Kelas 10–19: titik tengah 14.5.',
()=>{let a=R(1,20)*5,b=a+R(4,19);return Q('Cari titik tengah selang kelas '+a+' hingga '+b+'.',(a+b)/2,'(had bawah + had atas)/2','('+a+' + '+b+')/2',(a+b)/2);},
()=>{let a=R(2,10),b=R(2,10),c=R(2,10),x=R(1,10)*10;let n=a+b+c,v=(a*x+b*(x+10)+c*(x+20))/n;return Q('Titik tengah kelas: '+x+', '+(x+10)+', '+(x+20)+'; kekerapan: '+a+', '+b+', '+c+'. Cari min anggaran (2 tempat perpuluhan).',rnd(v),'Min = Σfx/Σf','('+a+'×'+x+' + '+b+'×'+(x+10)+' + '+c+'×'+(x+20)+')/'+n,rnd(v));}),
L('Varians, sisihan piawai dan kuartil','Serakan data terkumpul boleh dianggarkan melalui titik tengah kelas dan kekerapan.',['σ²=Σfx²/Σf−(min)².','Sisihan piawai = √varians.','Ogive boleh digunakan untuk anggaran kuartil.'],'Varians 16 → sisihan piawai 4.',
()=>{let s=R(2,35);return Q('Varians anggaran data terkumpul ialah '+s*s+'. Cari sisihan piawai.',s,'σ=√σ²','√'+s*s,s);})
]);
add(5,8,'Pemodelan Matematik',A,'ƒ',[
L('Membina model','Model matematik mewakili situasi sebenar dengan andaian, pemboleh ubah dan hubungan.',['Tentukan pemboleh ubah dan kekangan.','Bina persamaan yang munasabah.','Hitung dan tafsir dalam konteks.'],'C=5+2x: kos tetap 5 dan kos seunit 2.',
()=>{let a=R(5,40),b=R(2,12),x=R(3,25);return Q('Kos rekaan C=RM'+a+' + RM'+b+'x dengan x bilangan buku. Cari kos untuk '+x+' buku.',a+b*x,'Model C=a+bx',a+' + '+b+'×'+x,a+b*x,{unit:'RM'});}),
L('Menilai model','Bandingkan ramalan dengan data sebenar. Jika model tidak sesuai, semak andaian atau ubah parameter.',['Ralat mutlak = |ramalan − pemerhatian|.','Tafsiran perlu mematuhi unit serta batasan model.'],'Ramalan 20, pemerhatian 18 → ralat 2.',
()=>{let a=R(30,100),b=a+R(-15,15);return Q('Model meramal '+a+' unit; pemerhatian sebenar '+b+' unit. Cari ralat mutlak.',Math.abs(a-b),'Ralat mutlak = |ramalan − pemerhatian|','|'+a+' − '+b+'|',Math.abs(a-b));})
]);

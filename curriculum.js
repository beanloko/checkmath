import {upperChapters,upperTemplates} from './curriculum-upper.js';
/* Nota dan soalan asli berasaskan struktur KP2027. Bukan soalan rasmi KPM. */
export const chapters = [
{id:1,icon:'±',color:'#6b5ce7',light:'#eeeaff',field:'Nombor dan Operasi',title:'Nombor Nyata',short:'Nombor Nyata',desc:'Kenali jenis nombor, operasi dan kuasa.',lessons:[
{code:'1.1',title:'Nombor nisbah dan tak nisbah',body:'Nombor nyata terdiri daripada nombor nisbah dan nombor tak nisbah. Nombor nisbah boleh ditulis sebagai pecahan a/b dengan a dan b integer, b bukan sifar. Nombor tak nisbah mempunyai perpuluhan yang tidak tamat dan tidak berulang.',rules:['Integer, pecahan, perpuluhan tamat dan perpuluhan berulang ialah nombor nisbah.','√2, √3 dan π ialah nombor tak nisbah.','Pada garis nombor, nilai bertambah apabila bergerak ke kanan.'],example:'−5, 0.25 dan ⅔ ialah nisbah; √7 ialah tak nisbah.'},
{code:'1.2',title:'Operasi aritmetik nombor nisbah',body:'Lakukan operasi dalam kurungan dahulu, kemudian kuasa, darab/bahagi dari kiri ke kanan, dan akhirnya tambah/tolak dari kiri ke kanan.',rules:['Tanda sama pada darab/bahagi menghasilkan positif; tanda berbeza menghasilkan negatif.','Untuk tambah pecahan, samakan penyebut dahulu.','Menolak nombor negatif sama seperti menambah nombor positif.'],example:'−3 + 2 × 4 = −3 + 8 = 5'},
{code:'1.3',title:'Kuasa dan punca kuasa',body:'Kuasa dua bermaksud mendarab nombor dengan dirinya. Kuasa tiga ialah hasil darab tiga faktor yang sama. Punca kuasa ialah operasi songsang kepada kuasa.',rules:['a² = a × a; a³ = a × a × a.','√49 = 7 kerana 7² = 49.','∛(−27) = −3 kerana (−3)³ = −27.'],example:'(−4)² = 16, tetapi (−4)³ = −64.'}
]},
{id:2,icon:'×',color:'#2b956e',light:'#e3f5ec',field:'Nombor dan Operasi',title:'Faktor dan Gandaan',short:'Faktor & Gandaan',desc:'Cari faktor perdana, FSTB dan GSTK.',lessons:[
{code:'2.1',title:'Faktor dan FSTB',body:'Faktor membahagi suatu nombor tanpa baki. Nombor perdana mempunyai tepat dua faktor positif, iaitu 1 dan dirinya sendiri. FSTB ialah faktor sepunya terbesar.',rules:['1 bukan nombor perdana.','Pecahkan nombor kepada hasil darab faktor perdana.','Untuk FSTB, ambil faktor perdana sepunya pada kuasa terendah.'],example:'Faktor 12: 1, 2, 3, 4, 6, 12. FSTB(12,18) = 6.'},
{code:'2.2',title:'Gandaan dan GSTK',body:'Gandaan ialah hasil darab nombor dengan integer positif. GSTK ialah gandaan positif terkecil yang sama bagi dua atau lebih nombor.',rules:['Senaraikan gandaan kedua-dua nombor sehingga bertemu nilai sama.','Melalui pemfaktoran perdana, ambil semua faktor pada kuasa tertinggi.'],example:'Gandaan 4: 4, 8, 12…; gandaan 6: 6, 12…; GSTK = 12.'}
]},
{id:3,icon:':',color:'#d0791d',light:'#fff1da',field:'Perkaitan dan Algebra',title:'Nisbah, Kadar dan Perkadaran',short:'Nisbah & Kadar',desc:'Banding kuantiti dan selesaikan masalah harian.',lessons:[
{code:'3.1',title:'Nisbah',body:'Nisbah membandingkan dua atau lebih kuantiti. Susunan kuantiti penting. Samakan unit dahulu sebelum meringkaskan nisbah.',rules:['Ringkaskan semua terma dengan membahagi faktor sepunya.','Nisbah setara diperoleh dengan mendarab semua terma dengan nombor yang sama.','Untuk agihan, jumlahkan bahagian nisbah dahulu.'],example:'12 : 18 = 2 : 3 selepas dibahagi dengan 6.'},
{code:'3.2',title:'Kadar dan perkadaran',body:'Kadar membandingkan kuantiti berlainan unit. Perkadaran menyatakan dua nisbah yang setara.',rules:['Kadar seunit = jumlah kuantiti ÷ bilangan unit.','Jika a/b = c/d, maka ad = bc untuk penyebut bukan sifar.','Pastikan unit jawapan betul.'],example:'RM18 untuk 3 buku bersamaan RM6 seunit.'}
]},
{id:4,icon:'x',color:'#497bd5',light:'#e6efff',field:'Perkaitan dan Algebra',title:'Ungkapan Algebra',short:'Ungkapan Algebra',desc:'Gunakan pemboleh ubah dan sebutan sejenis.',lessons:[
{code:'4.1',title:'Pemboleh ubah dan ungkapan algebra',body:'Pemboleh ubah ialah lambang yang mewakili nombor. Pekali ialah nombor yang mendarab pemboleh ubah. Sebutan sejenis mempunyai pemboleh ubah dan kuasa yang sama.',rules:['3x + 2x = 5x, tetapi 3x + 2y tidak dapat digabungkan.','Gunakan hukum pengagihan: a(b + c) = ab + ac.','Untuk nilai ungkapan, gantikan pemboleh ubah dengan nilai diberi.','Bahagikan pekali jika membahagi sebutan sejenis.'],example:'2(x + 4) + x = 2x + 8 + x = 3x + 8.'}
]},
{id:5,icon:'=',color:'#b55384',light:'#fbe6f1',field:'Perkaitan dan Algebra',title:'Persamaan dan Ketaksamaan Linear dalam Satu Pemboleh Ubah',short:'Persamaan & Ketaksamaan',desc:'Cari nilai pemboleh ubah atau julat penyelesaian.',lessons:[
{code:'5.1',title:'Persamaan linear',body:'Persamaan ialah pernyataan bahawa dua ungkapan mempunyai nilai yang sama. Untuk menyelesaikan persamaan, asingkan pemboleh ubah dengan operasi songsang.',rules:['Lakukan operasi yang sama pada kedua-dua belah persamaan.','Semak dengan menggantikan nilai x kembali dalam persamaan asal.'],example:'3x + 2 = 14 → 3x = 12 → x = 4.'},
{code:'5.2',title:'Ketaksamaan linear',body:'Ketaksamaan membandingkan dua ungkapan menggunakan <, >, ≤ atau ≥. Penyelesaian boleh menjadi suatu julat nilai.',rules:['Tambah atau tolak nilai yang sama pada kedua-dua belah.','Apabila darab atau bahagi dengan nombor negatif, songsangkan tanda ketaksamaan.','Ketaksamaan serentak perlu memenuhi kedua-dua syarat.'],example:'−2x < 8 → x > −4.'}
]},
{id:6,icon:'∠',color:'#087e8c',light:'#dff4f4',field:'Sukatan dan Geometri',title:'Garis dan Sudut',short:'Garis & Sudut',desc:'Terokai hubungan sudut dan garis selari.',lessons:[
{code:'6.1',title:'Garis dan jenis sudut',body:'Garis lurus memanjang tanpa penghujung. Segmen garis mempunyai dua titik hujung. Dua garis selari tidak bersilang; garis serenjang bertemu pada 90°.',rules:['Sudut tirus: kurang daripada 90°; sudut tegak: 90°; sudut cakah: antara 90° dan 180°.','Sudut pada garis lurus berjumlah 180°; di sekeliling satu titik berjumlah 360°.','Sudut bertentangan bucu adalah sama. Dua bentuk kongruen sepadan dari segi bentuk dan saiz.'],example:'Jika satu sudut pada garis lurus ialah 65°, sudut bersebelahan ialah 115°.'},
{code:'6.2',title:'Sudut bagi garis selari dan rentas lintang',body:'Garis rentas lintang memotong dua garis. Jika kedua-dua garis itu selari, terdapat hubungan tetap antara sudut yang terbentuk.',rules:['Sudut sepadan sama.','Sudut selang-seli sama.','Sudut pedalaman pada sisi yang sama berjumlah 180°.'],example:'Sudut pedalaman sebelah sama: 70° + x = 180°, jadi x = 110°.'}
]},
{id:7,icon:'△',color:'#8b5acf',light:'#f0e7ff',field:'Sukatan dan Geometri',title:'Segi Tiga dan Sisi Empat',short:'Segi Tiga & Sisi Empat',desc:'Sudut, Pythagoras, perimeter dan luas.',lessons:[
{code:'7.1',title:'Segi tiga',body:'Segi tiga mempunyai tiga sisi. Ia boleh dikelaskan melalui panjang sisi atau jenis sudut.',rules:['Jumlah sudut pedalaman = 180°.','Sudut peluaran sama dengan jumlah dua sudut pedalaman bertentangan.','Luas segi tiga = ½ × tapak × tinggi serenjang.'],example:'Sudut 50° dan 60° memberikan sudut ketiga 70°.'},
{code:'7.2',title:'Teorem Pythagoras',body:'Dalam segi tiga bersudut tegak, kuasa dua hipotenus bersamaan jumlah kuasa dua dua sisi yang lain.',rules:['c² = a² + b², dengan c hipotenus (sisi terpanjang).','Untuk mencari sisi pendek, gunakan a² = c² − b².','Ambil punca kuasa dua positif untuk panjang.'],example:'a = 3, b = 4 → c² = 25 → c = 5.'},
{code:'7.3',title:'Sisi empat',body:'Sisi empat mempunyai empat sisi. Segi empat tepat, segi empat sama, rombus, segi empat selari dan trapezium mempunyai sifat tertentu.',rules:['Jumlah sudut pedalaman = 360°.','Perimeter ialah jumlah panjang semua sisi.','Luas segi empat tepat = panjang × lebar; luas segi empat selari = tapak × tinggi.','Luas trapezium = ½ × jumlah sisi selari × tinggi.'],example:'Segi empat tepat 8 cm × 3 cm mempunyai luas 24 cm² dan perimeter 22 cm.'}
]},
{id:8,icon:'▥',color:'#417fbe',light:'#e5f1ff',field:'Statistik dan Kebarangkalian',title:'Pengendalian Data',short:'Pengendalian Data',desc:'Kumpul, wakilkan dan tafsir maklumat.',lessons:[
{code:'8.1',title:'Pengendalian dan analisis data',body:'Data boleh dikumpulkan melalui pemerhatian, ukuran atau tinjauan. Susun data dalam jadual kekerapan dan pilih perwakilan sesuai seperti carta palang, piktograf atau graf garis.',rules:['Kekerapan ialah bilangan kejadian untuk setiap kategori atau nilai.','Min = jumlah semua nilai ÷ bilangan nilai; median ialah nilai tengah selepas disusun.','Mod ialah nilai paling kerap; julat = nilai terbesar − nilai terkecil.','Baca tajuk, label paksi dan skala sebelum membuat kesimpulan.'],example:'Data 2, 3, 3, 6: min = 3.5, median = 3, mod = 3, julat = 4.'}
]}
];

const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const choose=a=>a[rand(0,a.length-1)];
export const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const lcm=(a,b)=>Math.abs(a*b)/gcd(a,b);
const sgn=n=>n<0?'('+n+')':String(n);
function q(ch,code,topic,prompt,answer,steps,opts={}){return {ch,code,topic,prompt,answer:String(answer),steps,kind:opts.kind||'number',hint:opts.hint||steps[0][0],unit:opts.unit||'',visual:opts.visual||null,relation:opts.relation||null,id:ch+'-'+code+'-'+prompt};}
const templates={
1:[
()=>{let a=rand(-30,20),b=rand(-20,-2),c=rand(2,9);return q(1,'1.2','Integer', 'Hitung '+a+' − ('+b+') × '+c+'.', a-b*c,[['Darab dahulu',b+' × '+c+' = '+b*c],['Tolak nombor negatif',a+' − ('+b*c+') = '+a+' + '+(-b*c)],['Hitung hasil',a+' + '+(-b*c)+' = '+(a-b*c)]],{hint:'Ikut tertib operasi: darab sebelum tolak.'});},
()=>{let b=choose([2,3,4,5,6,8,10]),a=rand(1,b-1),c=rand(1,b-1),g=gcd(c-a,b),ans=(c-a)/g+'/'+b/g;return q(1,'1.2','Pecahan nisbah','Hitung −'+a+'/'+b+' + '+c+'/'+b+'.', (c-a)/b,[['Penyebut sudah sama','('+(-a)+' + '+c+') / '+b],['Tambah pengangka', (c-a)+'/'+b],['Ringkaskan',ans]],{hint:'Kekalkan penyebut dan tambah pengangka.'});},
()=>{let n=choose([2,3,5,6,7,10,11,13,17,19,21,23,29]);return q(1,'1.1','Jenis nombor','Adakah √'+n+' nombor nisbah atau tak nisbah?','tak nisbah',[['Semak kuasa dua sempurna',n+' bukan kuasa dua sempurna'],['Tentukan jenis','√'+n+' ialah nombor tak nisbah']],{kind:'text',hint:'Adakah punca nombor itu menghasilkan integer?'});},
()=>{let a=rand(2,15),b=rand(2,12);return q(1,'1.3','Kuasa dua','Hitung √'+(a*a)+' + '+b+'².',a+b*b,[['Cari punca kuasa dua','√'+(a*a)+' = '+a],['Kuasa dua',b+'² = '+b+' × '+b+' = '+b*b],['Tambah',a+' + '+b*b+' = '+(a+b*b)]]);},
()=>{let a=rand(2,9),b=rand(1,5);return q(1,'1.3','Kuasa tiga','Hitung ∛('+(-(a**3))+') + '+b+'³.',-a+b**3,[['Punca kuasa tiga','∛('+(-(a**3))+') = '+(-a)],['Kuasa tiga',b+'³ = '+b**3],['Tambah',(-a)+' + '+b**3+' = '+(-a+b**3)]]);},
()=>{let a=rand(-40,40)/10,b=rand(-30,30)/10;return q(1,'1.2','Perpuluhan','Hitung '+a.toFixed(1)+' + ('+b.toFixed(1)+').',+((a+b).toFixed(1)),[['Samakan kedudukan perpuluhan',a.toFixed(1)+' + ('+b.toFixed(1)+')'],['Hitung', (a+b).toFixed(1)]],{visual:{type:'numberline',a,b:a+b}});}
],
2:[
()=>{let g=rand(2,9),a=g*rand(2,9),b=g*rand(2,9);return q(2,'2.1','Faktor sepunya terbesar','Cari FSTB bagi '+a+' dan '+b+'.',gcd(a,b),[['Faktor bagi '+a,factors(a).join(', ')],['Faktor bagi '+b,factors(b).join(', ')],['Pilih faktor sepunya terbesar','FSTB = '+gcd(a,b)]]);},
()=>{let a=rand(3,15),b=rand(3,16),l=lcm(a,b);return q(2,'2.2','Gandaan sepunya terkecil','Cari GSTK bagi '+a+' dan '+b+'.',l,[['Gandaan '+a,Array.from({length:l/a},(_,i)=>a*(i+1)).join(', ')],['Gandaan '+b,Array.from({length:l/b},(_,i)=>b*(i+1)).join(', ')],['Gandaan positif sama pertama','GSTK = '+l]],{hint:'Tulis gandaan sehingga ada gandaan sama.'});},
()=>{let p=choose([2,3,5,7,11]),r=choose([2,3,5,7]),n=p*p*r,fs=[p,p,r].sort((a,b)=>a-b);return q(2,'2.1','Faktor perdana','Senaraikan faktor perdana bagi '+n+' (tanpa ulangan).',[...new Set(fs)].join(','),[['Pecahkan kepada faktor perdana',n+' = '+fs.join(' × ')],['Senaraikan tanpa ulangan',[...new Set(fs)].join(', ')]],{kind:'set',hint:'Bahagikan dengan nombor perdana yang paling kecil.'});},
()=>{let a=rand(2,9),b=rand(2,9),n=a*b;return q(2,'2.1','Faktor','Berapa bilangan faktor positif bagi '+n+'?',factors(n).length,[['Senaraikan faktor berpasangan',factors(n).join(', ')],['Kira semua faktor unik','Bilangan = '+factors(n).length]]);},
()=>{let a=rand(4,12),b=rand(5,15);return q(2,'2.2','Masalah GSTK','Bas A tiba setiap '+a+' minit dan bas B setiap '+b+' minit. Jika tiba serentak sekarang, selepas berapa minit kedua-duanya tiba serentak lagi?',lcm(a,b),[['Kenal pasti kaedah','Cari GSTK bagi '+a+' dan '+b],['Gunakan faktor sepunya','('+a+' × '+b+') / '+gcd(a,b)],['Hitung GSTK',lcm(a,b)+' minit']],{unit:'minit'});}
],
3:[
()=>{let a=rand(2,9),b=rand(2,9),g=rand(2,10),x=a*g,y=b*g,d=gcd(x,y);return q(3,'3.1','Nisbah termudah','Ringkaskan nisbah '+x+' : '+y+'.',x/d+':'+y/d,[['Cari faktor sepunya terbesar','FSTB = '+d],['Bahagikan kedua-dua bahagian','('+x+' ÷ '+d+') : ('+y+' ÷ '+d+')'],['Nisbah termudah',x/d+' : '+y/d]],{kind:'ratio'});},
()=>{let a=rand(1,5),b=rand(2,6),c=rand(2,7),g=rand(2,10),d=gcd(gcd(a*g,b*g),c*g);return q(3,'3.1','Nisbah tiga kuantiti','Ringkaskan '+a*g+' : '+b*g+' : '+c*g+'.',[a*g/d,b*g/d,c*g/d].join(':'),[['Cari faktor sepunya','FSTB = '+d],['Bahagi ketiga-tiga bahagian',[a*g,b*g,c*g].map(x=>x+' ÷ '+d).join(' : ')],['Nisbah termudah',[a*g/d,b*g/d,c*g/d].join(' : ')]],{kind:'ratio'});},
()=>{let a=rand(2,8),b=rand(2,9),k=rand(3,12);return q(3,'3.1','Agihan nisbah','Agihkan '+(a+b)*k+' biji guli kepada Ali dan Mei mengikut nisbah '+a+':'+b+'. Berapa biji Ali terima?',a*k,[['Jumlah bahagian',a+' + '+b+' = '+(a+b)],['Setiap bahagian',(a+b)*k+' ÷ '+(a+b)+' = '+k],['Bahagian Ali',a+' × '+k+' = '+a*k]],{unit:'biji'});},
()=>{let a=rand(2,9),b=rand(4,15);return q(3,'3.2','Kadar seunit',a+' buku berharga RM'+a*b+'. Berapa harga sebuah buku?',b,[['Cari harga seunit','Jumlah harga ÷ bilangan buku'],['Bahagi',a*b+' ÷ '+a+' = '+b],['Jawapan','RM'+b]],{unit:'RM'});},
()=>{let a=rand(2,7),b=rand(2,8),m=rand(2,6);return q(3,'3.2','Perkadaran','Jika '+a+' kg berharga RM'+a*b+', berapakah harga '+a*m+' kg?',a*m*b,[['Kadar seunit',a*b+' ÷ '+a+' = '+b],['Darab kuantiti baharu',a*m+' × '+b+' = '+a*m*b],['Jawapan','RM'+a*m*b]],{unit:'RM'});}
],
4:[
()=>{let a=rand(2,15),b=rand(2,15),c=rand(1,9);return q(4,'4.1','Sebutan sejenis','Permudahkan '+a+'x + '+b+'x − '+c+'x.',(a+b-c)+'x',[['Kumpulkan sebutan x','('+a+' + '+b+' − '+c+')x'],['Hitung pekali',(a+b-c)+'x']],{kind:'algebra'});},
()=>{let a=rand(2,9),b=rand(2,8),c=rand(1,9);return q(4,'4.1','Pengembangan','Kembangkan dan permudahkan '+a+'(x + '+b+') + '+c+'x.',(a+c)+'x+'+a*b,[['Guna hukum pengagihan',a+'x + '+a*b+' + '+c+'x'],['Gabungkan sebutan x',(a+c)+'x + '+a*b]],{kind:'algebra'});},
()=>{let a=rand(2,8),b=rand(2,10),n=rand(-5,8);return q(4,'4.1','Penggantian nilai','Jika x = '+n+', hitung '+a+'x + '+b+'.',a*n+b,[['Gantikan x',a+' × ('+n+') + '+b],['Darab dahulu',a*n+' + '+b],['Tambah',(a*n+b)+'']]);},
()=>{let a=rand(2,8),b=rand(2,8),c=rand(2,7);return q(4,'4.1','Pembahagian algebra','Permudahkan ('+a*b+'x + '+a*c+') ÷ '+a+'.',b+'x+'+c,[['Bahagikan kedua-dua sebutan',a*b+'x / '+a+' + '+a*c+' / '+a],['Ringkaskan',b+'x + '+c]],{kind:'algebra'});},
()=>{let a=rand(2,9),b=rand(2,9);return q(4,'4.1','Bentuk ungkapan','Tulis ungkapan untuk '+a+' kali x ditambah '+b+'.',a+'x+'+b,[['Darab x',a+'x'],['Tambah pemalar',a+'x + '+b]],{kind:'algebra'});}
],
5:[
()=>{let a=rand(2,10),x=rand(-8,15),b=rand(1,12),r=a*x+b;return q(5,'5.1','Persamaan linear','Selesaikan '+a+'x + '+b+' = '+r+'.',x,[['Tolak '+b+' pada kedua-dua belah',a+'x = '+r+' − '+b],['Ringkaskan',a+'x = '+(r-b)],['Bahagi kedua-dua belah dengan '+a,'x = '+x],['Semak',a+' × ('+x+') + '+b+' = '+r]],{relation:{type:'eq',root:x}});},
()=>{let a=rand(2,8),b=rand(2,10),x=rand(1,12),r=a*(x+b);return q(5,'5.1','Persamaan berkurung','Selesaikan '+a+'(x + '+b+') = '+r+'.',x,[['Bahagi kedua-dua belah dengan '+a,'x + '+b+' = '+r/a],['Tolak '+b,'x = '+(r/a)+' − '+b],['Jawapan','x = '+x]],{relation:{type:'eq',root:x}});},
()=>{let a=rand(2,9),b=rand(1,10),x=rand(-7,8),r=a*x+b,op=choose(['<','>','≤','≥']);return q(5,'5.2','Ketaksamaan positif','Selesaikan '+a+'x + '+b+' '+op+' '+r+'.','x'+op+x,[['Tolak '+b,a+'x '+op+' '+(r-b)],['Bahagi dengan '+a+' (positif)','x '+op+' '+x]],{kind:'inequality',hint:'Tanda kekal jika dibahagi nombor positif.'});},
()=>{let a=rand(2,9),x=rand(-7,8),r=-a*x,op=choose(['<','>','≤','≥']),flip={'<':'>','>':'<','≤':'≥','≥':'≤'}[op];return q(5,'5.2','Ketaksamaan negatif','Selesaikan −'+a+'x '+op+' '+r+'.','x'+flip+x,[['Bahagi dengan nombor negatif','x '+flip+' ('+r+' ÷ '+(-a)+')'],['Songsangkan tanda dan ringkaskan','x '+flip+' '+x]],{kind:'inequality',hint:'Bahagi dengan negatif menyebabkan tanda ketaksamaan diterbalikkan.'});},
()=>{let a=rand(-8,3),b=rand(5,14),c=rand(1,5);return q(5,'5.2','Ketaksamaan serentak','Cari julat x jika '+(a+c)+' < x + '+c+' ≤ '+(b+c)+'.',a+'<x≤'+b,[['Tolak '+c+' di semua bahagian','('+(a+c)+' − '+c+') < x ≤ ('+(b+c)+' − '+c+')'],['Jawapan',a+' < x ≤ '+b]],{kind:'inequality'});}
],
6:[
()=>{let a=rand(25,155);return q(6,'6.1','Sudut garis lurus','Sudut A dan sudut B terletak bersebelahan pada satu garis lurus. Jika A = '+a+'°, cari B.',180-a,[['Jumlah sudut garis lurus','A + B = 180°'],['Gantikan nilai',a+' + B = 180°'],['Cari B','B = 180 − '+a+' = '+(180-a)+'°']],{unit:'°',visual:{type:'angle',angle:a}});},
()=>{let a=rand(40,120),b=rand(50,120);return q(6,'6.1','Sudut sekeliling titik','Tiga sudut pada satu titik ialah '+a+'°, '+b+'° dan x. Cari x.',360-a-b,[['Jumlah satu pusingan',a+' + '+b+' + x = 360°'],['Jumlah sudut diketahui',a+' + '+b+' = '+(a+b)],['Tolak','x = 360 − '+(a+b)+' = '+(360-a-b)+'°']],{unit:'°'});},
()=>{let a=rand(30,150);return q(6,'6.1','Sudut bertentangan bucu','Dua garis bersilang. Satu sudut ialah '+a+'°. Berapakah sudut bertentangan bucu?',a,[['Kenal pasti hubungan','Sudut bertentangan bucu adalah sama'],['Jawapan',a+'°']],{unit:'°'});},
()=>{let a=rand(30,150);return q(6,'6.2','Sudut selang-seli','Dua garis selari dipotong garis rentas lintang. Satu sudut selang-seli ialah '+a+'°. Cari sudut pasangannya.',a,[['Kenal pasti hubungan','Sudut selang-seli garis selari adalah sama'],['Jawapan',a+'°']],{unit:'°'});},
()=>{let a=rand(35,145);return q(6,'6.2','Sudut pedalaman','Dua sudut pedalaman pada sisi yang sama bagi garis selari ialah '+a+'° dan x. Cari x.',180-a,[['Jumlah sudut pedalaman sisi sama','x + '+a+' = 180°'],['Tolak',180+' − '+a+' = '+(180-a)+'°']],{unit:'°'});}
],
7:[
()=>{let a=rand(25,80),b=rand(25,85);return q(7,'7.1','Sudut segi tiga','Dua sudut sebuah segi tiga ialah '+a+'° dan '+b+'°. Cari sudut ketiga.',180-a-b,[['Jumlah sudut pedalaman','180°'],['Jumlah dua sudut',a+' + '+b+' = '+(a+b)],['Sudut ketiga','180 − '+(a+b)+' = '+(180-a-b)+'°']],{unit:'°',visual:{type:'triangle',labels:[a+'°',b+'°','?']}});},
()=>{let [a,b,c]=choose([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[9,12,15]]),k=rand(1,4);a*=k;b*=k;c*=k;return q(7,'7.2','Pythagoras hipotenus','Sebuah segi tiga bersudut tegak mempunyai sisi tegak '+a+' cm dan '+b+' cm. Cari hipotenus.',c,[['Gunakan Teorem Pythagoras','c² = '+a+'² + '+b+'²'],['Hitung kuasa dua','c² = '+a*a+' + '+b*b+' = '+c*c],['Ambil punca kuasa dua','c = √'+c*c+' = '+c+' cm']],{unit:'cm',visual:{type:'rightTriangle',labels:[a+' cm',b+' cm','?']}});},
()=>{let [a,b,c]=choose([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[9,12,15]]),k=rand(1,4);a*=k;b*=k;c*=k;return q(7,'7.2','Pythagoras sisi pendek','Hipotenus ialah '+c+' cm dan satu sisi tegak ialah '+a+' cm. Cari sisi tegak yang lain.',b,[['Susun formula','b² = c² − a²'],['Gantikan','b² = '+c*c+' − '+a*a+' = '+b*b],['Punca kuasa dua','b = '+b+' cm']],{unit:'cm',visual:{type:'rightTriangle',labels:[a+' cm','?',c+' cm']}});},
()=>{let a=rand(4,19),b=rand(3,12);return q(7,'7.3','Luas segi empat tepat','Cari luas segi empat tepat dengan panjang '+a+' cm dan lebar '+b+' cm.',a*b,[['Formula','Luas = panjang × lebar'],['Gantikan',a+' × '+b],['Jawapan',a*b+' cm²']],{unit:'cm²',visual:{type:'rectangle',labels:[a+' cm',b+' cm']}});},
()=>{let a=rand(4,19),b=rand(3,12);return q(7,'7.3','Perimeter segi empat tepat','Cari perimeter segi empat tepat dengan panjang '+a+' cm dan lebar '+b+' cm.',2*(a+b),[['Formula','Perimeter = 2 × (panjang + lebar)'],['Gantikan','2 × ('+a+' + '+b+')'],['Jawapan',2*(a+b)+' cm']],{unit:'cm',visual:{type:'rectangle',labels:[a+' cm',b+' cm']}});},
()=>{let a=rand(4,16),b=rand(4,16),h=rand(3,12);return q(7,'7.3','Luas trapezium','Sisi selari sebuah trapezium ialah '+a+' cm dan '+b+' cm. Tinggi '+h+' cm. Cari luas.',(a+b)*h/2,[['Gunakan formula','½ × (jumlah sisi selari) × tinggi'],['Gantikan','0.5 × ('+a+' + '+b+') × '+h],['Hitung',(a+b)*h/2+' cm²']],{unit:'cm²'});},
()=>{let a=rand(3,16),h=rand(3,15);return q(7,'7.1','Luas segi tiga','Tapak segi tiga ialah '+a+' cm dan tinggi serenjang '+h+' cm. Cari luas.',a*h/2,[['Formula','½ × tapak × tinggi'],['Gantikan','0.5 × '+a+' × '+h],['Hitung',a*h/2+' cm²']],{unit:'cm²'});}
],
8:[
()=>{let a=Array.from({length:5},()=>rand(2,25)),sum=a.reduce((x,y)=>x+y,0);return q(8,'8.1','Min','Cari min bagi data '+a.join(', ')+'.',sum/a.length,[['Jumlahkan semua nilai',a.join(' + ')+' = '+sum],['Bilangan nilai','n = '+a.length],['Bahagi',sum+' ÷ '+a.length+' = '+sum/a.length]]);},
()=>{let a=Array.from({length:5},()=>rand(1,30)),s=[...a].sort((a,b)=>a-b);return q(8,'8.1','Median','Cari median bagi data '+a.join(', ')+'.',s[2],[['Susun menaik',s.join(', ')],['Pilih kedudukan tengah','Nilai ketiga daripada lima data'],['Median',s[2]+'']]);},
()=>{let mode=rand(3,20),arr=[mode,mode,mode,mode+rand(1,5),mode-rand(1,2)];arr.sort(()=>Math.random()-.5);return q(8,'8.1','Mod','Cari mod bagi data '+arr.join(', ')+'.',mode,[['Kira kekerapan',mode+' muncul 3 kali'],['Nilai paling kerap','Mod = '+mode]]);},
()=>{let a=Array.from({length:5},()=>rand(1,35)),min=Math.min(...a),max=Math.max(...a);return q(8,'8.1','Julat','Cari julat bagi data '+a.join(', ')+'.',max-min,[['Kenal pasti nilai tertinggi dan terendah',max+' dan '+min],['Tolak',max+' − '+min+' = '+(max-min)]]);},
()=>{let a=rand(3,12),b=rand(3,12),c=rand(3,12);return q(8,'8.1','Tafsiran carta palang','Carta menunjukkan bilangan buku dibaca oleh tiga murid. Berapakah jumlah buku?',a+b+c,[['Baca setiap palang','A = '+a+', B = '+b+', C = '+c],['Jumlahkan',a+' + '+b+' + '+c+' = '+(a+b+c)]],{visual:{type:'bars',labels:['A','B','C'],values:[a,b,c]},unit:'buku'});},
()=>{let a=rand(3,10),b=rand(3,10),c=rand(3,10);return q(8,'8.1','Tafsiran kekerapan','Jadual kekerapan: Merah = '+a+', Biru = '+b+', Hijau = '+c+'. Berapakah jumlah responden?',a+b+c,[['Jumlah kekerapan',a+' + '+b+' + '+c],['Jawapan',a+b+c+' responden']],{unit:'responden'});}
]
};
function factors(n){return Array.from({length:n},(_,i)=>i+1).filter(x=>n%x===0);}
for(const chapter of chapters){chapter.form=1;chapter.number=chapter.id;chapter.curriculum='KP2027';}
chapters.push(...upperChapters); Object.assign(templates,upperTemplates);
export const templateCount=Object.values(templates).reduce((a,b)=>a+b.length,0);
export const chapterCounts=Object.fromEntries([1,2,3,4,5].map(f=>[f,chapters.filter(c=>c.form===f).length]));
function identify(q){if(q.visual)q.id=q.id+'-'+JSON.stringify(q.visual);return q;}
export function generatePracticeSet(ch,code=null,seen=new Set(),count=10){
  if(!templates[ch])throw Error('Tajuk tidak sah');
  const candidates=templates[ch].filter(fn=>!code||fn().code===code);
  if(!candidates.length)throw Error('Subtopik tidak sah');
  const set=[],local=new Set();
  let order=[];
  const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rand(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
  for(let n=0;n<count;n++){
    if(!order.length)order=shuffle(candidates);
    const preferred=order.pop(),pool=[preferred,...shuffle(candidates)];
    let picked=null, fallback=null;
    for(let j=0;j<150;j++){
      const q=identify((j<30?preferred:pool[j%pool.length])());
      if(local.has(q.id))continue;
      if(!fallback)fallback=q;
      if(!seen.has(q.id)){picked=q;break;}
    }
    picked=picked||fallback;
    if(!picked)throw Error('Tidak cukup variasi soalan yang unik');
    set.push(picked);local.add(picked.id);seen.add(picked.id);
  }
  return set;
}

export function generateQuestion(ch,code=null,seen=new Set()){
  if(!templates[ch]) throw Error('Tajuk tidak sah');
  let last;
  for(let i=0;i<250;i++){
    last=identify(choose(templates[ch])());
    if((!code||last.code===code)&&!seen.has(last.id)){seen.add(last.id);return last;}
  }
  // A small subset of question types has finite combinations; permit reuse only after attempts.
  if(code){for(let i=0;i<200;i++){last=identify(choose(templates[ch])());if(last.code===code)return last;}}
  return last;
}

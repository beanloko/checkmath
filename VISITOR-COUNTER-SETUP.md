# CheckMath v3.6 — Kaunter kunjungan
Kaunter di bahagian atas menunjukkan jumlah sesi pelayar yang direkodkan sejak pengaktifan. Ia bukan jumlah individu unik, jumlah pengguna aktif atau jumlah sepanjang hayat laman. Satu sesi tab biasanya dikira sekali (muat semula tidak menambah jumlah); tab/peranti lain boleh menambah jumlah. Kaunter tidak menyimpan nama, e-mel, ID pelajar atau rekod kunjungan setiap individu.

## Pengaktifan
1. Buka Firebase Console projek checkmath-d05a0 > Firestore Database > Rules.
2. Jika peraturan aktif ialah peraturan CheckMath v3.6 asal sahaja, terbitkan kandungan firestore-v36.rules yang dikemas kini. Jika ada peraturan lain (termasuk v3.7), jangan gantikan keseluruhannya. Salin blok khusus dalam visitor-counter.rules.txt ke dalam match /databases/{database}/documents yang sedia ada. Jangan kekalkan peraturan wildcard yang membenarkan akses luas.
3. Tekan Publish. Buka CheckMath. Dokumen checkmathStats/visitors akan dicipta secara automatik semasa lawatan pertama. Tiada konfigurasi Google Login tambahan diperlukan. Jika belum ada pangkalan data, cipta pangkalan data Firestore dalam production mode dahulu.
4. Muat semula tab yang sama: jumlah tidak sepatutnya meningkat disebabkan tab itu. Buka sesi baharu: jumlah meningkat satu. Lawatan orang lain boleh menambah jumlah serentak.
5. Jika Firestore belum dikonfigurasi atau luar talian, kaunter memaparkan Belum tersedia, bukan nombor palsu.

## Had
Peraturan mengehadkan penulisan awam kepada kenaikan tepat satu pada satu medan agregat sahaja; pengunjung tidak boleh menetapkan angka sembarangan, menurunkan kiraan atau memadam dokumen melalui peraturan ini. Namun ia bukan sistem antispam: klien automatik boleh menambah berkali-kali, dan penggunaan Firebase tertakluk kepada kuota. Pantau penggunaan; untuk statistik yang tahan manipulasi perlukan sumber trafik pelayan atau fungsi pelayan dengan kawalan penyalahgunaan. Kaunter tidak mengubah peraturan portal guru.

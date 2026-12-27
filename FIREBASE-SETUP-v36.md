# CheckMath v3.6 — Konfigurasi Firebase
Projek: checkmath-d05a0. Google login untuk guru sahaja. Pelajar tidak memerlukan akaun atau menghantar data peribadi kepada Firebase.

1. Firebase Console > Authentication > Sign-in method: aktifkan Google dan pilih e-mel sokongan projek.
2. Authentication > Settings > Authorized domains: tambah `beanloko.github.io` dan `mathmate-t1-beanloko.glisteningmackerel32.chatgpt.site` jika kedua-dua aplikasi digunakan. Jangan tambah domain lain.
3. Firestore Database: cipta pangkalan data default dalam mod production jika belum ada. Jangan gunakan test mode. Jika pangkalan data telah ada, kekalkan peraturan koleksi lain.
4. Firestore > Rules: gabungkan blok fungsi dan match khusus CheckMath daripada `firestore-v36.rules` ke dalam rules sedia ada. Jika projek baru dan tiada koleksi lain, fail lengkap boleh diterbitkan.
5. Uji menggunakan akaun Google guru sendiri melalui teacher.html; jangan gunakan data murid. Soalan asli boleh diterbitkan selepas validasi. Akaun Google ialah identiti log masuk, bukan bukti seseorang guru. Identiti guru tidak dipaparkan kepada pelajar. Firebase menyimpan UID pemilik sahaja dalam dokumen awam; e-mel dan nama tidak disalin ke dokumen.
6. Tetapkan amaran penggunaan/kuota dalam konsol Firebase, dan semak bank soalan secara berkala. Penerbitan automatik tidak menyemak kebenaran fakta atau status profesional guru. Tarik balik soalan sendiri di portal atau hapuskan soalan yang tidak sesuai di Firebase Console.
7. Untuk ujian objektif, masukkan empat pilihan dengan tepat satu jawapan betul. Soalan guru menggantikan sehingga tiga soalan bebas dengan bab dan format sepadan dalam kertas baharu, mengekalkan markah. Kertas yang sudah dibuka tidak berubah. Set latihan baharu memasukkan sehingga tiga soalan guru jika tersedia. Jika bank tidak dapat diakses, latihan asal terus berfungsi.

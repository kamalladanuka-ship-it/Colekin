# Colekin — Rekomendasi Fitur, Kritik, dan Optimasi Produk

**Dokumen strategi produk & UX**  
**Versi:** 1.0  
**Tanggal:** 27 Desember 2026

---

## 1. Tujuan dokumen

Dokumen ini menjadi acuan untuk menentukan fitur apa yang perlu dimiliki Colekin, apa yang perlu dikritisi, bagian mana yang harus dioptimalkan, dan urutan pengerjaannya.

Rekomendasi disusun berdasarkan konsep dan identitas produk yang dijelaskan pemilik proyek. Dokumen ini **bukan hasil audit teknis atau pengujian langsung website**. Karena itu:

- **Fakta produk** berarti hal yang sudah dijelaskan sebagai bagian dari konsep Colekin.
- **Risiko/hipotesis** berarti potensi masalah yang perlu diperiksa.
- **Rekomendasi** berarti usulan perbaikan, bukan klaim bahwa fitur tersebut sudah tersedia atau belum tersedia.
- Sebelum implementasi, cocokkan setiap rekomendasi dengan kondisi website, database, dan alur yang benar-benar ada.

## 2. Ringkasan produk dan prinsip utama

Colekin adalah aplikasi web untuk check-in misi harian bersama teman atau grup kecil. Anggota menjalankan misi yang disepakati, melakukan check-in setelah selesai, melihat perkembangan anggota lain, dan saling mengingatkan melalui fitur **colek**—termasuk dengan bantuan WhatsApp.

Masalah yang ingin diselesaikan bukan sekadar lupa mencatat kebiasaan. Masalah utamanya adalah sulit konsisten ketika menjalankan sesuatu sendirian, sementara alarm aplikasi mudah diabaikan dan grup chat tidak menyediakan gambaran progress yang jelas.

### Prinsip produk

> **Colekin bukan cuma mencatat kebiasaan. Colekin membantu teman benar-benar menjalankan komitmen bersama.**

Urutan nilai produk:

1. **Misi** memberi tujuan bersama.
2. **Check-in** mencatat penyelesaian.
3. **Visibilitas grup** membuat progress mudah dipahami.
4. **Colek** menghadirkan dorongan dari manusia.
5. **Streak, poin, dan rekap** memperkuat motivasi, bukan menggantikan nilai utama.
6. **Flashcard trivia** adalah hiburan tambahan, bukan alasan utama orang menggunakan Colekin.

### Siapa yang dilayani?

- Kelompok pertemanan.
- Mahasiswa.
- Komunitas kecil.
- Orang-orang yang ingin membangun kebiasaan bersama.

Colekin bukan aplikasi absensi kantor atau platform produktivitas enterprise.

---

## 3. Kritik produk paling penting

### Kritik 1 — Risiko Colekin terlihat seperti habit tracker biasa

**Masalah:** Jika pengalaman utama hanya membuat misi, mencatat check-in, dan melihat streak, pengguna bisa menganggap Colekin sama seperti aplikasi pelacak kebiasaan lain.

**Kenapa penting:** Fitur-fitur tersebut mudah ditiru. Nilai yang lebih khas adalah akuntabilitas antarteman melalui colek.

**Rekomendasi:**
- Tampilkan status anggota dengan jelas di sekitar misi hari ini.
- Buat tindakan colek mudah ditemukan ketika ada anggota yang belum check-in.
- Pastikan setiap alur utama menghubungkan misi, status, colek, dan penyelesaian.
- Hindari menempatkan streak atau leaderboard lebih dominan daripada misi dan interaksi anggota.

**Dampak yang diharapkan:** Pengguna memahami bahwa Colekin adalah tempat menjalankan komitmen bersama, bukan sekadar mencatat kebiasaan.

### Kritik 2 — Colek berisiko hanya menjadi tombol WhatsApp

**Masalah:** Tombol yang sekadar membuka WhatsApp belum tentu membentuk pengalaman pengingat yang berguna.

**Rekomendasi:**
- Tampilkan siapa yang belum check-in dan siapa yang bisa diingatkan.
- Sediakan pesan awal yang terasa personal, bukan pesan robotik.
- Beri kesempatan pengguna mengedit pesan sebelum mengirim.
- Jelaskan bahwa WhatsApp akan terbuka dan pengguna tetap perlu menekan tombol kirim.
- Setelah kembali ke Colekin, arahkan anggota ke misi yang perlu diselesaikan.
- Beri batas atau jeda pengingat agar tidak menjadi spam.
- Sediakan kontrol untuk mute, membatasi, atau melaporkan pengingat yang mengganggu.

**Dampak yang diharapkan:** Colek menjadi interaksi sosial yang membantu, bukan sekadar tautan keluar dari aplikasi.

### Kritik 3 — Check-in dapat kehilangan makna jika aturannya tidak jelas

**Masalah:** Check-in adalah sinyal bahwa misi sudah selesai. Jika aturan tidak jelas, anggota bisa memiliki pemahaman berbeda tentang apa arti “beres”.

**Rekomendasi:**
- Tetapkan aturan check-in saat misi dibuat.
- Untuk misi sederhana, gunakan check-in satu ketukan.
- Untuk misi yang membutuhkan bukti, jadikan bukti sebagai opsi atau aturan khusus—jangan mewajibkannya untuk semua misi.
- Catat waktu check-in.
- Tentukan apakah check-in bisa dibatalkan atau dikoreksi.
- Jelaskan apakah misi harian berlaku berdasarkan zona waktu grup atau zona waktu masing-masing anggota.

**Dampak yang diharapkan:** Progress lebih dapat dipercaya tanpa membuat check-in terasa seperti pekerjaan administrasi.

### Kritik 4 — Tekanan sosial bisa berubah menjadi rasa malu

**Masalah:** Status “belum” yang terlihat dapat membantu akuntabilitas, tetapi juga berpotensi membuat anggota merasa dipermalukan atau diserang.

**Rekomendasi:**
- Gunakan bahasa yang tegas tetapi tidak menghina.
- Hindari pesan publik yang mempermalukan anggota.
- Sediakan pengaturan privasi dan preferensi pengingat.
- Batasi jumlah colek per anggota dalam periode tertentu.
- Beri opsi jeda, keluar dari misi, atau meminta bantuan.
- Buat aturan grup yang disepakati anggota.

**Dampak yang diharapkan:** Colekin tetap terasa seperti dukungan antarteman, bukan alat mengawasi atau mempermalukan.

### Kritik 5 — Aktivasi grup lebih penting daripada jumlah akun

**Masalah:** Colekin membutuhkan partisipasi lebih dari satu orang. Satu pengguna yang membuat akun tetapi tidak berhasil mengajak teman belum merasakan nilai utama produk.

**Rekomendasi:**
- Pendekkan proses membuat grup.
- Buat undangan yang menjelaskan siapa pengundang, nama grup, misi, dan alasan bergabung.
- Tampilkan status undangan: terkirim, dibuka, bergabung (jika datanya tersedia).
- Beri grup contoh misi agar tidak bingung memulai.
- Arahkan pengguna baru ke tindakan pertama yang jelas.

**Dampak yang diharapkan:** Lebih banyak grup mencapai momen ketika beberapa anggota benar-benar melakukan check-in.

### Kritik 6 — Gamifikasi berisiko mengambil alih tujuan

**Masalah:** Streak, poin, leaderboard, dan hadiah bisa menjadi pusat perhatian meskipun tujuan utama Colekin adalah menyelesaikan misi bersama.

**Rekomendasi:**
- Tampilkan gamifikasi setelah misi dan status anggota.
- Beri arti yang jelas pada poin; jangan menambah angka tanpa konsekuensi atau manfaat.
- Jadikan leaderboard opsional untuk grup yang menyukainya.
- Jangan menghukum pengguna secara berlebihan ketika melewatkan satu hari.
- Gunakan rekap untuk menunjukkan kebiasaan dan kemajuan, bukan sekadar peringkat.

**Dampak yang diharapkan:** Gamifikasi memperkuat motivasi tanpa mengubah Colekin menjadi kompetisi yang melelahkan.

---

## 4. Fitur yang perlu dimiliki Colekin

Daftar berikut adalah rekomendasi kebutuhan produk. Status “inti” berarti penting bagi konsep Colekin, bukan pernyataan bahwa fitur tersebut belum ada di website.

### A. Fitur inti — harus menjadi fondasi

| Fitur | Fungsi | Rekomendasi UX dan aturan |
|---|---|---|
| Buat grup | Membentuk ruang komitmen bersama | Nama grup dan pengaturan dasar saja untuk mulai; pengaturan lanjutan belakangan |
| Undang anggota | Membawa teman masuk ke grup | Tautan undangan dengan konteks grup dan misi |
| Terima/tolak undangan | Mengontrol keanggotaan | Jelaskan siapa yang mengundang dan apa yang akan diikuti |
| Buat misi | Menentukan tujuan grup | Nama misi, deskripsi singkat, jadwal/periode, dan aturan selesai |
| Misi hari ini | Menampilkan fokus utama | Satu fokus yang jelas; jangan membuat pengguna mencari-cari misi aktif |
| Check-in | Mencatat misi selesai | Satu tindakan utama, konfirmasi yang jelas, waktu tercatat |
| Status anggota | Melihat siapa sudah/belum selesai | Status mudah dibaca dan diperbarui; tampilkan waktu pembaruan jika relevan |
| Colek anggota | Mengingatkan teman | Pesan personal, dapat diedit, batas frekuensi, dan status tindakan yang jujur |
| Riwayat aktivitas | Memahami kejadian di grup | Tampilkan check-in dan colek yang relevan, bukan feed ramai tanpa fungsi |
| Pengaturan grup | Menjaga kendali grup | Kelola anggota, aturan misi, pengingat, dan keluar grup |

### B. Fitur pendukung — penting setelah fondasi stabil

| Fitur | Fungsi | Batasan yang disarankan |
|---|---|---|
| Streak | Menunjukkan konsistensi | Jangan menjadi indikator utama keberhasilan |
| Poin | Memberi penguatan ringan | Definisikan cara memperoleh dan kegunaannya |
| Rekap mingguan | Membantu grup melihat perkembangan | Fokus pada misi selesai, partisipasi, dan pola; hindari mempermalukan anggota |
| Pengingat preferensi | Membantu anggota mengatur pengingat | Bisa dimatikan atau diatur; jangan spam |
| Template misi | Memudahkan grup memulai | Template hanya titik awal, bukan memaksa semua grup sama |
| Pengaturan zona waktu | Menjaga batas hari | Tentukan zona waktu yang konsisten untuk grup |
| Jeda misi | Mengakomodasi hari libur atau kondisi khusus | Aturan jeda terlihat dan dipahami semua anggota |

### C. Fitur eksperimen — jangan dikerjakan sebelum ada bukti kebutuhan

- Leaderboard.
- Tantangan antarkelompok.
- Sistem hadiah atau ekonomi poin yang kompleks.
- Flashcard trivia yang lebih luas.
- Kustomisasi visual grup yang mendalam.
- Integrasi tambahan di luar WhatsApp.

Fitur eksperimen perlu diuji pada grup nyata. Jangan menambahkannya hanya karena aplikasi lain memilikinya.

---

## 5. Rekomendasi alur utama pengguna

### Alur 1 — Pengguna membuat grup

1. Pengguna memilih **Buat grup**.
2. Mengisi nama grup.
3. Membuat misi pertama atau memilih template.
4. Menentukan aturan sederhana: periode misi dan kapan check-in dihitung.
5. Mendapat tautan undangan.
6. Mengundang teman.
7. Grup mulai ketika misi dan anggota siap.

**Optimasi:** Jangan memaksa pengguna mengatur poin, leaderboard, warna, atau fitur lanjutan sebelum grup bisa dimulai.

### Alur 2 — Anggota bergabung

1. Membuka tautan undangan.
2. Melihat nama pengundang, nama grup, dan misi.
3. Memahami apa yang akan dilakukan bersama.
4. Bergabung atau menolak.
5. Setelah bergabung, langsung melihat misi aktif dan cara check-in.

**Optimasi:** Jangan membuat halaman undangan hanya berupa form login tanpa konteks. Berikan alasan yang jelas untuk bergabung.

### Alur 3 — Anggota menyelesaikan misi

1. Membuka halaman grup.
2. Melihat misi hari ini.
3. Menyelesaikan aktivitas di dunia nyata.
4. Menekan check-in.
5. Melihat konfirmasi bahwa status berubah menjadi beres.
6. Progress grup ikut diperbarui.

**Optimasi:** Check-in harus menjadi tindakan sederhana. Jangan meminta terlalu banyak input setelah pengguna selesai melakukan misi.

### Alur 4 — Teman melakukan colek

1. Melihat anggota yang belum check-in.
2. Memilih anggota yang ingin diingatkan.
3. Memilih atau menulis pesan.
4. Membuka WhatsApp dengan pesan yang sudah disiapkan.
5. Pengguna menekan kirim di WhatsApp.
6. Kembali ke Colekin untuk melanjutkan aktivitas.

**Optimasi:** Bedakan status “tautan WhatsApp dibuka” dari “pesan benar-benar terkirim”. Jangan menyatakan pesan terkirim jika aplikasi tidak menerima konfirmasi tersebut.

---

## 6. Optimasi UX dan struktur halaman

### A. Dashboard grup

Urutan informasi yang direkomendasikan:

1. Nama grup dan konteks singkat.
2. Misi hari ini sebagai fokus utama.
3. Progress grup.
4. Daftar anggota dan status check-in.
5. Tindakan colek untuk anggota yang belum selesai.
6. Aktivitas terbaru.
7. Streak, poin, dan rekap sebagai bagian sekunder.

**Hindari:**
- Banyak kartu statistik dengan bobot yang sama.
- Grafik yang tidak membantu tindakan.
- Tombol colek yang tidak jelas siapa penerimanya.
- Informasi penting tersembunyi di beberapa halaman.
- Data contoh yang terlihat seperti data pengguna sungguhan.

### B. Halaman misi

Harus menjawab dengan cepat:
- Apa misi yang harus dilakukan?
- Kapan misi berlaku?
- Apa syarat dianggap selesai?
- Bagaimana cara check-in?
- Siapa saja yang ikut?

Jangan membuat deskripsi misi terlalu panjang atau aturan tersembunyi.

### C. Daftar anggota

Setiap anggota idealnya memiliki:
- Nama dan identitas yang cukup untuk dikenali.
- Status misi.
- Waktu check-in jika sudah selesai.
- Tindakan yang relevan jika belum selesai.

Gunakan label yang konsisten: **Beres**, **Belum**, atau status lain yang benar-benar didefinisikan. Jangan memakai merah untuk semua status belum; sesuai identitas Colekin, merah hanya untuk kondisi bolos yang memang memenuhi aturan dan tindakan keluar grup.

### D. Navigasi

Usulan struktur sederhana:
- **Grup/Misi:** tempat menjalankan aktivitas harian.
- **Aktivitas/Rekap:** melihat kejadian dan perkembangan.
- **Anggota:** mengelola partisipasi.
- **Pengaturan:** aturan, privasi, dan preferensi.

Jangan membuat tab terpisah untuk setiap fitur kecil. Struktur akhir harus mengikuti kebutuhan nyata dari website dan hasil pengujian.

### E. Mobile-first

Prioritaskan:
- Misi dan tombol check-in terlihat tanpa banyak scroll.
- Tombol utama mudah dijangkau.
- Status anggota terbaca di layar kecil.
- Tidak ada tabel lebar yang memaksa scroll horizontal.
- Dialog dan menu nyaman disentuh.
- Teks dan kontras mudah dibaca.
- Loading, error, dan kondisi offline memiliki pesan yang jelas.

---

## 7. Sistem colek: spesifikasi perilaku yang disarankan

Colek adalah pembeda Colekin. Karena itu, perilakunya harus dirancang lebih serius daripada sekadar tombol.

### Prinsip

- Pengingat harus terasa datang dari teman.
- Pengguna tetap mengendalikan pesan yang dikirim.
- Pengingat tidak boleh menjadi spam atau alat perundungan.
- Sistem harus jujur mengenai apa yang berhasil dilakukan.

### Kebutuhan minimum

1. Pilih penerima colek secara eksplisit.
2. Sediakan template pesan yang dapat diedit.
3. Tampilkan pratinjau sebelum berpindah ke WhatsApp.
4. Batasi colek berulang dalam jangka waktu tertentu.
5. Berikan preferensi mute atau pembatasan.
6. Catat tindakan colek di aktivitas grup hanya jika pencatatan tersebut memang tersedia dan sesuai privasi.
7. Jangan menyebut pesan terkirim tanpa konfirmasi yang dapat dipercaya.

### Contoh gaya pesan

- “Woy, misi hari ini belum kelar. Yuk, diselesaiin bareng!”
- “Gue udah check-in nih. Giliran lo, jangan lupa misi hari ini.”
- “Masih ada waktu buat beresin misi hari ini. Semangat!”

Hindari template yang menghina, mengancam, atau mempermalukan penerima.

---

## 8. Aturan produk yang perlu diputuskan sebelum pengembangan

Beberapa hal ini tidak boleh dibiarkan ambigu.

### Misi dan periode

- Apakah satu grup hanya boleh memiliki satu misi aktif pada satu waktu?
- Apakah misi berganti otomatis setiap hari atau ditentukan admin?
- Apakah grup dapat memilih hari libur?
- Bagaimana jika misi diedit setelah sebagian anggota check-in?
- Apakah misi punya jam batas atau hanya batas hari?

**Rekomendasi awal:** pertahankan satu misi utama per grup untuk satu periode agar fokus produk jelas. Perubahan misi harus memiliki riwayat atau pemberitahuan yang mudah dipahami.

### Check-in

- Apakah check-in bisa diedit?
- Apakah check-in terlambat tetap dihitung?
- Apakah bukti wajib untuk jenis misi tertentu?
- Apa yang terjadi jika koneksi terputus saat check-in?
- Bagaimana sistem menangani perbedaan zona waktu?

**Rekomendasi awal:** check-in biasa cukup satu ketukan. Tambahkan bukti hanya jika jenis misi benar-benar membutuhkannya.

### Status belum dan bolos

“Belum check-in” tidak selalu berarti “bolos”. Anggota mungkin belum sempat, sedang istirahat, atau memiliki kondisi khusus.

**Rekomendasi:** pisahkan status:
- Belum check-in: periode masih berjalan dan belum ada check-in.
- Beres: misi selesai dan sudah check-in.
- Terlewat/bolos: batas waktu sudah lewat dan aturan grup menyatakan misi tidak selesai.
- Izin/jeda: jika grup mendukung status ini.

Jangan memberi label bolos sebelum periode berakhir.

### Keanggotaan dan keamanan sosial

- Siapa yang bisa mengundang anggota?
- Siapa yang bisa mengubah atau menghapus misi?
- Bagaimana anggota keluar dari grup?
- Bagaimana menangani anggota yang mengirim colek berlebihan?
- Apakah grup bisa privat?
- Apa yang terjadi pada data anggota yang keluar?

**Rekomendasi:** sediakan peran dan izin yang sederhana, konfirmasi untuk tindakan destruktif, serta mekanisme mute/blokir/lapor yang sesuai kebutuhan.

---

## 9. Identitas visual dan microcopy

Ikuti identitas visual Colekin yang sudah ditentukan. Jangan mengganti palet dengan warna ungu atau palet generik lain.

| Token | Warna | Penggunaan |
|---|---|---|
| Action Orange | `#FF6B35` | Check-in, colek, tab aktif, aksi WhatsApp |
| Ink | `#14231A` | Teks dan garis |
| Cream | `#FFF6E9` | Latar utama |
| White | `#FFFFFF` | Surface dan kartu |
| Success Green | `#1F7A4D` | Status beres saja |
| Alert Red | Merah sesuai token final | Status bolos yang benar-benar berlaku dan aksi keluar grup |

### Aturan visual

- Oranye tidak boleh memenuhi semua elemen; gunakan untuk aksi penting.
- Hijau hanya menandakan beres.
- Merah tidak boleh menjadi dekorasi atau sinonim otomatis untuk “belum”.
- Krem dan putih menjaga suasana hangat.
- Tinta memberi kontras dan struktur.
- Doodle/stiker harus rapi dan punya fungsi ekspresif.
- Kartu dan chip menggunakan garis tipis.
- Bayangan dibatasi, terutama pada tombol utama.
- Api adalah motif streak, bukan logo.
- Logo mengarah ke simbol telunjuk mengetuk dan wordmark Colekin.

### Gaya bahasa

Bahasa harus akrab, singkat, dan terasa seperti teman. Hindari copy SaaS generik seperti “Tingkatkan produktivitas Anda” atau “Maksimalkan potensi harian”.

Contoh:
- CTA: “Bikin grup”
- Check-in: “Gue beres!”
- Colek: “Colek teman”
- Belum check-in: “Belum check-in”
- Konfirmasi: “Sip, misi lo tercatat.”
- Ajakan: “Ajak teman biar jalan bareng.”

Gunakan bahasa yang sesuai audiens dan jangan memaksa slang di setiap kalimat.

---

## 10. Prioritas pengembangan

### P0 — Fondasi yang harus benar

- [ ] Buat dan kelola grup.
- [ ] Undang dan terima anggota.
- [ ] Buat satu misi aktif untuk grup.
- [ ] Tampilkan misi hari ini.
- [ ] Check-in dan konfirmasi status.
- [ ] Status anggota terlihat dan tersinkron.
- [ ] Colek melalui WhatsApp dengan pesan yang bisa diedit.
- [ ] Aturan periode, batas waktu, dan zona waktu jelas.
- [ ] Pengaturan dasar grup dan keluar grup.
- [ ] Loading, error, dan kondisi jaringan ditangani.

**Kriteria selesai P0:** satu grup kecil dapat membuat misi, mengundang teman, melakukan check-in, melihat perubahan status, dan saling mengingatkan tanpa kebingungan atau data yang menyesatkan.

### P1 — Retensi dan kualitas pengalaman

- [ ] Riwayat aktivitas grup.
- [ ] Rekap mingguan.
- [ ] Streak sederhana.
- [ ] Poin dengan aturan yang transparan.
- [ ] Template misi.
- [ ] Preferensi pengingat.
- [ ] Jeda atau izin misi.
- [ ] Pengaturan privasi dan kontrol colek yang lebih baik.

**Kriteria selesai P1:** grup dapat menggunakan Colekin berulang kali dan memahami perkembangan mereka tanpa bergantung pada gamifikasi yang berlebihan.

### P2 — Eksperimen

- [ ] Leaderboard opsional.
- [ ] Tantangan antarkelompok.
- [ ] Flashcard trivia tambahan.
- [ ] Hadiah atau sistem poin lebih kompleks.
- [ ] Kustomisasi grup yang lebih luas.

**Kriteria lanjut P2:** ada bukti dari penggunaan nyata bahwa fitur tersebut meningkatkan partisipasi atau retensi tanpa mengganggu alur utama.

---

## 11. Metrik untuk mengetahui apakah Colekin berhasil

Jangan hanya menghitung jumlah akun terdaftar. Ukur apakah grup benar-benar menjalankan misi bersama.

| Metrik | Definisi yang disarankan | Kenapa penting |
|---|---|---|
| Group activation | Persentase grup baru yang memiliki misi aktif dan minimal sejumlah anggota bergabung | Mengukur apakah grup mencapai awal penggunaan |
| Invite conversion | Persentase undangan yang berujung pada anggota bergabung | Mengukur kualitas alur undangan |
| Group participation | Anggota aktif yang melakukan tindakan bermakna per grup | Mengukur apakah grup hidup |
| Check-in rate | Check-in valid dibanding anggota yang memenuhi syarat pada periode itu | Mengukur penyelesaian misi |
| Nudge-to-completion | Proporsi penerima colek yang kemudian check-in dalam jendela waktu tertentu | Indikator hubungan colek dan penyelesaian, bukan bukti sebab-akibat |
| Weekly group retention | Persentase grup yang masih menjalankan misi pada minggu berikutnya | Mengukur kebiasaan penggunaan |
| Mission completion | Proporsi misi grup yang mencapai target penyelesaian | Mengukur hasil inti produk |

### Catatan pengukuran

- Definisi “aktif”, “valid”, dan “selesai” harus ditetapkan sebelum mengukur.
- Jangan membandingkan grup dengan ukuran dan pola misi yang sangat berbeda tanpa segmentasi.
- Nudge-to-completion tidak membuktikan bahwa colek menyebabkan check-in; perlu eksperimen atau analisis lebih lanjut.
- Hindari mengoptimalkan angka check-in dengan cara yang membuat check-in palsu menjadi mudah.

---

## 12. Rencana validasi sebelum menambah fitur

Uji Colekin dengan kelompok kecil yang benar-benar menjalankan misi selama beberapa hari atau minggu.

### Hal yang perlu diamati

1. Apakah pembuat grup bisa membuat misi tanpa bantuan?
2. Apakah anggota undangan memahami alasan mereka diajak?
3. Apakah anggota tahu apa yang harus dilakukan hari ini?
4. Apakah mereka paham kapan boleh check-in?
5. Apakah status anggota mudah dimengerti?
6. Apakah colek terasa membantu atau mengganggu?
7. Apakah pengguna kembali ke grup pada hari berikutnya?
8. Apakah rekap dan streak benar-benar digunakan?

### Cara menjalankan pengujian

- Mulai dengan beberapa grup kecil, bukan survei besar.
- Minta mereka menjalankan misi nyata.
- Amati tindakan, bukan hanya pendapat.
- Catat titik pengguna berhenti, salah paham, atau meminta bantuan.
- Setelah pengujian, perbaiki hambatan terbesar sebelum menambah fitur.

Jangan mengklaim hasil pengujian sebelum pengujian benar-benar dilakukan.

---

## 13. Daftar keputusan yang masih perlu ditetapkan

Sebelum spesifikasi teknis final, pemilik produk perlu menetapkan:

1. Apakah satu grup hanya memiliki satu misi aktif pada satu waktu?
2. Bagaimana periode misi ditentukan: harian, mingguan, atau fleksibel?
3. Kapan status berubah dari “belum” menjadi “bolos”?
4. Apakah check-in dapat diedit atau dibatalkan?
5. Apakah bukti penyelesaian diperlukan untuk misi tertentu?
6. Siapa yang boleh membuat, mengubah, dan menghapus misi?
7. Bagaimana aturan colek: batas frekuensi, mute, dan izin anggota?
8. Apakah grup dapat mengatur hari libur atau jeda?
9. Zona waktu mana yang menjadi acuan grup?
10. Data apa yang tetap terlihat setelah anggota keluar?

Keputusan tersebut memengaruhi UX, backend, data model, dan aturan produk. Jangan menebak jawabannya ketika mulai implementasi.

---

## 14. Kesimpulan dan arah yang direkomendasikan

Colekin sebaiknya dikembangkan dengan urutan:

1. **Buat grup dan misi mudah dimulai.**
2. **Pastikan check-in sederhana dan dapat dipercaya.**
3. **Buat status anggota jelas dan selalu konsisten.**
4. **Matangkan colek sebagai pengingat antarmanusia yang aman dan tidak mengganggu.**
5. **Bangun alasan untuk kembali melalui aktivitas dan rekap.**
6. **Tambahkan streak, poin, leaderboard, dan hiburan hanya jika mendukung perilaku inti.**

### Prinsip keputusan fitur

Sebelum menyetujui fitur atau perubahan desain, tanyakan:

- Apakah ini membantu anggota menyelesaikan misi?
- Apakah ini membuat interaksi antarteman lebih berguna?
- Apakah ini mengurangi kebingungan atau langkah yang tidak perlu?
- Apakah manfaatnya sebanding dengan kompleksitas yang ditambahkan?
- Apakah ada bukti kebutuhan dari pengguna?

Jika tidak membantu tujuan inti, fitur tersebut tidak perlu menjadi prioritas.

> **Colekin bukan aplikasi yang membuat orang sibuk mengurus aplikasi. Colekin harus membantu teman saling menjaga komitmen dan benar-benar bergerak, satu misi demi satu misi.**

---

**Catatan akhir:** Dokumen ini adalah rekomendasi strategi dan UX berdasarkan deskripsi produk. Sebelum dijadikan tiket developer, lakukan audit terhadap implementasi Colekin yang aktual, tandai fitur yang sudah ada, periksa perilaku teknisnya, lalu ubah rekomendasi yang relevan menjadi spesifikasi dan acceptance criteria.

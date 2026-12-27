# Colekin — Dokumen Lengkap Project

*Versi dokumen: berdasarkan aplikasi live v1.07 (PROTOTYPE v1.07 · TEKS SOLO RAPI).*
*Tagline aplikasi: "Gerak dikit tiap hari, bareng temanmu." — pengingat yang nyolek balik.*

---

## 1. Apa itu Colekin?

Colekin adalah aplikasi web untuk **check-in misi harian bareng teman / grup kecil**.
Tiap grup punya satu misi hari ini (misalnya "Belajar fokus 25 menit", "Jalan sore bareng",
atau "Nongki bareng 1 jam"). Anggota yang sudah beres tinggal check-in; yang belum beres
kelihatan semua orang, dan bisa **dicolek** — diingatkan oleh teman-temannya sampai beres.

Nama **Colekin** berasal dari kata **"colek"**: menyentuh/menusuk pelan pakai jari telunjuk
untuk mengingatkan seseorang. Itu juga fitur khas dan inti produknya: pengingatnya datang
dari **manusia (teman)**, bukan dari alarm/bot aplikasi.

Pitch satu kalimat:

> *"Colekin — gerak dikit tiap hari, bareng temanmu, dan yang bolos pasti ketahuan."*

## 2. Latar Masalah

- **Niat sendirian gampang kendor.** Check-in harian atau misi pribadi sering bolong karena
  tidak ada yang mengawasi dan tidak ada konsekuensi sosial.
- **Pengingat aplikasi terasa kaku.** Alarm/notifikasi gampang di-*snooze* dan diabaikan,
  karena datang dari mesin, bukan dari orang yang kita kenal.
- **Grup chat tidak menunjukkan progress.** Di chat biasa tidak jelas siapa yang sudah beres
  dan siapa yang masih bolos; tidak ada rekap, tidak ada yang mengingatkan secara spesifik.
- **Hasilnya:** konsistensi harian (belajar, olahraga, ibadah, kebiasaan positif lain)
  sulit dibangun. Masalahnya bukan tidak tahu caranya — tapi tidak ada akuntabilitas
  sosial yang ringan dan menyenangkan.

## 3. Solusi yang Ditawarkan Colekin

Colekin menjawab masalah itu dengan **akuntabilitas sosial yang ringan**:

- Misi grup dan progress harian **terlihat semua anggota** — siapa beres, siapa bolos, langsung jelas.
- Fitur **colek**: teman yang bolos diingatkan oleh teman-temannya (termasuk lewat WhatsApp)
  sampai beres. Pengingat dari manusia terasa lebih kuat daripada alarm aplikasi.
- **Streak + poin + rekap grup** bikin konsisten terasa seperti permainan ringan,
  bukan kewajiban yang membebani.
- Flashcard trivia receh menemani momen menunggu tanpa menghilangkan tujuan utama aplikasi.

## 4. Cara Pakai (Alur Aplikasi)

Aplikasi punya 4 tahap, dinavigasi lewat menu bawah (Grup / Misi / Status):

### 4.1 Landing (tahap awal, sebelum punya grup)

- Penjelasan singkat Colekin + preview demo animasi (ini cuma contoh tampilan, bukan grup beneran).
- Tombol **"Gas sekarang"** / **"Buat grup challenge"** ke form pembuatan grup.
- Tab Gabung (pakai kode) dan Bikin (grup baru).

### 4.2 Grup (tahap 1)

**Membuat grup baru:**
- Nama grup (boleh dikosongkan, ada template instan: Kos Anti Mager, Skripsi Dicolek,
  Lari Pagi Club, Seminggu Tanpa Scroll).
- Nama kamu, misi pertama (preset chip atau ketik sendiri).
- **Durasi challenge**: Sekali acara / 3 / 7 / 14 / 30 hari / Tanpa challenge.
- **Taruhan si lelet**: wajib diisi kalau challenge aktif (ada pilihan chip taruhan lucu),
  tidak dipakai kalau tanpa challenge.

**Bergabung ke grup:** masukkan **kode grup 6 karakter** + nama kamu.

**Mode demo 1 HP:** data hanya tersimpan di perangkat ini (buat ngetes tanpa teman).

**Di dalam grup aktif:**
- Kode grup besar + tombol **"Undang via WA"** (utama, full-width), **Salin link**, dan **Share**.
- Satu HP satu nama — identitas di HP ini terkunci, tidak bisa ganti-ganti jadi orang lain.
- Kalau grup masih isi satu orang, banner undangan WA muncul paling atas.
- Kartu Challenge & taruhan (bisa diubah), dan Duel antar grup (masukkan kode grup lawan).
- Tombol **Keluar grup**.

### 4.3 Misi (tahap 2) — layar utama harian

Berisi, dari atas ke bawah:

1. **Misi hari ini** — judul misi, progress bar animasi (garis berjalan), statistik
   ("2 dari 4 orang udah beres (50%)"), dan countdown streak:
   - Sudah check-in: *"Streak aman hari ini ✓ · sisa waktu"*.
   - Belum: *"Sisa … — gas check-in sebelum putus!"* (di bawah 2 jam: *"gas check-in sekarang!"*).
2. **Tombol "Check-in buat saya"** besar — cara absen hari ini. Sebelum check-in,
   tombol di baris namamu sendiri di daftar anggota juga berfungsi sama.
3. Banner **"Kamu udah dicolek Nx …"** kalau kamu sedang dicolek teman, plus tombol
   **"Colek balik"** ke orang yang paling butuh dicolek.
4. **Ganti misi hari ini** — preset kegiatan, ketik misi sendiri, atau jadwalkan misi
   untuk nanti/besok (tanggal + jam).
5. **Siapa aja hari ini?** — daftar anggota:
   - Avatar, nama, **streak** (hari beruntun + persen), dan label kehadiran setelah streak:
     **Rajin** (check-in pagi), **Lelet** (check-in siang/malam), **Belum check-in**
     (hari ini belum, masih ada waktu), **Bolos** (kemarin juga tidak check-in — merah).
   - Orang yang sudah beres: label hijau **"Beres"**.
   - Orang lain yang belum beres: tombol **Colek**. Satu tap Colek = tercatat di server
     **dan** WhatsApp terbuka dengan pesan berlevel terbaru (santai → darurat sesuai
     jumlah colean). Ada jeda 15 detik per anggota supaya tidak bisa spam tap.
   - Di balik tombol **Detail**: poin, total beres, jumlah dicolek, badge gelar
     (mis. "Algojo colek"), dan 7 titik riwayat seminggu (✓ beres, ✗ bolos, cincin = hari ini).
   - Tambah anggota manual langsung dari sini.
6. **Api tim** — gambar api yang menyala sesuai jumlah anggota yang sudah beres hari ini,
   plus teks streak pribadimu (level api: abu-abu → oranye → … → biru penuh di 30 hari;
   tepat 1 hari streak tampil emas).
7. **Flashcard trivia "Rajin vs Mager"** — 36 kartu receh bertema Indonesia
   (ketuk untuk membalik, geser untuk ganti kartu, berganti sendiri tiap 7 detik
   selama terbuka). Cuma hiburan penutup, bukan inti aplikasi.

### 4.4 Status (tahap 3)

- **Rekap challenge** (kalau challenge aktif): juara, total check-in, paling banyak dicolek,
  algojo colek, taruhan + kandidat kena taruhan, bisa dibagikan ke WhatsApp.
- **Papan skor**: peringkat anggota berdasarkan poin dan streak.
- **Cara streak bekerja**: penjelasan freeze (1 hari bolong bisa dipulihkan) dan level api.
- **Status terakhir**: log aktivitas grup (siapa check-in, siapa dicolek, dll).

## 5. Aturan Main Inti

- **Satu misi sehari per grup.** Check-in tercatat per hari (zona waktu Asia/Jakarta);
  check-in di hari yang sama tidak menambah streak dua kali.
- **Streak** = hari beruntun check-in. 1 hari bolong bisa dipulihkan dengan *freeze*
  (anggota punya jatah freeze). Level api di 1 / 3 / 7 / 14 / 30 hari.
- **Poin** bertambah dari check-in dan dipakai untuk papan skor.
- **Colek** hanya bisa ke anggota yang belum beres, tidak bisa ke diri sendiri,
  dan tidak bisa ke yang sudah beres. Level colean naik: Colek santai → Mulai ganggu →
  Panik → Maluin → Darurat, dan teks WhatsApp-nya ikut mengeras.
- **Taruhan challenge** menentukan "hukuman lucu" si paling lelet di akhir periode challenge.
- **Satu HP satu nama**: identitas terkunci di perangkat setelah masuk grup.

## 6. Teknologi (ringkas, untuk yang teknis)

- **Frontend:** satu file `index.html` (HTML/CSS/JS), tanpa install — langsung jalan di browser HP.
  Font: Plus Jakarta Sans (teks) + Fredoka (judul/tombol), font khusus di dalam flashcard.
  Mode terang & gelap mengikuti sistem / pilihan pengguna.
- **Backend:** Cloudflare Worker (`worker.js`) + KV storage, diakses lewat API grup
  (buat grup, gabung, check-in, colek, misi, challenge, duel). `server.js` adalah mirror lokalnya.
- **Sinkronisasi:** perubahan teman muncul otomatis di HP lain (polling), tanpa akun/login —
  grup dipegang lewat kode 6 karakter dan link personal per anggota (untuk link check-in via WA).
- **Live di:** `colekin.kamalladanuka.workers.dev` (domain bawaan Cloudflare).

## 7. Identitas Visual

- **Warna aturan pakai:**
  - Oranye `#FF6B35` — khusus aksi (Check-in, Colek, tab aktif, WhatsApp).
  - Tinta `#14231A` — teks dan garis (termasuk teks di atas oranye).
  - Krem `#FFF6E9` & putih — latar, kartu, chip.
  - Hijau `#1F7A4D` — hanya status "Beres".
  - Merah — hanya "Bolos" beneran dan keluar grup.
- **Logo:** konsep telunjuk mengetuk (simbol "colek", sesuai nama) + wordmark "Colekin".
  Logo baru sedang dibuat di AI lain mengikuti `LOGO-BRIEF.md` / `LOGO-PROMPT.md` di repo ini.
  Api adalah motif fitur streak di dalam aplikasi, bukan logo.
- **Gaya:** playful, doodle stiker yang rapi; kartu/chip bergaris tipis, bayangan hanya di tombol utama.

## 8. Untuk Siapa

Grup teman, mahasiswa, dan komunitas kecil yang mau membangun kebiasaan bareng-bareng —
bukan untuk penggunaan korporat/enterprise.

## 9. Status & Roadmap

Urutan kerja project: **frontend → backend → DevOps.**

- ✅ **Frontend (selesai di permukaan):** seluruh tampilan & alur di atas sudah live (v1.07),
  termasuk audit bug/UX/warna terakhir. Status: masih **PROTOTYPE**.
- 🔜 **Backend:** token rahasia per anggota + validasi server (saat ini check-in masih
  berbasis memberId; cooldown colek masih di browser) supaya tidak bisa diakalin dari luar.
- 🔜 **DevOps:** domain sendiri, staging, dan monitoring. Aplikasi baru boleh naik ke
  produksi/v1 setelah staging siap dan ada grup beneran yang bertahan/mau membayar.
- 💡 **Monetisasi (rencana, belum dieksekusi):** inti gratis; Pro per grup
  (±Rp15–25rb/bulan patungan), pembayaran manual QRIS dulu; iklan nanti hanya di akhir
  alur yang aman, tidak pernah di tombol check-in/stepper/modal.

## 10. Istilah Cepat

| Istilah | Arti |
|---|---|
| Misi | Satu kegiatan harian grup yang harus dibereskan hari itu |
| Check-in | Tanda kamu sudah membereskan misi hari ini |
| Colek | Mengingatkan teman yang belum beres (tercatat + bisa via WhatsApp) |
| Streak | Hari beruntun kamu berhasil check-in |
| Freeze | Jatah pemulihan saat 1 hari bolong |
| Taruhan | Hukuman lucu si paling lelet saat challenge selesai |
| Duel | Adu konsistensi antar dua grup |
| Rajin / Lelet | Label check-in pagi / check-in siang-malam |
| Belum check-in / Bolos | Belum hari ini (masih ada waktu) / kemarin juga bolong |

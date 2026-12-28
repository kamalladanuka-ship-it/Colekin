# SambatKos — Resume Project / Handoff

> Dokumen ini untuk dipindahkan ke sesi atau project SambatKos yang baru.
>
> SambatKos harus punya repository GitHub terpisah dari Colekin.
>
> **Status awal dokumen ini:** Planned — konsep dan wireframe statis, belum implementasi, deploy, atau push dari sesi lama.
>
> **Update sesi 2026-12-28 (branch `arena/963663e4-colekin`):** resume asli dari sesi lama di bawah ini disimpan apa adanya sebagai sumber kebenaran. Keputusan stack/schema/API sudah dikunci di `PRD-TEKNIS.md`, frontend demo lokal sudah diselaraskan ke spek ini di `index.html` (v0.2), backend Worker+KV sudah disiapkan di `worker.js` + `wrangler.toml`, dan folder ini disiapkan untuk dipisahkan menjadi repo GitHub SambatKos sendiri. **Status: implementasi MVP berjalan — belum deploy.** File `SAMBATKOS-WIREFRAME.html` dari sesi lama **belum ditemukan** di repo/sesi ini; wireframe perlu di-upload owner kalau masih ada, atau digantikan implementasi v0.2 ini.

**Tanggal:** 28 Desember 2026

**Nama kerja:** SambatKos (belum final)

## 1. Ringkasan

SambatKos adalah papan laporan privat untuk satu kos atau rumah bersama. Anggota menulis masalah dengan kategori yang jelas, anggota lain bisa memberi tanda “sama-sama mengalami”, dan pengurus kos memperbarui status penanganan. Tujuannya: masalah tidak hilang di chat dan tidak berubah menjadi ajang saling menyerang.

## 2. Target dan asumsi awal

- **Target user:** penghuni kos atau rumah bersama.
- **Moderator:** pengurus kos yang mengatur status dan moderasi.
- **Platform:** web responsif, mobile-first.
- **Asumsi MVP:** satu ruang kos privat, autentikasi sederhana, nama samaran, tanpa notifikasi.
- **Belum diketahui:** kebutuhan banyak kos, opsi anonim di dalam ruang, dan notifikasi.
- **Repo GitHub:** targetnya repo terpisah dari Colekin; dari sesi ini belum dibuat atau di-push.

## 3. Masalah dan solusi

Masalah kos sering tersebar di chat, terlupakan, atau berubah menjadi persoalan personal. SambatKos memberi satu tempat untuk mencatat masalah, menunjukkan dukungan dari anggota lain, dan melacak status sampai selesai.

## 4. Alur utama

1. Anggota membuka ruang kos.
2. Anggota membuat laporan dengan kategori, judul, dan cerita singkat.
3. Anggota lain melihat laporan dan memberi vote “sama-sama mengalami”.
4. Moderator mengubah status laporan.
5. Semua anggota melihat status dan waktu pembaruan.

## 5. Scope

| Bagian | Isi |
|---|---|
| MVP | Satu ruang kos privat; autentikasi sederhana; buat/lihat laporan; filter kategori/status; vote satu kali per anggota; status oleh moderator; laporkan atau hapus konten. |
| Next | Tautan undangan, rekap mingguan, pengaturan ruang, notifikasi. |
| Out of scope | Feed publik, pembayaran, AI, aplikasi native, posting anonim publik, chat. |

## 6. Peran dan aturan inti

| Peran | Bisa |
|---|---|
| Anggota | Membuat laporan, melihat laporan ruang, vote/batal vote, melaporkan konten. |
| Moderator | Semua aksi anggota, mengubah status, menghapus konten yang melanggar. |

- Judul, kategori, dan cerita wajib; batas panjang akan ditentukan saat implementasi.
- Jangan meminta atau menampilkan alamat, nomor HP, atau data pribadi.
- Gunakan nama samaran; laporan hanya terlihat oleh anggota ruang.
- Vote hanya satu per anggota per laporan dan bisa dibatalkan.
- Status MVP: **Baru**, **Dalam proses**, **Selesai**. Status hanya diubah moderator dan tercatat waktunya.
- Konten yang menyerang pribadi dapat dilaporkan dan dihapus oleh moderator.

## 7. Arah visual dan teks

- Konsep: **papan kos yang rapi dan santai**, bukan forum toksik.
- Warna: slate gelap untuk teks, abu-abu dingin untuk permukaan, teal untuk aksi utama, amber untuk status.
- Font: sans-serif untuk UI; monospace opsional untuk timestamp.
- Layout: mobile-first; desktop memakai sidebar + feed; satu tombol utama “Buat sambatan”.
- Copy form dan status bersifat langsung serta jelas.

Contoh copy:

- CTA: `Buat sambatan`
- Empty: `Belum ada sambatan. Kalau ada masalah di kos, mulai dari sini.`
- Peringatan: `Jangan tulis alamat, nomor HP, atau data pribadi.`
- Error: `Judul wajib diisi. Lengkapi bagian yang masih kosong.`

## 8. Wireframe awal

Wireframe statis sudah disusun di sesi lama sebagai `SAMBATKOS-WIREFRAME.html`. Isinya empat layar:

1. Beranda desktop: sidebar, filter, ringkasan, dan daftar laporan.
2. Beranda mobile: aksi utama, filter, dan kartu laporan.
3. Formulir laporan mobile: kategori, judul, cerita, nama samaran, peringatan data pribadi.
4. Detail laporan: vote, status, timeline, dan kontrol moderator.

Semua nama, angka, dan isi laporan di wireframe adalah contoh, bukan data produk.

## 9. Data dan teknis

- Stack, database, penyedia autentikasi, dan URL repo belum diputuskan. *(Diperbarui sesi ini → lihat `PRD-TEKNIS.md`: frontend vanilla + Cloudflare Worker + KV, auth kode ruang + token anggota.)*
- Data inti yang perlu dirancang: ruang, anggota, laporan, vote, dan riwayat/status laporan.
- Jangan menganggap stack atau schema sudah dipilih. *(Diperbarui sesi ini → keputusan sudah diambil di `PRD-TEKNIS.md` sesi 2026-12-28.)*
- Rencana berikutnya: validasi brief, tentukan stack/schema, susun kontrak API dan rencana QA, lalu implementasi bertahap.

## 10. Kriteria selesai MVP

- Anggota bisa membuat laporan dengan validasi yang jelas.
- Daftar laporan menampilkan kategori, judul, status, vote, dan waktu.
- Filter kategori/status bekerja; loading, empty, error, dan sukses state tersedia.
- Vote tidak bisa digandakan oleh satu akun.
- Moderator bisa mengubah status; anggota tidak bisa.
- Laporan tidak terlihat oleh pengguna di luar ruang.
- Layout dicek pada 360px dan 1440px, tanpa overflow horizontal.
- Tombol dan form bisa dipakai dengan keyboard; error terhubung ke field.

## 11. Risiko dan mitigasi

- **Penyalahgunaan/moderasi:** batasi visibilitas, sediakan laporan dan hapus konten.
- **Partisipasi rendah:** mulai dari satu kos dan alur sesingkat mungkin.
- **Status ambigu:** moderator wajib mengupdate status dan waktu.
- **Data pribadi:** larang kontak/alamat di form dan berikan peringatan.

## 12. Langkah berikutnya

1. Validasi brief dan wireframe di sesi/project baru.
2. Putuskan repo tujuan, stack, autentikasi, dan schema data.
3. Susun PRD teknis serta rencana QA.
4. Implementasi MVP bertahap.
5. Push atau deploy hanya setelah ada persetujuan dan verifikasi.

## Prompt singkat untuk sesi baru

```text
Lanjutkan project SambatKos dari resume ini. Targetnya repo GitHub terpisah dari Colekin. Status saat ini Planned: brief dan wireframe statis sudah disusun, tetapi belum ada implementasi, repo baru, atau deploy dari sesi lama. Validasi konsep dan asumsi, lalu tentukan stack dan schema sebelum coding. MVP: ruang privat, laporan, vote unik, status moderator, dan moderasi. Jangan menganggap fitur sudah ada.
```

## Log update sesi

### 2026-12-28 — Resume diterima & diatur (branch `arena/963663e4-colekin`)

Keputusan owner di sesi ini: konsep = papan privat sesuai resume ini (bukan feed publik), fokus = semuanya (MVP + repo sendiri + backend), bahan sesi lama = resume di atas.

Yang dikerjakan sesi ini:

- Resume asli di atas disimpan sebagai sumber kebenaran; status Planned lama **tidak** lagi menggambarkan keadaan — implementasi v0.2 dimulai.
- `PRD-TEKNIS.md` — keputusan stack (vanilla + Cloudflare Worker + KV), schema data, kontrak API, model auth kode ruang + token anggota, batas validasi, dan rencana QA terikat ke kriteria selesai MVP bagian 10.
- `index.html` **ditulis ulang ke v0.2** sesuai spek: satu ruang privat (demo lokal “Kos Melati”), identitas nama samaran + peran demo Anggota/Pengurus, form dengan judul/kategori/cerita wajib + peringatan data pribadi, daftar laporan (kategori, judul, status, vote, waktu), filter kategori/status, detail + timeline status, vote 1× per anggota, kontrol moderator, laporkan/hapus. Feed publik, komentar/chat, dan mood lama **dihapus**. Demo lokal memakai `localStorage` — ini simulasi frontend, bukan bukti backend sudah live.
- `worker.js` + `wrangler.toml` — backend Worker+KV siap deploy di repo SambatKos sendiri (endpoint sesuai kontrak di PRD). **Belum di-deploy** dari sesi ini.
- Folder ini disiapkan self-contained untuk menjadi repo GitHub SambatKos terpisah dari Colekin.
- File wireframe `SAMBATKOS-WIREFRAME.html` **belum ditemukan** (sudah dicari di repo ini); bila owner masih punya, upload untuk dibandingkan dengan v0.2.

Yang belum / menunggu:

- Deploy Worker SambatKos + pembuatan KV namespace (butuh akses Cloudflare owner / `wrangler login`).
- Repo GitHub SambatKos terpisah: folder ini sudah siap dipush sebagai repo baru; setelah repo itu jadi rumah resmi, folder `sambatkos/` di repo Colekin diganti pointer agar benar-benar terpisah total.
- Auth asli menggantikan simulasi peran demo lokal (peran ditentukan token moderator dari server, bukan pilihan bebas).

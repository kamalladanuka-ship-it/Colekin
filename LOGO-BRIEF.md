# Brief Logo Colekin — untuk AI Pembuat Logo

Dokumen ini brief lengkap project **Colekin** untuk membuat logo di AI lain.
Tinggal copy-paste prompt di Bagian 6 ke AI pembuat logo pilihanmu.

---

## 1. Tentang Colekin

Colekin adalah aplikasi web untuk **check-in misi harian bareng teman / grup kecil**:

- Tiap grup punya misi harian (misal "Belajar fokus 25 menit", "Jalan sore bareng", "Nongki bareng 1 jam").
- Anggota yang sudah beres akan check-in; yang belum beres kelihatan semua orang.
- Fitur khas: **colek** — teman yang bolos bisa dicolek (diingatkan) sampai beres, lengkap dengan pesan WhatsApp.
- Ada streak harian (hari beruntun berhasil check-in), poin, dan rekap grup.
- Tagline: *"Gerak dikit tiap hari, bareng temanmu."*
- Nada brand: santai, playful, hangat, bahasa Indonesia sehari-hari.
- Target pengguna: grup teman, mahasiswa, komunitas kecil. **Bukan** aplikasi korporat/serius.

## 2. Arti nama — KONSEP LOGO (paling penting)

Nama **Colekin** berasal dari kata **"colek"**: menyentuh/menusuk pelan pakai **jari telunjuk** untuk mengingatkan seseorang.

👉 Karena itu ikon logo **wajib telunjuk yang mengetuk/menyentuh** (*index finger tapping*).
Itu dasar nama project-nya sejak awal.

Catatan penting: gambar **api** adalah motif fitur *streak* di **dalam** aplikasi, **bukan logo**.
Jangan jadikan api sebagai ikon logo.

## 3. Konsep yang diminta

- **Ikon utama:** satu jari telunjuk mengetuk/menyentuh, dari sudut pandang sederhana.
- Bentuk **super sederhana**: maksimal 2–3 bentuk/goresan utama. Siluet tegas atau garis tebal *rounded*.
- Boleh ada elemen "sentuhan" kecil di ujung jari (mis. lingkaran kecil) asal tidak ramai.
- **Wordmark** (versi teks): tulisan **"Colekin"** — "Cole" + "kin"; bagian "kin" berwarna oranye boleh.
  Font *rounded* dan playful (gaya Fredoka).
- Ikon selalu di **sebelah kiri** wordmark.

## 4. Kebutuhan teknis

- Format **vektor (SVG)** atau PNG transparan kualitas tinggi. Background **transparan**.
- Logo akan dipasang di header aplikasi HP. Harus **terbaca jelas di ukuran 24–36px**.
  Detail kecil/halus akan hilang — hindari.
- Siapkan versi:
  1. Ikon saja (tanpa teks).
  2. Ikon + wordmark horizontal.
  3. Varian untuk mode terang dan mode gelap (aplikasi punya dua mode).
- Warna oranye logo harus adaptif: `#FF6B35` untuk mode terang, `#FF7A45` untuk mode gelap.

## 5. Palet warna resmi Colekin

| Warna | Mode Terang | Mode Gelap | Dipakai untuk |
|---|---|---|---|
| `--bg` (background) | `#FFF6E9` (krem) | `#101613` | Latar aplikasi |
| `--ink` (tinta) | `#14231A` | `#EDF3EC` | Teks & outline utama |
| `--orange` | `#FF6B35` | `#FF7A45` | Aksen utama (logo, tombol Colek) |
| `--lime` | `#E7F26D` | `#D7E85C` | Aksen ceria (progress, status beres) |
| `--soft` | `#FFE8D6` | `#222E27` | Latar lembut |
| `--green` | `#1F7A4D` | `#3DB371` | Status positif |

Warna utama logo: **oranye** (`#FF6B35` / `#FF7A45`) dengan outline tinta (`#14231A` / `#EDF3EC`).

## 6. Prompt siap copy-paste (English)

Copy prompt ini ke AI pembuat logo:

```
Create a minimal flat vector logo for "Colekin", a playful Indonesian group habit-tracking app. The icon must be a single index finger tapping / touching — the app name Colekin comes from "colek", a gentle poke with the index finger to remind a friend. Very simple bold rounded shapes, maximum 2-3 main strokes, thick outlines, no fingernail detail, no realistic hand anatomy, no sparkles, no stars. Main color bright orange #FF6B35 with dark ink #14231A outline, transparent background. Must stay clearly readable at 24px height (mobile app header). Friendly, warm, sticker-doodle feel but clean and professional. Deliver two versions: (1) icon only, (2) icon + wordmark "Colekin" where "kin" is orange. Also provide a dark-mode variant with orange #FF7A45 and light outline #EDF3EC.
```

Negative prompt (tambahkan kalau AI-nya mendukung):

```
Avoid: flame, fire, bell, chat bubble, stars, sparkles, heavy gradients, drop shadows, 3D effects, photorealistic hand, detailed fingernails, thin lines, curved or distorted text.
```

## 7. Hindari — sudah dipertimbangkan & ditolak

- ❌ **Api / flame** sebagai ikon logo (itu motif fitur streak, bukan nama project).
- ❌ **Lonceng** (terlalu generik, mirip ikon notifikasi HP).
- ❌ **Balon chat** generik.
- ❌ **Bintang / sparkles** di sekitar ikon.
- ❌ **Tangan realistis berdetail** (kuku, kerutan, semua jari lengkap) — pelajaran dari logo sebelumnya: terlihat katro dan detailnya hilang di ukuran kecil.
- ❌ Gradasi berat, bayangan, efek 3D, garis tipis, teks melengkung/distorsi.

## 8. Referensi gaya

Ikon UI aplikasi dengan garis tebal *rounded* — konsisten dengan ikon Grup / Misi / Status
di dalam aplikasi Colekin. Rasa *doodle* stiker yang playful, tapi rapi.
Sekali lihat langsung paham: *"oh, ini telunjuk lagi nyolek."*

## 9. Setelah logo jadi

Kirim kembali hasilnya berupa file logo (SVG, atau PNG transparan) dengan varian:

- Ikon saja — terang & gelap.
- Ikon + wordmark "Colekin" — terang & gelap.

Nanti logo dipasang di header aplikasi, tampil di ukuran ±25–36px di sebelah tulisan "Colekin".

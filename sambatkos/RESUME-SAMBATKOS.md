# SambatKos — Resume Sesi

> Baca file ini **paling pertama** tiap mau lanjut sesi SambatKos.
> File ini sengaja terpisah dari `../RESUME-PROJECT.md` (resume Colekin) —
> project beda, folder beda, resume beda. Jangan dicampur.

## Status terakhir

- **2026-12-28 — Sesi dilanjutkan / dibuka lagi di folder terpisah.**
  Sesi “sambat kos” sebelumnya **tidak ada jejaknya di repo Colekin ini**
  (sudah dicek: tidak ada file/branch/kata “sambat” di seluruh repo, dan
  satu-satunya repo GitHub owner adalah Colekin). Jadi konteks sesi lama
  belum kebawa ke sini. Folder `sambatkos/` dibuat bersih sebagai rumah baru
  sesi ini (lihat “Keputusan folder” di bawah).
- **Yang sudah dibuat di sesi ini (v0.1):**
  - `sambatkos/index.html` — aplikasi prototype: feed sambatan anonim per
    kategori, mood emoji, tombol Relate ❤️, komentar “Sahut”, cari + filter,
    tema terang/gelap, 5 sambatan contoh awal (fiktif, boleh dihapus kapan aja).
  - `sambatkos/server.js` — server statis lokal port **8021** (Colekin di root
    tetap port 8020, tidak bentrok).
  - `sambatkos/README.md` — cara jalanin + peta isi folder.
  - Root repo: `PROJECTS.md` (peta folder antar-project) + `.assetsignore`
    (isi `sambatkos/`) supaya folder ini **tidak ikut ter-deploy** ke Worker
    Colekin, dan catatan kecil di `README.md` root.
- **Belum dikerjakan / menunggu owner:** isi sesi SambatKos *sebelumnya*
  (fitur apa saja yang sudah disepakati/dibuat, nama & konsep final, dsb).
  → **Tempel resume/catatan sesi lama ke file ini**, nanti dikembangkan di
  atas v0.1 di atas — jangan mulai dari nol lagi.
- Data v0.1 masih `localStorage` per-browser. Belum ada backend/sync.

## Keputusan folder (2026-12-28)

- Colekin **tetap di root repo** — tidak dipindah. Alasan: `wrangler.toml`
  Colekin memakai `directory = "."`, memindah Colekin ke subfolder akan
  merusak deploy live https://colekin.kamalladanuka.workers.dev.
- SambatKos tinggal di **`sambatkos/`** — folder sendiri, file sendiri,
  resume sendiri, port sendiri (8021). Root repo = khusus Colekin.
- `../.assetsignore` berisi `sambatkos/` agar Cloudflare Worker Colekin
  tidak menyajikan file SambatKos ke publik.
- Project baru berikutnya: buat folder baru sejajar (`projects/<nama>/`
  atau `<nama>/`), jangan taruh file project lain di root Colekin.
- Kalau SambatKos mau jadi repo GitHub sendiri nanti: folder ini tinggal
  di-push sebagai repo baru (isinya sudah self-contained:
  `index.html` + `server.js` + docs). Tidak ada ketergantungan ke file root.

## Pending / next step

1. **Owner tempel konteks sesi SambatKos sebelumnya** ke resume ini
   (fitur yang sudah disepakati, yang sudah jalan, yang mau diubah).
   Habis itu rapikan v0.1 mengikuti konteks tersebut.
2. Putuskan backend SambatKos (sync antar-HP): pertimbangkan lagi pola yang
   sama seperti Colekin (Worker + KV gratis tanpa kartu kredit) vs mulai
   dari `localStorage` dulu. Belum diputuskan — jangan bikin backend sebelum
   konsep sesi lama ketempel di sini.
3. Bersihkan 5 sambatan contoh di `seedPosts()` setelah owner selesai nilai
   tampilan (atau biarkan sebagai pemancing feed pertama).
4. Hosting SambatKos sendiri (pisah dari Worker Colekin) — baru dibahas
   setelah backend diputuskan.

## Aturan main folder ini

- Semua kerja SambatKos masuk ke folder `sambatkos/`. Jangan taruh file
  SambatKos di root repo (root = Colekin).
- Tiap perubahan berarti di SambatKos, update resume ini (bagian “Status
  terakhir” + baris baru bertanggal), sama seperti pola `RESUME-PROJECT.md`
  di Colekin.
- Jangan sentuh file Colekin di root kecuali diminta eksplisit untuk Colekin.

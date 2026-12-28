# SambatKos

Tempat anak kos **sambat & curhat** — tanpa nama asli, tanpa judgement.
Slogan kerja: *“Sambat dikit, lega banyak.”*

> Folder ini **terpisah dari Colekin**. File Colekin tetap di root repo
> (`index.html`, `worker.js`, `server.js`, dst di `../`). SambatKos hidup di
> folder `sambatkos/` ini sendiri dan **tidak ikut deploy Colekin**
> (lihat `../.assetsignore` dan `../PROJECTS.md`).

## Jalanin lokal

```bash
cd sambatkos
node server.js          # atau: PORT=9000 node server.js
# buka http://localhost:8021
```

Tanpa dependency — Node >=18 saja. Alternatif tanpa server: buka langsung
`index.html` di browser (data tetap tersimpan via `localStorage`).

## Isi folder

| File | Fungsi |
|---|---|
| `index.html` | Aplikasi SambatKos (single-page, vanilla, tanpa build) |
| `server.js` | Server statis lokal port 8021 (khusus folder ini) |
| `README.md` | Dokumen ini |
| `RESUME-SAMBATKOS.md` | Resume sesi: status, keputusan, pending — **baca ini dulu tiap lanjut sesi** |

## Fitur v0.1 (sesi baru, 2026-12-28)

- Feed sambatan per kategori: Kamar & Fasilitas, Temen Sekamar, Ibu/Owner Kos,
  Makanan & Dapur, Uang & Bayar Kos, Lingkungan, Kangen Rumah, Lainnya.
- Posting anonim: nama samaran opsional (kosong = nama acak), mood emoji.
- Tombol **Relate** (❤️) dan **Sahut** (komentar anonim per sambatan).
- Cari + filter kategori, statistik sambatan/relate/sahutan, tema terang/gelap.
- Data masih **`localStorage` di browser masing-masing** — belum sync antar-HP,
  belum ada backend. Itu langkah berikutnya (sengaja, prototype dulu).

Key `localStorage`: `sambatkos_posts_v1`, `sambatkos_alias`,
`sambatkos_reacted_v1`, `sambatkos_myids_v1`, `sambatkos_theme`.

## Status & lanjut sesi

Detail status, keputusan folder, dan pending dari sesi sebelumnya ada di
[`RESUME-SAMBATKOS.md`](./RESUME-SAMBATKOS.md). Kalau kamu punya catatan/resume
dari sesi SambatKos sebelumnya, tempel ke file itu — nanti sesi ini lanjut
persis dari situ, bukan mulai ulang.

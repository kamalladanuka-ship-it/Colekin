# SambatKos

Papan laporan **privat** untuk satu kos/rumah bersama. Anggota menulis
masalah (judul + kategori + cerita) dengan nama samaran, anggota lain bisa
memberi tanda **“Sama-sama mengalami”**, dan pengurus memperbarui status
penanganannya (**Baru → Dalam proses → Selesai**). Masalah tidak hilang di
chat dan tidak berubah menjadi ajang saling menyerang.

> **Bukan feed publik.** Laporan hanya terlihat anggota ruang kosnya.
> Baca dulu [`RESUME-SAMBATKOS.md`](./RESUME-SAMBATKOS.md) (brief resmi dari
> sesi lama) dan [`PRD-TEKNIS.md`](./PRD-TEKNIS.md) (keputusan stack, schema,
> kontrak API, rencana QA).
>
> Folder ini disiapkan menjadi **repo GitHub SambatKos sendiri, terpisah dari
> Colekin**. Di repo Colekin folder ini masih staging dan masuk
> `../.assetsignore` supaya tidak ikut deploy Worker Colekin.

## Jalanin lokal (demo frontend)

```bash
cd sambatkos
node server.js          # atau: PORT=9000 node server.js
# buka http://localhost:8021
```

Tanpa dependency — Node >=18 saja; atau buka langsung `index.html`.
Demo v0.2 memakai `localStorage` dan **mensimulasikan** peran
(Anggota/Pengurus) — di backend peran ditentukan token moderator dari server.

## Deploy nanti (di repo SambatKos sendiri)

```bash
# 1) buat KV:  npx wrangler kv namespace create SAMBATKOS_DB
# 2) isi database_id di wrangler.toml
# 3) push repo SambatKos ke GitHub -> Cloudflare Workers Builds
#    worker.js melayani /api/*, sisanya static assets dari folder ini.
```

Detail endpoint & schema: `PRD-TEKNIS.md`. **Belum di-deploy** dari sesi ini.

## Isi folder

| File | Fungsi |
|---|---|
| `index.html` | Frontend MVP v0.2 (vanilla, mobile-first, sidebar desktop) |
| `worker.js` | Backend Cloudflare Worker: ruang, gabung, laporan, vote, status moderator, moderasi |
| `wrangler.toml` | Konfigurasi Worker `sambatkos` + KV `SAMBATKOS_DB` (id belum diisi) |
| `server.js` | Server statis lokal port 8021 untuk demo offline |
| `RESUME-SAMBATKOS.md` | Resume resmi + log sesi |
| `PRD-TEKNIS.md` | Keputusan stack/schema/API/auth + rencana QA |
| `README.md` | Dokumen ini |

## Fitur MVP

- Satu ruang kos privat; gabung pakai kode ruang (backend) / demo lokal.
- Buat laporan: judul, kategori, cerita wajib; peringatan data pribadi; error terhubung ke field.
- Daftar laporan: kategori, judul, status, vote, waktu; filter kategori/status; loading, empty, error, sukses.
- Vote “Sama-sama mengalami” 1× per anggota, bisa dibatalkan.
- Status hanya oleh moderator, tercatat di timeline; laporkan & hapus konten oleh pengurus.

# Colekin

Web app challenge gerak bareng temen: bikin grup, check-in harian, streak + nyawa (freeze), colek yang bolos via WhatsApp, leaderboard, dan duel antar grup. Taruhan ditentukan grup sendiri — yang kalah traktir.

## Jalanin lokal

```bash
npm start        # atau: node server.js
# buka http://localhost:8020
```

Port bisa diatur lewat env `PORT` (default 8020). Tanpa dependency — Node >=18 saja.
Data tersimpan di `data/db.json` (grup yang dibuat user).

## Deploy (live sekarang: Cloudflare, gratis tanpa kartu kredit)

Live: https://colekin.kamalladanuka.workers.dev (`worker.js` + KV `COLEKIN_DB`,
Assets dari folder repo, lihat `wrangler.toml`). Push ke `main` → Cloudflare
Workers Builds auto-deploy ±1 menit.

`server.js` hanya mirror lokal untuk pengembangan offline — bukan yang dipakai
di production. Detail status & keputusan: lihat `RESUME-PROJECT.md`.

## Folder project lain di repo ini

Repo ini juga menampung project lain di folder terpisah — root tetap khusus
Colekin. Peta folder + aturannya: lihat `PROJECTS.md`. Saat ini:

- [`sambatkos/`](./sambatkos/) — SambatKos (jalanin: `node sambatkos/server.js` →
  http://localhost:8021). Tidak ikut deploy Colekin (lihat `.assetsignore`).

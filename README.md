# Colekin

Web app challenge gerak bareng temen: bikin grup, check-in harian, streak + nyawa (freeze), colek yang bolos via WhatsApp, leaderboard, dan duel antar grup. Taruhan ditentukan grup sendiri — yang kalah traktir.

## Jalanin lokal

```bash
npm start        # atau: node server.js
# buka http://localhost:8020
```

Port bisa diatur lewat env `PORT` (default 8020). Tanpa dependency — Node >=18 saja.
Data tersimpan di `data/db.json` (grup yang dibuat user).

## Deploy ke Render (gratis)

1. Push repo ini ke GitHub (upload semua file, termasuk folder `data/`).
2. render.com -> Sign up with GitHub -> New + -> Web Service -> pilih repo ini.
3. Region: Singapore. Runtime: Node.
   - Build Command: `npm install`
   - Start Command: `node server.js`
   - Instance: Free
4. Create Web Service -> tunggu status Live -> buka URL `*.onrender.com`.

Catatan free tier: layanan tidur setelah ~15 menit idle (bangun ±1 menit saat diakses pertama), filesystem ephemeral — `data/db.json` reset saat restart/redeploy. Cukup untuk tes & prototype; production nanti pakai database proper.

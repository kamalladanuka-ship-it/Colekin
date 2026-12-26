# RESUME-PROJECT — Colekin

> Dokumen status project. Update bertahap tiap ada perubahan besar.
> Terakhir diupdate: **26 Des 2026 (Bogor)**

## Status sekarang

| Komponen | Versi | Status |
|---|---|---|
| Live URL | — | https://colekin.kamalladanuka.workers.dev |
| `worker.js` (Cloudflare Worker + KV) | v0.5.1 | ✅ LIVE, terverifikasi end-to-end (create/join/check-in/poke/duel) |
| `index.html` di `main` (live) | v0.6 | ✅ LIVE — peek-cards, rekap PNG 1080×1440, sync antar-HP (polling 3 detik) |
| `index.html` v0.7 "Alur Gas" | v0.7 | 🔶 Selesai dibangun & dites lokal di sandbox, **belum naik `main`** (menunggu push) |
| `server.js` (mirror lokal Node) | v0.5.0 | ⚠️ Sedikit tertinggal dari worker (v0.5.1), hanya untuk tes lokal `node server.js` |
| Grup asli owner | — | "teh talua ucok", kode `NWU65J` (data di KV) |

## v0.7 "Alur Gas" (onboarding bertahap) — yang berubah

Frontend-only, `worker.js` tidak disentuh. Di `index.html`:

- `<main data-stage="0–3">` + stepper **1 Grup / 2 Misi / 3 Menu** (step terkunci per progres, yang selesai hijau).
- **Stage 0** = landing perkenalan (3 value props + tombol "Gas sekarang"), kartu lain hidden.
- **Stage 1** = cuma kartu Grup (+ hero CTA Buat/Gabung).
- **Stage 2** = + kartu Misi (auto-advance sekali saat grup aktif via `enterSynced`/`enterLocal`) + tombol "Buka menu lengkap".
- **Stage 3** = semua kartu kebuka (peek-cards lama tetap jalan; rekap tetap butuh challenge aktif).
- Stage disimpan di `localStorage` key **`colekin_stage`**. Returning user yang punya sesi grup (`colekin_v02_session`) langsung mulai **stage 2**. Keluar grup balik ke stage 1.
- Guard: kartu misi/menu tidak pernah muncul sebelum user benar-benar punya grup (mode `none`), termasuk jalur "grup terakhir tidak ditemukan" → reset ke stage 1.

## Tes terakhir (26 Des 2026, lokal sandbox)

- `node --check` script di `index.html` → OK.
- Server lokal (`node server.js`): `/api/health` OK, halaman tersaji dengan marker v0.7, alur API create → join HP-2 → check-in → polling GET semua OK.
- Harness DOM (Node, tanpa browser): **22/22 PASS** — transisi stage 0→1 (Gas) →2 (bikin grup) →3 (Buka menu lengkap), keluar grup →1, dan returning user (sesi tersimpan, stage 0 basi) loncat ke stage 2.
- Artefak tes (`data/db.json` lokal) sudah dibersihkan, tidak ikut commit.

## Pending / next step

1. **Naikkan v0.7 ke `main`** → Cloudflare Workers Builds auto-deploy ±1 menit. Dari sandbox butuh fine-grained PAT (Contents Read & Write, repo ini saja) karena Arena tidak punya konektor GitHub; atau upload `index.html` manual dari HP.
2. **Tes sync HP kedua** di live (grup `NWU65J`): HP-1 check-in, HP-2 harus ke-update ≤3 detik tanpa refresh.
3. Cek visual v0.7 di HP asli (landing → stepper → menu lengkap), terutama teks yang kepotong.
4. Setelah itu baru pertimbangkan iteration berikutnya. **Jangan naik production/v1 sebelum ada grup nyata yang bertahan/mau membayar.**

## Aturan main project (jangan dilanggar)

- Hosting harus **gratis tanpa kartu kredit** (sekarang Cloudflare Workers + KV). Owner menolak host yang minta kartu (Render/Koyeb/dll.).
- **Tunnel dari sandbox = buntu permanen** (error 1033). Jangan ditawarkan/dicoba lagi.
- Deploy = push ke `main` → auto-deploy Cloudflare ±1 menit.
- Baca kode terbaru selalu dari repo: `https://raw.githubusercontent.com/kamalladanuka-ship-it/Colekin/main/<file>`.

## Arsitektur singkat

- `index.html` — single-page app vanilla (tanpa framework/build). Invite link `?g=CODE`, personal link `?g=CODE&m=ID`. Session: `colekin_v02_session`, demo lokal: `colekin_v01`, stage v0.7: `colekin_stage`.
- `worker.js` — Cloudflare Worker, KV binding `COLEKIN_DB`, satu blob `"db"` = `{groups:{}}`. Endpoint: `GET /api/health`, `POST /api/groups`, `GET /api/groups/:code`, `POST /api/groups/:code/{join|members|mission|challenge|checkin|poke|duel|unduel|reset}`. Tanggal pakai timezone Asia/Jakarta. Freeze = `m.freezes` (default 1).
- `server.js` — mirror Node lokal (port 8020, data di `data/db.json`) buat pengembangan offline; `worker.js` yang live.

## Catatan

- README.md bagian deploy masih menyebut Render (sudah tidak dipakai / ditolak owner) — perlu diperbarui ke Cloudflare kapan sempat.

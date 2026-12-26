# RESUME-PROJECT — Colekin

> Dokumen status project. Update bertahap tiap ada perubahan besar.
> Terakhir diupdate: **27 Des 2026 (Bogor)**

## Status sekarang

| Komponen | Versi | Status |
|---|---|---|
| Live URL | — | https://colekin.kamalladanuka.workers.dev |
| `worker.js` (Cloudflare Worker + KV) | v0.5.1 | ✅ LIVE, terverifikasi end-to-end (create/join/check-in/poke/duel) |
| `index.html` di `main` (live) | v0.7 | ✅ LIVE — merged via PR #1, terverifikasi dari screenshot HP owner (badge v0.7, stepper stage 3, grup tes "hohoy" `9QSKPT`, rekap PNG 1080×1440 keunduh) |
| `index.html` v0.8 "Landing Dinamis + UI Rapi" | v0.8 | 🔶 Selesai dibangun & dites lokal, menunggu merge PR berikutnya |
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

## v0.8 "Landing Dinamis + UI Rapi" — yang berubah

Frontend-only lagi, `worker.js` tetap v0.5.1:

- **Landing stage 0 dinamis**: kartu demo-preview muter 3 scene tiap 3 detik (check-in → colek WA → papan skor) via `renderDemoScene` + interval khusus stage 0; animasi pelan (float), caption ikut berganti. Menghormati `prefers-reduced-motion` (tidak muter kalau user mengaktifkan itu). Tombol "Gas sekarang" naik persis setelah preview, value points dibuat lebih ringkas.
- **Kartu Misi dirapikan**: preset yang tadinya dobel (baris preset + baris "PILIH GERAKNYA") digabung jadi satu grup **"PILIH MISI"** (9 chip, semua `data-mission`). Blok "PILIH GERAKNYA" di kartu misi dihapus; di form bikin grup tetap ada buat ngisi misi pertama.
- **Aksi WA jadi tombol beneran**: `a.secondary` dapat style yang sama dengan `button.secondary` (sebelumnya cuma teks biru polos), `.minirow` jadi grid 2 kolom rata, label diperpendek: "Share ke WA" / "Colek via WA".

## Tes terakhir (27 Des 2026, lokal sandbox — v0.8)

- `node --check` script di `index.html` → OK.
- Server lokal (`node server.js`): `/api/health` OK, halaman tersaji dengan marker v0.8 (badge, `demoPreview`, "PILIH MISI:", label WA baru).
- Harness DOM (Node, tanpa browser): **30/30 PASS** — 22 cek stage v0.7 (0→1 Gas →2 bikin grup →3 menu lengkap, keluar grup →1, returning user →stage 2) + 8 cek rotasi demo v0.8 (scene awal 66% → interval memicu scene 2: caption/misi/bar 33%/status row berubah).
- Artefak tes (`data/db.json` lokal) sudah dibersihkan, tidak ikut commit.

## Pending / next step

1. **Merge v0.8 ke `main`** → Cloudflare Workers Builds auto-deploy ±1 menit.
2. **Cek visual v0.8 di HP asli**: landing stage 0 muter sendiri (3 scene) dan tombol Gas kelihatan jelas; kartu Misi cuma satu grup chip; tombol "Share ke WA"/"Colek via WA" sekarang bentuknya tombol rata.
3. **Tes sync HP kedua** di live (grup `NWU65J`): HP-1 check-in, HP-2 harus ke-update ≤3 detik tanpa refresh.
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

- Demo preview di landing bersifat dekoratif (`aria-hidden="true"`) dan tidak bergerak untuk user `prefers-reduced-motion`.

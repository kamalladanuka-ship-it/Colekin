# RESUME-PROJECT — Colekin

> Dokumen status project. Update bertahap tiap ada perubahan besar.
> Terakhir diupdate: **27 Des 2026 (Bogor)**

## Status sekarang

| Komponen | Versi | Status |
|---|---|---|
| Live URL | — | https://colekin.kamalladanuka.workers.dev |
| `worker.js` (Cloudflare Worker + KV) | v0.5.1 | ✅ LIVE, terverifikasi end-to-end (create/join/check-in/poke/duel) |
| `index.html` di `main` (live) | v0.8 | ✅ LIVE — merged via PR #2, terverifikasi screenshot HP owner (preset misi satu grup, tombol WA proper, grup "teh talua ucok") |
| `index.html` v0.9 "3D + Dark Mode + Icon Actions" | v0.9 | 🔶 Selesai dibangun & dites lokal, menunggu merge PR berikutnya |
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

## v0.9 — yang berubah (feedback 9 poin owner, 27 Des 2026)

- **Aksi grup jadi icon-only**: "Salin link undangan / Undang via WA / Keluar grup" → tombol ikon SVG 48px (`iconbtn`), warna ikut palet project (lime / hijau WA / danger-soft), tetap ada `aria-label`/`title` + teks `sr-only`.
- **Preset misi dirapikan**: `#presetChips` jadi grid 2 kolom rata dengan label "PILIH MISI:" dipisah border dashed. Tombol "Buka menu lengkap" dipindah ke bawah kartu Misi (sebelumnya nyelip di tengah, bikin menu kerasa kacau).
- **Foto hasil buat FOMO**: `assets/result-preview.jpg` (PT 3D miring, palette Colekin) dipasang di landing sebagai `<figure class="result-shot">` dengan caption ajakan share ke story/WA. `server.js` kini menyajikan file statis gambar/css/js secara aman (anti path-traversal) untuk paritas lokal; live tetap via Cloudflare ASSETS. `worker.js` tidak berubah.
- **Taruhan digate**: input taruhan otomatis disabled saat durasi "Tanpa challenge" (form buat grup dan form challenge aktif) via `syncPunishment`; submit juga memaksa `punishment=""` saat days=0. Step stepper yang terkunci dapat `cursor:not-allowed` + `aria-disabled`.
- **Landing 3D**: preview demo dibungkus `.demo-stage` (perspective), miring halus mengikuti pointer (`rotateX/rotateY`) + efek shine sweep. Tetap dihormati untuk `prefers-reduced-motion`.
- **Logo = home**: logo "Colekin" jadi `<button id="homeLogo">`, klik dari menu dalam mana pun balik ke landing (stage 0) + scroll ke atas.
- **Dark mode**: toggle ikon bulan/matahari di samping step Menu (`#themeToggle`), persist di `colekin_theme`, default ikut `prefers-color-scheme`. Palet gelap lewat CSS variables + `color-scheme`.
- Istilah "dicolok" = poke/colek: ngingetin member yang belum check-in, tombolnya mengirim link check-in ke WA orang itu.

## Tes terakhir (27 Des 2026, lokal sandbox — v0.9)

- `node --check` script di `index.html` → OK.
- Server lokal (`node server.js`): `/api/health` OK, halaman tersaji dengan marker v0.9 (badge, `themeToggle`, `homeLogo`, `demoStage`, iconbtn), dan `GET /assets/result-preview.jpg` → **200 image/jpeg**.
- Harness DOM (Node, tanpa browser): **37/37 PASS** — 22 cek stage v0.7 + 8 cek rotasi demo v0.8 + 7 cek v0.9 (theme light→dark tersimpan, logo home →stage 0, taruhan mati tanpa challenge di create & form aktif).
- Artefak tes (`data/db.json` lokal) sudah dibersihkan, tidak ikut commit.

## Pending / next step

1. **Merge v0.9 ke `main`** → Cloudflare Workers Builds auto-deploy ±1 menit. Pola tetap: habis merge, branch remote `arena/...` langsung dihapus.
2. **Cek visual v0.9 di HP asli**: ikon aksi grup; grid preset misi + tombol "Buka menu lengkap" di bawah; foto hasil di landing (tab samaran buat stage 0); preview demo miring mengikuti sentuhan; toggle dark di samping Menu; tap logo balik landing; input taruhan mati saat "Tanpa challenge".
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

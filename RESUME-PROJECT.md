# RESUME-PROJECT — Colekin

> Dokumen status project. Update bertahap tiap ada perubahan besar.
> Terakhir diupdate: **27 Des 2026 (Bogor)**

## Status sekarang

| Komponen | Versi | Status |
|---|---|---|
| Live URL | — | https://colekin.kamalladanuka.workers.dev |
| `worker.js` (Cloudflare Worker + KV) | v0.5.6 | ✅ LIVE — merged via PR #23 · v0.5.5 di v0.32, v0.5.6 di v0.41 (durasi 1 hari) (validasi taruhan action challenge) |
| `index.html` di `main` (live) | v0.59 | ✅ LIVE — merged via PR #50 (audit tampilan frontend) |
| `index.html` v0.58 "Api 3D Colekin" | v0.58 | ✅ LIVE — sudah merge via PR #49 (lihat baris live) |
| `index.html` v0.59 "Audit Tampilan" | v0.59 | ✅ LIVE — sudah merge via PR #50 (lihat baris live) |
| `index.html` v0.60 "Tab Gabung/Bikin" | v0.60 | 🔶 Selesai dibangun & dites lokal, menunggu merge |
| `index.html` v0.43 "Absen & Colek Jelas" | v0.43 | 🔶 Selesai dibangun & dites lokal, menunggu merge |
| `index.html` v0.42 "Tanda Check-in" | v0.42 | 🔶 Selesai dibangun & dites lokal, menunggu merge |
| `index.html` v0.41 "Tanda 7 Hari" | v0.41 | ✅ LIVE — sudah merge via PR #34 (lihat baris live) |
| `server.js` (mirror lokal Node) | v0.5.6 | ✅ Selaras worker untuk tes lokal `node server.js` |
| Grup asli owner | — | "teh talua ucok", kode `NWU65J` (data di KV) |

## ⏰ PENGINGAT — sebelum production/rilis: staging preview (permintaan owner, 27 Des: "entar lu ingetin gua")

- **Jangan langsung produksi tanpa staging.** Rencana owner: fitur baru/bugfix dites dulu sama owner + orang terdekat di preview sebelum rilis — biar revisi bolak-balik muternya di staging, bukan di produksi (pelajaran dari revisi mikro pasca-merge v0.34–v0.40).
- Siapin: blok `[env.preview]` di `wrangler.toml` (KV namespace terpisah khusus preview) + aktifkan **Workers Builds preview deployments** untuk branch arena/PR di dashboard Cloudflare (sekali klik, owner yang lakuin — agent dari sandbox nggak punya akses dashboard). Agent WAJIB mengingatkan owner soal ini begitu obrolan masuk ke "produksi/rilis/v1".
- Terkait aturan tetap: **jangan naik production/v1 sebelum ada grup nyata yang bertahan/mau membayar.**
- **Urutan kerja owner (27 Des): frontend dulu, baru backend & DevOps.** Selesaikan/poles bagian depan (`index.html`: alur Grup→Misi→Kabar, animasi, visual) sampai owner bilang beres; setelah itu baru backend (token rahasia per anggota biar streak/check-in anti-curang, hardening API) dan DevOps (staging preview `[env.preview]` + KV terpisah + Workers Builds preview, monitoring). Selama fase frontend: jangan utak-atik `worker.js` kecuali bugfix mendesak.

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
- Istilah "dicolek" = poke/colek: ngingetin member yang belum check-in, tombolnya mengirim link check-in ke WA orang itu.

## v0.10 "Poles Total" — yang berubah (feedback screenshot owner, 27 Des 2026)

- **Landing**: foto stok dihapus (file `assets/result-preview.jpg` di-proof). Penggantinya animasi di belakang landing khusus stage 0: `.bgfx` berisi 3 orb blur yang drift + 1 ring dashed berputar, mati untuk `prefers-reduced-motion` dan meredup di dark.
- **Toggle siang/malam pindah**: dari samping step Menu ke **kanan logo "Colekin"** (`.topbar` flex space-between di header).
- **Icon actions grup**: diperkecil (42px), **transparan** (tanpa fill), rata **kanan** (`.group-actions`); warna tinggal di ikonnya (copy ink, WA hijau, keluar danger).
- **Pilihan kegiatan sosial**: preset misi ditambah **Nongki bareng, Jalan sore, Olahraga bareng** (total 12, grid 2 kolom genap). Pool "Misi random" juga ditambah: nongki, jalan sore, ngopi santai tanpa scroll, olahraga bareng, quality time keluarga, masak bareng.
- **"Buka menu lengkap" dihapus**: menu lengkap sekarang "halaman berikutnya" — step **Menu** di stepper bisa ditap saat stage ≥2 (class `available`), dan stage otomatis naik ke 3 setelah check-in pertama (member `done`) saat masih stage 2.
- **Palet dark dirombak**: variabel gelap dibuat lebih netral/kalem (`--bg #101613`, `--card #1A221D`, `--border #37473D`). Perbaikan keterbacaan: judul peekcard pakai `var(--ink)` (sebelumnya hardcoded gelap → tak terlihat di dark), baris member mengikuti surface tema (nama terbaca lagi), huruf avatar selalu gelap di atas pastel, toast kontras tetap di kedua tema (bg `#14231A`, teks krem), badge dark pakai soft bukan lime.
- **Foto hasil rekap asli**: kartu Rekap kini menampilkan **pratinjau PNG 1080×1440** dari data grup sendiri (fungsi digambar ulang jadi `buildRecapCanvas()`, dipakai untuk preview dan unduhan, dengan cache signature agar tidak digambar ulang tiap render). Canvas kini eksplisit menampilkan **"Paling lelet: X (NN%) · kandidat traktir"** selain "PALING RAJIN". Canva dicek 26 Des: status **disconnected**, jadi jalur canvas in-app yang dipakai (data selalu aktual per grup).
- `worker.js` tetap v0.5.1; `server.js` tidak berubah di versi ini (static handler v0.9 tetap).

## v0.11 "Copy Landing Dinamis" — yang berubah (feedback screenshot landing owner)

- **Copy muter, bukan cuma caption**: `demoScenes` diperluas 3 → **6 scene**, dan tiap scene sekarang membawa `hook`, `tagline`, dan `sub` sendiri selain caption/title/mission/bar/rows. `renderDemoScene` memperbarui `#hookLine` (baris kedua H1), `#taglineText`, dan `#subText` di header — jadi kata-kata landing berganti tiap 3 detik khusus stage 0. Scene baru: Misi santai (Nongki), Duel antar grup, Anti bolos.
- **"Dicolek" dibuat eksplisit di copy**: hook/sub memakai frasa seperti "Dicolek ke WA", "Dicolek sampai gerak", "siap dicolek" — artinya diingatkan/ditagih grup lewat tautan WA karena belum check-in, kebaca langsung dari kalimatnya tanpa nanya lagi. Bukan istilah fisik apa pun.
- **Animasi kata melayang**: `.bgfx` ditambah 5 chip kata (check-in ✓, streak 🔥, dicolek 📣, nongki ☕, duel 🏆) dengan animasi `bgFloatUp` berurutan; mati untuk `prefers-reduced-motion`.
- `worker.js` tetap v0.5.1, tidak ada perubahan API/logika grup.

## v0.12 "Hook Baru + Blur Landing" — yang berubah (feedback screenshot landing v0.11 owner)

- **Hook ditajamkan**: copy keenam scene ditulis ulang bergaya pancingan/FOMO ("Temen lo udah beres misinya. Lo masih rebahan?", "Bolos sekali, nama lo terpajang.", "Yang lain streak 7 hari. Lo baru wacana.", "Kalah duel, traktir. Berani nolak?" — istilah tetap **dicolek**). Bukan lagi sekadar deskripsi fitur.
- **Background blur**: orb `.bgfx` kini `filter: blur(55px)` dengan animasi morph (border-radius + rotasi berubah, `bgBlobA/B/C`); kartu landing jadi glass (`color-mix` 88% + `backdrop-filter: blur(16px) saturate`). Orb utama berganti tint mengikuti scene aktif via `data-scene` di `#bgfx`.
- **Animasi sesuai tema scene**: kata melayang kini unik per scene — `renderDemoScene` mengganti teks `#bgw1`–`#bgw5` dari `bgWords` tiap scene, dengan gaya gerak berbeda per posisi (bounce untuk check-in, flame untuk streak, shake untuk dicolek, wiggle untuk nongki, trophy untuk papan skor). Badge "Dicolek" di kartu demo ikut shake pelan. Semua tetap mati untuk `prefers-reduced-motion`.
- Terminologi: commit `7c5f920` menyeragamkan "colok/dicolok/dicoel" → "colek/dicolek" di seluruh app (masih di PR #5 yang sama, sebelum merge).

## v0.13 "Teks Texting + Ringan" — yang berubah (feedback screenshot landing v0.12 owner)

- **Performa**: penyebab berat (filter blur 55px di orb animasi + `backdrop-filter` di kartu landing) dimatikan — override `filter:none` / `backdrop-filter:none`. Orb tetap soft dari radial-gradient, animasi balik ke transform-drift lambat (18/22/16 detik), shadow kata melayang dihapus. Script rotasi juga skip saat tab tak terlihat (`document.hidden`).
- **Teks ala texting**: hook, tagline, sub, dan caption kini dirender kata-per-kata via `setAnimatedText` — tiap kata jadi span `.word-in` yang muncul bergantian dengan delay berbeda per kata (`i*110ms + variasi (i%3)*55ms`), plus caret `▌` kedip (`.typing::after`) yang hilang setelah selesai. `prefers-reduced-motion` tetap teks polos.
- **Lebih lambat**: interval pergantian scene 3000 → **5000 ms**.
- Copy & hook tidak berubah dari v0.12 (termasuk hook scene 1 "Temen lo udah beres misinya. Lo masih rebahan?" dan istilah **dicolek**).

## v0.14 "Font Jakarta + Animasi Colek" — yang berubah (feedback landing v0.13 owner)

- **Font diganti**: dari stack generik `system-ui` (kesan bawaan/AI banget) ke **Plus Jakarta Sans** (Google Fonts, 400–900, `display=swap`) untuk seluruh app.
- **Animasi sesuai makna "dicolek"**: di kartu demo, emoji 👆 (`#tapHand`) sekarang beneran mengetuk badge "Dicolek" berulang (`tapHandTap` 1,6s) plus ring ripple oranye (`colekRipple`) tiap ketukan. Kata melayang di background diganti "poke chain": tiap kata kena colek bergantian tiap 5 detik (`pokePulse`, delay 0/1/2/3/4s) — bukan lagi animasi generik per kata. Semua transform/opacity saja (tetap ringan), mati di `prefers-reduced-motion`.
- **Animasi full atas–bawah**: blok paling bawah landing (demo, catatan, daftar values) yang sebelumnya statis kini punya reveal-on-scroll (`.reveal` + IntersectionObserver, threshold 0.12, fallback langsung muncul tanpa IO / reduced-motion). Rangkaian poke kata melayang juga tersebar dari atas (7%) sampai bawah (74%).
- **Keterbacaan**: `--muted` light #5B6B60 → #3F5046, dark #9DB0A2 → #B7C9BB; `.hint`/`.sub` naik ke font-weight 600. Kata melayang kini selalu tampak (opacity .95–1, tidak lagi fade ke 0) dengan chip solid — jadi background animasi boleh berubah bebas, teks tetap kebaca.

## v0.15 "Copy Rapi + Background Baru" — yang berubah (feedback v0.14 owner: kata aneh, spasi hilang, copy jelek)

- **Bug spasi typewriter diperbaiki**: sebelumnya spasi disimpan di dalam span `inline-block` sehingga ke-collapse browser (kata nempel). Kini `setAnimatedText` menyisipkan text node spasi antar-span (fallback aman untuk harness), delay seragam 130ms/kata (urutan selalu benar).
- **Copy ditulis ulang total, satu cerita per scene** (nada kamu yang konsisten, tanpa slogan loncat-loncat): hook/bahasa scene 1–6 baru ("Satu misi sehari, bareng-bareng." → duel "Lawan grup sebelah? Adu konsisten, yuk." → anti bolos "Bolong sehari? Langsung kelihatan."), tagline/sub/caption sejalan per scene, kata melayang per scene diperbarui. Teks statis awal di HTML (hook/tagline/sub/caption) disinkronkan ke scene 1 — tidak ada lagi kedipan copy lama sebelum animasi jalan.
- **Background diganti total**: orb gradient + ring putar + poke-pulse dimatikan (`display:none`). Penggantinya aliran kata naik seperti notifikasi ping (`bgRise`, 9–12 detik, dari bawah layar ke atas melewati viewport, opacity fade di ujung) — transform-only, tetap ringan, mati di `prefers-reduced-motion`.
- Yang tidak berubah: font Plus Jakarta Sans, tap-hand + ripple di kartu demo, reveal bawah, rotasi 5 detik, istilah dicolek.

## v0.16 "Teks Langsung Tanpa Ketik" — yang berubah (feedback v0.15 owner)

- **Typewriter dihapus total**: `setAnimatedText` + CSS `.word-in`/`.typing`/caret dibuang. Hook/tagline/sub/caption kini diganti langsung lewat `setSwapText` (teks baru ter-set sinkron, lalu fade-lembut/muncul sekali via animasi `swapIn` 0,32s). `prefers-reduced-motion` = teks polos tanpa animasi. Copy, rotasi 5 detik, background aliran kata, font, dan tap-hand tidak berubah.

## v0.17 "Countdown + Colek Balik + Story" — yang berubah (4 saran owner digas semua)

- **Countdown streak**: chip `#streakCd` di kartu misi menghitung mundur ke 23:59:59 tiap detik (`updateStreakCd` + `setInterval` 1s). Teks berubah jadi "hari ini aman ✓" (chip hijau) begitu saya sudah check-in hari ini.
- **Colek balik**: tombol `#pokeBackBtn` muncul setelah saya selesai check-in, menunjuk anggota yang belum beres dengan jumlah colek terbanyak. Tap = buka WA (pesan per anggota) + increment colek seperti tombol Colek biasa.
- **Nada WA naik level**: `waTextForMember` kini menulis pesan sesuai jumlah colek hari ini — 0: ajakan standar, 1: santai ("Colek pertama buat X 👋"), 2: nyindir fun ("ini colek kedua nih"), 3+: "COLEK DARURAT" — tetap tanpa kata kasar/vulgar.
- **Story mingguan 9:16**: `buildStoryCanvas()` menggambar 540×960 (paling rajin, top-5 bar persentase dari `attendanceRows` 7 hari terakhir, baris "masih bolong", tanggal + nama grup). Tombol **Story mingguan 9:16** di kartu misi menampilkan pratinjau + tombol **Unduh story** (PNG).

## v0.18 "Background Gradient Tanpa Teks" — yang berubah (feedback v0.17 owner)

- **Teks background dihapus total**: 5 chip kata melayang (bgw1–bgw5) dibuang dari markup, data `bgWords` di keenam scene dibuang, dan sinkronisasi `data-scene`/teks kata di `renderDemoScene` dibuang. Background landing sekarang gradient statis warna brand (orb oranye #FF6B35 kanan atas, hijau lembut kiri bawah, lime #E7F26D tengah) tanpa animasi sama sekali — tidak bergerak, tidak ada teks.
- Palet dinilai sudah cocok untuk Colekin (cream hangat, oranye = aksi/gas, lime = streak/playful, hijau = WA & status beres, teks ink hijau-hitam) — jadi hanya diterapkan ke gradient, tidak ada perubahan warna UI lain.

## v0.19 "Gradient Dinamis Pelan" — yang berubah (feedback v0.18 owner)

- Gradient statis v0.18 dibuat bergerak sangat lambat: ketiga blob brand (oranye/hijau lembut/lime) drift 20/24/30 detik bolak-balik (`bgDrift1/2/3`, transform-only). Tetap tanpa teks, tanpa filter blur — hidup tapi tenang. `prefers-reduced-motion` mematikan drift.

## v0.20 "Share IG/TikTok + Ajakan FOMO" — yang berubah (request owner)

- **Share ke IG/TikTok**: IG/TikTok tidak punya intent URL untuk posting, jadi jalurnya Web Share API. Tombol **Story ke IG/TikTok** (`#storyShareBtn`) membuat canvas story 9:16 lalu membagikannya sebagai file lewat `navigator.share` + `navigator.canShare({files})` (muncul di share sheet Android: IG Story/TikTok/WA); kalau tidak didukung user, fallback unduh PNG + toast instruksi upload manual. Tombol **Bagikan ajakan** (`#fomoShareBtn`) membagikan teks FOMO lewat share sheet yang sama.
- **Ajakan FOMO** (`fomoText`): template dari data 7 hari terakhir — "Grup X lagi panas minggu ini!", paling rajin vs paling bolong ("berani ngalahin mereka?"), link grup + kode. Tombol **Salin ajakan FOMO** (`#fomoCopyBtn`) menyalinnya (clipboard API, fallback textarea+execCommand seperti handler salin lain) untuk ditempel ke caption/story.
- Semua handler dibungkus try/catch dan menghormati user yang membatalkan share sheet (`AbortError` tidak memicu unduhan paksa).

## v0.21 "Salin Gambar Story" — yang berubah (referensi screenshot share sheet Android owner)

- Tombol **Salin gambar** (`#storyCopyBtn`) di baris share kartu misi: membuat canvas story 9:16 lalu menyalin PNG-nya ke clipboard (`navigator.clipboard.write` + `ClipboardItem`) — meniru tombol "Salin gambar" di share sheet Android pada screenshot owner. Hasil salinan bisa langsung ditempel ke Story IG/TikTok atau chat WA. Browser tanpa dukungan ClipboardItem jatuh ke unduh PNG + toast instruksi. Pembagian via share sheet file (`#storyShareBtn`, v0.20) tidak berubah.

## v0.22 "Animasi Demo Baru + Icon SVG" — yang berubah (feedback screenshot v0.20 owner)

- **Telunjuk dihapus**: emoji 👆 pengetuk badge Dicolek + ring ripple-nya dibuang dari markup & CSS. Penggantinya di kartu demo: baris anggota masuk bergantian tiap ganti scene (`rowIn` stagger 90ms), progress bar transisi mulus 0,8s, badge Dicolek pulse lembut (`softPulse`) dengan dot putih CSS (bukan emoji 📣).
- **Icon emot diganti SVG elegan**: daftar values memakai icon garis SVG (flame, megaphone, trophy — stroke currentColor, kelas `vicon`). Emot di UI dibersihkan: ⏰ pada countdown, 🚀 pada toast, 📣 pada tombol colek balik & badge Dicolek. Teks pesan WA/FOMO tetap apa adanya (itu isi copy, bukan icon UI).
- Screenshot owner masih badge v0.20 (cache browser) — bukan bug deploy.

## v0.23 "Menu Icon + Jadwal Misi" — yang berubah (6 poin feedback owner)

1. **Menu bubble diminimaliskan**: tiga baris tombol teks di kartu misi diganti satu baris icon 42px (`.iconrow`: shuffle, share WA, megaphone WA, clipboard, image/story, share, copy image, download) dengan `aria-label`+`title`. Scroll kartu misi jauh lebih pendek.
2. **Atur waktu misi**: input `datetime-local` (`#missionWhen`) + tombol **Jadwalkan misi ini** / **Batalkan jadwal**. Chip `#schedLine` menghitung mundur "mulai dalam X hari Y jam Z menit (tgl jam)" dan berubah hijau "Waktunya jalan sekarang" saat tiba. Chip kegiatan & form "Pakai" menghormati input waktu kalau diisi. State `scheduledAt` dinormalisasi di client dan disimpan worker (**v0.5.1 → v0.5.2**: field saat buat grup + endpoint mission menerima `scheduledAt` number/null; server.js mirror ikut).
3. **Salin/Bagikan FOMO dibuang** (tombol + handler + `copyTextCompat`) — makan tempat. `fomoText` tetap dipakai di dalam share story.
4. **"PILIH MISI" → "PILIH KEGIATAN"**: label chip dibuat lebih luas dari sekadar gerak (termasuk nongki, jalan sore, olahraga rame-rame).
5. **Label template lebih hook**: Gas Gerak 15, Fokus 25 Menit, Kamar Sat-Set, Hidrasi Dulu, Detoks Scroll, Jalan Santai, Lari Dulu Yuk, Plank Challenge, Push-up Gas, Nongki Bareng, Jalan Sore, Olahraga Rame-Rame. Teks `data-mission` tidak diubah.
6. **Stepper Grup–Misi–Hasil**: label langkah 3 "Menu" → "Hasil".

## v0.24 "Logo Brand + Menu Kabar" — yang berubah (3 poin feedback screenshot owner)

- **"PILIH GERAKNYA" dijelaskan & diganti**: itu memang label lama pemilih aktivitas awal di form buat grup yang isinya cuma olahraga. Diganti **"PILIH KEGIATANNYA:"** dan chip-nya diperluas (label hook + nongki/jalan sore/olahraga rame-rame/fokus), sama seperti kartu misi. Atribut `data-move` (teks misi) tidak diubah.
- **Logo brand, bukan outline generik**: tombol Share WA & Colek WA di iconrow sekarang logo WhatsApp filled hijau (#25D366); tombol story IG/TikTok pakai glyph Instagram gradient (kuning→oranye→pink→ungu).
- **Menu terakhir diganti nama & dibuka**: stepper "Hasil" → **"Kabar"**. Isinya sebenarnya daftar anggota hari ini (tombol colek per orang ada di sini), rekap challenge, papan skor, aktivitas — sebelumnya semua kartu ketutup jadi fungsinya nggak ketemu. Kartu anggota (`membersCard`) sekarang terbuka duluan (`peekcard open`) saat masuk menu Kabar.

## v0.25 "Pilihan Cepat Jadwal + Timer Mundur" — yang berubah (request owner)

- **Pilihan cepat "ACARANYA KAPAN?"**: chip 1 Jam Lagi / Nanti Jam 17:00 (hari ini, otomatis besok kalau sudah lewat) / Besok 10:00 / Besok 17:00 — sekali tap langsung menjadwalkan misi aktif (input datetime ikut terisi). Input manual tetap ada.
- **Timer mundur per detik**: chip terjadwal sekarang menampilkan HH:MM:SS jalan tiap detik (atau "X hari HH:MM:SS" untuk >1 hari), sama presisinya dengan countdown streak. Contoh: sekarang 10:00, acara 17:00 → "mulai dalam 07:00:00" terus berkurang.

## v0.26 "Stage Terpisah Grup-Misi-Kabar" — yang berubah (screenshot owner: 4 kartu Kabar nyampur di bawah kartu Misi)

- Penyebabnya `applyStage`: kartu grup tampil di semua stage > 0 dan kartu misi tampil di stage 2 DAN 3, jadi isi Kabar terlihat nempel di bawah Misi dalam satu scroll panjang. Kini ketat satu stage satu urusan: `groupCard` hanya stage 1, `missionCard` hanya stage 2, empat kartu Kabar (rekap, anggota, papan skor, aktivitas) hanya stage 3.
- `aria-expanded` kartu anggota disinkronkan `true` sesuai class `open` dari v0.24.

- **Template "Malas Mikir" diperjelas** (masukan tambahan owner): klik template memang mengisi 4 field form grup (nama grup, misi, durasi challenge, taruhan) — sekarang fieldnya berkedip kilat oranye (`fieldFlash`) sesaat setelah kepakai, chip kegiatan yang misinya cocok ikut menyala aktif (`.chip.active`), dan klik chip kegiatan biasa juga menandai chip aktif + toast "Kegiatan: …" (pengganti teks lama "Misi gerak:").

## v0.27 "Template Challenge Nyambung" — yang berubah (feedback owner: template itu tantangan, masa ga nyambung)

- **Penyebab utama**: dropdown durasi challenge form grup (`#createChallengeDays`) tidak punya opsi 14 hari, padahal template Lari Pagi Club 14 hari — klik template bikin dropdown kosong → challenge jatuh ke 0 ("tanpa challenge") dan field taruhan ke-disable. Kini opsi **Challenge 14 hari** ditambah (samakan dengan dropdown di kartu misi).
- **Misi template = chip kegiatan persis**: sebelumnya tidak satu pun teks misi template yang sama persis dengan `data-move` chip, jadi sinkron chip-nyala tidak pernah kena. Kini Skripsi Dicolek → "Belajar fokus 25 menit", Lari Pagi Club → "Lari 15 menit", dan ditambah chip baru **Beresin Kamar** ("Beresin kamar + gerak 15 menit") + **Tanpa Scroll** ("Tanpa scroll 1 jam") supaya Kos Anti Mager & Seminggu Tanpa Scroll juga persis cocok.
- **Taruhan disambung ke misi**: Kos Anti Mager "yang kalah traktir kopi" (kalah apa?) → "**yang nggak beresin kamar traktir kopi**".
- **Label template = nama grup**: tombol "Tanpa Scroll" → "Seminggu Tanpa Scroll" (sama dengan nama grup yang terisi).
- **Sinkron dua arah** (`syncCreateTemplateState`): klik template menandai chip template + chip kegiatan yang cocok; ngedit nama/misi/durasi/taruhan manual atau klik chip kegiatan ikut nge-update nyala keduanya (template hanya nyala kalau keempat field persis sama). Toast template sekarang merangkum isi: misi + challenge N hari + taruhan.

## v0.28 "Template Nyambung Kelihatan" — yang berubah (screenshot owner 03:06: chip kegiatan Lari Dulu Yuk ke-crop di atas layar)

- Dari screenshot v0.27 owner: challenge 14 hari ✓, taruhan ✓, chip template nyala ✓, toast ✓ — tapi chip kegiatan yang cocok ("Lari Dulu Yuk") ada di atas layar sampai ke-crop, jadi dari sudut pandang pengguna sambungannya **tidak kelihatan**. Blok template dipindah dari bawah field taruhan ke **antara "Nama kamu" dan field misi**, jadi satu cluster: template → misi → chip kegiatan → challenge → taruhan.
- **Klik template sekarang auto-scroll** (350ms) ke chip kegiatan yang menyala aktif (`scrollIntoView` block center) — pengguna langsung melihat bukti sambungannya tanpa scroll manual. Auto-focus lama ke field nama kamu diganti scroll ini (toast tetap mengingatkan "Tinggal isi nama kamu").
- Scroll menghormati `prefers-reduced-motion` (behavior auto) dan dibungkus try/catch.
- **Perapihan form grup** (screenshot owner 03:08, dropdown native nutupin layar): urutan form dibuat ngalir satu cluster — template → "PILIH KEGIATANNYA" → field misi → DURASI CHALLENGE → taruhan. Field misi dipindah ke bawah chip kegiatan (klik chip langsung kelihatan isinya di bawahnya).
- **Durasi challenge bukan dropdown lagi**: `<select>` diganti chip 3/7/14/30 hari + Tanpa challenge (`.daychip`), nilainya disimpan di hidden `#createChallengeDays` supaya submit/syncPunishment/template-handler lama tetap jalan apa adanya. Chip durasi ikut nyala aktif tersinkron (`syncCreateTemplateState` + listener klik `.daychip`). Popup picker native Android yang nutupin setengah layar hilang.
- Chip kegiatan (14) dan chip template jadi **grid 2 kolom rata** (`.chips.grid2`) — tidak lagi berhamburan 2-3 per baris acak.
- Toast multi-baris sudutnya jadi kotak rapi 18px (sebelumnya kapsul 999px kelihatan kayak telur raksasa di layar sempit).

## v0.29 "Super Hemat Cloudflare" — yang berubah (request owner: hemat gila-gilaan)

- **Polling adaptif** (`pollOnce`/`nextPollDelay`, ganti `setInterval` 3 detik nonstop): 3 detik hanya selama jendela burst 30 detik (habis load, habis aksi POST sendiri — hook di `api()`, dan pas tab dilihat lagi), lalu **15 detik** selama tab terlihat, dan **berhenti total saat tab hidden** (`visibilitychange` — resume dengan poll catch-up ±300ms pas tab terlihat lagi). Pengaman `pollGen`: poll yang selesai di tengah jalan tidak bisa bikin rantai timer dobel pas tab dibuka-tutup cepat.
- **Fetch lawan duel di-throttle**: sebelumnya tiap polling duel ikut narik state lawan (biaya dobel). Sekarang maksimal 1× per 30 detik atau langsung saat state grup sendiri berubah (`lastOppFetch`).
- **Ping health hemat**: interval 15 detik → **120 detik, hanya saat tab terlihat**, plus ping saat tab terlihat lagi / event `online`. Status server tetap akurat seperlunya.
- **Worker v0.5.3**: `GET /api/health` dipindah **sebelum** `loadDB` — ping berkala sekarang **0 KV read** (sebelumnya tiap ping ikut baca blob db). `server.js` disamakan versi 0.5.3.
- Estimasi hemat per HP: idle terlihat ±1.440 → **±240 KV read/jam (−84%)**; tab di background ±0; tab terlihat 24 jam nonstop ±34.560 → ±5.760 request/hari. Trade-off: kesegaran sync idle maks ±15 detik (progres duel lawan maks ±30 detik), tetap 3 detik di momen penting.
- Kuota gratis acuan: Workers 100.000 request/hari, KV 100.000 reads & 1.000 writes/hari (reset 00:00 UTC).

## v0.30 "Misi Ringkas, Panik Bersuara" — yang berubah (9 poin feedback owner dari 2 screenshot)

1. **Pilih Kegiatan dipangkas**: chip kegiatan form grup 14 → **8** (Jalan Santai, Lari Dulu Yuk, Senam Bareng, Nongki Bareng, Olahraga Rame-Rame, Fokus 25 Menit, Beresin Kamar, Tanpa Scroll — semua misi template tetap ada chipnya). Preset kartu Misi juga 12 → 8.
2. **Field misi tidak lagi sendirian di bawah**: dipindah balik ke atas — tepat di antara label "PILIH KEGIATANNYA:" dan chip-nya (label → field → chip, konsisten dengan kelompok lain).
3. **Taruhan lucu Gen Z**: chip saran 9 item di bawah kolom taruhan (Traktir Kopi, Posting Story, Sarapan Segrup, Traktir Camilan, Beresin Kamar, Joget TikTok, Admin Grup, Push-up 100x, Foto Bangun Tidur) — sekali tap langsung terisi; kalau durasi lagi "Tanpa challenge", klik saran otomatis menyalakan challenge 7 hari.
4. **Challenge kosong diperjelas + divalidasi**: keterangan dinamis di bawah DURASI CHALLENGE — challenge aktif: "taruhan lucu wajib diisi" (submit ditolak + error, juga di worker/server); tanpa challenge: grup tetap boleh dibuat/lanjut ke Misi, rekap challenge disembunyikan.
5. **Kartu Misi diringkas**: iconrow 8 ikon diganti **"Kirim via WA"** (satu tombol WA pintar: teks colek-semua kalau masih ada yang belum beres, teks progress kalau sudah lengkap) + **"DM / Sosmed"** (share sheet → IG/TikTok/X/Threads) + tombol lebar **"Salin link grup buat ngingetin"** + "Segarkan kabar" (poll manual, senior touch). Tombol random/salin-hasil/hapus-duplikat dibuang.
6. **Story pindah ke Kabar**: Buat story / Share IG·TikTok / Salin gambar / Unduh story sekarang berlabel teks di kartu Rekap (Kabar) — kartu Misi bebas dari tombol story.
7. **Stepper ber-hook**: Grup "bikin gengnya dulu", Misi "gerak hari ini, bareng", Kabar "siapa rajin, siapa bolos".
8. **Suara panik + colek**: bunyi "tok" saat nyolek berhasil (WebAudio, tanpa aset); countdown streak yang <2 jam & belum check-in jadi oranye "panic" — ketuk untuk bunyi panik 3 beep + toast. Aman autoplay (AudioContext dibuat dari gestur tap).
9. **Tidak bisa colek diri sendiri**: baris anggota sendiri tidak dapat tombol Colek/WA (diganti label "Diri Sendiri" disabled), guard di `poke()` frontend, dan di worker+server (`400 Nggak bisa nyolek diri sendiri ya.`).

Versi: badge v0.30, worker/server health **0.5.4**.

## v0.31 "Aturan Main Jelas, Misi Rapi" — yang berubah (klarifikasi owner: kemarin salah tempat + tata letak misi ngaco)

- **Tag hook di stepper DICABUT** (salah tempat menurut owner). Diganti **strip aturan main** (`#stageRules`) tepat di bawah stepper / di antara stepper dan kartu menu — isinya berganti per stage di `applyStage`: Grup (bikin grup, pilih nama di HP ini, atur challenge & taruhan, kirim kode/link; satu HP satu grup aktif) · Misi (satu misi/hari buat semua, beres = check-in, belum beres bisa dicolek, streak bisa putus) · Kabar (semua hasil terbuka: rekap, anggota, papan skor, aktivitas).
- **Kartu Misi disusun ulang ngikutin urutan tugas user**: judul misi + progres → countdown streak → CHECK-IN → banner info (challenge/taruhan/sorotan/duel) → **PILIH KEGIATAN: field ketik misi DI ATAS chip preset** (label → field → chip, konsisten dengan form grup; sebelumnya field-nya sendirian di bawah chip) → ACARANYA KAPAN? (jadwal) → **INGETIN TEMEN:** cluster paling bawah (Kirim via WA + DM/Sosmed, Salin link grup, Segarkan kabar kecil rata kanan — bukan tombol lebar lagi).
- **Grup aktif lebih presisi**: tombol aksi ikon kriptik (copy/voice/leave) diganti tombol berlabel teks "Salin link" / "Undang via WA" / "Keluar grup" (id & handler sama). Tombol hero "Buat grup challenge / Punya kode?" sekarang hanya tampil di stage Grup saat BELUM punya grup (konsisten di `applyStage` + `renderGroupPanel`) — tidak lagi muncul di atas grup aktif.
- Worker/server tidak berubah dari v0.5.4.

## v0.32 "Jarak Presisi, Challenge Rapi" — yang berubah (screenshot owner 04:05–04:06)

- **Editor challenge di Grup Aktif diseragamkan**: field nama teks + dropdown "Challenge 7 hari" yang dobel (penyebab pilihan kerasa ilang) diganti **chip durasi** (3/7/14/30/Tanpa) + hidden `#challengeDaysSelect` (logika lama tetap jalan) + chip saran taruhan Gen Z yang sama. Nama challenge sekarang diturunkan server dari durasi ("Challenge N hari"). Submit & API mewajibkan taruhan saat challenge aktif (400 di worker/server).
- **Presisi jarak (satu ritme)**: kartu Misi jadi flex column `gap:14px` dengan semua margin anak dinolkan — tidak ada lagi jarak dobel dari margin per-elemen + garis putus-putus pemisah label (`#missionCard .tmpllabel` border-top dihapus). Margin chips di form grup/editor diseragamkan 0 (gap grid yang atur). Tombol "Segarkan kabar" diperbaiki jadi kecil rata kanan (sebelumnya `.ghost` width:100% membuatnya selebar layar).
- **Logo WA monokrom** di tombol Kirim via WA (`color:currentColor`) — tidak hijau belang lagi.
- **Banner challenge presisi tanggal**: sekarang "Challenge 7 hari • Hari 1 dari 7 • mulai 27 Des" — 7 hari adalah durasi challenge dihitung dari `startDate` (tanggal challenge dibuat/disimpan; ganti durasi me-reset startDate ke hari ini), beda urusan dengan countdown streak harian. (Di screenshot owner: grupnya memang baru dibuat hari ini dari template, jadi Hari 1.)
- **Spotlight tidak menunjuk diri sendiri**: "Paling butuh dicolek: pudin (3× Panik)" di grup solo sekarang hilang (kandidat disaring `id !== myId`; kalau cuma diri sendiri yang belum beres, sorotan disembunyikan).

Versi: badge v0.32, worker/server health **0.5.5**.

## v0.33 "Pemisah Seragam" — yang berubah (feedback owner: garis putus-putus di Misi dibalikin aja biar seragam sama menu lain)

- `border-top` dashed di label kelompok kartu Misi (`#missionCard .tmpllabel`) dikembalikan (2px dashed + padding-top 14px, warna gelap tetap via rule dark yang ada). Ritme gap 14px flex tetap jalan — garisnya sekarang duduk di tengah ritme yang sama, bukan jarak dobel.
- **Copy aturan main ditulis ulang persuasif Gen Z** (`rulesText` di `applyStage`): Grup "gas bikin gengmu sendiri… No install, no ribet." · Misi "satu hari, satu misi… Bolong sehari, nyeselnya seminggu." · Kabar "yang rajin naik podium, yang lelet kena sorot satu grup. Nggak ada tempat ngumpet."
- **Strip aturan menempel di atas isi kartunya** (klarifikasi owner: Kabar di atas Rekap): elemen `#stageRules` dipindah `applyStage` ke awal kartu menu aktif — Grup ke atas `groupCard`, Misi ke atas peekbody `missionCard`, Kabar ke atas peekbody `recapCard` (fallback ke kartu Anggota kalau rekap sembunyi tanpa challenge).
- **Kode grup kebalik**: `.code` sekarang teks putih di kotak hitam tinta (#14231A, radius 16px, padding, rata tengah) — kode grup jadi fokus utama kartu Grup Aktif.

## v0.34 "Copy Bersih, Grup Terbagi Rapi" — yang berubah (feedback owner lanjutan)

- **Kata "GEN Z" dibuang dari UI** (label "TARUHAN LUCU GEN Z:" → "TARUHAN LUCU:" di form grup + editor challenge; isi saran chip taruhan tidak berubah) **dan copy aturan main ditulis ulang bersih** tanpa slang — tetap persuasif lewat konsekuensi yang jelas: Grup "buat grupmu, tentuin namamu… Satu HP untuk satu grup aktif" · Misi "Selesai? Check-in dan streak kamu aman… Satu hari terlewat, streak terputus" · Kabar "Yang paling rajin berada di puncak; yang paling sering bolos jadi sorotan".
- **Kode grup balik ke posisi model sebelumnya** (rata kiri di bawah label KODE GRUP, `inline-block` ngepas teks) **ditambah kotak hitam membulat** di belakangnya — teks putih, padding disesuaikan letter-spacing.
- **Strip aturan balik ke posisi awal** (klarifikasi owner: jangan dimasukin ke dalam kartu): `#stageRules` statis di antara stepper dan kartu menu — khusus Kabar posisinya tepat di atas kartu Rekap Challenge (dari luar kartu). Logika pemindah-antar-kartu v0.33 dicabut; teks per menu tetap berganti di `applyStage`.
- **Isi Grup Aktif dibagi tiga blok jelas**: Grup Aktif (nama+kode+aksi+identitas) | Challenge & taruhan | Duel antar grup — sekarang satu kolom flex `gap:12px` dengan margin anak dinolkan; pemisah dashed bawaan `details` jadi pembagi antar blok yang seragam.

## v0.35 "Copy Gen Z Balik, Label Bersih" — yang berubah (klarifikasi owner: gaya copy Gen Z gapapa, yang nggak boleh kata "GEN Z" harfiah di UI)

- **Copy aturan main dikembalikan ke versi persuasif Gen Z** (v0.33): Grup "gas bikin gengmu sendiri… No install, no ribet" · Misi "satu hari, satu misi… Bolong sehari, nyeselnya seminggu" · Kabar "yang rajin naik podium, yang lelet kena sorot satu grup. Nggak ada tempat ngumpet… Gas, jangan bolong". Koreksi v0.34 yang membuang slang-nya direvert khusus copy strip ini.
- **Kata harfiah "GEN Z" tetap tidak ada di UI**: label "TARUHAN LUCU:" polos (form grup + editor), badge v0.35 tanpa kata itu. Posisi strip (awal menu, Kabar di atas Rekap) dan semua perubahan v0.34 lain tidak berubah.

## v0.36 "Grup Dibagi Tiga" — yang berubah (feedback owner: isi Grup jadi 3 bagian berbeda, tetap satu menu yang nyambung)

- **Heading ketiga bagian digedein**: "Grup Aktif" jadi 20px tegas (`.secTitle`, warna ink) dan judul summary Challenge & taruhan / Duel antar grup 20px — level judul ketiganya sama; label kecil "Kode grup" tetap kecil sebagai sublabel.
- **Deskripsi singkat di bawah judul bagian**: Challenge & taruhan ("Pilih durasi challenge-nya dan tentuin taruhan lucu buat yang bolos. Taruhan tampil di kartu Misi dan jadi bahan sorotan pas rekap keluar.") dan Duel antar grup ("Tantang grup lain pakai kode grup mereka. Dua grup jalanin challenge bareng — yang streak-nya putus duluan, kalah.").
- **Tiga kotak bagian** (`.groupsecbox`: border 2px, radius 18px, padding 14px, latar soft) di dalam Grup Aktif: **(1) Grup Aktif** (label grup, nama, kode hitam, tombol Salin/Uundang/Keluar, identitas + hint) dibungkus `<div class="groupsecbox">` baru; **(2) Challenge & taruhan** dan **(3) Duel antar grup** — details yang ada diberi class yang sama sehingga jadi kotak utuh (border solid menggantikan garis putus atas bawaan details, judul summary 16px). Masih satu menu/kartu Grup yang nyambung lewat gap flex 12px antar kotak; isi tiap kotak flex column gap 10px margin dinolkan agar presisi seragam. Perilaku buka/tutup details & semua handler tidak berubah.

## v0.37 "Grup Tiga Kartu" — yang berubah (feedback owner: pisah bagian Grup kayak modelan Rekap/Kabar — kartu sendiri-sendiri, bukan gabung satu kartu)

- **Grup Aktif dipecah jadi 3 kartu `peekcard` terpisah** persis pola Kabar (header `peekhead`: judul 22px + teaser + chevron, isi di `peekbody`): **Grup Aktif** (`#groupActiveCard`, terbuka default, teaser "Kode grup buat ngundang teman") · **Challenge & taruhan** (`#challengeCard`, teaser "Durasi & taruhan lucu buat yang bolos") · **Duel antar grup** (`#duelDetails`, id dipertahankan, teaser "Lawan grup lain, adu konsisten"). Kartu form buat/masuk grup (`#groupCard`) tetap kartu sendiri di atasnya. Elemen `<details>` lama dihapus total (handler `.peekhead` generik yang sudah ada menangani buka/tutup); deskripsi singkat tetap di dalam peekbody. Kotak-dalam-kartu v0.36 (`.groupsecbox`) & CSS-nya dibuang.
- **Visibility JS diselaraskan**: `applyStage` kini juga mengatur `#groupActiveCard`/`#challengeCard` (`stage 1 + ada grup`) dan `#duelDetails` (`+ mode synced`); `renderGroupPanel` men-toggle ketiga kartu (`none || stage!==1`) dan setter duel menghormati stage — perilaku strict-stage & demo-mode tetap sama. `#groupErrorActive` pindah ke dalam kartu Grup Aktif. Isi form/ids semua dipertahankan.

- **Semua penjelasan dipendekin + persuasif Gen Z**: hint form grup ("Bikin geng baru, sebar link-nya ke grup chat. Udah punya kode? Gas masuk.") · hint identitas ("…nyamar jadi dia di HP ini") · deskripsi Challenge ("…Yang bolos siap-siap jadi sorotan pas rekap keluar") · deskripsi Duel ("Masukin kode grup lawan. Dua grup adu streak bareng — yang putus duluan, kalah") · hint duelNone ("…gas duel") · teaser kartu: Grup "Kode buat narik teman masuk", Challenge "Yang bolos siap-siap traktir", Duel "Adu streak lawan grup sebelah". Tanpa kata harfiah "GEN Z" di UI (aturan v0.35 tetap).

## v0.38 "Background Per Menu" — yang berubah (feedback owner: background Grup/Misi/Kabar harus ada animasinya)

- **Background beranimasi per menu** di dalam `.bgfx` yang sudah ada (fixed full-screen): tiga layer `.bglayer` baru — **Grup** (hangat orange/kuning, drift horizontal 14s), **Misi** (lime energik, drift vertikal 9s), **Kabar** (orange+lime+ijo ramai, zoom-drift 11s) — ditampilkan bergantian via selector `main[data-stage="1|2|3"]` yang sudah dirawat `applyStage` (tanpa JS baru), crossfade opacity 0,8s antar-menu. Aturan lama yang menyembunyikan seluruh `.bgfx` di stage 1-3 diganti: blob+ring landing (`<i>`/`<b>`) yang disembunyikan, landing stage 0 tidak berubah. Animasi murni `transform` (tanpa animated blur — aturan hemat lama tetap), layer di-inset negatif agar tepi tak terlihat saat bergerak, opacity turun di dark theme, dan berhenti total di `prefers-reduced-motion`.

## v0.39 "Share Kode Grup" — yang berubah (feedback owner: kode grup dibikinin tombol share langsung, kecil aja)

- **Tombol Share kecil di sebelah kode grup** (`.codeShareBtn`: pill secondary dengan ikon share SVG + teks "Share", padding 8×14px font 14px) dalam baris flex `.coderow` bersama kotak hitam kode. Tap → Web Share API (`navigator.share`, judul "Grup Colekin — {nama}", teks undangan berisi nama grup + kode + link undangan, url link) membuka share sheet HP; di browser tanpa share API, fallback menyalin teks undangan lengkap + toast. Hanya tampil di mode synced (sama seperti Salin link / Undang via WA) — di demo 1 HP tombol disembunyikan `renderGroupPanel`.

## v0.40 "Kartu Kosong Dibuang" — yang berubah (bugfix dari screenshot owner: kartu putih kosong di atas Grup Aktif)

- **Label "TARUHAN LUCU" diganti "TARUHAN SI LELET"** (owner klarifikasi: ga hadir vs lelet dua hal beda — yang kena taruhan si paling lelet, ga hadir total itu kasus ekstremnya): semua tulisan user-facing ikut diganti konsisten — label ×2 (form grup + editor), placeholder ×3, hint wajib ×4, toast ×3, deskripsi kartu Challenge, strip aturan Grup, dan pesan error validasi. Isi chip saran taruhan tidak berubah.
- **Akar masalah**: sejak v0.37 kartu form buat/masuk grup (`#groupCard`, isinya `#groupNone`) dipisah dari Grup Aktif, tapi `applyStage` hanya menyembunyikannya di luar stage 1 — saat HP sudah punya grup, isinya (form) disembunyikan `renderGroupPanel` sedangkan kartunya tetap tampil = kartu putih kosong. **Fix**: `#groupCard` kini disembunyikan juga saat `hasGroup` — di `applyStage` (`stage !== 1 || hasGroup`) dan di `renderGroupPanel` (`!none || stage !== 1`). Form buat grup tetap tampil normal saat belum ada grup.

- **Ceng-cengan rekap** (ide owner): teks share rekap (WA/salin) dan kartu Rekap di Kabar kini punya baris per posisi dari helper `recapCalloutLines` — Juara dipuji ("fix paling rajin segrup…"), runner-up disemangati, yang tengah diatur (tim aman; kedua-terbawah "selamat, kamu bukan yang paling lelet"), paling lelet diroast fun ("siput aja ngalah…") + jatah taruhannya kalau grup punya taruhan. Pilihan kalimat deterministik per grup + per orang (seed gabungan `groupSeedOf`: nama grup + kode grup + startDate challenge, ditambah seed nama+% hadir) — tiap grup punya "rasa" ceng-cengannya sendiri tapi konsisten di grup yang sama; pool kalimat juga diperbanyak (juara 4, runner-up 3, tengah 3, roast lelet 6 + absen 3). Aman untuk grup 1-2 orang. Nada tetap nyindir-fun, bukan bully. Hook kalimatnya dipertegas ala Gen Z (no cap, fr, bestie, gas) dan roast terbawah bernuansa bolos/telat eksplisit ("Bolos adalah hobi utamanya", "telat terus, hadir kagak"). Dua hal dibedakan (klarifikasi owner): ga hadir sama sekali (0%, pool roast absen khusus) vs lelet (% hadir terendah tapi pernah hadir, pool roast lelet); telat check-in di hari yang sama tetap terhitung beres.
- **Tanpa emoji di rekap** (feedback owner): semua emot prefix/suffix dibuang dari baris ceng-cengan, teks rekap mingguan (🔥/😏 lama), dan gambar rekap (🐌/🧾/🔥 lama di canvas) — kata-katanya tetap persis. (Emoji di data demo landing tidak disentuh.)

## v0.41 "Tanda 7 Hari" — yang berubah (feedback owner: bagian 7 hari terakhir di "Siapa aja hari ini?" dikasih tanda/bar, bolos jadi peringatan; tanya pendapat 7 bar pas atau nggak)

- **7 kotak memang pas** (sekali lirih pola seminggu kebaca + sejajar challenge 7 hari yang paling umum) — yang diganti bentuknya: lingkaran kecil "0" diganti **kotak 23px bertanda**: beres = ✓ hijau, bolos (hari lewat, dalam window challenge) = ✗ merah muda sebagai peringatan, hari ini = ring lime (belum beres = • putih), hari sebelum challenge mulai = abu redup "·" biar nggak salah nuduh bolos. Title/aria per kotak berisi tanggal + status; label jadi "7 hari terakhir · ✓ beres · ✗ bolos". `historyDots(m, st)` sekarang menerima state untuk tahu `startDate`.

- **Durasi “Sekali acara” (1 hari) untuk acara satu kali jalan** (konsep yang disepakati owner): chip durasi baru di form grup + editor challenge (`data-days="1"`), whitelist `allowedChallengeDays` worker/server ditambah 1 (API v0.5.6; pesan validasi disamakan “taruhan si lelet”). Semantik tanggal: untuk challenge 1 hari `startDate` mengikuti tanggal `scheduledAt` (handler challenge + handler misi) selama tanggalnya hari ini/akan datang — rekap acara sekali jalan pas di hari-H dan yang ga dateng masuk jalur ga hadir 0%. Smoke API lokal PASS (400 tanpa taruhan; 201 “Challenge 1 hari”; startDate pindah ke tanggal jadwal dan bertahan saat challenge disimpan ulang).

- **Bugfix navigasi Misi mental balik ke Kabar** (laporan owner: dari Kabar tekan Misi nggak bisa): auto-pindah stage 2→3 yang tadinya nempel di `applyStage` (jalan tiap refresh/polling, jadi Misi mental balik terus begitu hari ini sudah beres) dipindah ke titik sukses check-in sendiri di `toggleMember` — sekarang hanya sekali tepat setelah check-in sendiri berhasil saat sedang di Misi; setelah itu Misi bebas dibuka lagi kapan pun dari stepper walau hari ini sudah beres (termasuk buat batalin check-in).

## v0.42 "Tanda Check-in" — yang berubah (feedback owner: jumlah tanda riwayat ngikutin durasi challenge; tanda centang cukup glyph aja tanpa kotak)

- **Tanda riwayat tetap 7 hari (hitungan minggu)**: owner mutusin balik ke 7 terakhir apa pun durasi challenge-nya (1/3/7/14/30) — pola mingguan paling gampang dibaca sekali lirih dan baris anggota selalu ringkas; total per durasi tetap ada di kartu Rekap. `historyDots` menggambar 7 hari terakhir mundur dari hari ini dengan glyph polos; hari sebelum `startDate` abu redup "·" (belum mulai) supaya tidak terlihat bolos.
- **Glyph polos tanpa kotak**: kotak 23px dihapus — tanda sekarang glyph teks: ✓ hijau (beres), ✗ merah (bolos), · abu (belum mulai), • hari ini belum beres; ring lime tetap menandai hari ini. Label dinamis "N hari terakhir · ✓ beres · ✗ bolos". Tanpa kotak, 7 tanda glyph selalu muat rapi sebaris di baris anggota.

- **Presisi layout kartu anggota "Siapa aja hari ini?"** (feedback owner: rapihin sepresisi mungkin): baris anggota sekarang rata atas (avatar 46px sejajar nama, bukan ngambang tengah), kolom nama flex vertikal gap 3px seragam, pill status + badge dibungkus baris flex `.badges` anti-wrap (status tidak wrap di tengah kata lagi), kolom aksi `.memberActions` 104px dengan tombol selebar kolom & tinggi minimum sama (Colek/WA/Beresh/Diri Sendiri sejajar rapi menggantikan inline-style lama), dan label riwayat jadi baris sendiri di bawah glyph (bukan nyelip melipat di sampingnya) — semua hook JS (`data-poke`, `data-identity`, `data-row`) tidak berubah.

- **Core "saling ngingetin" ditonjolkan lagi dari sisi penerima** (feedback owner: fitur colek/ngingetin terasa nggak ditonjolin): kartu Misi kini punya bar pengingat `.pokeRemind` oranye di atas tombol check-in — muncul otomatis saat "saya" sudah kena colek hari ini dan belum beres, teksnya menyebut jumlah colek + levelnya ("Kamu udah dicolek 3x (Panik) — ada yang nungguin kamu beres. Gas sekarang!"). Sisi pengirim tidak berubah (tombol Colek per anggota di Kabar, seksi ING...TEMEN + "Colek balik" di Misi, hook landing sudah ada dari dulu).

- **Tombol absen & colek dibuat ketemu** (feedback owner: "tombol buat ngingetin colek dan absensi dimana?"): penyebabnya check-in cuma ada di kartu Misi, sedangkan di Kabar baris "saya" cuma tombol mati "Diri Sendiri". Kini baris saya sendiri di kartu "Siapa aja hari ini?" punya tombol **Check-in** aktif (gaya ink `.selfBtn`, handler `data-absen` → `toggleMember`) yang berubah jadi "Udah beres" nonaktif setelah check-in; teks petunjuk kartu diperbarui menjelaskan tombol oranye = colek, Check-in di baris sendiri, dan tap avatar = ganti identitas. Peta tombol: absensi/check-in = Misi (tombol besar) + Kabar baris saya; colek orang = tombol Colek/WA per anggota di Kabar + seksi ING...TEMEN di Misi; colek balik = di Misi setelah saya beres.

- **Logo aplikasi terpisah di Misi** (koreksi owner: logonya aja, tulisannya dibuang): baris `.missionlogorow` sekarang **enam** ubin ikon tanpa teks dengan layout presisi — sebaris `nowrap` rata kanan, ubin tetap 44px gap 8px (≤380px ngecil seragam 38px gap 6px, glyph 22→20px): WA (`#shareWaBtn`, langsung `wa.me`), IG (`#shareIgBtn`, salin buat DM/story), TikTok (`#shareTiktokBtn`, salin buat caption/DM), Threads (`#shareThreadsBtn`, langsung `threads.net/intent/post`), X (`#shareXBtn`, langsung intent posting), share sistem (`#shareSocialBtn`, ikon panah-atas bersih buat aplikasi lain). Semua glyph brand monochrome ink di ubin `var(--card)`; ikon nodes lama juga diganti di tombol kode grup (`#shareCodeBtn`). IG/TikTok nyalin caption karena platformnya nggak punya link kirim teks.
- **Api tim menyala ngikutin yang beres** (feedback owner: makin aktif semua tim, makin menyala streaknya): elemen `#teamFlame` (ikon api SVG + teks penyemangat) di bawah countdown streak Misi, levelnya dari proporsi beres hari ini — 0% padam/redup, 1–49% mulai nyala, 50–99% membara, 100% menyala penuh (api membesar + glow + flicker halus; animasi mati di `prefers-reduced-motion`). Teksnya ngasih hitungan beres + dorongan ("kejar yang belum!") biar semangat bareng.
- **WA hijau utuh + share dinamis di Misi/Rekap/Story** (feedback owner: WA cocok di latar putih & nggak kepotong; Rekap & Story kayak Misi; tombol share dinamis — tap sekali keluar IG/TikTok/Threads/X; Misi ikut pola dinamis itu juga; baris share Misi kiri-kanannya nggak presisi): glyph WA padding viewBox (`-2 -2 28 28`) + `#25D366`. **Misi**: WA hijau tetap langsung kelihatan buat colek massal, sisanya di balik tombol share dinamis (`#missionShareToggle` → `#missionShareMenu` hidden awal: IG salin, TikTok salin, Threads/X intent langsung, share sistem terakhir). **Rekap**: semua tombol teks jadi ubin ikon + toggle share (`#recapShareToggle` → menu IG/TikTok salin teks rekap, Threads/X intent rekap). **Story**: tombol-tombol ikon + toggle share (`#storyShareBtn` → menu IG/TikTok share file story via sheet, Threads/X intent ajakan). Semua baris logo cluster tengah simetris presisi (`justify-content:center`). Handler lama tetap (`shareStoryFile`, `copyRecapFor`, `copyMissionCaption`). Warna stepper/banner dirapiin juga (feedback owner: Misi/Kabar di panel Grup abu, banner di Misi hijau sendiri): step berikutnya tampil `available` soft selama grup sudah ada (klik tetap bertahap), numer locked dilembutkan, banner duel lime → soft peach; lime sekarang khusus progres (step aktif/selesai, bar, streak aman). Palet dikunci (jawaban soal pertanyaan kesesuaian warna): background animasi per-menu dibuang hue liarnya (amber `255,183,3` → soft peach, hijau muda `143,200,74` → green palet, lime bg diturunkan) — beda menu sekarang dari arah/ritme gerak (X/Y/zoom), bukan warna baru; avatar & confetti dibuang pink/biru/kuning liarnya, siklusnya keluarga oranye/lime/soft/green-tint palet. Animasinya disederhanakan jadi **3 gerak simpel elegan** (respons owner: "3 simple aja, lebih elegan, playful boleh"): Grup geser X ±1.6% 18s, Misi geser Y ±1.6% 16s, Kabar "breathe" translate tipis + scale 1→1.025 20s (`bgZoom` lama diganti `bgBreathe`); semua transform-only, crossfade antar-menu tetap, mati total di `prefers-reduced-motion`.
- **Tombol salin link manual di Misi dibuang** (feedback owner: "Salin link grup buat ngingetin" di Misi Hari Ini kayaknya nggak perlu lagi karena sudah tercakup share dinamis): tombol `#copyMissionLinkBtn` + handlernya dicabut bersih. Link grup tetap ikut di semua jalur dinamis (WA massal, caption IG/TikTok via `copyMissionCaption`, Threads/X, share sistem); toast fallback yang dulu ngarahin ke tombol itu sekarang ngarahin ke **Salin link** di kartu Grup Aktif (`#copyInviteBtn`, tetap ada). Kartu Misi berakhir di menu dinamis + "Segarkan kabar" — lebih ringkas. Sekalian lingkaran avatar anggota yang isinya inisial polos diganti **doodle SVG** (feedback owner: ganti gambar/doodle): 6 gambar garis ink (senyum, bintang, petir, hati, matahari, spiral) dipilih stabil per anggota dari seed id+nama, tetap di lingkaran 46px yang sama — layout kartu presisi & hook tap-identity tidak berubah.
- **Pratinjau story mingguan bisa ditutup** (feedback owner: gambar story di Rekap kalau sudah diklik keluar terus nggak mau hilang): tombol ikon gambar story sekarang **toggle** — tap saat pratinjau tampil menyembunyikan pratinjau + tombol unduh story (dengan `aria-expanded`), tap lagi buat nampilin (canvas dibangun ulang seperti sebelumnya). Pratinjau juga otomatis sembunyi saat pindah menu dari Kabar (`applyStage` stage≠3) dan saat kartu Rekap Challenge ditutup (handler peekhead). Sekalian (feedback owner) logo WA bentuknya dipertahankan persis — padding anti-kepotong tetap — tapi warnanya diganti dari hijau `#25D366` jadi hitam ink Colekin (`var(--ink)`) di tombol WA Misi & Rekap.
- **Background animasi dibuat kerasa playful lagi** (feedback owner: "background animasinya mana dah? kurang playful"): versi elegan v0.45 terlalu halus (±1,6% 16–20s) sampai nyaris nggak kelihatan. Sekarang tetap **3 gerak simpel & palet terkunci**, tapi jarak geser ±3%, ritme lebih hidup (Grup slideX 14s, Misi slideY 11s, Kabar breathe scale 1→1,05 12s) dan intensitas gradien dinaikkan supaya geraknya kebaca di celah antar-kartu/tepian layar. Transform-only + crossfade + reduced-motion mati tetap. Didekorasi juga **bubble kosong** (cincin lingkaran gradien), **bintang kecil** (data-URI SVG), dan **dot pattern** tipis — semua warna keluarga palet (oranye/soft/lime/green/ink transparan), menempel di layer yang bergerak; chat bubble hanya bentuk kosongnya, tanpa teks.
- **Dekor background jadi bentuk dinamis sungguhan** (feedback owner: bintang tile kemarin terlalu gede & statis; animasi belakang harus dinamis, transisi smooth bentuknya berubah dari apa jadi apa): tile gradient statis (dot pattern, ring, bintang data-URI) dicabut total; diganti elemen `.bgshape` per layer — bubble cincin melayang naik membesar tipis (`bubFloat`), bintang kecil 11–15px twinkle muter 0→72deg + scale morph halus (`starTwinkle`), dot napas (`dotPulse`) — durasi/delay beda per bentuk. 3 gerak layer utama (slideX/slideY/breathe) & palet terkunci tetap; semua bentuk mati di `prefers-reduced-motion`.
- **Posisi bentuk background diperbaiki supaya kelihatan** (feedback owner: "kok ga tampil yah?"): penyebabnya koordinat bentuk dihitung dari layer oversize (`inset:-12% -18%`) — banyak bentuk jatuh di luar jendela layar atau ketimpa kartu opaque. Layer dikecilin ke `inset:-5% -7%`, semua 18 bentuk (6 per menu) diposisikan ulang di jendela kelihatan (tepian kiri/kanan + sudut header), alpha warna dikuatin dikit. Baris bgfx dirakit ulang bersih (regex pengganti v0.49 sempat menyisakan bentuk lama yatim di luar layer). Ditambah (feedback owner) **transisi ganti menu yang smooth** (`.stageFx`: napas opacity+scale 0,8s sekali per pindah stage di `setStage`, bukan langsung ganti) dan **parallax scroll halus** (`.bgfx` digeser maks 48px ngikut scroll, listener passive+rAF) biar nyaman di mata; keduanya mati total di `prefers-reduced-motion`.
- **Susunan Grup & Misi dirapikan** (feedback owner: susunan Grup/Misi terasa aneh — bukan perasaan aja): di **Misi**, banner challenge + taruhan si lelet + sorotan + duel yang jadi motivasi sebelum check-in dipindah ke **atas** tombol check-in (sebelumnya di bawah CTA); `pokeRemind` tetap tepat di atas tombol. Di **Grup Aktif**, pemilih identitas "Saya di HP ini" naik ke bawah nama grup (sebelum kode & tombol grup) karena menentukan siapa "saya" di semua menu. Urutan **Kabar** (rekap→anggota→papan skor→aktivitas) dinilai sudah aman, tidak diubah. Murni pindah urutan DOM — semua id/handler tetap.
- **Contoh vs form asli diperjelas** (feedback owner heran: sebelum masukin kode, landing sudah "keisi semua" — kenapa di dalam ngisi data lagi?): kotak landing adalah **demo contoh yang muter** (`demoScenes`, Raka/Bima/Sari) — bukan data asli/tersimpan. Badge "Live demo" diganti **"Contoh tampilan"** + catatan "Ini contoh doang — bukan grup beneran. Grup aslimu baru dibuat di form berikutnya ya." Form Grup diberi label **BIKIN GRUP BARU** vs **ATAU UDAH PUNYA KODE?**; hint gabung menegaskan nama grup/misi/durasi/taruhan **ngikut yang bikin grup** — yang gabung cukup kode + nama. Murni teks/label, logika form tidak berubah.
- **Editor pasca-kode diperjelas bukan ngisi ulang** (klarifikasi owner: "habis Gas sekarang kan ngisi data, pas udah dapat kodenya masa isi data lagi?"): setelah bikin/gabung grup, `enterSynced` lompat ke Misi — di sana ada pemilih kegiatan, dan di Grup ada editor Challenge. Keduanya editor **opsional buat ngubah**, bukan keharusan ngisi dari nol. Sekarang: input misi di-`render()` **terisi misi yang lagi jalan** (`missionInput.value = st.mission`, kecuali lagi fokus ngetik) + hint "Misi di atas udah kepakai dari pas bikin grup. Ganti di sini cuma kalau mau ganti misi hari ini." Editor Challenge: hint diganti "Ini buat ngubah aja — durasi & taruhan udah keisi dari pas bikin grup" dan tombolnya jadi **Simpan perubahan** (nilainya memang sudah di-prefill `renderGroupPanel` dari state sejak dulu; wording-nya aja yang kayak form pertama). Logika simpan tidak berubah.
- **Navigasi stepper diperkuat** (feedback owner: "ngebug lagi di bagian Grup Misi Kabar" → gejala dipilih: pindah menu nyangkut): logika stage dites semua permutasi Grup↔Misi↔Kabar di harness dan lolos, jadi titik rapuhnya ada di level tap HP asli — step masih `<div>`+`<span>` dan pindah ngandelin delegasi `closest()` di nav. Sekarang ketiga step adalah **`<button type="button">` asli** (reset font/color/appearance di CSS `.step`) dengan **listener langsung per tombol** (`stepTap`, `stopPropagation`) + delegasi nav tetap dipasang; `clickable` di `applyStage` disamakan sama handler (`n===1 || hasGroup`) biar nggak ada step available tapi `aria-disabled`; abis pindah menu halaman **scroll ke atas** (smooth, auto kalau reduced-motion). Perilaku stage & syarat grup tidak berubah.
- **Editor pasca-kode dibalik maksud ubah** (klarifikasi owner sebelum merge: "udah ngisi data, kok di Misi sama Grup ngisi lagi? Duel antar grup bener tuh"): Duel memang data baru (kode lawan + durasi duel, belum pernah diisi pas bikin grup) jadi **tidak diubah**. Di **Misi**, pemilih kegiatan + jadwal sekarang di dalam `#missionEditBox` yang **hidden default** di belakang tombol **Ganti misi hari ini** (`setMissionEditOpen`; auto-tutup habis pilih preset/Pakai/Jadwalkan/Batalkan) — misi yang lagi jalan tetap tampil di judul kartu, nggak ada kesan ngisi ulang. Di **Grup**, teaser kartu Challenge sekarang dinamis (`#challengeTeaser` = durasi + taruhan yang lagi kepakai, keliatan walau kartu tertutup) plus baris `#challengeCurrent` "Sekarang kepakai: …" di dalam kartu; form di bawahnya murni revisi. Logika simpan misi/challenge tidak berubah. (Tes toggle sempat nangkep ekspresi buka/tutup kebalik — sudah dibenerin & lolos ulang.)
- **Form Challenge disembunyikan di balik tombol Ubah** (feedback owner + screenshot: "masih double cuy" — kartu Challenge di Grup isinya form persis kayak pas bikin grup (durasi + taruhan + chips) dan ringkasan v0.55 malah nulis "taruhan belum diisi" jadi makin kerasa disuruh ngisi): sekarang form-nya (`#challengeForm`) dibungkus `#challengeEditBox` **hidden default** di belakang tombol **Ubah challenge** (`setChallengeEditOpen`, auto-tutup habis simpan; pola sama kayak pemilih Misi v0.55). Yang keliatan tanpa tap apa-apa cuma teaser dinamis + baris "Sekarang kepakai: …". Wording taruhan kosong dilembutkan jadi "belum disetel (santai, bisa diatur kapan aja lewat tombol Ubah)". Duel tidak diubah (data baru). Catatan dari screenshot: browser Lemur owner masih cache HTML lama (label BIKIN GRUP BARU / ATAU UDAH PUNYA KODE nggak keliatan) — hard-refresh sampai badge v0.56.
- **Api streak ala TikTok di Misi** (feedback owner: streak di Misi kecil, minta kayak streak TikTok dari api kecil sampai kompor gas menyala + dijelasin guna streak): pill `.teamflame` 22px digedein jadi kartu api besar — ukuran api ngikut **streak pribadi** (`selfMember().streak`, level 0/1/3/7/14/30 hari → 38/44/52/60/70/80px, glow oranye naik per level, lvl5 & heat tim 3 flicker; `data-lvl` di-set `renderTeamFlame`, transisi width/height, mati di reduced-motion). Teksnya sekarang bertumpuk: **"Streak kamu: N hari — …"** (label level: padam/kecil/nyala/gede/"kayak kompor nyala"/penuh) + status api tim hari ini (tetap, dari `data-heat`) + info statis guna streak ("hari beruntun check-in; bolong pakai 1 nyawa freeze kalau masih ada" — sesuai logika `localToggle`/worker: freeze mulai 1, kepakai sekali buat nyelamatin streak). Countdown `streakCd` tidak berubah.
- **Api streak dibuat berlapis ala-3D sesuai palet Colekin** (feedback owner: "apinya modelan 3d gitulah tapi sesuai Colekin"): SVG api datu-warna (path Material `whatshot`) diganti tumpukan 3 lapis path yang sama dengan skala mengecil nempel dasar — luar `var(--orange)`, tengah `#FFC078`, inti `#FFE8D6` (semua warna palet yang sudah disetujui: oranye logo + peach avatar + soft) — plus ellipse **bayangan dasar** dan **sorot kilau** putih miring. Level 0 (padam) semua lapis jadi abu (`#9AA79D/#B9C4BC/#D8DFD9`, kilau meredup). Ukuran per level, glow, flicker, dan reduced-motion dari v0.57 tidak berubah; ikon api kecil di landing tidak disentuh. 3D beneran (WebGL) sengaja nggak dipakai — prototipe satu file tanpa dependency.
- **Audit tampilan total (fase frontend)** (pilihan owner: audit semua layar, beresin yang paling janggal): (1) Di Grup tanpa grup, blok **gabung pakai kode naik ke atas** form bikin grup — sebelumnya orang yang bawa kode harus scroll melewati form bikin yang panjang; urutan hint dibalik, label BIKIN GRUP BARU dapat margin atas. `focusGroupForm` sekarang scroll ke input tujuan (bukan cuma kepala kartu) biar tombol hero "Punya kode? Gabung" mendarat tepat di form gabung. (2) Baris status server `Server tersambung · v0.5.6` sekarang **hidden saat sehat**, cuma muncul saat server tidak terjangkau. (3) Header di stage 1–3 diringkas: `#taglineText`/`#subText` disembunyikan (teksnya sisa scene demo landing yang muter — nggak konsisten antar-menu), padding bawah header dikecilkan; logo/tema/badge tetap. Bonus: hint identitas diganti bahasanya ("Pilih nama kamu di sini — atau tap avatar teman kalau HP ini lagi dipakai dia"), buang jargon "(Mode prototipe.)"/"nyamar". Murni frontend, `worker.js` tidak disentuh (sesuai urutan owner: frontend dulu, backend & DevOps belakangan — sudah dicatat di PENGINGAT). Catatan roadmap + baris live v0.58 ikut di commit ini.
- **Daftar vs gabung jadi tab sebelahan + bisa digeser** (feedback owner: pisahkan daftar grup & gabung grup kayak sebelahan, orang yang tinggal gabung bisa geser): di kartu Grup tanpa grup sekarang ada tabbar segmen **Gabung | Bikin baru** (`#joinTabBtn`/`#createTabBtn`, `role=tablist`) dengan dua panel `#joinPanel`/`#createPanel` — hanya satu tampil (default **Gabung** kebuka, bikin baru hidden). Pindah panel lewat tap tab **atau geser horizontal** (`touchstart/touchend` passive, ambang 55px & dominan horizontal — scroll vertikal nggak keganggu), panel masuk dengan animasi geser halus 0,28s (mati di reduced-motion). `focusGroupForm` sekarang ikut mindahin panel yang benar sebelum fokus (hero "Punya kode?" → Gabung, hero/Gas → Bikin baru). Label "ATAU UDAH PUNYA KODE?" jadi "UDAH PUNYA KODE?". Semua id form tidak berubah; murni frontend.

## Tes terakhir (27 Des 2026, lokal sandbox — v0.60)

- `node --check` script di `index.html` → OK.
- Cek konsistensi statis: **4/4 template nyambung** — teks misi tiap template ada persis di chip kegiatan (14 chip), dan durasi tiap template (7/30/14/7) ada di dropdown `#createChallengeDays`.
- Server lokal (`node server.js`): health `0.5.5`; smoke fungsional challenge 3/3 PASS (tanpa taruhan 400, dengan taruhan nama otomatis "Challenge 14 hari" + startDate hari ini); smoke halaman 6/6 PASS. Cek statis v0.32 15/15 PASS. Smoke fungsional API (v0.30) 5/5 PASS: create challenge tanpa taruhan → 400; tanpa taruhan+tanpa challenge → lolos; dengan taruhan → OK; self-poke → 400; Budi colek Raka → 200 (pokes=1). Smoke halaman 7/7 PASS. Cek statis v0.30 12/12 PASS. (badge, chip durasi 14 hari, hidden input durasi, select lama hilang, grid2, field misi di bawah chip, listener chip durasi, toast kotak). Cek statis urutan form PASS (template < kegiatan < misi < durasi < taruhan; semua misi & hari template cocok chip).
- Harness DOM (Node, tanpa browser): **51/51 PASS** (harness v0.23 dipakai ulang). Tes api tim v0.44 (level panas 0/1/2/3 + teks menyala penuh/padam) PASS; smoke halaman enam logo aplikasi terpisah + api tim PASS.
- Artefak tes (`data/db.json` lokal) sudah dibersihkan, tidak ikut commit.

## Pending / next step

1. **Merge v0.60 ke `main`** (menunggu aba-aba owner) → Cloudflare Workers Builds auto-deploy ±1 menit. Pola tetap: habis merge, branch remote `arena/...` langsung dihapus. Fase berjalan: **frontend dulu**; backend & DevOps belakangan (lihat PENGINGAT).
2. **Cek visual v0.60 di HP asli** (hard-refresh sampai badge v0.60): menu Grup tanpa grup — tab **Gabung | Bikin baru** sebelahan di atas; default Gabung kebuka; tap tab lawan pindah panel; geser kiri/kanan di dalam panel juga pindah; tombol hero "Punya kode? Gabung" mendarat di panel Gabung, "Buat grup challenge"/Gas mendarat di panel Bikin baru. Sisanya (header ringkas, status server, Misi/Kabar/Duel) tetap.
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

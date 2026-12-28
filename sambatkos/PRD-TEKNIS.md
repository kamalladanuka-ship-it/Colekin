# SambatKos — PRD Teknis & Rencana QA (MVP)

> Keputusan sesi 2026-12-28. Sumber konsep: `RESUME-SAMBATKOS.md`.
> Status: **keputusan dikunci, implementasi frontend demo + backend disiapkan, belum deploy.**

## 1. Keputusan stack

| Lapis | Keputusan | Alasan |
|---|---|---|
| Frontend | Vanilla HTML/CSS/JS satu halaman (`index.html`), tanpa framework/build | Pola proyek owner (Colekin) terbukti; ringan, mobile-first, mudah dirawat |
| Backend | Cloudflare Worker (`worker.js`) | Gratis tanpa kartu kredit, satu akun dengan deploy Colekin |
| Database | Cloudflare KV, satu blob `db` (`SAMBATKOS_DB`) | Cukup untuk MVP skala satu kos; pola sama dengan Colekin |
| Static assets | Folder repo SambatKos sendiri (`wrangler.toml`, assets directory `.`) | Repo terpisah dari Colekin (target resume) |
| Deploy | Push ke repo SambatKos → Cloudflare Workers Builds | Sama seperti pola Colekin; **belum dijalankan** — menunggu akses/verifikasi |
| Notifikasi, AI, pembayaran, native app | Di luar MVP | Sesuai out-of-scope resume |

Hosting lokal tetap gratis tanpa kartu kredit (Cloudflare). Tidak memakai tunnel dari sandbox.

## 2. Model ruang & autentikasi (MVP sederhana)

Satu ruang = satu kos/rumah bersama.

- **Buat ruang:** pengurus mengisi nama ruang + nama samaran pengurus → server membuat `code` ruang 6 karakter (huruf/angka mudah dibaca) dan anggota pertama berrole `moderator`. Respons berisi `memberId` + `token` (sekali tampil, disimpan klien).
- **Gabung ruang:** penghuni memasukkan kode ruang + nama samaran → server membuat anggota role `member` dan token baru.
- **Token:** acak 128-bit dari `crypto.getRandomValues`; yang disimpan di KV hanya **hash SHA-256**. Setiap request anggota mengirim header `X-Member-Id` + `X-Member-Token`.
- **Klien luar ruang tidak bisa membaca laporan:** semua endpoint ruang wajib auth anggota ruang itu; kode salah/token salah → `401`.
- **Peran ditentukan server:** `moderator` hanya dari pembuat ruang (MVP belum ada promosi moderator). Frontend demo lokal memakai pemilih peran sebagai *simulasi* — di versi backend peran tidak bisa dipilih bebas.
- Tidak ada email, password, nomor HP, alamat, atau data pribadi lain yang diminta/ditampilkan.

Keterbatasan yang disadari: siapa pun yang punya kode ruang bisa gabung (kode = undangan, pola sama dengan grup Colekin). Tautan undangan resmi ada di fase Next.

## 3. Schema data (KV blob `db`)

```json
{
  "rooms": {
    "ABC123": {
      "name": "Kos Melati",
      "createdAt": "2026-12-28T00:00:00.000Z",
      "members": {
        "<memberId>": {
          "alias": "Penghuni A",
          "role": "member | moderator",
          "tokenHash": "<sha256 hex>",
          "joinedAt": "ISO string"
        }
      },
      "reports": {
        "<reportId>": {
          "title": "Air mati lagi",
          "category": "Fasilitas",
          "story": "…",
          "authorId": "<memberId>",
          "authorAlias": "Penghuni A",
          "status": "Baru | Dalam proses | Selesai",
          "votes": ["<memberId>"],
          "flags": [{ "by": "<memberId>", "reason": "…", "at": "ISO" }],
          "statusHistory": [{ "status": "Baru", "by": "<memberId>", "at": "ISO" }],
          "createdAt": "ISO",
          "updatedAt": "ISO",
          "deleted": false
        }
      }
    }
  }
}
```

Aturan data:

- `votes` array berisi memberId unik — vote kedua dari anggota sama tidak menggandakan (endpoint bersifat set-on/set-off eksplisit).
- `statusHistory[0]` selalu `Baru` saat laporan dibuat; setiap perubahan status moderator menambah entri baru.
- `deleted: true` = soft delete oleh moderator; laporan terhapus tidak muncul di daftar anggota (tetap tercatat untuk audit sederhana MVP).
- Semua tanggal ISO-8601 UTC; tampilan memakai locale `id-ID`.

## 4. Kontrak API

Base path `/api`. Semua respons JSON. Error berbentuk `{ "error": "<pesan>", "field"?: "<nama field>" }`.

| Method & path | Auth | Body | Sukses | Gagal utama |
|---|---|---|---|---|
| `GET /api/health` | — | — | `200 {ok:true, service:"sambatkos"}` | — |
| `POST /api/rooms` | — | `{name, alias}` | `201 {code, memberId, token, room}` | `400` validasi |
| `POST /api/rooms/:code/join` | kode ruang | `{alias}` | `201 {memberId, token, room}` | `404` kode salah, `400` validasi |
| `GET /api/rooms/:code` | anggota | — | `200 {room:{name,code}, me:{id,alias,role}, reports:[…]}` (tanpa yang terhapus) | `401` bukan anggota |
| `POST /api/rooms/:code/reports` | anggota | `{title, category, story}` | `201 {report}` status `Baru` | `400` validasi per field, `401` |
| `POST /api/rooms/:code/reports/:id/vote` | anggota | `{on: true/false}` | `200 {report}` vote unik/batal | `404`, `401` |
| `PATCH /api/rooms/:code/reports/:id/status` | **moderator** | `{status}` | `200 {report}` + history baru | `403` bukan moderator, `400` status tak dikenal |
| `POST /api/rooms/:code/reports/:id/report` | anggota | `{reason}` | `200 {report}` flag tercatat | `400`, `404`, `401` |
| `DELETE /api/rooms/:code/reports/:id` | **moderator** | — | `200 {ok:true}` soft delete | `403`, `404` |

Health check lama pola Colekin tetap dipakai supaya smoke test seragam.

## 5. Validasi (batas implementasi — dari resume bagian 6)

| Field | Aturan |
|---|---|
| Nama ruang | wajib, 3–60 karakter |
| Nama samaran | wajib, 2–30 karakter |
| Judul laporan | wajib, 5–80 karakter |
| Kategori | wajib, salah satu: `Fasilitas`, `Kebersihan`, `Keamanan`, `Kebisingan`, `Owner/Pengurus`, `Keuangan`, `Lainnya` |
| Cerita | wajib, 10–1000 karakter |
| Alasan laporan konten | wajib, 5–300 karakter |
| Status | hanya `Baru`, `Dalam proses`, `Selesai` |

Frontend menampilkan error yang terhubung ke field (`aria-describedby`, `aria-invalid`, ringkasan error terfokus), bukan hanya teks umum. Copy peringatan permanen di form: *“Jangan tulis alamat, nomor HP, atau data pribadi.”*

## 6. Frontend (v0.2)

- Layout mobile-first; ≤900px satu kolom (sidebar menjadi blok filter di atas feed); >900px sidebar kiri (ringkasan + filter) + feed kanan; tombol utama tunggal **“Buat sambatan”**.
- Warna: teks slate gelap, permukaan abu dingin, teal aksi utama, amber status. Font sans-serif sistem; timestamp monospace.
- State wajib: loading (skeleton saat muat/filter), empty (`Belum ada sambatan. Kalau ada masalah di kos, mulai dari sini.`), error inline, sukses (toast + laporan baru muncul di atas).
- Detail laporan: cerita penuh, vote, timeline status, kontrol moderator (ubah status/hapus), tombol laporkan konten.
- Semua tombol/form memakai elemen native yang bisa dioperasikan keyboard; fokus terlihat jelas.
- Demo lokal v0.2 memakai `localStorage` dan **mensimulasikan** peran (pemilih Anggota/Pengurus) — jelas diberi label demo. Sprint backend mengganti sumber data ke API di atas tanpa mengubah tampilan/kontrak field.

## 7. Rencana QA (terikat kriteria selesai MVP resume bagian 10)

Fungsional:

- [ ] Buat laporan: kosong/kependekan → error per field + fokus ke field pertama; valid → sukses, status `Baru`, muncul di daftar.
- [ ] Daftar menampilkan kategori, judul, status, vote, waktu untuk tiap laporan.
- [ ] Filter kategori dan status bekerja bersamaan; empty state tampil saat hasil kosong; loading skeleton tampil sesaat saat filter berubah.
- [ ] Vote: anggota sama menekan dua kali tidak menggandakan (on→on tetap 1; on→off kembali 0); anggota lain menambah 1.
- [ ] Anggota biasa mengubah status → ditolak (`403` di API; di demo lokal kontrol moderator tersembunyi/nonaktif). Moderator mengubah status → status + timeline + waktu berubah.
- [ ] Laporkan konten tercatat; moderator menghapus → laporan hilang dari daftar anggota.
- [ ] Tanpa auth/kode salah → tidak bisa membuka ruang (`401`); laporan ruang lain tidak terlihat.

Backend (harness Node dengan KV mock):

- [ ] `node --check worker.js` lolos (dievaluasi sebagai modul).
- [ ] Alur buat ruang → gabung → buat laporan → vote → status moderator → laporkan → hapus, semua assertion lolos.
- [ ] Validasi batas tiap field menghasilkan `400` dengan `field` yang benar.

Layout & aksesibilitas:

- [ ] 360px dan 1440px: tidak ada overflow horizontal (`scrollWidth <= clientWidth`).
- [ ] Tab menelusuri form & tombol secara logis; Enter/Space mengoperasikan vote; error terhubung ke field lewat `aria-describedby`.
- [ ] Kontras teks utama/status lolos keterbacaan dasar (teks gelap di atas slate/amber muda, teal untuk tombol dengan teks putih).

Smoke:

- [ ] `node server.js` lokal melayani `index.html` (200) dan menolak traversal keluar folder.
- [ ] Setelah deploy (nanti): `GET /api/health` 200 di domain SambatKos sendiri.

## 8. Urutan implementasi & repo terpisah

1. Frontend v0.2 sesuai spek di folder ini (selesai sesi ini, demo lokal).
2. Backend `worker.js` + `wrangler.toml` sesuai kontrak ini (selesai sesi ini, teruji harness, **belum deploy**).
3. Pisahkan folder ini menjadi repo GitHub `SambatKos` sendiri — folder di repo Colekin hanya staging sampai repo itu jadi rumah resmi; setelah itu folder staging di Colekin diganti pointer agar terpisah total.
4. Deploy: buat KV `SAMBATKOS_DB` di Cloudflare, isi `database_id` di `wrangler.toml`, push repo SambatKos → Workers Builds.
5. Ganti frontend dari simulasi lokal ke API backend (token anggota asli), lalu QA penuh sesuai bagian 7 di perangkat nyata.

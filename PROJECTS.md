# Peta Folder Project

Repo ini sekarang menampung **lebih dari satu project**. Supaya nggak nyampur,
tiap project punya foldernya sendiri:

| Folder | Project | Cara jalanin | Deploy |
|---|---|---|---|
| _(root repo)_ | **Colekin** — `index.html`, `worker.js`, `server.js`, `RESUME-PROJECT.md` | `node server.js` → http://localhost:8020 | Live via Cloudflare Worker (push ke `main`) |
| [`sambatkos/`](./sambatkos/) | **SambatKos** — `sambatkos/index.html`, `sambatkos/server.js`, `sambatkos/RESUME-SAMBATKOS.md` | `node sambatkos/server.js` → http://localhost:8021 | Belum deploy — tidak ikut Worker Colekin (lihat `.assetsignore`) |

## Aturan folder

- **Root repo khusus Colekin.** Jangan taruh file project lain di root.
- Project baru = folder baru (mis. `sambatkos/`, atau `projects/<nama>/`
  untuk project berikutnya). Tiap folder project wajib punya:
  `README.md` sendiri + file resume sesi sendiri (pola: `RESUME-<NAMA>.md`).
- Folder project lain wajib didaftarkan di `.assetsignore` supaya tidak
  ikut ter-serve oleh Cloudflare Assets Colekin (`directory = "."` di
  `wrangler.toml`).
- Port lokal dibedakan per project: Colekin `8020`, SambatKos `8021`,
  project berikutnya naik satu angka.
- Kalau sebuah folder project sudah mandiri dan mau jadi repo GitHub
  sendiri, folder itu tinggal di-push sebagai repo baru — isinya
  self-contained, tidak tergantung file root (kecuali dinyatakan lain).

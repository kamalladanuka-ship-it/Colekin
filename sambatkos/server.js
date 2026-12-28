// SambatKos — server statis lokal (tanpa dependency, Node >=18).
// Folder ini TERPISAH dari Colekin di root repo: jalankan dari sini.
//   node server.js            -> http://localhost:8021
//   PORT=9000 node server.js  -> port kustom
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 8021;
const ROOT = __dirname;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
};

const server = http.createServer((req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    let rel = decodeURIComponent(url.pathname);
    if (rel === "/") rel = "/index.html";

    const filePath = path.normalize(path.join(ROOT, rel));
    if (!filePath.startsWith(ROOT)) {
      res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("Forbidden");
    }
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        return res.end("Sambatan tidak ditemukan (404)");
      }
      const type = MIME[path.extname(filePath).toLowerCase()] || "application/octet-stream";
      res.writeHead(200, { "Content-Type": type, "Cache-Control": "no-store" });
      res.end(data);
    });
  } catch (e) {
    res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Server error: " + e.message);
  }
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`SambatKos jalan di http://localhost:${PORT}`);
});

// SambatKos — Cloudflare Worker backend (API ruang privat + laporan kos).
// Kontrak lengkap: lihat PRD-TEKNIS.md. KV binding: SAMBATKOS_DB (satu blob "db").
// Di repo SambatKos sendiri file ini jadi root bersama index.html + wrangler.toml.

const CATEGORIES = ["Fasilitas", "Kebersihan", "Keamanan", "Kebisingan", "Owner/Pengurus", "Keuangan", "Lainnya"];
const STATUSES = ["Baru", "Dalam proses", "Selesai"];
const CODE_CHARS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET,POST,PATCH,DELETE,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, X-Member-Id, X-Member-Token",
};

function json(status, obj) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...CORS },
  });
}
function err(status, message, field) {
  return json(status, field ? { error: message, field } : { error: message });
}
function nowIso() { return new Date().toISOString(); }
function randCode(len) {
  const a = new Uint8Array(len);
  crypto.getRandomValues(a);
  let s = "";
  for (let i = 0; i < len; i++) s += CODE_CHARS[a[i] % CODE_CHARS.length];
  return s;
}
function randHex(bytes) {
  const a = new Uint8Array(bytes);
  crypto.getRandomValues(a);
  return [...a].map((b) => b.toString(16).padStart(2, "0")).join("");
}
async function sha256Hex(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function clean(v) { return typeof v === "string" ? v.trim() : ""; }
function lenErr(v, min, max) {
  if (v.length < min) return "too_short";
  if (v.length > max) return "too_long";
  return null;
}

async function loadDb(env) {
  if (!env.SAMBATKOS_DB) return null;
  const raw = await env.SAMBATKOS_DB.get("db");
  if (!raw) return { rooms: {} };
  try { const db = JSON.parse(raw); if (db && typeof db === "object" && db.rooms) return db; } catch (e) { /* fallthrough */ }
  return { rooms: {} };
}
async function saveDb(env, db) {
  await env.SAMBATKOS_DB.put("db", JSON.stringify(db));
}

function publicReport(r) {
  return {
    id: r.id, title: r.title, category: r.category, story: r.story,
    authorId: r.authorId, authorAlias: r.authorAlias,
    status: r.status, votes: r.votes.length,
    votedByMe: false, // diisi ulang per peminta di handler
    votedBy: r.votes.slice(),
    flagsCount: (r.flags || []).length,
    statusHistory: r.statusHistory,
    createdAt: r.createdAt, updatedAt: r.updatedAt,
  };
}

async function authMember(req, env, code, db) {
  const room = db.rooms[code];
  if (!room) return { error: err(404, "Ruang tidak ditemukan. Periksa kode ruangnya.") };
  const memberId = req.headers.get("X-Member-Id") || "";
  const token = req.headers.get("X-Member-Token") || "";
  const m = room.members[memberId];
  if (!m || !token) return { error: err(401, "Kamu belum masuk ruang ini. Gabung dulu pakai kode ruang.") };
  const hash = await sha256Hex(token);
  if (hash !== m.tokenHash) return { error: err(401, "Token anggota tidak cocok. Gabung ulang ke ruang.") };
  return { room, member: { id: memberId, ...m } };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS });
    }
    if (path === "/api/health" && request.method === "GET") {
      return json(200, { ok: true, service: "sambatkos", version: "0.2.0" });
    }
    if (!path.startsWith("/api/")) {
      // Aset statis diurus Cloudflare Assets; Worker hanya melayani /api/*.
      return new Response("Not found", { status: 404 });
    }
    if (!env.SAMBATKOS_DB) {
      return err(500, "KV SAMBATKOS_DB belum terhubung. Lihat PRD-TEKNIS.md bagian deploy.");
    }

    const db = await loadDb(env);
    const seg = path.split("/").filter(Boolean); // ["api","rooms",...]

    // POST /api/rooms — buat ruang, pembuat jadi moderator
    if (seg.length === 2 && seg[1] === "rooms" && request.method === "POST") {
      let body = {};
      try { body = await request.json(); } catch (e) { return err(400, "Body harus JSON."); }
      const name = clean(body.name), alias = clean(body.alias);
      if (lenErr(name, 3, 60)) return err(400, "Nama ruang wajib 3–60 karakter.", "name");
      if (lenErr(alias, 2, 30)) return err(400, "Nama samaran wajib 2–30 karakter.", "alias");
      let code = randCode(6);
      let guard = 0;
      while (db.rooms[code] && guard++ < 10) code = randCode(6);
      const memberId = randHex(8);
      const token = randHex(16);
      const ts = nowIso();
      db.rooms[code] = {
        name, createdAt: ts,
        members: { [memberId]: { alias, role: "moderator", tokenHash: await sha256Hex(token), joinedAt: ts } },
        reports: {},
      };
      await saveDb(env, db);
      return json(201, { code, memberId, token, room: { name, code } });
    }

    // POST /api/rooms/:code/join — gabung pakai kode ruang
    if (seg.length === 4 && seg[1] === "rooms" && seg[3] === "join" && request.method === "POST") {
      const code = seg[2].toUpperCase();
      const room = db.rooms[code];
      if (!room) return err(404, "Ruang tidak ditemukan. Periksa kode ruangnya.");
      let body = {};
      try { body = await request.json(); } catch (e) { return err(400, "Body harus JSON."); }
      const alias = clean(body.alias);
      if (lenErr(alias, 2, 30)) return err(400, "Nama samaran wajib 2–30 karakter.", "alias");
      const memberId = randHex(8);
      const token = randHex(16);
      room.members[memberId] = { alias, role: "member", tokenHash: await sha256Hex(token), joinedAt: nowIso() };
      await saveDb(env, db);
      return json(201, { code, memberId, token, room: { name: room.name, code } });
    }

    // Semua endpoint di bawah wajib anggota ruang
    if (seg.length >= 3 && seg[1] === "rooms") {
      const code = seg[2].toUpperCase();
      const a = await authMember(request, env, code, db);
      if (a.error) return a.error;
      const { room, member } = a;

      // GET /api/rooms/:code
      if (seg.length === 3 && request.method === "GET") {
        const reports = Object.values(room.reports)
          .filter((r) => !r.deleted)
          .sort((x, y) => (x.createdAt < y.createdAt ? 1 : -1))
          .map((r) => ({ ...publicReport(r), votedByMe: r.votes.includes(member.id) }));
        return json(200, {
          room: { name: room.name, code },
          me: { id: member.id, alias: member.alias, role: member.role },
          reports,
        });
      }

      // POST /api/rooms/:code/reports
      if (seg.length === 4 && seg[3] === "reports" && request.method === "POST") {
        let body = {};
        try { body = await request.json(); } catch (e) { return err(400, "Body harus JSON."); }
        const title = clean(body.title), story = clean(body.story), category = clean(body.category);
        if (lenErr(title, 5, 80)) return err(400, "Judul wajib diisi (5–80 karakter).", "title");
        if (!CATEGORIES.includes(category)) return err(400, "Pilih kategori yang tersedia.", "category");
        if (lenErr(story, 10, 1000)) return err(400, "Cerita wajib diisi (10–1000 karakter).", "story");
        const ts = nowIso();
        const report = {
          id: randHex(8), title, category, story,
          authorId: member.id, authorAlias: member.alias,
          status: "Baru", votes: [], flags: [],
          statusHistory: [{ status: "Baru", by: member.alias, at: ts }],
          createdAt: ts, updatedAt: ts, deleted: false,
        };
        room.reports[report.id] = report;
        await saveDb(env, db);
        return json(201, { report: publicReport(report) });
      }

      // Aksi per laporan
      if (seg.length === 5 && seg[3] === "reports" && request.method === "DELETE") {
        // DELETE per laporan: hanya moderator (soft delete)
        const report = room.reports[seg[4]];
        if (!report || report.deleted) return err(404, "Laporan tidak ditemukan.");
        if (member.role !== "moderator") return err(403, "Hanya pengurus yang bisa menghapus laporan.");
        report.deleted = true;
        report.updatedAt = nowIso();
        await saveDb(env, db);
        return json(200, { ok: true });
      }

      if (seg.length === 6 && seg[3] === "reports") {
        const report = room.reports[seg[4]];
        if (!report || report.deleted) return err(404, "Laporan tidak ditemukan.");
        const action = seg[5];

        if (action === "vote" && request.method === "POST") {
          let body = {};
          try { body = await request.json(); } catch (e) { return err(400, "Body harus JSON."); }
          const on = body.on === true;
          const has = report.votes.includes(member.id);
          if (on && !has) report.votes.push(member.id);
          if (!on && has) report.votes = report.votes.filter((v) => v !== member.id);
          report.updatedAt = nowIso();
          await saveDb(env, db);
          return json(200, { report: { ...publicReport(report), votedByMe: on } });
        }

        if (action === "status" && request.method === "PATCH") {
          if (member.role !== "moderator") return err(403, "Hanya pengurus yang bisa mengubah status.");
          let body = {};
          try { body = await request.json(); } catch (e) { return err(400, "Body harus JSON."); }
          const status = clean(body.status);
          if (!STATUSES.includes(status)) return err(400, "Status harus Baru, Dalam proses, atau Selesai.", "status");
          const ts = nowIso();
          report.status = status;
          report.statusHistory.push({ status, by: member.alias, at: ts });
          report.updatedAt = ts;
          await saveDb(env, db);
          return json(200, { report: { ...publicReport(report), votedByMe: report.votes.includes(member.id) } });
        }

        if (action === "report" && request.method === "POST") {
          let body = {};
          try { body = await request.json(); } catch (e) { return err(400, "Body harus JSON."); }
          const reason = clean(body.reason);
          if (lenErr(reason, 5, 300)) return err(400, "Alasan laporan wajib 5–300 karakter.", "reason");
          report.flags = report.flags || [];
          report.flags.push({ by: member.id, reason, at: nowIso() });
          report.updatedAt = nowIso();
          await saveDb(env, db);
          return json(200, { report: { ...publicReport(report), votedByMe: report.votes.includes(member.id) } });
        }
      }

      return err(404, "Endpoint tidak ditemukan.");
    }

    return err(404, "Endpoint tidak ditemukan.");
  },
};

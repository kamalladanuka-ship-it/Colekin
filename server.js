"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 8020;
const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, "data");
const DB_PATH = path.join(DATA_DIR, "db.json");

fs.mkdirSync(DATA_DIR, { recursive: true });

function loadDB() {
  try {
    if (!fs.existsSync(DB_PATH)) return { groups: {} };
    const parsed = JSON.parse(fs.readFileSync(DB_PATH, "utf8"));
    if (!parsed || typeof parsed !== "object") parsed.groups = {};
    if (!parsed.groups) parsed.groups = {};
    return parsed;
  } catch (e) {
    console.error("DB rusak, mulai baru:", e.message);
    return { groups: {} };
  }
}

let db = loadDB();

function saveDB() {
  const tmp = DB_PATH + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2));
  fs.renameSync(tmp, DB_PATH);
}

function clean(v, max) {
  return String(v == null ? "" : v).trim().slice(0, max);
}

function makeId(prefix) {
  return prefix + "_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function genCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code;
  do {
    code = Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
  } while (db.groups[code]);
  return code;
}

function addLog(group, text) {
  group.log.unshift({ text: text, time: Date.now() });
  group.log = group.log.slice(0, 50);
}

function stateCopy(group) {
  return JSON.parse(JSON.stringify(group));
}

function sendJSON(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  });
  res.end(body);
}

function fail(res, status, msg) {
  sendJSON(res, status, { error: msg });
}

function readJSON(req, res, cb) {
  let raw = "";
  req.on("data", (chunk) => {
    raw += chunk;
    if (raw.length > 1000000) req.destroy();
  });
  req.on("end", () => {
    try {
      cb(raw ? JSON.parse(raw) : {});
    } catch (e) {
      fail(res, 400, "Data tidak valid.");
    }
  });
}

function getGroup(code) {
  return db.groups[clean(code, 6).toUpperCase()];
}

function isAdmin(group, body) {
  return Boolean(body && group.adminId && clean(body.memberId, 80) === group.adminId);
}

function findMember(group, id) {
  return group.members.find((m) => m.id === id);
}

function nameTaken(group, name) {
  return group.members.some((m) => m.name.toLowerCase() === name.toLowerCase());
}

function todayJakarta() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date());
}
function jakartaDateStr(ts) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date(ts));
}

function shiftDate(dateStr, delta) {
  const parts = String(dateStr).split("-").map(Number);
  const dt = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  dt.setUTCDate(dt.getUTCDate() + delta);
  return dt.toISOString().slice(0, 10);
}

function dateDiffDays(fromStr, toStr) {
  const a = String(fromStr).split("-").map(Number);
  const b = String(toStr).split("-").map(Number);
  const da = Date.UTC(a[0], a[1] - 1, a[2]);
  const db = Date.UTC(b[0], b[1] - 1, b[2]);
  return Math.round((db - da) / 86400000);
}

function allowedChallengeDays(v) {
  const n = parseInt(v, 10);
  return [0, 1, 3, 7, 14, 30].includes(n) ? n : 0;
}

function pokeLevelName(count) {
  if (count >= 5) return "Darurat";
  if (count === 4) return "Maluin";
  if (count === 3) return "Panik";
  if (count === 2) return "Mulai ganggu";
  if (count === 1) return "Colek santai";
  return "Aman";
}

function normalizeGroup(group) {
  const today = todayJakarta();
  if (!group.challengeName) group.challengeName = "";
  group.challengeDays = allowedChallengeDays(group.challengeDays);
  if (!group.startDate) group.startDate = today;
  if (group.punishment == null) group.punishment = "";
  if (typeof group.agreeHour !== "string") group.agreeHour = "";
  if (!group.adminId && group.members && group.members.length) group.adminId = group.members[0].id;
  group.members.forEach((m) => {
    if (m.sentPokes == null) m.sentPokes = 0;
    if (m.bestStreak == null) m.bestStreak = m.streak || 0;
    if (m.totalCheckins == null) m.totalCheckins = m.done ? 1 : 0;
    if (!m.lastDate) m.lastDate = m.done ? today : null;
    if (!Array.isArray(m.history)) m.history = m.lastDate ? [m.lastDate] : [];
    if (m.freezes == null) m.freezes = 1;
    if (m.lastCheckinTime == null) m.lastCheckinTime = null;
    if (m.lastDate && m.lastDate !== today) m.done = false;
  });
  if (group.duel && typeof group.duel === "object") {
    const oppCode = clean(group.duel.opponentCode, 6).toUpperCase();
    const dDays = allowedChallengeDays(group.duel.days);
    if (!/^[A-Z0-9]{6}$/.test(oppCode) || !dDays) {
      group.duel = null;
    } else {
      group.duel = {
        opponentCode: oppCode,
        opponentName: clean(group.duel.opponentName, 40) || "Grup lawan",
        days: dDays,
        startDate: clean(group.duel.startDate, 10) || today
      };
    }
  } else {
    group.duel = null;
  }
  return group;
}

function toggleCheck(group, member) {
  const today = todayJakarta();
  const yesterday = shiftDate(today, -1);
  if (!Array.isArray(member.history)) member.history = member.lastDate ? [member.lastDate] : [];
  if (member.freezes == null) member.freezes = 1;
  if (member.done) {
    member.done = false;
    member.points = Math.max(0, member.points - 10);
    member.totalCheckins = Math.max(0, (member.totalCheckins || 0) - 1);
    member.history = member.history.filter((d) => d !== today);
    member.lastCheckinTime = null;
    if (member.lastDate === today) member.streak = Math.max(0, (member.streak || 1) - 1);
    addLog(group, member.name + " batal check-in. Misinya belum beres.");
  } else {
    let usedFreeze = false;
    if (member.lastDate === yesterday) {
      member.streak = (member.streak || 0) + 1;
    } else if (member.lastDate === today) {
      // sudah tercatat hari ini, streak tidak naik lagi
    } else if (member.lastDate && member.freezes > 0) {
      member.streak = (member.streak || 0) + 1;
      member.freezes -= 1;
      usedFreeze = true;
    } else {
      member.streak = 1;
    }
    member.bestStreak = Math.max(member.bestStreak || 0, member.streak || 0);
    member.totalCheckins = (member.totalCheckins || 0) + 1;
    member.lastDate = today;
    member.lastCheckinTime = Date.now();
    if (!member.history.includes(today)) member.history.push(today);
    member.history = member.history.slice(-90);
    member.done = true;
    member.points += 10;
    addLog(group, member.name + " udah check-in. " + group.mission + " beres. streak " + member.streak + " hari." + (usedFreeze ? " Nyawa streak terpakai, streak selamat!" : ""));
  }
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  const pathname = url.pathname;
  const parts = pathname.split("/").filter(Boolean);

  if (pathname.startsWith("/api/")) {
    if (req.method === "GET" && pathname === "/api/health") {
      return sendJSON(res, 200, { ok: true, version: "0.5.9" });
    }

    if (req.method === "POST" && parts.length === 2 && parts[1] === "groups") {
      return readJSON(req, res, (body) => {
        const groupName = clean(body.groupName, 40) || "Grup Colekin";
        const creatorName = clean(body.creatorName, 24);
        const mission = clean(body.mission, 80) || "Gerak 15 menit";
        if (!creatorName) return fail(res, 400, "Isi nama kamu dulu ya.");
        const code = genCode();
        const challengeName = clean(body.challengeName, 60);
        const challengeDays = allowedChallengeDays(body.challengeDays);
        const punishment = clean(body.punishment, 100);
        const agreeRaw = clean(body.agreeHour, 5);
        const agreeHour = /^\d{2}:\d{2}$/.test(agreeRaw) && +agreeRaw.slice(0, 2) <= 23 && +agreeRaw.slice(3, 5) <= 59 ? agreeRaw : "";
        if (challengeDays > 0 && !punishment) return fail(res, 400, "Challenge aktif, taruhan si lelet isi dulu ya.");
        const creator = { id: makeId("m"), name: creatorName, points: 0, streak: 0, bestStreak: 0, totalCheckins: 0, lastDate: null, done: false, pokes: 0, sentPokes: 0, history: [], freezes: 1 };
        const group = {
          code: code,
          name: groupName,
          mission: mission,
          scheduledAt: null,
          agreeHour: agreeHour,
          adminId: creator.id,
          challengeName: challengeDays > 0 ? (challengeName || "Challenge " + challengeDays + " hari") : "",
          challengeDays: challengeDays,
          startDate: todayJakarta(),
          punishment: punishment,
          duel: null,
          members: [creator],
          log: []
        };
        addLog(group, creatorName + " bikin grup " + groupName + ".");
        db.groups[code] = group;
        saveDB();
        sendJSON(res, 201, { state: stateCopy(group), memberId: creator.id });
      });
    }

    if (parts[1] === "groups" && parts[2]) {
      const group = getGroup(parts[2]);
      if (!group) return fail(res, 404, "Grup tidak ditemukan. Cek lagi kode-nya ya.");
      normalizeGroup(group);

      if (req.method === "GET" && parts.length === 3) {
        return sendJSON(res, 200, { state: stateCopy(group) });
      }

      if (req.method === "POST" && parts.length === 4) {
        const action = parts[3];
        return readJSON(req, res, (body) => {
          if (action === "join") {
            const name = clean(body.name, 24);
            if (!name) return fail(res, 400, "Isi nama kamu dulu ya.");
            let member = group.members.find((m) => m.name.toLowerCase() === name.toLowerCase());
            const existing = Boolean(member);
            if (!member) {
              member = { id: makeId("m"), name: name, points: 0, streak: 0, bestStreak: 0, totalCheckins: 0, lastDate: null, done: false, pokes: 0, sentPokes: 0, history: [], freezes: 1 };
              group.members.push(member);
              addLog(group, name + " gabung grup.");
            }
            saveDB();
            return sendJSON(res, 200, { state: stateCopy(group), memberId: member.id, existing: existing });
          }

          if (action === "members") {
            if (!isAdmin(group, body)) return fail(res, 403, "Cuma admin grup yang bisa nambahin anggota langsung. Undang teman lewat kode/link aja ya.");
            const name = clean(body.name, 24);
            if (!name) return fail(res, 400, "Isi nama anggota dulu ya.");
            if (nameTaken(group, name)) return fail(res, 400, "Nama itu sudah ada di grup.");
            const member = { id: makeId("m"), name: name, points: 0, streak: 0, bestStreak: 0, totalCheckins: 0, lastDate: null, done: false, pokes: 0, sentPokes: 0, history: [], freezes: 1 };
            group.members.push(member);
            addLog(group, name + " ditambahkan ke grup.");
            saveDB();
            return sendJSON(res, 201, { state: stateCopy(group), memberId: member.id });
          }

          if (action === "mission") {
            if (!isAdmin(group, body)) return fail(res, 403, "Cuma admin grup yang bisa ganti misi.");
            const mission = clean(body.mission, 80);
            if (!mission) return fail(res, 400, "Misinya kosong.");
            const actor = clean(body.actorName, 24);
            group.mission = mission;
            if (body.scheduledAt === null) group.scheduledAt = null;
            else if (typeof body.scheduledAt === "number" && isFinite(body.scheduledAt)) group.scheduledAt = body.scheduledAt;
            if (group.challengeDays === 1 && typeof group.scheduledAt === "number" && isFinite(group.scheduledAt)) {
              const sd2 = jakartaDateStr(group.scheduledAt);
              if (sd2 >= todayJakarta()) group.startDate = sd2;
            }
            addLog(group, "Misi diganti" + (actor ? " sama " + actor : "") + ": " + mission);
            saveDB();
            return sendJSON(res, 200, { state: stateCopy(group) });
          }

          if (action === "agreehour") {
            if (!isAdmin(group, body)) return fail(res, 403, "Cuma admin grup yang bisa ngatur jam kesepakatan.");
            const raw = clean(body.agreeHour, 5);
            const hm = /^(\d{2}):(\d{2})$/.exec(raw);
            if (!hm || +hm[1] > 23 || +hm[2] > 59) return fail(res, 400, "Jam kesepakatannya formatnya JJ:MM ya.");
            const actor = clean(body.actorName, 24);
            group.agreeHour = raw;
            addLog(group, "Jam kesepakatan check-in disetel" + (actor ? " sama " + actor : "") + ": " + raw.replace(":", ".") + ".");
            saveDB();
            return sendJSON(res, 200, { state: stateCopy(group) });
          }

          if (action === "challenge") {
            if (!isAdmin(group, body)) return fail(res, 403, "Cuma admin grup yang bisa ngatur taruhan/challenge.");
            const challengeName = clean(body.challengeName, 60);
            const days = allowedChallengeDays(body.challengeDays);
            const punishment = clean(body.punishment, 100);
            if (days > 0 && !punishment) return fail(res, 400, "Challenge aktif, taruhan si lelet isi dulu ya.");
            const actor = clean(body.actorName, 24);
            const same = group.challengeDays === days && days > 0 && group.challengeName === (challengeName || "Challenge " + days + " hari");
            group.challengeName = days > 0 ? (challengeName || "Challenge " + days + " hari") : "";
            group.challengeDays = days;
            group.punishment = punishment;
            if (!same) group.startDate = todayJakarta();
            if (days === 1) {
              const sd = (typeof group.scheduledAt === "number" && isFinite(group.scheduledAt)) ? jakartaDateStr(group.scheduledAt) : "";
              group.startDate = sd && sd >= todayJakarta() ? sd : todayJakarta();
            }
            addLog(group, "Challenge disetel" + (actor ? " sama " + actor : "") + ": " + (group.challengeName || "tanpa challenge") + (days ? " · " + days + " hari" : "") + (punishment ? " · taruhan: " + punishment : ""));
            saveDB();
            return sendJSON(res, 200, { state: stateCopy(group) });
          }

          if (action === "checkin") {
            const member = findMember(group, clean(body.memberId, 80));
            if (!member) return fail(res, 404, "Anggota tidak ditemukan.");
            toggleCheck(group, member);
            saveDB();
            return sendJSON(res, 200, { state: stateCopy(group) });
          }

          if (action === "poke") {
            const member = findMember(group, clean(body.memberId, 80));
            if (!member) return fail(res, 404, "Anggota tidak ditemukan.");
            if (member.done) return fail(res, 400, member.name + " sudah beres. Nggak perlu dicolok lagi.");
            const actor = findMember(group, clean(body.actorId, 80));
            if (actor && actor.id === member.id) return fail(res, 400, "Nggak bisa nyolek diri sendiri ya.");
            member.pokes += 1;
            if (actor && actor.id !== member.id) actor.sentPokes = (actor.sentPokes || 0) + 1;
            addLog(group, member.name + " kena colek ke-" + member.pokes + " (" + pokeLevelName(member.pokes) + ")" + (actor && actor.id !== member.id ? " sama " + actor.name : "") + ". Gas bergerak!");
            saveDB();
            return sendJSON(res, 200, { state: stateCopy(group) });
          }

          if (action === "duel") {
            const opponentCode = clean(body.opponentCode, 6).toUpperCase();
            const days = allowedChallengeDays(body.challengeDays);
            if (!/^[A-Z0-9]{6}$/.test(opponentCode)) return fail(res, 400, "Kode lawan harus 6 huruf/angka ya.");
            if (!days) return fail(res, 400, "Pilih durasi duel dulu (3/7/14/30 hari).");
            const opponent = getGroup(opponentCode);
            if (!opponent) return fail(res, 404, "Grup lawan tidak ditemukan. Cek lagi kode-nya ya.");
            if (opponent.code === group.code) return fail(res, 400, "Grup sendiri nggak bisa jadi lawan. Cari kode grup lain ya.");
            normalizeGroup(opponent);
            if (group.duel || opponent.duel) return fail(res, 400, "Salah satu grup lagi punya duel. Akhiri dulu ya.");
            const actor = clean(body.actorName, 24);
            const startDate = todayJakarta();
            group.duel = { opponentCode: opponent.code, opponentName: opponent.name, days: days, startDate: startDate };
            opponent.duel = { opponentCode: group.code, opponentName: group.name, days: days, startDate: startDate };
            addLog(group, "DUEL dimulai lawan " + opponent.name + " · " + days + " hari" + (actor ? " (disetel " + actor + ")" : "") + ".");
            addLog(opponent, "DUEL dimulai lawan " + group.name + " · " + days + " hari.");
            saveDB();
            return sendJSON(res, 200, { state: stateCopy(group), opponentState: stateCopy(opponent) });
          }

          if (action === "unduel") {
            const actor = clean(body.actorName, 24);
            if (group.duel) {
              const opponent = getGroup(group.duel.opponentCode);
              if (opponent) {
                normalizeGroup(opponent);
                if (opponent.duel && opponent.duel.opponentCode === group.code) {
                  addLog(opponent, "Duel dengan " + group.name + " diakhiri.");
                  opponent.duel = null;
                }
              }
            }
            addLog(group, "Duel diakhiri" + (actor ? " sama " + actor : "") + ".");
            group.duel = null;
            saveDB();
            return sendJSON(res, 200, { state: stateCopy(group) });
          }

          if (action === "transferadmin") {
            if (!isAdmin(group, body)) return fail(res, 403, "Cuma admin grup yang bisa mindahin admin.");
            const target = findMember(group, clean(body.targetMemberId, 80));
            if (!target) return fail(res, 404, "Anggota tujuan tidak ditemukan.");
            if (target.id === group.adminId) return fail(res, 400, "Dia sudah jadi admin grup.");
            const prevAdmin = findMember(group, group.adminId);
            group.adminId = target.id;
            addLog(group, "Admin grup dipindah" + (prevAdmin ? " dari " + prevAdmin.name : "") + " ke " + target.name + ".");
            saveDB();
            return sendJSON(res, 200, { state: stateCopy(group) });
          }

          if (action === "reset") {
            group.members.forEach((m) => { m.done = false; m.pokes = 0; m.sentPokes = 0; m.points = 0; m.streak = 0; m.bestStreak = 0; m.totalCheckins = 0; m.lastDate = null; m.history = []; m.freezes = 1; });
            const actor = clean(body.actorName, 24);
            addLog(group, "Grup direset" + (actor ? " sama " + actor : "") + ". Mulai dari nol lagi.");
            saveDB();
            return sendJSON(res, 200, { state: stateCopy(group) });
          }

          return fail(res, 404, "Aksi tidak ditemukan.");
        });
      }
    }

    return fail(res, 404, "Endpoint tidak ditemukan.");
  }

  if (req.method === "GET" && (pathname === "/" || pathname === "/index.html")) {
    fs.readFile(path.join(ROOT, "index.html"), (err, data) => {
      if (err) return fail(res, 500, "index.html tidak ditemukan.");
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
      res.end(data);
    });
    return;
  }

  if (req.method === "GET" && /\.(jpg|jpeg|png|svg|css|js|ico)$/i.test(pathname)) {
    const filePath = path.normalize(path.join(ROOT, pathname));
    if (filePath.startsWith(ROOT + path.sep)) {
      fs.stat(filePath, (err, stat) => {
        if (err || !stat.isFile()) {
          res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
          res.end("Tidak ditemukan");
          return;
        }
        const types = { ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".ico": "image/x-icon" };
        res.writeHead(200, { "Content-Type": types[path.extname(filePath).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-store" });
        fs.createReadStream(filePath).pipe(res);
      });
      return;
    }
  }

  if (pathname === "/favicon.ico") {
    res.writeHead(204);
    res.end();
    return;
  }

  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Tidak ditemukan");
});

server.listen(PORT, "0.0.0.0", () => {
  console.log("Colekin v0.5 jalan di 0.0.0.0:" + PORT);
});

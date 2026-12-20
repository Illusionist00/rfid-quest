// Cloudflare Pages Function: /api/*
// 零外部依赖，使用 Web Crypto API (PBKDF2-SHA256) 与 Cloudflare D1 (绑定名: DB)

const SESSION_TTL = 60 * 60 * 24 * 30; // 30 days
let schemaReady = false;

async function ensureSchema(db) {
  if (schemaReady) return;
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE COLLATE NOCASE,
      pw_salt TEXT NOT NULL,
      pw_hash TEXT NOT NULL,
      created_at INTEGER NOT NULL
    )`),
    db.prepare(`CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL,
      created_at INTEGER NOT NULL,
      expires_at INTEGER NOT NULL
    )`),
    db.prepare(`CREATE TABLE IF NOT EXISTS progress (
      user_id INTEGER PRIMARY KEY,
      mastered_json TEXT NOT NULL DEFAULT '{}',
      wrong_book_json TEXT NOT NULL DEFAULT '{}',
      updated_at INTEGER NOT NULL
    )`)
  ]);
  schemaReady = true;
}

function toHex(buf) {
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
}

function fromHex(hex) {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i++) bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return bytes;
}

function randomHex(byteLen) {
  const arr = new Uint8Array(byteLen);
  crypto.getRandomValues(arr);
  return toHex(arr);
}

async function hashPassword(password, saltHex) {
  const salt = saltHex ? fromHex(saltHex) : (() => { const a = new Uint8Array(16); crypto.getRandomValues(a); return a; })();
  const keyMat = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 100000, hash: "SHA-256" }, keyMat, 256);
  return { saltHex: toHex(salt), hashHex: toHex(bits) };
}

function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function extractToken(request) {
  const auth = request.headers.get("Authorization") || "";
  if (auth.startsWith("Bearer ")) return auth.slice(7).trim();
  const cookie = request.headers.get("Cookie") || "";
  const m = cookie.match(/(?:^|;\s*)rfid_token=([^;]+)/);
  return m ? decodeURIComponent(m[1]) : "";
}

function jsonResp(payload, status = 200, setToken = null, clearCookie = false) {
  const headers = new Headers({
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  if (setToken) {
    headers.set("Set-Cookie", `rfid_token=${encodeURIComponent(setToken)}; Path=/; Max-Age=${SESSION_TTL}; HttpOnly; SameSite=Lax; Secure`);
  } else if (clearCookie) {
    headers.set("Set-Cookie", "rfid_token=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax; Secure");
  }
  return new Response(JSON.stringify(payload), { status, headers });
}

async function getUserByToken(db, token) {
  if (!token) return null;
  const now = Math.floor(Date.now() / 1000);
  const row = await db.prepare(
    `SELECT u.id, u.username FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token = ? AND s.expires_at > ?`
  ).bind(token, now).first();
  return row || null;
}

async function getProgress(db, userId) {
  const row = await db.prepare(
    `SELECT mastered_json, wrong_book_json, updated_at FROM progress WHERE user_id = ?`
  ).bind(userId).first();
  if (!row) return { mastered: {}, wrongBook: {}, updatedAt: null };
  let mastered = {}, wrongBook = {};
  try { mastered = JSON.parse(row.mastered_json || "{}"); } catch {}
  try { wrongBook = JSON.parse(row.wrong_book_json || "{}"); } catch {}
  return { mastered, wrongBook, updatedAt: row.updated_at };
}

async function saveProgress(db, userId, mastered, wrongBook) {
  const now = Math.floor(Date.now() / 1000);
  await db.prepare(
    `INSERT INTO progress (user_id, mastered_json, wrong_book_json, updated_at)
     VALUES (?, ?, ?, ?)
     ON CONFLICT(user_id) DO UPDATE SET
       mastered_json = excluded.mastered_json,
       wrong_book_json = excluded.wrong_book_json,
       updated_at = excluded.updated_at`
  ).bind(userId, JSON.stringify(mastered || {}), JSON.stringify(wrongBook || {}), now).run();
  return now;
}

export async function onRequest(context) {
  const { request, env } = context;
  const db = env.DB;
  if (!db) {
    return jsonResp({ error: "未绑定 D1 数据库：请在 Cloudflare Pages → Settings → Bindings 中添加名为 DB 的 D1 绑定" }, 500);
  }

  try {
    await ensureSchema(db);
  } catch (err) {
    return jsonResp({ error: "数据库初始化失败: " + (err?.message || String(err)) }, 500);
  }

  const url = new URL(request.url);
  const path = url.pathname;
  const method = request.method;

  if (method === "GET" && path === "/api/health") {
    return jsonResp({ ok: true });
  }

  if (method === "GET" && path === "/api/me") {
    const user = await getUserByToken(db, extractToken(request));
    if (!user) return jsonResp({ authenticated: false });
    const prog = await getProgress(db, user.id);
    return jsonResp({ authenticated: true, username: user.username, ...prog });
  }

  if (method === "POST" && path === "/api/register") {
    const body = await request.json().catch(() => ({}));
    const username = String(body.username || "").trim();
    const password = String(body.password || "");
    if (username.length < 2 || username.length > 32) return jsonResp({ error: "用户名长度需为 2~32 个字符" }, 400);
    if (password.length < 6 || password.length > 128) return jsonResp({ error: "密码长度需至少 6 位" }, 400);

    const existing = await db.prepare("SELECT id FROM users WHERE username = ?").bind(username).first();
    if (existing) return jsonResp({ error: "该用户名已被注册，请直接登录或换一个名称" }, 409);

    const { saltHex, hashHex } = await hashPassword(password);
    const now = Math.floor(Date.now() / 1000);
    const ins = await db.prepare(
      "INSERT INTO users (username, pw_salt, pw_hash, created_at) VALUES (?, ?, ?, ?)"
    ).bind(username, saltHex, hashHex, now).run();
    const userId = ins.meta.last_row_id;

    const initM = (body.mastered && typeof body.mastered === "object") ? body.mastered : {};
    const initW = (body.wrongBook && typeof body.wrongBook === "object") ? body.wrongBook : {};
    const updatedAt = await saveProgress(db, userId, initM, initW);

    const token = randomHex(32);
    await db.prepare(
      "INSERT INTO sessions (token, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)"
    ).bind(token, userId, now, now + SESSION_TTL).run();

    return jsonResp({ ok: true, username, token, mastered: initM, wrongBook: initW, updatedAt }, 200, token);
  }

  if (method === "POST" && path === "/api/login") {
    const body = await request.json().catch(() => ({}));
    const username = String(body.username || "").trim();
    const password = String(body.password || "");
    const row = await db.prepare("SELECT id, username, pw_salt, pw_hash FROM users WHERE username = ?").bind(username).first();
    if (!row) return jsonResp({ error: "用户名或密码错误" }, 401);

    const { hashHex } = await hashPassword(password, row.pw_salt);
    if (!safeEqual(hashHex, row.pw_hash)) return jsonResp({ error: "用户名或密码错误" }, 401);

    const now = Math.floor(Date.now() / 1000);
    const token = randomHex(32);
    await db.prepare("DELETE FROM sessions WHERE expires_at < ?").bind(now).run();
    await db.prepare(
      "INSERT INTO sessions (token, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)"
    ).bind(token, row.id, now, now + SESSION_TTL).run();

    const prog = await getProgress(db, row.id);
    return jsonResp({ ok: true, username: row.username, token, ...prog }, 200, token);
  }

  if (method === "POST" && path === "/api/logout") {
    const token = extractToken(request);
    if (token) await db.prepare("DELETE FROM sessions WHERE token = ?").bind(token).run();
    return jsonResp({ ok: true }, 200, null, true);
  }

  if (method === "PUT" && path === "/api/progress") {
    const user = await getUserByToken(db, extractToken(request));
    if (!user) return jsonResp({ error: "未登录或登录已过期" }, 401);
    const body = await request.json().catch(() => ({}));
    if (typeof body.mastered !== "object" || typeof body.wrongBook !== "object") {
      return jsonResp({ error: "进度数据格式不正确" }, 400);
    }
    const updatedAt = await saveProgress(db, user.id, body.mastered, body.wrongBook);
    return jsonResp({ ok: true, updatedAt });
  }

  return jsonResp({ error: "Not found" }, 404);
}

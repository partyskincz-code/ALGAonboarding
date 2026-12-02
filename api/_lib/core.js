import crypto from 'node:crypto';

// ---------- Storage: Upstash Redis (Vercel Marketplace) via REST ----------
const RURL = () => process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const RTOK = () => process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

export async function redis(...args) {
  if (!RURL() || !RTOK()) throw new Error('Databáze není připojená (chybí KV_REST_API_URL / KV_REST_API_TOKEN).');
  const r = await fetch(RURL(), {
    method: 'POST',
    headers: { Authorization: `Bearer ${RTOK()}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(args),
  });
  const j = await r.json();
  if (j.error) throw new Error(j.error);
  return j.result;
}

const PEOPLE = 'onb:people';
export async function getPerson(id) {
  const raw = await redis('HGET', PEOPLE, id);
  return raw ? JSON.parse(raw) : null;
}
export async function savePerson(p) {
  p.updatedAt = new Date().toISOString();
  await redis('HSET', PEOPLE, p.id, JSON.stringify(p));
}
export async function allPeople() {
  const vals = await redis('HVALS', PEOPLE);
  return (vals || []).map(v => JSON.parse(v));
}
export async function deletePerson(p) {
  await redis('HDEL', PEOPLE, p.id);
  if (p.code) await redis('DEL', 'onb:code:' + sha(normCode(p.code)));
}

// ---------- Helpers ----------
export const sha = s => crypto.createHash('sha256').update(String(s)).digest('hex');
export const normCode = c => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
export const newId = () => crypto.randomBytes(9).toString('base64url');

export function newCode() {
  const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no 0/O/1/I
  const b = crypto.randomBytes(10);
  let s = '';
  for (let i = 0; i < 10; i++) s += A[b[i] % A.length];
  return s.slice(0, 5) + '-' + s.slice(5);
}

export function addLog(p, who, what) {
  p.log = p.log || [];
  p.log.unshift({ t: new Date().toISOString(), who, what });
  p.log = p.log.slice(0, 80);
}

// ---------- Sessions (signed HttpOnly cookie) ----------
function secret() {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 16) throw new Error('Chybí SESSION_SECRET (alespoň 16 znaků).');
  return s;
}
const mac = body => crypto.createHmac('sha256', secret()).update(body).digest('base64url');
const adminStamp = () => sha('adm:' + (process.env.ADMIN_PASSWORD || '')).slice(0, 12);

function parseCookies(h) {
  const o = {};
  (h || '').split(';').forEach(c => {
    const i = c.indexOf('=');
    if (i > 0) o[c.slice(0, i).trim()] = decodeURIComponent(c.slice(i + 1).trim());
  });
  return o;
}

export function setSession(res, payload, days) {
  const exp = Date.now() + days * 864e5;
  if (payload.r === 'admin') payload.s = adminStamp();
  const body = Buffer.from(JSON.stringify({ ...payload, exp })).toString('base64url');
  res.setHeader('Set-Cookie', `onb_s=${body}.${mac(body)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${days * 86400}`);
}
export function clearSession(res) {
  res.setHeader('Set-Cookie', 'onb_s=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0');
}
export function getSession(req) {
  const tok = parseCookies(req.headers.cookie).onb_s;
  if (!tok) return null;
  const [body, m] = tok.split('.');
  if (!body || !m) return null;
  const exp = mac(body);
  if (m.length !== exp.length || !crypto.timingSafeEqual(Buffer.from(m), Buffer.from(exp))) return null;
  try {
    const p = JSON.parse(Buffer.from(body, 'base64url').toString());
    if (!p.exp || p.exp < Date.now()) return null;
    if (p.r === 'admin' && p.s !== adminStamp()) return null; // password changed => logged out
    return p;
  } catch { return null; }
}

export function safeEqual(a, b) {
  const x = Buffer.from(sha(a)), y = Buffer.from(sha(b));
  return crypto.timingSafeEqual(x, y);
}

// ---------- HTTP helpers ----------
export function send(res, status, data) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex');
  res.end(JSON.stringify(data));
}
export async function body(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') { try { return JSON.parse(req.body); } catch { return {}; } }
  const chunks = [];
  for await (const c of req) chunks.push(c);
  try { return JSON.parse(Buffer.concat(chunks).toString() || '{}'); } catch { return {}; }
}
export const query = req => new URL(req.url, 'http://x').searchParams;

// Wraps a handler: catches errors, enforces role.
export function route(role, fn) {
  return async (req, res) => {
    try {
      const s = getSession(req);
      if (role === 'admin' && s?.r !== 'admin') return send(res, 401, { error: 'Nepřihlášeno' });
      if (role === 'nh' && s?.r !== 'nh') return send(res, 401, { error: 'Not signed in' });
      // Basic CSRF guard for state-changing requests: require same-origin JSON.
      if (req.method !== 'GET' && !(req.headers['content-type'] || '').includes('application/json')) {
        return send(res, 415, { error: 'JSON only' });
      }
      return await fn(req, res, s);
    } catch (e) {
      console.error(e);
      return send(res, 500, { error: e.message || 'Chyba serveru' });
    }
  };
}

// Simple rate limit for login: max 10 attempts / 15 min per IP.
export async function rateLimited(req) {
  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'local';
  const k = 'onb:rl:' + sha(ip).slice(0, 16);
  const n = await redis('INCR', k);
  if (n === 1) await redis('EXPIRE', k, 900);
  return n > 10;
}

// What a newcomer may see about themselves (no internal notes, log, code).
export function publicView(p) {
  return {
    id: p.id, name: p.name, lang: p.lang, origin: p.origin, startDate: p.startDate,
    position: p.position, lab: p.lab, supervisor: p.supervisor, buddy: p.buddy, type: p.type,
    feedback: p.feedback || '',
    tasks: p.tasks.filter(t => t.status !== 'na').map(t => ({
      id: t.id, phase: t.phase, offset: t.offset, due: t.due, owner: t.owner, nh: t.nh,
      cs: t.cs, en: t.en, scs: t.scs, sen: t.sen, legal: t.legal, link: t.link, status: t.status, doneAt: t.doneAt,
    })),
  };
}

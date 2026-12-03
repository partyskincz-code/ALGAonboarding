import { route, send, body, redis } from './_lib/core.js';

const KEY = 'onb:mobility';
const DIRS = ['vyjezd', 'prijezd'];
const BASES = ['vyslani', 'soubeh', 'vyjimka', 'jina'];
const STATUSES = ['podano', 'vydano', ''];

// A1 mobility overview for HR: posting of employees (vyslání) and the applicable
// social-security legislation (PD A1, Reg. 883/2004). Outgoing + incoming.
export default route('admin', async (req, res) => {
  if (req.method === 'GET') {
    const raw = await redis('GET', KEY);
    return send(res, 200, raw ? JSON.parse(raw) : { items: [], uploadedAt: null });
  }
  if (req.method === 'POST') {
    const b = await body(req);
    const rows = Array.isArray(b.rows) ? b.rows : [];
    const items = rows.map(r => ({
      name: String(r.name || '').trim().slice(0, 200),
      direction: DIRS.includes(r.direction) ? r.direction : 'vyjezd',
      country: String(r.country || '').trim().slice(0, 80),
      basis: BASES.includes(r.basis) ? r.basis : 'vyslani',
      from: /^\d{4}-\d{2}-\d{2}$/.test(r.from) ? r.from : '',
      to: /^\d{4}-\d{2}-\d{2}$/.test(r.to) ? r.to : '',
      issuer: String(r.issuer || '').trim().slice(0, 120),
      status: STATUSES.includes(r.status) ? r.status : '',
      purpose: String(r.purpose || '').trim().slice(0, 160),
      ref: String(r.ref || '').trim().slice(0, 80),
      note: String(r.note || '').trim().slice(0, 400),
    })).filter(r => r.name);
    const data = { items, uploadedAt: new Date().toISOString() };
    await redis('SET', KEY, JSON.stringify(data));
    return send(res, 200, { ok: true, count: items.length });
  }
  return send(res, 405, { error: 'Method not allowed' });
});

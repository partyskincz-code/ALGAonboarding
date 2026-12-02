import { route, send, body, redis } from './_lib/core.js';

const KEY = 'onb:permits';

// Residence-permit / ID-card overview for HR (separate from onboarding people).
// Stored as one JSON blob: { items: [...], uploadedAt }. A new upload replaces it.
export default route('admin', async (req, res) => {
  if (req.method === 'GET') {
    const raw = await redis('GET', KEY);
    const data = raw ? JSON.parse(raw) : { items: [], uploadedAt: null };
    return send(res, 200, data);
  }
  if (req.method === 'POST') {
    const b = await body(req);
    const rows = Array.isArray(b.rows) ? b.rows : [];
    const items = rows.map(r => ({
      name: String(r.name || '').trim().slice(0, 200),
      kind: String(r.kind || '').trim().slice(0, 120),
      number: String(r.number || '').trim().slice(0, 60),
      until: /^\d{4}-\d{2}-\d{2}$/.test(r.until) ? r.until : '',
      note: String(r.note || '').trim().slice(0, 400),
    })).filter(r => r.name);
    const data = { items, uploadedAt: new Date().toISOString() };
    await redis('SET', KEY, JSON.stringify(data));
    return send(res, 200, { ok: true, count: items.length });
  }
  return send(res, 405, { error: 'Method not allowed' });
});

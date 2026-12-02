const ORIGINS = ['cz', 'eu', 'noneu'];
export function cleanFields(b) {
  const s = v => String(v ?? '').trim().slice(0, 200);
  const o = {};
  for (const k of ['name', 'email', 'position', 'lab', 'supervisor', 'buddy', 'type', 'notes', 'country']) if (k in b) o[k] = k === 'notes' ? String(b[k] ?? '').slice(0, 4000) : s(b[k]);
  if ('startDate' in b) { if (!/^\d{4}-\d{2}-\d{2}$/.test(b.startDate)) throw new Error('Datum nástupu ve formátu RRRR-MM-DD'); o.startDate = b.startDate; }
  if ('lang' in b) o.lang = b.lang === 'cs' ? 'cs' : 'en';
  if ('origin' in b) { if (!ORIGINS.includes(b.origin)) throw new Error('Neplatný původ'); o.origin = b.origin; }
  return o;
}


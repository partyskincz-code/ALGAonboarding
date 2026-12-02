import { route, send, body, allPeople, savePerson, newId, newCode, redis, sha, normCode, addLog } from './_lib/core.js';
import { buildTasks } from './_lib/template.js';

const ORIGINS = ['cz', 'eu', 'noneu'];
const norm = s => String(s || '').toLowerCase().replace(/\s+/g, ' ').trim();

// Bulk import of probation-start exports (zkušebky). Creates full onboarding
// person records with checklists, deduplicated by name against active people.
export default route('admin', async (req, res) => {
  if (req.method !== 'POST') return send(res, 405, { error: 'Method not allowed' });
  const b = await body(req);
  const origin = ORIGINS.includes(b.origin) ? b.origin : 'noneu';
  const rows = Array.isArray(b.rows) ? b.rows : [];

  const existing = await allPeople();
  const have = new Set(existing.filter(p => !p.archived).map(p => norm(p.name)));

  let created = 0;
  const createdNames = [];
  const skipped = [];

  for (const r of rows) {
    const name = String(r.name || '').trim().slice(0, 200);
    const startDate = r.startDate;
    if (!name || !/^\d{4}-\d{2}-\d{2}$/.test(startDate || '')) { skipped.push((name || '(bez jména)') + ' – chybí datum'); continue; }
    if (have.has(norm(name))) { skipped.push(name + ' – už existuje'); continue; }
    have.add(norm(name));

    const code = newCode();
    const p = {
      id: newId(), name, startDate, origin, lang: 'en', type: 'HPP',
      position: '', lab: '', supervisor: '', buddy: '', email: '', notes: '', country: '',
      code, codeVer: 1, archived: false, createdAt: new Date().toISOString(),
      tasks: buildTasks(origin), feedback: '', log: [],
    };
    addLog(p, 'HR', 'založeno importem zkušebek');
    await savePerson(p);
    await redis('SET', 'onb:code:' + sha(normCode(code)), p.id);
    created++;
    createdNames.push(name);
  }

  return send(res, 200, { created, createdNames, skipped });
});

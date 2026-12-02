import { route, send, body, query, getPerson, savePerson, newId, addLog } from './_lib/core.js';

const PH = ['pre', 'd1', 'w1', 'm1', 'm3'];

export default route('admin', async (req, res) => {
  const p = await getPerson(query(req).get('id') || '');
  if (!p) return send(res, 404, { error: 'Nenalezeno' });
  const b = await body(req);

  if (req.method === 'POST') { // add custom task
    if (!b.cs && !b.en) return send(res, 400, { error: 'Chybí název úkolu' });
    const t = {
      id: 'c_' + newId(), phase: PH.includes(b.phase) ? b.phase : 'w1', offset: Number.isFinite(+b.offset) ? Math.round(+b.offset) : 0,
      owner: String(b.owner || 'HR').slice(0, 80), nh: !!b.nh, cs: String(b.cs || b.en).slice(0, 200), en: String(b.en || b.cs).slice(0, 200),
      scs: '', sen: '', legal: '', link: '', status: 'open', doneAt: null, doneBy: null, note: '', due: null, custom: true,
    };
    p.tasks.push(t);
    addLog(p, 'HR', 'přidán úkol: ' + t.cs);
  } else if (req.method === 'PATCH') {
    const t = p.tasks.find(x => x.id === b.taskId);
    if (!t) return send(res, 404, { error: 'Úkol nenalezen' });
    if ('status' in b) {
      if (!['open', 'done', 'na'].includes(b.status)) return send(res, 400, { error: 'Neplatný stav' });
      t.status = b.status;
      t.doneAt = b.status === 'done' ? new Date().toISOString() : null;
      t.doneBy = b.status === 'done' ? 'HR' : null;
      addLog(p, 'HR', `${t.cs}: ${{ open: 'otevřeno', done: 'hotovo', na: 'netýká se' }[b.status]}`);
    }
    if ('note' in b) t.note = String(b.note || '').slice(0, 1000);
    if ('due' in b) { if (b.due && !/^\d{4}-\d{2}-\d{2}$/.test(b.due)) return send(res, 400, { error: 'Datum RRRR-MM-DD' }); t.due = b.due || null; }
    if ('owner' in b) t.owner = String(b.owner || '').slice(0, 80);
  } else if (req.method === 'DELETE') {
    const i = p.tasks.findIndex(x => x.id === b.taskId);
    if (i < 0) return send(res, 404, { error: 'Úkol nenalezen' });
    addLog(p, 'HR', 'smazán úkol: ' + p.tasks[i].cs);
    p.tasks.splice(i, 1);
  } else return send(res, 405, { error: 'Method not allowed' });

  await savePerson(p);
  return send(res, 200, p);
});

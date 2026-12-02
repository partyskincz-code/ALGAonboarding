import { route, send, body, getPerson, savePerson, publicView, addLog, clearSession } from './_lib/core.js';

export default route('nh', async (req, res, s) => {
  const p = await getPerson(s.id);
  if (!p || p.archived || p.codeVer !== s.v) { clearSession(res); return send(res, 401, { error: 'Access expired' }); }

  if (req.method === 'GET') return send(res, 200, publicView(p));

  if (req.method === 'PATCH') {
    const b = await body(req);
    if ('feedback' in b) {
      p.feedback = String(b.feedback || '').slice(0, 4000);
      const t = p.tasks.find(x => x.id === 'q_feedback');
      if (t && p.feedback.trim()) { t.status = 'done'; t.doneAt = new Date().toISOString(); t.doneBy = 'nováček'; }
      addLog(p, 'nováček', 'odeslal(a) zpětnou vazbu');
    } else {
      const t = p.tasks.find(x => x.id === b.taskId);
      if (!t || !t.nh) return send(res, 403, { error: 'This item is handled by HR' });
      const done = !!b.done;
      t.status = done ? 'done' : 'open';
      t.doneAt = done ? new Date().toISOString() : null;
      t.doneBy = done ? 'nováček' : null;
      addLog(p, 'nováček', `${t.cs}: ${done ? 'hotovo' : 'otevřeno'}`);
    }
    await savePerson(p);
    return send(res, 200, publicView(p));
  }
  return send(res, 405, { error: 'Method not allowed' });
});

import { route, send, body, query, getPerson, savePerson, deletePerson, newCode, redis, sha, normCode, addLog } from './_lib/core.js';
import { cleanFields } from './_lib/fields.js';
import { buildTasks } from './_lib/template.js';

export default route('admin', async (req, res) => {
  const id = query(req).get('id');
  const p = id && await getPerson(id);
  if (!p) return send(res, 404, { error: 'Nenalezeno' });

  if (req.method === 'GET') return send(res, 200, p);

  if (req.method === 'DELETE') { await deletePerson(p); return send(res, 200, { ok: true }); }

  if (req.method === 'PATCH') {
    const b = await body(req);
    if (b.action === 'regen') {
      await redis('DEL', 'onb:code:' + sha(normCode(p.code)));
      p.code = newCode(); p.codeVer = (p.codeVer || 1) + 1;
      await redis('SET', 'onb:code:' + sha(normCode(p.code)), p.id);
      addLog(p, 'HR', 'nový přístupový kód');
    } else if (b.action === 'archive' || b.action === 'unarchive') {
      p.archived = b.action === 'archive';
      addLog(p, 'HR', p.archived ? 'archivováno' : 'obnoveno z archivu');
    } else if (b.action === 'addMissing') {
      // add template tasks that apply to the current origin but are missing (e.g. after origin change)
      const have = new Set(p.tasks.map(t => t.id));
      const add = buildTasks(p.origin).filter(t => !have.has(t.id));
      p.tasks.push(...add);
      addLog(p, 'HR', `doplněno ${add.length} úkolů ze šablony`);
    } else {
      const f = cleanFields(b);
      const changed = Object.keys(f).filter(k => p[k] !== f[k]);
      Object.assign(p, f);
      if (changed.length) addLog(p, 'HR', 'upraveno: ' + changed.join(', '));
    }
    await savePerson(p);
    return send(res, 200, p);
  }
  return send(res, 405, { error: 'Method not allowed' });
});

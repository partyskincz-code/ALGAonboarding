import { route, send, body, allPeople, savePerson, newId, newCode, redis, sha, normCode, addLog } from './_lib/core.js';
import { buildTasks } from './_lib/template.js';
import { cleanFields } from './_lib/fields.js';

export default route('admin', async (req, res) => {
  if (req.method === 'GET') {
    const list = await allPeople();
    // Strip heavy fields for the overview
    return send(res, 200, list.map(p => ({ ...p, log: undefined })));
  }
  if (req.method === 'POST') {
    const f = cleanFields(await body(req));
    if (!f.name || !f.startDate || !f.origin) return send(res, 400, { error: 'Vyplňte jméno, datum nástupu a původ.' });
    const code = newCode();
    const p = {
      id: newId(), lang: 'en', type: 'HPP', position: '', lab: '', supervisor: '', buddy: '', email: '', notes: '', country: '',
      ...f, code, codeVer: 1, archived: false, createdAt: new Date().toISOString(),
      tasks: buildTasks(f.origin), feedback: '', log: [],
    };
    addLog(p, 'HR', 'založeno');
    await savePerson(p);
    await redis('SET', 'onb:code:' + sha(normCode(code)), p.id);
    return send(res, 201, p);
  }
  return send(res, 405, { error: 'Method not allowed' });
});

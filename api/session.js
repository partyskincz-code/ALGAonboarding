import { route, send, getPerson } from './_lib/core.js';
export default route(null, async (req, res, s) => {
  if (s?.r === 'admin') return send(res, 200, { role: 'admin' });
  if (s?.r === 'nh') {
    const p = await getPerson(s.id);
    if (p && !p.archived && p.codeVer === s.v) return send(res, 200, { role: 'nh' });
  }
  return send(res, 200, { role: null });
});

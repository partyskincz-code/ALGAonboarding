import { route, send, clearSession } from './_lib/core.js';
export default route(null, async (req, res) => { clearSession(res); send(res, 200, { ok: true }); });

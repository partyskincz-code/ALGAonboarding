import { route, send, body, setSession, safeEqual, rateLimited, redis, sha, normCode, getPerson, savePerson, addLog } from './_lib/core.js';

export default route(null, async (req, res) => {
  if (req.method !== 'POST') return send(res, 405, { error: 'POST only' });
  if (await rateLimited(req)) return send(res, 429, { error: 'Příliš mnoho pokusů, zkuste to za 15 minut. / Too many attempts, try again in 15 minutes.' });
  const b = await body(req);

  if (b.password != null) {
    const pw = process.env.ADMIN_PASSWORD;
    if (!pw || pw.length < 10) return send(res, 500, { error: 'ADMIN_PASSWORD není nastavené (min. 10 znaků).' });
    if (!safeEqual(b.password, pw)) return send(res, 401, { error: 'Nesprávné heslo' });
    setSession(res, { r: 'admin' }, 14);
    return send(res, 200, { role: 'admin' });
  }

  if (b.code != null) {
    const id = await redis('GET', 'onb:code:' + sha(normCode(b.code)));
    const p = id && await getPerson(id);
    if (!p || p.archived) return send(res, 401, { error: 'Neplatný kód / Invalid code' });
    setSession(res, { r: 'nh', id: p.id, v: p.codeVer }, 60);
    if (!p.firstLogin) { p.firstLogin = new Date().toISOString(); }
    p.lastLogin = new Date().toISOString();
    addLog(p, 'nováček', 'přihlášení');
    await savePerson(p);
    return send(res, 200, { role: 'nh' });
  }
  return send(res, 400, { error: 'Chybí heslo nebo kód' });
});

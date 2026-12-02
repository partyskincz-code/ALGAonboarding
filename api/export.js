import { route, allPeople } from './_lib/core.js';

const q = v => '"' + String(v ?? '').replace(/"/g, '""') + '"';
export default route('admin', async (req, res) => {
  const people = await allPeople();
  const today = new Date().toISOString().slice(0, 10);
  const rows = [['Jméno', 'E-mail', 'Pozice', 'Laboratoř', 'Vedoucí', 'Buddy', 'Úvazek', 'Původ', 'Nástup', 'Hotovo', 'Celkem', 'Po termínu', 'Archiv',
    'Fáze', 'Úkol', 'Odpovídá', 'Termín', 'Stav', 'Hotovo dne', 'Poznámka']];
  for (const p of people) {
    const act = p.tasks.filter(t => t.status !== 'na');
    const due = t => t.due || addDays(p.startDate, t.offset);
    const done = act.filter(t => t.status === 'done').length;
    const over = act.filter(t => t.status === 'open' && due(t) < today).length;
    for (const t of p.tasks) rows.push([p.name, p.email, p.position, p.lab, p.supervisor, p.buddy, p.type, p.origin, p.startDate, done, act.length, over, p.archived ? 'ano' : '',
      t.phase, t.cs, t.owner, due(t), { open: 'otevřeno', done: 'hotovo', na: 'netýká se' }[t.status], (t.doneAt || '').slice(0, 10), t.note]);
  }
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="onboarding-${today}.csv"`);
  res.setHeader('Cache-Control', 'no-store');
  res.end('﻿' + rows.map(r => r.map(q).join(';')).join('\r\n'));
});
function addDays(d, n) { const x = new Date(d + 'T12:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); }

import { existsSync } from 'node:fs';
const seen = {}, per = {};
for (let c = 6; c <= 100; c++) { const f = new URL(`../../tools/chapitres/c${String(c).padStart(2,'0')}.mjs`, import.meta.url); if (!existsSync(f)) continue;
  const m = await import(f), L = m.default ?? Object.values(m)[0]; if (L.length !== 20) console.log('PAS 20', c, L.length);
  per[c] = L.map(l => l.nom); for (const [i, l] of L.entries()) (seen[l.nom.toLowerCase().trim()] ??= []).push(c + '#' + (i + 1)); }
for (const [n, w] of Object.entries(seen)) if (w.length > 1) console.log('DOUBLON', n, w.join(' '));
for (const c of process.argv.slice(2)) console.log(c + '\n' + per[c].join('\n'));

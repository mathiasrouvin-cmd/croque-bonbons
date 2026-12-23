import { readFileSync } from 'node:fs';
const R = process.argv.slice(2).flatMap(f => JSON.parse(readFileSync(f))).filter(r => r.but.startsWith('dessin')); console.log(R.length, JSON.stringify(R[0]));
const by = {}; for (const r of R) (by[Math.ceil(r.n / 20)] ??= []).push(r);
console.log(Object.entries(by).map(([c, l]) => c + ':' + (100 * l.reduce((a, r) => a + r.reussite - r.vise, 0) / l.length).toFixed(1)).join(' '));
for (const r of R) if (Math.abs(r.reussite - r.vise) > 0.12 || r.max > 300000 || r.reussite < .12) console.log(r.n, JSON.stringify(r));

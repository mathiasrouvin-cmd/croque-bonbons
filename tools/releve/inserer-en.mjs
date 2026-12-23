import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const f = new URL('../../public/en.js', import.meta.url), s = readFileSync(f, 'utf8'), had = new Map(s.split('\n').filter(l => l.includes('|')).map(l => l.split('|'))), out = [];
for (let c = 6; c <= 100; c++) { const u = new URL(`../../tools/chapitres/c${String(c).padStart(2, '0')}.mjs`, import.meta.url); if (!existsSync(u)) continue; const { default: L } = await import(u); for (const d of L) { if (!d.en || had.has(d.nom)) continue; if (/[`\\|]|\$\{/.test(d.nom + d.en)) throw new Error(d.nom); had.set(d.nom, d.en); out.push(d.nom + '|' + d.en); } }
writeFileSync(f, s.replace(/`;\nexport default/, () => out.map(x => x + '\n').join('') + '`;\nexport default')); console.log('ajoutés', out.length);

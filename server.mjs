// Serveur autonome : sert la PWA et expose les fonctions SQL cb_* comme le fait Supabase
// (POST /rest/v1/rpc/<fonction>). Base PostgreSQL embarquée (PGlite), stockée dans data/.
import { createServer } from 'node:http';
import { readFile, readdir, mkdir } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PGlite } from '@electric-sql/pglite';
import { pgcrypto } from '@electric-sql/pglite/contrib/pgcrypto';

const ROOT = fileURLToPath(new URL('.', import.meta.url));
const PUB = join(ROOT, 'public');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'content-type, apikey, authorization', 'access-control-allow-methods': 'POST, OPTIONS' };

export async function openDb(dir) {
  if (dir) await mkdir(dir, { recursive: true });
  const db = await PGlite.create({ dataDir: dir, extensions: { pgcrypto } });
  await db.exec(`do $$ begin create role anon; create role authenticated; exception when duplicate_object then null; end $$;
    create table if not exists public.schema_migrations (name text primary key);`);
  const folder = join(ROOT, 'supabase/migrations');
  for (const f of (await readdir(folder)).filter(f => f.endsWith('.sql')).sort()) {
    const { rows } = await db.query('select 1 from public.schema_migrations where name = $1', [f]);
    if (rows.length) continue;
    const sql = await readFile(join(folder, f), 'utf8');
    await db.transaction(async tx => { await tx.exec(sql); await tx.query('insert into public.schema_migrations values ($1)', [f]); });
  }
  return db;
}

export async function rpc(db, fn, args) {
  const names = Object.keys(args);
  if (!/^cb_[a-z_]+$/.test(fn) || names.some(n => !/^p_[a-z]+$/.test(n))) throw new Error('Requête invalide.');
  return db.transaction(async tx => {
    await tx.exec('set local role anon');
    const { rows } = await tx.query(`select public.${fn}(${names.map((n, i) => `${n} => $${i + 1}`).join(', ')}) as r`, Object.values(args));
    return rows[0].r;
  });
}

export function serve(db) {
  return createServer(async (req, res) => {
    const send = (code, body, type = 'application/json', extra = {}) => { res.writeHead(code, { 'content-type': type, 'x-content-type-options': 'nosniff', ...extra }); res.end(body); };
    try {
      const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      if (path.startsWith('/rest/v1/rpc/')) {
        if (req.method === 'OPTIONS') return send(204, '', 'text/plain', CORS);
        if (req.method !== 'POST') return send(405, '{}', undefined, CORS);
        let raw = '';
        for await (const c of req) { raw += c; if (raw.length > 10000) return send(413, '{}', undefined, CORS); }
        try { return send(200, JSON.stringify(await rpc(db, path.slice(13), JSON.parse(raw || '{}'))), undefined, CORS); }
        catch (e) { // P0001 = message destiné au joueur ; le reste est journalisé sans être divulgué
          if (e.code !== 'P0001') console.error(e.message);
          return send(400, JSON.stringify({ message: e.code === 'P0001' ? e.message : 'Requête invalide.' }), undefined, CORS);
        }
      }
      if (path === '/config.js') return send(200, "export const API_URL = '', API_KEY = '', SITE = '', SOLO_ONLY = false;", TYPES['.js'], { 'cache-control': 'no-cache' });
      const file = normalize(join(PUB, path === '/' ? 'index.html' : path));
      if (!file.startsWith(PUB + sep)) return send(403, '');
      send(200, await readFile(file), TYPES[extname(file)] ?? 'application/octet-stream', { 'cache-control': 'no-cache' });
    } catch { send(404, 'Introuvable', 'text/plain; charset=utf-8'); }
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = +(process.env.PORT || 3000);
  const db = await openDb(process.env.DATA_DIR || join(ROOT, 'data'));
  serve(db).listen(port, () => console.log(`Croque-Bonbons : http://localhost:${port}`));
  for (const s of ['SIGINT', 'SIGTERM']) process.on(s, async () => { await db.close(); process.exit(0); });
}

// Met le jeu à jour quand le site publie une version plus récente que celle qui tourne :
// à l'ouverture, toute seule, derrière l'écran de démarrage ; si le jeu est déjà ouvert, proposée sur la carte et avant chaque niveau.
// L'APK embarque son propre version.json ; le site sert celui de la dernière version publiée.
import { $, h, modal, toast } from './ui.js';
import { image } from './royaume.js';
import { SITE } from './config.js';
import { inApp } from './api.js';
const EVERY = 60e3, LATER = 3600e3; // entre deux vérifications en changeant d'onglet ; rappel d'une version reportée
const VERIF = 6000, TELECHARGE = 30e3; // à l'ouverture, depuis l'ouverture de la page : réponse du site, puis téléchargement ; au-delà on entre dans le jeu
let mine, last = 0, later = 0, skipped = 0, running = null, prete = null, trouvee = null; // prete : { v, apk }, version à installer ; trouvee : appelée dès qu'on sait s'il y en a une
const read = async (url, cache) => { const r = await fetch(url, { cache, signal: AbortSignal.timeout?.(8000) }); return r.ok ? r.json() : null; };
const busy = () => !$('#game').hidden || $('#modal').open || !!$('#accueil:not(.fini)');
const reportee = () => prete?.v.code === skipped && Date.now() - later < LATER; // une version encore plus récente passe
const attends = ms => new Promise(r => setTimeout(r, Math.max(0, ms)));
/** Version qui tourne. */
export const version = async () => (mine ??= await read('version.json', 'default'));
/** Signale à l'APK que cette version démarre bien ; sinon il revient à la précédente. */
export const bootOk = () => (inApp ? fetch('__ok', { cache: 'no-store' }).catch(() => {}) : Promise.resolve());

// Appli fermée puis rouverte aussitôt : Android peut continuer l'ancien téléchargement. Deux à la fois écriraient dans le même dossier.
const VERROU = 'croque-bonbons-maj', enCours = () => { try { const d = Date.now() - localStorage.getItem(VERROU); return d >= 0 && d < 90e3; } catch { return false; } };
const verrou = t => { try { t ? localStorage.setItem(VERROU, t) : localStorage.removeItem(VERROU); } catch { /* stockage refusé */ } };
/** Cherche et télécharge, même pendant une partie. Renvoie un message, ou null si une version est prête. */
const chercher = pret => (running ??= look(pret).catch(() => 'Impossible de vérifier. Regarde ta connexion et réessaie.').finally(() => { running = null; trouvee?.(false); }));
async function look(pret) {
  last = Date.now();
  // Adresse unique à chaque fois : aucun cache ne peut répondre avec une ancienne version.
  const own = await version(), v = await read(`${inApp ? SITE : ''}version.json?t=${Date.now()}`, 'no-store');
  if (!own || !v) throw 0;
  if (!(v.code > own.code)) { prete = null; return 'Tu as déjà la dernière version.'; }
  while (inApp && enCours()) await attends(2000); // un autre téléchargement finit peut-être encore
  trouvee?.(true); await pret; // la version qui tourne est d'abord déclarée bonne
  // L'APK télécharge lui-même les fichiers du jeu ; « apk » (ou 404, vieil APK) : il faut en installer un nouveau.
  let state = 'ready';
  // Juste après une publication, le site peut servir quelques secondes un mélange d'ancien et de nouveau : on réessaie.
  for (let k = 0; inApp && k < 3; k++) {
    if (k) await attends(3000);
    verrou(Date.now()); try { const r = await fetch('__update', { cache: 'no-store' }); state = r.ok ? await r.text() : 'apk'; } finally { verrou(null); }
    if (state !== 'fail') break;
  }
  if (state !== 'ready' && state !== 'apk') return `La version ${v.name} n'a pas pu être téléchargée. Réessaie dans un moment.`;
  prete = { v, apk: state === 'apk' }; return null;
}

/** Recharge sur la version prête. Une seule fois par version : si l'ancienne revient quand même, on n'insiste pas. */
function recharger() { try { sessionStorage.maj = prete.v.code; } catch { return false; } location.reload(); return true; }
/** À l'ouverture. pret : tenu quand la version qui tourne est déclarée bonne. Tenue quand l'écran de démarrage peut partir ; jamais si le jeu se recharge.
    retour : vrai si on revient de la connexion Google ; son résultat doit s'afficher, la version sera proposée ensuite. */
export async function majAuDemarrage(pret, retour) {
  if (!SITE) return;
  let essayee = 0; try { essayee = +sessionStorage.maj || 0; } catch { /* stockage refusé */ }
  const neuve = await Promise.race([new Promise(r => { trouvee = r; chercher(pret); }), attends(Math.max(1500, VERIF - performance.now()))]); trouvee = null;
  const own = await version().catch(() => null);
  if (essayee && own?.code >= essayee) { try { delete sessionStorage.maj; } catch { /* rien */ } fraiche = own.name; }
  if (!neuve) return;
  const el = $('#accueil'); if (el) { el.classList.add('maj'); el.querySelector('.barre').after(h('p.etat', { role: 'status' }, 'Mise à jour du jeu…')); }
  await Promise.race([running, attends(TELECHARGE - performance.now())]);
  if (prete && !prete.apk && !(await retour)) { if (prete.v.code === essayee) { skipped = essayee; later = Date.now(); } else if (recharger()) return new Promise(() => {}); }
  el?.querySelector('.etat')?.remove();
}
let fraiche = null; // nom de la version qui vient d'être installée

/** Propose la version prête, si rien d'autre n'occupe l'écran. Vrai si le jeu se recharge. */
export async function proposerMaj(demandee = false) {
  if (!prete || busy() || (!demandee && reportee())) return false;
  const { v, apk } = prete;
  const ok = await modal(apk ? 'Mise à jour disponible' : 'Nouvelle version prête', h('.stack.maj', {}, h('.livraison', { html: image('mascotte', 'joie') + image('cadeau', 'rose', '#8c0a4c'), 'aria-hidden': 'true' }), h('p.badge.new', {}, 'Version ' + v.name), h('ul.news', {}, (v.news ?? []).map(t => h('li', {}, t))),
    apk ? h('p.small', {}, 'Le fichier se télécharge dans ton navigateur : ouvre-le pour l\'installer. Ta progression est conservée.') : null),
  [{ label: 'Plus tard', value: false, kind: 'ghost' }, { label: apk ? 'Télécharger' : 'Mettre à jour', value: true }], { enseigne: 'menthe', cadre: 'menthe' });
  if (!ok) { later = Date.now(); skipped = v.code; return false; }
  if (apk) { later = Date.now(); skipped = v.code; location.href = `${SITE}croque-bonbons.apk?v=${v.code}`; } else if (!recharger()) location.reload();
  return true;
}
/** Vérification discrète. opened : le jeu vient d'être ouvert ou de revenir à l'écran, on vérifie toujours. */
export async function checkUpdate(opened = false) {
  if (fraiche) { toast('Jeu mis à jour : version ' + fraiche); fraiche = null; }
  if (!SITE || running || (!opened && Date.now() - last < EVERY)) return;
  await chercher(); await proposerMaj();
}
/** Juste après l'écran de démarrage : la recherche est déjà faite, ou finit derrière et proposera toute seule. */
export async function apresDemarrage() {
  if (running) { running.then(() => proposerMaj()); return checkUpdate(); }
  if (prete) await proposerMaj(); else await checkUpdate();
}
/** Vérification demandée par le joueur : renvoie toujours un message, ou null si la mise à jour a été proposée. */
export async function askUpdate() { if (running) await running; const m = await chercher(); if (m) return m; await proposerMaj(true); return null; }

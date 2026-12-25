// L'écran de démarrage (dessiné dans index.html) : il reste tant que les pages se préparent, jamais moins que le logo, jamais plus de MAX.
const LOGO = 2300, MAX = 6000; // logo puis titre ; attente la plus longue. Tous deux depuis l'ouverture de la page
const attends = ms => new Promise(r => setTimeout(r, ms));
let ouvre; /** Tenu quand l'écran de démarrage est parti : aucune fenêtre ne s'ouvre avant. */
export const accueilParti = new Promise(r => (ouvre = r));
const manque = () => [...document.querySelectorAll('#view img')].some(i => { if (i.complete) return false; const r = i.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; });
/** pret : promesse tenue quand tout est préparé ; maj : quand la recherche de mise à jour laisse entrer (update.js a ses propres limites de temps). Réseau lent ou absent : on entre quand même à MAX. */
export async function quitterAccueil(pret, maj) {
  const el = document.getElementById('accueil'); if (!el) return ouvre();
  await Promise.race([pret, attends(Math.max(0, MAX - performance.now()))]); while (manque() && performance.now() < MAX) await attends(60);
  await maj; // une mise à jour s'installe : le jeu va se recharger
  if (!document.documentElement.classList.contains('vite')) await attends(Math.max(0, LOGO - performance.now()));
  const d = document.getElementById('modal'); if (d.open) d.oncancel?.({ preventDefault() {} }); document.querySelector('.repet')?.remove(); // plus rien de la répétition ne doit paraître
  const barre = el.querySelector('.barre i'); barre.style.transform = getComputedStyle(barre).transform; el.classList.add('fini'); barre.offsetWidth; barre.style.transform = 'none';
  await attends(460); el.remove(); ouvre();
}

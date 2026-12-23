// L'écran de démarrage (dessiné dans index.html) : le retirer quand la carte est prête, jamais avant la fin du logo.
const LOGO = 2300, MAX = 2500; // logo puis titre, depuis l'ouverture de la page ; attente la plus longue des images de la carte
const attends = ms => new Promise(r => setTimeout(r, ms));
let ouvre; /** Tenu quand l'écran de démarrage est parti : aucune fenêtre ne s'ouvre avant. */
export const accueilParti = new Promise(r => (ouvre = r));
const manque = () => [...document.querySelectorAll('#view img')].some(i => { if (i.complete) return false; const r = i.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; });
export async function quitterAccueil() {
  const el = document.getElementById('accueil'); if (!el) return ouvre();
  const fin = performance.now() + MAX; while (manque() && performance.now() < fin) await attends(60);
  if (!document.documentElement.classList.contains('vite')) await attends(Math.max(0, LOGO - performance.now()));
  const barre = el.querySelector('.barre i'); barre.style.transform = getComputedStyle(barre).transform; el.classList.add('fini'); barre.offsetWidth; barre.style.transform = 'none';
  await attends(460); el.remove(); ouvre();
}

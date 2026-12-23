// L'atelier qui met les dessins en pixels doit savoir lire tout ce que la carte lui confie : sinon la page peint elle-même et saccade.
import { test } from 'node:test'; import assert from 'node:assert/strict';
import { lire } from '../public/peintre.js'; import { DESSINS, autonome, palette } from '../public/royaume.js'; import { paysageChapitre, HORIZON } from '../public/carte.js'; import { CHAPTERS } from '../public/world.js';
test('atelier : paysage et château de chaque chapitre, pièces des fenêtres', () => {
  const voir = svg => { const { racine, ids } = lire(svg); assert.equal(racine.t, 'svg'); for (const [, id] of svg.matchAll(/url\(#(\w+)\)/g)) assert.ok(ids.has(id), id); };
  CHAPTERS.forEach((_, ch) => { voir(paysageChapitre(ch, 390, 7)); voir(autonome(DESSINS.horizon(ch, 390))); });
  assert.match(DESSINS.horizon(3, 768), new RegExp(`viewBox="0 0 768 ${HORIZON}"`));
  for (const [nom, ...a] of [['borne', 'ici'], ['borne', 'clos'], ['cadre', 'violet'], ['cielFenetre', palette(8)], ['terresFenetre', palette(8), 8], ['mascotte', 'salut'], ['enseigne', 'miel', 108], ['aura'], ['feston'], ['eclats']]) voir(autonome(DESSINS[nom](...a)));
});

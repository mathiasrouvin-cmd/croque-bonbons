// Niveau gagné : toucher l'écran passe les animations, sans changer le score ni presser un bouton. Lancer : node tests/passer.e2e.mjs [dossier-captures]
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { openDb, serve } from '../server.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const out = process.argv[2], db = await openDb(), srv = serve(db); await new Promise(r => srv.listen(0, r));
const br = await chromium.launch(), errs = [];
/** Rejoue le plateau affiché : lit les pièces du DOM, cherche un coup valide avec le moteur, le glisse. */
const step = async p => {
  const m = await p.evaluate(async () => {
    const { Board } = await import('./engine.js');
    const b = new Board({ colors: 5, moves: 9, goals: {} }, 1); b.cells.fill(null);
    let id = 1;
    for (const el of document.querySelectorAll('.piece:not(.gone)')) {
      const [, c, s] = /p-(\d+)-?(\w?)/.exec(el.firstChild.className);
      b.cells[el.dataset.i] = { id: id++, c: +c, s: +c === 11 ? null : s || null, hp: 1 };
    }
    const r = document.querySelector('.board')?.getBoundingClientRect(), m = b.findMoves().map(k => { const c = b.clone(7); c.swap(...k); return [c.score, k]; }).sort((u, v) => v[0] - u[0])[0]?.[1];
    return r && m ? m.map(i => [r.left + (i % 9 + .5) * r.width / 9, r.top + ((i / 9 | 0) + .5) * r.width / 9]) : null;
  });
  if (m) { await p.mouse.move(...m[0]); await p.mouse.down(); await p.mouse.move(...m[1], { steps: 3 }); await p.mouse.up(); }
  await p.waitForTimeout(40);
};

/** Gagne le niveau 1 puis renvoie le temps entre l'annonce de la victoire et la boîte de résultat. */
async function play(how) {
  const p = await (await br.newContext({ viewport: { width: 390, height: 780 }, reducedMotion: 'reduce', serviceWorkers: 'block' })).newPage(); p.setDefaultTimeout(20000);
  await p.route(/game\.js/, async q => { const f = await q.fetch(), c = await f.text(), a = 'this.els = new Map(); this.busy = true;'; assert.ok(c.includes(a)); await q.fulfill({ response: f, body: c.replace(a, 'globalThis.partieEnCours = this; ' + a) }); }); // pour savoir quand le jeu accepte un geste
  p.on('pageerror', e => errs.push(e.message)); await p.goto(`http://localhost:${srv.address().port}/`);
  await p.click('.node.now'); await p.getByRole('button', { name: 'J\'ai compris' }).click(); await p.getByRole('button', { name: 'Jouer' }).click();
  // Un coup, puis on attend que le jeu rende la main : un geste pendant une animation est ignoré, et après la victoire il passerait déjà les animations
  const open = () => p.locator('#modal').evaluate(d => d.open), libre = () => p.waitForFunction(() => { const g = globalThis.partieEnCours; return (g && !g.busy) || document.querySelector('.skip') || document.querySelector('#modal').open; }, null, { timeout: 30000 });
  for (let k = 0; k < 40 && !(await p.locator('.skip').count()) && !(await open()); k++) {
    await libre(); if (await p.locator('.skip').count() || await open()) break;
    await step(p); await libre();
  }
  if (!(await p.locator('.skip').count()) && await open()) { await p.close(); return play(how); } // le robot joue sans regarder l'objectif : il perd parfois, on refait une partie
  await p.locator('.skip').waitFor(); const t = Date.now(), [shown, reste] = await p.evaluate(() => ['.points b', '.moves b'].map(q => +document.querySelector(q).textContent.replace(/\D/g, '')));
  if (out) await p.screenshot({ path: `${out}/${how}.png` });
  if (how === 'toucher') { const { x, y, width } = await p.locator('.board').boundingBox(); await p.mouse.dblclick(x + width / 2, y + width * .8); }
  if (how === 'retour') await p.getByRole('button', { name: 'Quitter la partie' }).click();
  await p.locator('#modal .bigscore').waitFor(); const ms = Date.now() - t; await p.waitForTimeout(500);
  assert.ok(await p.locator('#modal .bigscore').isVisible(), 'la boîte de résultat reste ouverte');
  const { score, stars } = await p.evaluate(() => JSON.parse(localStorage.getItem('croque-bonbons')).guest.progress[1]);
  assert.equal(+(await p.locator('.bigscore').innerText()).replace(/\D/g, ''), score); assert.ok(reste ? score > shown : score >= shown, 'prime des coups restants comptée'); // gagné au tout dernier coup : pas de prime
  return { how, ms, shown, score, stars };
}
const r = await Promise.all(['attendre', 'toucher', 'retour'].map(play)); console.log(r);
assert.ok(r[1].ms < 900 && r[2].ms < 900 && r[0].ms > 1500 && r[0].ms < 13000, 'passer est bien plus rapide');
// Sur le plateau, seul un indice bouge tout seul
{
  const p = await br.newPage(); await p.goto(`http://localhost:${srv.address().port}/`); await p.locator('#accueil').waitFor({ state: 'detached' }); await p.locator('.node.now').dispatchEvent('click'); await p.getByRole('button', { name: 'J\'ai compris' }).click(); await p.getByRole('button', { name: 'Jouer' }).click(); await p.locator('.piece').first().waitFor(); await p.waitForTimeout(1500);
  const moving = await p.evaluate(() => {
    const all = [...document.querySelectorAll('.piece')], run = () => document.querySelector('.board').getAnimations({ subtree: true }).filter(a => a.playState === 'running').length;
    ['0h', '1v', '2w', '3f', '10', '0 tm', '1 tm hot', '2 cm m3', '3 k1', '13', '14-1'].forEach((c, k) => (all[k].firstChild.className = 'p-' + c)); const still = run();
    all[0].classList.add('hinted'); all[1].classList.add('hinted'); return [still, run()];
  });
  assert.deepEqual(moving, [0, 2], 'seuls les indices bougent');
}
{ // Mini-tuto : montré une seule fois avant le niveau, puis à revoir depuis le niveau ou les paramètres. Un habitué au niveau 64 ne voit que le caméléon.
  const p = await (await br.newContext({ viewport: { width: 360, height: 640 } })).newPage(), url = `http://localhost:${srv.address().port}/`; p.setDefaultTimeout(8000); p.on('pageerror', e => errs.push(e.message));
  const go = async () => { await p.locator('#accueil').waitFor({ state: 'detached' }); await p.locator('.node.now').dispatchEvent('click'); }, got = p.getByRole('button', { name: 'J\'ai compris' }), title = () => p.locator('#modal h2').innerText();
  await p.goto(url); await go(); await p.locator('.demo .piece').first().waitFor(); assert.equal(await title(), 'Aligner 3 bonbons');
  assert.ok(await p.locator('#modal').evaluate(d => [d, d.querySelector('.mbody')].every(e => e.scrollHeight <= e.clientHeight + 1)), 'le tuto tient sur un petit écran');
  await p.waitForTimeout(300); await got.click(); await p.getByText('Niveau 1', { exact: true }).waitFor(); await p.waitForTimeout(300); await p.getByRole('button', { name: 'Fermer' }).click();
  await go(); await p.getByRole('button', { name: 'Jouer', exact: true }).waitFor(); assert.equal(await p.locator('.demo').count(), 0, 'montré une seule fois');
  await p.waitForTimeout(300); await p.getByRole('button', { name: 'Revoir' }).click(); await p.locator('.demo').waitFor();
  await p.evaluate(() => { const progress = {}; for (let n = 1; n < 63; n++) progress[n] = { stars: 2, score: 9000 }; localStorage.setItem('croque-bonbons', JSON.stringify({ guest: { coins: 200, hammer: 0, shuffle: 0, gift: null, progress } })); }); await p.reload();
  await go(); await p.locator('.demo').waitFor(); assert.equal(await title(), 'Le caméléon'); await p.waitForTimeout(300); await got.click(); await p.getByText('Niveau 63', { exact: true }).waitFor();
  await p.waitForTimeout(300); await p.getByRole('button', { name: 'Fermer' }).click(); await p.locator('#nav button').nth(5).click(); await p.getByRole('button', { name: 'Comment jouer' }).click();
  assert.equal(await p.locator('.lessons button').count(), 14); await p.waitForTimeout(300); if (out) await p.screenshot({ path: out + '/lecons.png' }); await p.locator('.lessons').getByText('Le chocolat').click(); await p.locator('.demo').waitFor(); assert.equal(await title(), 'Le chocolat');
}
assert.deepEqual(errs, []); console.log('passer : ok'); await br.close(); srv.close(); process.exit(0);

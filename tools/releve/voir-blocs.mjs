import { createRequire } from 'node:module';
const R=new URL('../../', import.meta.url).pathname; // Linux ou WSL
const { openDb, serve } = await import(R+'server.mjs'); const { compile } = await import(R+'tools/dessin.mjs');
const { chromium } = createRequire(R+'server.mjs')('playwright');
const out=R+'data/vb', srv = serve(await openDb()); await new Promise(r => srv.listen(0, r));
(await import('node:fs')).mkdirSync(out,{recursive:true});
const br = await chromium.launch(), errs=[]; const V='_________';
const lv = {
 geants: compile({ plan:Array(11).fill(V), couleurs:5, coups:25, buts:{giants:true}, geants:[[0,4,2,2,6,'marche'],[6,1,2,2,5,'cadeau'],[3,7,3,2,2,'double']]}),
 geants2: compile({ plan:Array(11).fill(V), couleurs:5, coups:25, buts:{giants:true}, geants:[[0,4,2,2,6,'marche'],[4,1,2,2,5,'cadeau'],[5,7,3,2,2,'double']]}),
};
const places=['t','m','l','p','c'];
await Promise.all(Object.entries(lv).map(async ([k,l],q) => {
  const p = await (await br.newContext({ viewport:{width:390,height:780}, deviceScaleFactor:1.5 })).newPage(); p.on('pageerror', e=>errs.push(k+' '+e.message)); await p.goto(`http://localhost:${srv.address().port}/`);
  await p.evaluate(async ([l,k,place])=>{ const {playGame}=await import('./game.js'); l.stars=[9e4,2e5]; playGame({level:{...l,moves:60},seed:11,title:'Essai '+k,boosters:true,tier:1,scene:place,onstart:g=>(window.partie=g)}); },[l,k,places[q]]);
  await p.waitForTimeout(1500); await p.screenshot({path:`${out}/${k}-0.png`});
  for (let t=1;t<=12;t++) {
    const r = await p.evaluate(async ()=>{ const g=window.partie,b=g.b; if(g.ending)return{end:1};
      const sc=c=>c.goals().reduce((a,x)=>a+x.have/x.need,0)*10-c.chests.reduce((a,x)=>a+x.seals.length,0)-c.giants.reduce((a,x)=>a+x.hp,0);
      const m=b.findMoves().map(m=>{const c=b.clone(7);c.swap(...m);return[sc(c),m]}).sort((u,v)=>v[0]-u[0])[0][1];
      window.fini=false; g.trySwap(...m).then(()=>window.fini=true); return{}; });
    if (r.end) break;
    if (t<=2) for (const w of [330,150,150,200]) { await p.waitForTimeout(w); await p.screenshot({path:`${out}/${k}-${t}-${w}${Math.random().toString(36).slice(2,4)}.png`}); }
    await p.waitForFunction(()=>window.fini||window.partie.ending); if(await p.evaluate(()=>window.partie.ending)) break; await p.waitForTimeout(1100);
    const e = await p.evaluate(()=>{ const g=window.partie,b=g.b; g.tidy(); const s=g.board.clientWidth/9, box=g.board.getBoundingClientRect(), q=x=>[...g.board.querySelectorAll(x)];
      const off=q('.piece').filter(e=>{const r=e.getBoundingClientRect(),i=e.dataset.i;return Math.hypot(r.left-box.left-i%9*s,r.top-box.top-(i/9|0)*s)>4}).length, gbad=b.giants.filter((x,n)=>x.hp>0&&(+g.giantEls[n].style.getPropertyValue('--x')!==x.i%9||+g.giantEls[n].lastChild.textContent!==x.hp)).length+(q('.giant').length-b.giants.filter(x=>x.hp>0).length), bad=b.cells.filter((x,i)=>x&&g.els.get(x.id)?.dataset.i!=i).length;
      return {gbad,off,bad,pieces:[q('.piece').length,b.cells.filter(Boolean).length],chests:[q('.coffre').length,b.chests.filter(c=>c.seals.length).length],trains:[q('.train').map(e=>e.lastChild.textContent).join(),b.trains.filter(t=>t.k<t.path.length-1).map(t=>t.path.length-1-t.k).join()]}; });
    if(e.gbad||e.off||e.bad||e.pieces[0]!==e.pieces[1]||e.chests[0]!==e.chests[1]||e.trains[0]!==e.trains[1]) console.log('ECART',k,t,JSON.stringify(e));
    if(t===5) await p.screenshot({path:`${out}/${k}-5.png`});
  }
  console.log(k, await p.evaluate(()=>JSON.stringify([window.partie.ending, window.partie.b.goals()])));
}));
const p = await (await br.newContext({ viewport:{width:390,height:700}, deviceScaleFactor:1 })).newPage(); p.on('pageerror', e=>errs.push('tuto '+e.message)); await p.goto(`http://localhost:${srv.address().port}/`);
for (const k of ['alive','rails']) { await p.evaluate(async k=>{document.querySelector('dialog[open]')?.close();const t=await import('./tuto.js');t.showLesson(k,true)},k); for (let i=0;i<14;i++){ await p.waitForTimeout(850); await p.screenshot({path:`${out}/tuto-${k}-${i}.png`}); } }
console.log('erreurs',errs); process.exit(0);

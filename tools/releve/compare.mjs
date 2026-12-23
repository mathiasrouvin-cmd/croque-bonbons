import { LEVELS } from '../../public/levels.js';
import { Board } from '../../public/engine.js';
const skip = new Set(['colors','moves','stars','goals','mask','up','drops']);
const goals = l => Object.entries(l.goals).reduce((n,[k,v]) => n + (k==='collect'||k==='special' ? Object.keys(v).length : 1), 0);
const fam = l => Object.keys(l).filter(k => !skip.has(k) && l[k] && !(Array.isArray(l[k]) && !l[k].length)).sort();
const av = a => a.reduce((x,y)=>x+y,0)/a.length;
const keys = {}; LEVELS.forEach(l => fam(l).forEach(k => keys[k]=(keys[k]||0)+1)); console.log(keys);
for (const [a,b] of [[1,20],[21,50],[51,100],[101,300],[301,500],[501,1000],[1001,2000],[1,2000]]) {
  const L = LEVELS.slice(a-1,b), h = f => { const o={}; L.forEach(l=>{const k=f(l);o[k]=(o[k]||0)+1}); return Object.entries(o).map(([k,v])=>k+':'+Math.round(v/L.length*100)+'%').join(' '); };
  const trous = L.filter(l => (l.mask||[]).join('').includes('.')).length/L.length;
  let ov=0,n=0; for (let i=1;i<L.length;i++){const p=fam(L[i-1]),q=fam(L[i]),u=new Set([...p,...q]);if(u.size){ov+=p.filter(x=>q.includes(x)).length/u.size;n++}}
  console.log(a+'-'+b,'coups',av(L.map(l=>l.moves)).toFixed(1),'| obj',av(L.map(goals)).toFixed(2),h(goals),'| familles',av(L.map(l=>fam(l).length)).toFixed(2),h(l=>fam(l).length),'| couleurs',h(l=>l.colors),'| plateau découpé',Math.round(trous*100)+'%','| recouvrement',Math.round(ov/n*100)+'%');
}

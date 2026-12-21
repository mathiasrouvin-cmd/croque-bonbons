// Régénère les icônes PNG (nécessite Playwright).
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { candy } from '../public/art.js';
const b = await chromium.launch();
for (const [name, size, pad, r] of [['icon-192', 192, 8, 22], ['icon-512', 512, 8, 22], ['maskable-512', 512, 20, 0]]) {
  const p = await b.newPage({ viewport: { width: size, height: size } });
  await p.setContent(`<style>body{margin:0;height:100vh;box-sizing:border-box;padding:${pad}%;border-radius:${r}%;background:repeating-conic-gradient(#d81e5b 0 30deg,#ef4b80 30deg 60deg)}svg{width:100%;height:100%}</style>${candy(2, null, true)}`);
  await p.screenshot({ path: new URL(`../public/icons/${name}.png`, import.meta.url).pathname, omitBackground: true });
}
await b.close();

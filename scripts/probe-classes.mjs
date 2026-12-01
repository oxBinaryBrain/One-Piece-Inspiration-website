import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('https://jjettas.com/', { waitUntil: 'networkidle', timeout: 90000 }).catch(()=>{});
await p.waitForTimeout(5000);
const info = await p.evaluate(() => {
  const out = { classes: {}, canvases: [], imgs: 0 };
  for (const el of document.querySelectorAll('*')) {
    const c = el.className && el.className.toString ? el.className.toString() : '';
    if (!c) continue;
    const key = c.trim().split(/\s+/)[0];
    out.classes[key] = (out.classes[key]||0)+1;
  }
  out.canvases = [...document.querySelectorAll('canvas')].map(c => ({ cls: c.className, w: c.width, h: c.height, rect: c.getBoundingClientRect().toJSON(), op: getComputedStyle(c).opacity, parent: c.parentElement?.className }));
  out.imgs = document.querySelectorAll('img').length;
  return out;
});
console.log(JSON.stringify(info, null, 1));
await b.close();

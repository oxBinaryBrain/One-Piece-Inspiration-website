import { chromium } from 'playwright';
import fs from 'node:fs';
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
await page.goto('https://jjettas.com/', { waitUntil: 'networkidle', timeout: 120000 }).catch(()=>{});
await page.waitForTimeout(4000);
await page.evaluate(() => document.fonts.ready).catch(()=>{});
const out = { fonts: [], sheet: null, root: null };
out.fonts = await page.evaluate(() => [...document.fonts].map(f => ({ fam: f.family, w: f.weight, st: f.style, status: f.status })));
out.sheet = await page.evaluate(() => {
  const el = document.querySelector('.jj-hero-window');
  if (!el) return null;
  const cs = getComputedStyle(el);
  const content = el.querySelector('.jj-hero-window__content');
  const inner = content?.firstElementChild;
  const r = (e) => { if (!e) return null; const b = e.getBoundingClientRect(); const c = getComputedStyle(e); return { cls: e.className.toString().slice(0,100), r: [b.x,b.y,b.width,b.height].map(v=>+v.toFixed(1)), tf: c.transform, clip: c.clipPath, op: c.opacity, bg: c.backgroundColor, bi: c.backgroundImage.slice(0,80) }; };
  return { el: r(el), content: r(content), inner: r(inner), children: [...(inner?.children||[])].map(r) };
});
out.root = await page.evaluate(() => {
  const cs = getComputedStyle(document.documentElement);
  const body = getComputedStyle(document.body);
  const vars = {};
  for (const n of ['--vu','--pu','--wipe','--wipe-angle','--pebble-screen-opacity','--pebble-multiply-opacity','--marquee-opacity','--sig-n','--hero-u','--hero-m','--color-ink','--color-bone','--color-sand','--color-ink-deep','--hero-pu']) vars[n] = cs.getPropertyValue(n).trim();
  return { vars, htmlClass: document.documentElement.className, bodyFont: body.fontFamily, bodySize: body.fontSize, bgLayers: [...document.querySelectorAll('.bg-layers > *')].map(e=>({cls:e.className.toString().slice(0,60), r:(()=>{const b=e.getBoundingClientRect();return [b.x,b.y,b.width,b.height].map(v=>+v.toFixed(0));})()})) };
});
fs.writeFileSync('docs/research/orig-styles.json', JSON.stringify(out, null, 1));
console.log('ok');
await b.close();

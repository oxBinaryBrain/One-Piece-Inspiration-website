import { chromium } from 'playwright';
import fs from 'node:fs';
const b = await chromium.launch();
const out = {};
for (const [name, url] of [['orig','https://jjettas.com/'],['clone','http://localhost:3000/']]) {
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(url, { waitUntil: 'networkidle', timeout: 90000 }).catch(()=>{});
  await p.waitForTimeout(4000);
  const r = await p.evaluate(() => {
    const sels = ['.bg-layers','.bg-layers__base','.bg-layers__texture','.bg-layers__marquees','.bg-layers__word','.jj-hero-window','.jj-hero-window__content','.jj-wipe-panel','.jj-tone-light','.jj-home-tail-window','.jj-home-tail-field','.jj-home-foundation-surface','.jj-home-foundation-texture','.jj-pt-panel','.jj-partner-marquee','.jj-hero-col','.jj-menu-links','.jj-footer-page-fade','.skip-link','.display','.hero-window','.hero-stage','.site-footer','.bg-layers'];
    const read = (el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return { tag: el.tagName, cls: el.className.toString().slice(0,80), r: [ +r.x.toFixed(1), +r.y.toFixed(1), +r.width.toFixed(1), +r.height.toFixed(1) ], fs: cs.fontSize, ff: cs.fontFamily.split(',')[0], ls: cs.letterSpacing, lh: cs.lineHeight, fw: cs.fontWeight, op: cs.opacity, bg: cs.backgroundColor, bgImg: cs.backgroundImage.slice(0,100), clip: cs.clipPath, tf: cs.transform.slice(0,70), pos: cs.position, z: cs.zIndex, disp: cs.display }; };
    const o = { counts: {}, items: {} };
    for (const s of sels) {
      const els = [...document.querySelectorAll(s)];
      o.counts[s] = els.length;
      o.items[s] = els.slice(0, 4).map(read);
    }
    // section tops
    o.sections = [...document.querySelectorAll('main > *')].map(el => { const r = el.getBoundingClientRect(); return { cls: el.className.toString().slice(0,60), top: Math.round(r.top + scrollY), h: Math.round(r.height) }; });
    o.docH = document.documentElement.scrollHeight;
    return o;
  });
  out[name] = r;
  await p.close();
}
fs.writeFileSync('docs/research/probe-styles.json', JSON.stringify(out, null, 1));
console.log('ok');
await b.close();

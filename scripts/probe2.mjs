import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('https://jjettas.com/', { waitUntil: 'networkidle', timeout: 90000 }).catch(()=>{});
await p.waitForTimeout(5000);
const out = await p.evaluate(() => {
  const res = {};
  const sel = ['.jj-pin-pane','.jj-hero-window','.jj-hero-phone','.jj-hero-col','.jj-home-tail-window','.jj-home-tail-field','.jj-home-foundation-surface','.jj-pt-panel','.jj-partner-marquee','.jj-wipe-panel','.jj-footer-page-fade','.bg-layers','.bg-layers__track','.jj-tone-light','.skip-link'];
  for (const s of sel) {
    const els = [...document.querySelectorAll(s)];
    res[s] = els.map(el => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return { cls: el.className.toString().slice(0,120), rect:[+r.x.toFixed(0),+r.y.toFixed(0),+r.width.toFixed(0),+r.height.toFixed(0)], pos: cs.position, op: cs.opacity, disp: cs.display, transform: cs.transform.slice(0,60), clip: cs.clipPath.slice(0,80) }; });
  }
  return res;
});
console.log(JSON.stringify(out, null, 1));
await b.close();

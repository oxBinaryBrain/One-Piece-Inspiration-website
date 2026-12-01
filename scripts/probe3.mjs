import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('https://jjettas.com/', { waitUntil: 'networkidle', timeout: 90000 }).catch(()=>{});
await p.waitForTimeout(5000);
await p.evaluate(() => document.fonts.ready);
await p.waitForTimeout(1500);
const r = await p.evaluate(() => {
  const d = document.documentElement;
  const secs = [...document.querySelectorAll('main > *, body > *')].map(el => { const b = el.getBoundingClientRect(); const cs = getComputedStyle(el); return { cls: el.className.toString().slice(0,90), tag: el.tagName, top: +b.top.toFixed(0), h: +b.height.toFixed(0), pos: cs.position, mt: cs.marginTop }; });
  return { docH: d.scrollHeight, bodyH: document.body.scrollHeight, fonts: [...document.fonts].map(f=>f.family+':'+f.status), secs, loader: !!document.querySelector('[class*=loader],[class*=preloader]'), innerW: innerWidth, innerH: innerHeight };
});
console.log(JSON.stringify(r, null, 1));
await b.close();

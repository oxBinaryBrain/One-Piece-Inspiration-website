import { chromium } from 'playwright';
const b = await chromium.launch();
for (const [name, url] of [['orig','https://jjettas.com/'],['clone','http://localhost:3000/']]) {
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(url, { waitUntil: 'networkidle', timeout: 90000 }).catch(()=>{});
  await p.waitForTimeout(4000);
  const r = await p.evaluate(() => {
    const secs = [...document.querySelectorAll('main > *')].map(el => { const b = el.getBoundingClientRect(); return { cls: el.className.toString().slice(0,70), top: Math.round(b.top + scrollY), h: Math.round(b.height) }; });
    return { docH: document.documentElement.scrollHeight, secs, vh: innerHeight };
  });
  console.log(name, JSON.stringify(r));
  await p.close();
}
await b.close();

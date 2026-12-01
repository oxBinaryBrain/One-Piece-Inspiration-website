// Deterministic original-vs-clone capture at matched scroll positions.
// The original hijacks window.scrollTo (Lenis), so positions are reached with
// real wheel deltas and verified via the pinned-pane top.
//   node scripts/capture.mjs [--quick]
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'docs', 'design-references', 'qa');
const QUICK = process.argv.includes('--quick');
const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
];
const URLS = { orig: 'https://jjettas.com/', clone: 'http://localhost:3000/' };

fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();

async function wheelTo(page, target) {
  for (let i = 0; i < 260; i++) {
    const y = await page.evaluate(() => window.scrollY);
    const d = target - y;
    if (Math.abs(d) < 8) return y;
    await page.mouse.wheel(0, Math.max(-1400, Math.min(1400, d)));
    await page.waitForTimeout(220);
  }
  return page.evaluate(() => window.scrollY);
}

async function shoot(browser, url, vp, positions) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
  await page.goto(url, { waitUntil: 'networkidle', timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(3500);
  await page.evaluate(() => document.fonts.ready).catch(() => {});
  await page.waitForTimeout(1200);
  const shots = [];
  for (const t of positions) {
    const y = await wheelTo(page, t);
    await page.waitForTimeout(700);
    const key = String(Math.round(y));
    const file = `cap-${vp.name}-${key}.png`;
    await page.screenshot({ path: path.join(OUT, file) });
    shots.push({ target: t, y: key, file });
  }
  await ctx.close();
  return { shots, errs };
}

const plan = {};
for (const vp of VIEWPORTS) {
  // probe document height on both
  const hs = {};
  for (const [k, url] of Object.entries(URLS)) {
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
    const p = await ctx.newPage();
    await p.goto(url, { waitUntil: 'networkidle', timeout: 120000 }).catch(() => {});
    await p.waitForTimeout(3000);
    hs[k] = await p.evaluate(() => document.documentElement.scrollHeight);
    await ctx.close();
  }
  const maxScroll = Math.min(hs.orig, hs.clone) - vp.height;
  const n = QUICK ? 10 : 24;
  const positions = [...new Set(Array.from({ length: n }, (_, i) => Math.round((maxScroll * i) / (n - 1))))];
  plan[vp.name] = { vp, hs, positions, data: {} };
  for (const [k, url] of Object.entries(URLS)) {
    plan[vp.name].data[k] = await shoot(browser, url, vp, positions);
    console.log(vp.name, k, 'done', plan[vp.name].data[k].shots.length, 'shots');
  }
}
await browser.close();
fs.writeFileSync(path.join(ROOT, 'docs', 'research', 'capture-plan.json'), JSON.stringify(plan, null, 1));
console.log('done');
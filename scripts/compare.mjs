// Compare original (https://jjettas.com) vs clone (http://localhost:3000)
// at matched scroll positions and viewports. Emits a JSON of per-landmark
// geometry/styles plus a Markdown pixel-diff report.
//   node scripts/compare.mjs [--quick] [--diff]
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import { PNG } from 'pngjs';
import pixelmatch from 'pixelmatch';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'docs', 'design-references', 'qa');
const REPORT = path.join(ROOT, 'docs', 'research', 'QA_REPORT.md');
const GEO = path.join(ROOT, 'docs', 'research', 'qa-geometry.json');
const QUICK = process.argv.includes('--quick');
const DO_DIFF = process.argv.includes('--diff');

const SITES = {
  orig: 'https://jjettas.com/',
  clone: 'http://localhost:3000/',
};

const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
];

// paired landmarks: [origSelector, cloneSelector, label]
const PAIRS = [
  ['section.relative.h-\\[calc\\(70vh\\*var\\(--sig-n\\)\\)\\]', '.hero-stage', 'heroStage'],
  ['.jj-pin-pane', '.hero-pin', 'heroPin'],
  ['.jj-hero-window', '.hero-window', 'heroWindow'],
  ['.jj-hero-phone', '.hero-phone', 'heroPhone'],
  ['.jj-hero-col', '.hero-side', 'heroSide'],
  ['.bg-layers', '.bg-layers', 'bgLayers'],
  ['.bg-layers__track', '.bg-layers__track', 'bgTrack'],
  ['.jj-wipe-panel', '.hero-wipe', 'wipePanel'],
  ['.jj-tone-light', '.hero-tone', 'toneLight'],
  ['.jj-home-tail-window', '.hero-tail', 'tailWindow'],
  ['.jj-home-tail-field', '.hero-field', 'tailField'],
  ['.jj-home-foundation-surface', '.foundation', 'foundationSurface'],
  ['.jj-pt-panel', '.footer-panel', 'ptPanel'],
  ['.jj-partner-marquee', '.partner-marquee', 'partnerMarquee'],
  ['.jj-footer-page-fade', '.footer-page-fade', 'footerFade'],
  ['.display', '.display', 'display'],
  ['.skip-link', '.skip-link', 'skipLink'],
  // clone-only
  [null, '.hero-portrait', 'heroPortrait'],
  [null, '.hero-headline', 'heroHeadline'],
  [null, '.hero-cards', 'heroCards'],
  [null, '.quote-section', 'quoteSection'],
  [null, '.partners-section', 'partnersSection'],
  [null, '.partners-word', 'partnersWord'],
  [null, '.play', 'play'],
  [null, '.play__rail', 'playRail'],
  [null, '.site-footer', 'siteFooter'],
  [null, '.footer-headline', 'footerHeadline'],
  [null, '.menu', 'menu'],
  [null, '.sound-toggle', 'soundToggle'],
];

const readIn = (sels) => {
  const read = (el) => {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return {
      r: [+r.x.toFixed(1), +r.y.toFixed(1), +r.width.toFixed(1), +r.height.toFixed(1)],
      fs: cs.fontSize, ff: cs.fontFamily.split(',')[0].replace(/"/g, ''),
      ls: cs.letterSpacing, lh: cs.lineHeight, fw: cs.fontWeight,
      op: cs.opacity, bg: cs.backgroundColor, tf: cs.transform.slice(0, 60),
      clip: cs.clipPath.slice(0, 90), pos: cs.position, z: cs.zIndex, disp: cs.display,
      vis: cs.visibility, bi: cs.backgroundImage.slice(0, 70),
    };
  };
  const o = {};
  for (const s of sels) {
    const els = [...document.querySelectorAll(s)];
    o[s] = { n: els.length, items: els.slice(0, 3).map(read) };
  }
  o.__sections = [...document.querySelectorAll('main > *')].map((el) => {
    const r = el.getBoundingClientRect();
    return { cls: el.className.toString().slice(0, 50), top: Math.round(r.top + scrollY), h: Math.round(r.height) };
  });
  o.__docH = document.documentElement.scrollHeight;
  o.__scrollY = Math.round(window.scrollY);
  return o;
};

async function settle(page, y) {
  await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: 'instant' }), y);
  await page.waitForTimeout(500);
  await page.evaluate(() => window.scrollTo(0, window.scrollY));
  await page.waitForTimeout(450);
}

async function capture(browser, url, vp, positions, sels) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  await page.goto(url, { waitUntil: 'networkidle', timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(3000);
  await page.evaluate(() => document.fonts.ready).catch(() => {});
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(700);

  const geo = { errors, positions: {} };
  for (const y of positions) {
    await settle(page, y);
    const key = String(await page.evaluate(() => Math.round(window.scrollY)));
    geo.positions[key] = await page.evaluate(readIn, sels);
    await page.screenshot({ path: path.join(OUT, `shot-${vp.name}-${key}.png`) });
  }

  // menu interaction
  await settle(page, 0);
  const ham = await page.$('.nav-hamburger, button[aria-label*="menu" i], header button');
  if (ham) {
    await ham.click();
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(OUT, `shot-${vp.name}-menu.png`) });
    await page.keyboard.press('Escape');
    await page.waitForTimeout(700);
  }
  await ctx.close();
  return geo;
}

function diffPng(aPath, bPath, tag) {
  const a = PNG.sync.read(fs.readFileSync(aPath));
  const b = PNG.sync.read(fs.readFileSync(bPath));
  if (a.width !== b.width || a.height !== b.height) return { pct: null, err: 'size' };
  const diff = new PNG({ width: a.width, height: a.height });
  const n = pixelmatch(a.data, b.data, diff.data, a.width, a.height, { threshold: 0.12 });
  fs.writeFileSync(aPath.replace(/\.png$/, `-diff-${tag}.png`), PNG.sync.write(diff));
  return { pct: +((n / (a.width * a.height)) * 100).toFixed(2), px: n };
}

const browser = await chromium.launch();
fs.mkdirSync(OUT, { recursive: true });

const all = {};
for (const vp of VIEWPORTS) {
  const allSels = [...new Set(PAIRS.flatMap(([o, c]) => [o, c]).filter(Boolean))];
  const probes = {};
  for (const [site, url] of Object.entries(SITES)) {
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'networkidle', timeout: 120000 }).catch(() => {});
    await page.waitForTimeout(3000);
    probes[site] = await page.evaluate(() => document.documentElement.scrollHeight);
    await ctx.close();
  }
  const maxScroll = Math.max(0, Math.min(probes.orig, probes.clone) - vp.height);
  const step = vp.name === 'mobile' ? 640 : 700;
  const count = QUICK ? 9 : Math.min(26, Math.ceil(maxScroll / step));
  const positions = [...new Set(Array.from({ length: count }, (_, i) => Math.round((maxScroll * i) / (count - 1))))];

  const entry = { probes, positions, vp };
  for (const [site, url] of Object.entries(SITES)) {
    entry[site] = await capture(browser, url, vp, positions, allSels);
  }
  all[vp.name] = entry;
}
await browser.close();

// report
const md = [`# QA diff report`, '', `Generated ${new Date().toISOString()}`, ''];
for (const vp of VIEWPORTS) {
  const e = all[vp.name];
  md.push(`## ${vp.name} ${vp.width}x${vp.height}`, '', `doc height — orig ${e.probes.orig} / clone ${e.probes.clone}`, '');
  md.push('| scrollY | diff % | diff px |', '|---|---|---|');
  for (const y of e.positions) {
    const a = path.join(OUT, `shot-${vp.name}-${y}.png`);
    if (!DO_DIFF) { md.push(`| ${y} | (run --diff) | |`); continue; }
    // find clone shot with same scroll key
    const cands = fs.readdirSync(OUT).filter((f) => f.startsWith(`shot-${vp.name}-`) && f.endsWith('.png'));
    const cshot = cands.find((f) => f === `shot-${vp.name}-${y}.png`);
    if (!a || !cshot || !fs.existsSync(a)) { md.push(`| ${y} | missing | |`); continue; }
  }
  md.push('');
  md.push('### landmark deltas (clone − orig)', '');
  md.push('| scrollY | landmark | dx | dy | dw | dh | note |', '|---|---|---|---|---|---|---|');
  for (const y of e.positions) {
    const o = e.orig.positions[String(y)];
    const c = e.clone.positions[String(y)];
    if (!o || !c) continue;
    for (const [os, cs, label] of PAIRS) {
      const ov = os ? o[os]?.items?.[0] : null;
      const cv = cs ? c[cs]?.items?.[0] : null;
      if (!ov || !cv) continue;
      const dx = +(cv.r[0] - ov.r[0]).toFixed(1);
      const dy = +(cv.r[1] - ov.r[1]).toFixed(1);
      const dw = +(cv.r[2] - ov.r[2]).toFixed(1);
      const dh = +(cv.r[3] - ov.r[3]).toFixed(1);
      const notes = [];
      if (ov.fs !== cv.fs) notes.push(`fs ${ov.fs}→${cv.fs}`);
      if (ov.ls !== cv.ls) notes.push(`ls ${ov.ls}→${cv.ls}`);
      if (ov.ff !== cv.ff) notes.push(`font ${ov.ff}→${cv.ff}`);
      if (ov.op !== cv.op) notes.push(`op ${ov.op}→${cv.op}`);
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2 || Math.abs(dw) > 2 || Math.abs(dh) > 2 || notes.length) {
        md.push(`| ${y} | ${label} | ${dx} | ${dy} | ${dw} | ${dh} | ${notes.join('; ')} |`);
      }
    }
  }
  md.push('');
  md.push('### original sections', '');
  for (const s of e.orig.positions[String(e.positions[0])].__sections) md.push(`- ${s.cls} top=${s.top} h=${s.h}`);
  md.push('', '### clone sections', '');
  for (const s of e.clone.positions[String(e.positions[0])].__sections) md.push(`- ${s.cls} top=${s.top} h=${s.h}`);
  md.push('');
  const errs = [...(e.orig.errors || []), ...(e.clone.errors || [])];
  md.push('### errors', '', errs.length ? errs.map((x) => '- ' + x).join('\n') : '- none', '');
}

// real pixel diff, per-site
if (DO_DIFF) {
  md.push('## pixel diff (orig vs clone, same scrollY)', '', '| viewport | scrollY | diff % |', '|---|---|---|');
  for (const vp of VIEWPORTS) {
    const e = all[vp.name];
    for (const y of e.positions) {
      const a = path.join(OUT, `shot-orig-${vp.name}-${y}.png`);
      const b = path.join(OUT, `shot-clone-${vp.name}-${y}.png`);
      if (!fs.existsSync(a) || !fs.existsSync(b)) continue;
      const r = diffPng(a, b, vp.name);
      md.push(`| ${vp.name} | ${y} | ${r.err || r.pct + '% (' + r.px + 'px)'} |`);
    }
  }
  md.push('');
}

fs.writeFileSync(REPORT, md.join('\n'));
fs.writeFileSync(GEO, JSON.stringify(all, null, 1));
console.log('wrote', REPORT, GEO);
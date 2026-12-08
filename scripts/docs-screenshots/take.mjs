// Takes the help centre screenshots from the LOCAL dashboard with the demo account (see seed-demo.mjs).
// Usage: npm run docs:shots [-- --only <slug>]
// Before: 1) local API running (port 3999 in proxy.json), 2) node scripts/docs-screenshots/seed-demo.mjs,
//         3) dashboard: cd ../ab-tool-angular && npx ng serve --port 4201 --host 127.0.0.1 --proxy-config ../marketing/scripts/docs-screenshots/proxy.json
// Output: public/help/images/<name>.webp + sizes.json (width/height used by the page).
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { assertLocalUrl, blockRequest } from './guard.mjs';
import { validateShots } from '../../src/lib/shots-validate.mjs';
import { SHOTS as LIST } from './shots.mjs';
// PEEK=<json list> PEEK_OUT=<dir>: try shots without touching public/ (for writing guides).
const SHOTS = process.env.PEEK ? JSON.parse(process.env.PEEK) : LIST;

const env = Object.fromEntries(readFileSync(new URL('./demo.env', import.meta.url), 'utf8').split('\n').filter(l => /^[A-Z_]+=/.test(l)).map(l => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).trim()]));
const BASE = env.BASE_URL || 'http://127.0.0.1:4201';
assertLocalUrl(BASE);
const OUT = process.env.PEEK_OUT ? process.env.PEEK_OUT.replace(/\/?$/, '/') : fileURLToPath(new URL('../../public/help/images/', import.meta.url));
const CORAL = '#d61f39';

const errors = validateShots(SHOTS);
if (errors.length) { errors.forEach(e => console.error(e)); process.exit(1); }
const i = process.argv.indexOf('--only');
const only = i > -1 ? process.argv[i + 1] : null;
const list = only ? SHOTS.filter(s => s.name.replace(/-\d+$/, '') === only) : SHOTS;
if (!list.length) { console.error('No shots match ' + only); process.exit(1); }

mkdirSync(OUT, { recursive: true });
const sizesFile = OUT + 'sizes.json';
const sizes = existsSync(sizesFile) ? JSON.parse(readFileSync(sizesFile, 'utf8')) : {};

// Find the last visible element whose own text is exactly `text` (buttons, headings, labels...).
// "Edit@3" = the 3rd visible element with that text, in page order.
const byText = (page, text) => page.evaluateHandle((raw) => {
  const m = /^(.*)@(\d+)$/.exec(raw); const t = m ? m[1] : raw; const nth = m ? +m[2] : 1;
  const els = [...document.querySelectorAll('button,a,[role=button],[role=tab],summary,label,h1,h2,h3,h4,span,div,p,th,td,li,code')]
    .filter(e => (e.offsetParent !== null || e.getClientRects().length) && e.textContent.replace(/\s+/g, ' ').trim() === t)
    .filter((e, _, all) => !all.some(o => o !== e && e.contains(o))); // innermost only
  return els[nth - 1] ?? null;
}, text);
// "panel" = the fixed drawer/modal the element is in; "card" = the nearest rounded box around it.
const around = (handle, kind) => handle.evaluateHandle((el, kind) => {
  for (let e = el; e && e !== document.body; e = e.parentElement) {
    const cs = getComputedStyle(e);
    if (kind === 'panel' && cs.position === 'fixed' && e.getBoundingClientRect().width < innerWidth - 20) return e;
    if (kind === 'card' && e !== el && /\brounded(-md|-lg|-xl|-2xl)\b/.test(e.className) && /\b(border|shadow)/.test(e.className)) return e;
  }
  return null;
}, kind);
async function el(page, sel) {
  if (sel.startsWith('text=')) { const h = await byText(page, sel.slice(5)); return (await h.evaluate(e => !!e)) ? h : null; }
  return page.$(sel);
}

const browser = await puppeteer.launch({ channel: 'chrome', headless: true, userDataDir: fileURLToPath(new URL('./raw/profile', import.meta.url)), defaultViewport: { width: 1440, height: 900, deviceScaleFactor: 1 } });
const page = await browser.newPage();
// Only this computer: stop any request to the live site or another API.
await page.setRequestInterception(true);
page.on('request', (r) => { if (blockRequest(r.url(), r.resourceType())) { console.warn('Blocked (not local): ' + r.url()); r.abort(); } else r.continue(); });
await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }]);
await page.evaluateOnNewDocument(() => { try { localStorage.setItem('theme', 'light'); } catch {} });

// Log in as the demo user (session kept in raw/profile, so we don't hit the login rate limit)
await page.goto(BASE + '/home', { waitUntil: 'networkidle2' });
await new Promise(r => setTimeout(r, 1500));
if (page.url().includes('/auth/')) {
await page.type('input[type=email]', env.DEMO_EMAIL);
await page.type('input[type=password]', env.DEMO_PASSWORD);
await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle2' }).catch(() => {}), page.keyboard.press('Enter')]);
for (let t = 0; t < 40 && page.url().includes('/auth/'); t++) await new Promise(r => setTimeout(r, 500));
}
if (page.url().includes('/auth/')) throw new Error('Demo login failed: run seed-demo.mjs first');

for (const s of list) {
  await page.goto(BASE + s.route, { waitUntil: 'networkidle2' });
  for (const step of s.before ?? []) {
    if (step.click) {
      let h = null;
      for (let t = 0; t < 30 && !h; t++) { h = await el(page, step.click); if (!h) await new Promise(r => setTimeout(r, 500)); }
      if (!h) throw new Error(`${s.name}: can't find ${step.click}`);
      await h.evaluate(e => e.click());
    }
    if (step.type) { await page.waitForSelector(step.type[0], { visible: true, timeout: 15000 }); await page.click(step.type[0], { clickCount: 3 }); await page.type(step.type[0], step.type[1]); }
    if (step.select) { await page.waitForSelector(step.select[0], { timeout: 15000 }); await page.select(step.select[0], step.select[1]); }
    await new Promise(r => setTimeout(r, step.wait ?? 400));
  }
  let ready = null;
  for (let t = 0; t < 40 && !ready; t++) { ready = await el(page, s.waitFor); if (!ready) await new Promise(r => setTimeout(r, 500)); }
  if (!ready) throw new Error(`${s.name}: waitFor ${s.waitFor} never showed`);
  await new Promise(r => setTimeout(r, s.settle ?? 800));
  // Local addresses → the real app address, so customers see what they will see.
  await page.evaluate(() => {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode());) if (/localhost:(3000|3999|4201)|127\.0\.0\.1:4201/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/https?:\/\/(localhost|127\.0\.0\.1):(3000|3999|4201)/g, 'https://app.pulsecro.com');
  });
  for (const hl of [].concat(s.highlight ?? [])) {
    const spec = typeof hl === 'string' ? { sel: hl } : hl;
    let h = await el(page, spec.sel);
    if (h && spec.to) h = await around(h, spec.to);
    if (!h || !(await h.evaluate(e => !!e))) throw new Error(`${s.name}: highlight ${spec.sel} not found`);
    await h.evaluate((e, c) => { e.scrollIntoView({ block: 'center' }); e.style.outline = `3px solid ${c}`; e.style.outlineOffset = '3px'; e.style.borderRadius ||= '6px'; }, CORAL);
    await new Promise(r => setTimeout(r, 200));
  }
  const file = OUT + s.name + '.webp';
  if (s.clip) {
    let c = await el(page, s.clip);
    if (c && s.clipTo) c = await around(c, s.clipTo);
    if (!c || !(await c.evaluate(e => !!e))) throw new Error(`${s.name}: clip ${s.clip} ${s.clipTo ?? ''} not found`);
    await c.evaluate(e => e.scrollIntoView({ block: 'start' }));
    await c.screenshot({ path: file, type: 'webp', quality: 80 });
    const box = await c.boundingBox(); sizes[s.name + '.webp'] = [Math.round(box.width), Math.round(box.height)];
  } else {
    await page.screenshot({ path: file, type: 'webp', quality: 80 });
    sizes[s.name + '.webp'] = [1440, 900];
  }
  console.log('saved', s.name + '.webp');
}
writeFileSync(sizesFile, JSON.stringify(sizes, null, 2) + '\n');
await browser.close();

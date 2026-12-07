// Takes the help centre screenshots from the LOCAL dashboard with the demo account (see seed-demo.mjs).
// Usage: npm run docs:shots [-- --only <slug>]
// Output: public/help/images/<name>.webp + sizes.json (width/height used by the page).
import puppeteer from 'puppeteer-core';
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { assertLocalUrl } from './guard.mjs';
import { validateShots } from '../../src/lib/shots-validate.mjs';
import { SHOTS } from './shots.mjs';

const env = Object.fromEntries(readFileSync(new URL('./demo.env', import.meta.url), 'utf8').split('\n').filter(l => /^[A-Z_]+=/.test(l)).map(l => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).trim()]));
const BASE = env.BASE_URL || 'http://127.0.0.1:4201';
assertLocalUrl(BASE);
const OUT = new URL('../../public/help/images/', import.meta.url).pathname;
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
const byText = (page, text) => page.evaluateHandle((t) => {
  const els = [...document.querySelectorAll('button,a,[role=button],[role=tab],summary,label,h1,h2,h3,h4,span,div,p,th,td,li')]
    .filter(e => (e.offsetParent !== null || e.getClientRects().length) && e.textContent.replace(/\s+/g, ' ').trim() === t);
  return els.sort((a, b) => a.textContent.length - b.textContent.length || 0)[0] ?? null;
}, text);
// "panel" = the fixed drawer/modal the element is in; "card" = the nearest rounded box around it.
const around = (handle, kind) => handle.evaluateHandle((el, kind) => {
  for (let e = el; e && e !== document.body; e = e.parentElement) {
    const cs = getComputedStyle(e);
    if (kind === 'panel' && cs.position === 'fixed' && e.getBoundingClientRect().width < innerWidth - 20) return e;
    if (kind === 'card' && /rounded-(xl|2xl)/.test(e.className) && e !== el) return e;
  }
  return null;
}, kind);
async function el(page, sel) {
  if (sel.startsWith('text=')) { const h = await byText(page, sel.slice(5)); return (await h.evaluate(e => !!e)) ? h : null; }
  return page.$(sel);
}

const browser = await puppeteer.launch({ channel: 'chrome', headless: true, defaultViewport: { width: 1440, height: 900, deviceScaleFactor: 1 } });
const page = await browser.newPage();
await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }]);
await page.evaluateOnNewDocument(() => { try { localStorage.setItem('theme', 'light'); } catch {} });

// Log in once as the demo user
await page.goto(BASE + '/auth/sign-in', { waitUntil: 'networkidle2' });
await page.type('input[type=email]', env.DEMO_EMAIL);
await page.type('input[type=password]', env.DEMO_PASSWORD);
await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle2' }).catch(() => {}), page.keyboard.press('Enter')]);
for (let t = 0; t < 40 && page.url().includes('/auth/'); t++) await new Promise(r => setTimeout(r, 500));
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
    if (step.type) { await page.waitForSelector(step.type[0], { visible: true, timeout: 15000 }); await page.type(step.type[0], step.type[1]); }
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
    const h = await el(page, hl);
    if (!h) throw new Error(`${s.name}: highlight ${hl} not found`);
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

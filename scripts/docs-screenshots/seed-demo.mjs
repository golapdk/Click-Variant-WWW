// Local-only demo data for help screenshots: a "Demo Store" workspace with one website, one of each experience
// type, a few goals and made-up visits, so report / funnel / heatmap screens are not empty.
// Needs: local API on http://localhost:3999 and the local MySQL from the backend's environment/.env.
// Re-running keeps the same structure and replaces the made-up visits (same counts every time).
import { fileURLToPath } from 'node:url';
import { writeDemoIds } from './demo-ids.mjs';
import { createRequire } from 'node:module';
import { readFileSync, existsSync } from 'node:fs';
import { assertLocalDb, assertLocalUrl } from './guard.mjs';

const BACKEND = fileURLToPath(new URL('../../../AB-Tool-Backend/ab-tool-nest/', import.meta.url));
const req = createRequire(BACKEND + 'package.json'); // reuse the backend's mysql2 + bcrypt (no new deps here)
const mysql = req('mysql2/promise');
const bcrypt = req('bcrypt');

const readEnv = (file) => Object.fromEntries(readFileSync(file, 'utf8').split('\n').filter(l => /^[A-Z_]+=/.test(l)).map(l => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).trim()]));
const env = readEnv(BACKEND + 'environment/.env');
const demoFile = fileURLToPath(new URL('./demo.env', import.meta.url));
if (!existsSync(demoFile)) throw new Error('Copy scripts/docs-screenshots/demo.example.env to demo.env first');
const demo = readEnv(demoFile);
const API = demo.API_URL || 'http://localhost:3999/api';

assertLocalDb(env.DB_HOST);
assertLocalUrl(API);

export const WORKSPACE = 'Demo Store';
export const SITE = 'https://demo-store.test/';
const EXPERIENCES = [
  [1, 'Homepage headline test'], [2, 'New pricing page (redirect)'], [7, 'Exit offer: 10% off'], [8, 'Newsletter popup'],
  [3, 'Free shipping banner'], [11, 'Help slide-in'], [9, 'Contact form'], [10, 'Homepage heatmap'],
];

const db = await mysql.createConnection({ host: env.DB_HOST, port: +env.DB_PORT || 3306, user: env.DB_USERNAME, password: env.DB_PASSWORD, database: env.DB_DATABASE });
const one = async (sql, args) => (await db.query(sql, args))[0][0];
const all = async (sql, args) => (await db.query(sql, args))[0];

// 1. Demo user (no 2FA, email verified)
let user = await one('SELECT id FROM user WHERE email=?', [demo.DEMO_EMAIL]);
if (!user) {
  const [r] = await db.query('INSERT INTO user (email, password, email_verified, isActive) VALUES (?,?,1,1)', [demo.DEMO_EMAIL, await bcrypt.hash(demo.DEMO_PASSWORD, 10)]);
  user = { id: r.insertId };
}

// 2. Log in through the API (cookies)
let cookie = '';
let wsId = null;
async function api(method, path, body) {
  const res = await fetch(API + path, { method, headers: { 'Content-Type': 'application/json', Cookie: cookie, ...(wsId ? { 'X-Workspace-ID': String(wsId) } : {}) }, body: body ? JSON.stringify(body) : undefined });
  const set = res.headers.getSetCookie?.() ?? [];
  if (set.length) cookie = set.map(c => c.split(';')[0]).join('; ');
  const text = await res.text();
  if (!res.ok) throw new Error(`${method} ${path} → ${res.status} ${text.slice(0, 200)}`);
  return text ? JSON.parse(text) : null;
}
await api('POST', '/auth/login', { email: demo.DEMO_EMAIL, password: demo.DEMO_PASSWORD });

// 3. Workspace on Pro Plus
let ws = await one('SELECT id FROM workspace WHERE owner_id=? AND name=?', [user.id, WORKSPACE]);
if (!ws) { const r = await api('POST', '/workspace', { name: WORKSPACE }); ws = { id: r.id ?? r.workspace?.id }; }
wsId = ws.id;
await db.query('UPDATE workspace SET plan_id=3 WHERE id=?', [wsId]);
if (!(await one('SELECT id FROM workspace_subscription WHERE workspace_id=?', [wsId])))
  await db.query("INSERT INTO workspace_subscription (workspace_id, plan_id, status, current_period_start, current_period_end) VALUES (?,3,'active',NOW(),DATE_ADD(NOW(), INTERVAL 1 YEAR))", [wsId]);
else await db.query("UPDATE workspace_subscription SET plan_id=3, status='active', current_period_end=DATE_ADD(NOW(), INTERVAL 1 YEAR) WHERE workspace_id=?", [wsId]);

// 4. Website (container), verified
let cont = await one('SELECT id FROM container WHERE workspace_id=? ORDER BY id LIMIT 1', [wsId]);
if (!cont) { const r = await api('POST', '/users/containers', { containerName: 'Demo Store website' }); cont = { id: r.id ?? r.container?.id }; }
await api('POST', '/experience/saveContainerUrl', { containerId: cont.id, containerUrl: SITE });
await db.query('UPDATE container SET isVerified=1 WHERE id=?', [cont.id]);

// 5. Experiences (one of each type)
const exps = {};
for (const [type, name] of EXPERIENCES) {
  let e = await one('SELECT id FROM experience WHERE container_id=? AND name=?', [cont.id, name]);
  if (!e) { const r = await api('POST', '/experience/create', { url: SITE, name, type, containerId: String(cont.id) }); e = { id: r.id ?? r.experience?.id ?? r.data?.id }; }
  if (!e.id) e = await one('SELECT id FROM experience WHERE container_id=? AND name=?', [cont.id, name]);
  exps[type] = e.id;
}
await db.query('UPDATE experience SET is_live=0 WHERE id IN (?)', [Object.values(exps)]); // the API refuses edits to live tests
// Variants: A/B gets Original + B, redirect gets a new URL, widgets get their tracking variant.
async function variant(expId, name, redirect) {
  if (await one('SELECT id FROM variant WHERE experience_id=? AND name=?', [expId, name])) return;
  await api('POST', '/variant/create', { name, experience_id: expId });
  if (redirect) await db.query('UPDATE variant SET redirect_url=? WHERE experience_id=? AND name=?', [redirect, expId, name]);
}
// (the API adds the "Original" version itself with the first variant)
await variant(exps[1], 'Variant B');
await variant(exps[2], 'New pricing page', SITE + 'pricing-new/');
// 50/50 split for the A/B test and the redirect test
await db.query('UPDATE experience SET original_weight=50 WHERE id IN (?)', [[exps[1], exps[2]]]);
await db.query("UPDATE variant SET weight=50 WHERE experience_id IN (?) AND name<>'Original'", [[exps[1], exps[2]]]);
for (const t of [7, 8, 3, 11, 9])
  if (!(await one('SELECT id FROM variant WHERE experience_id=?', [exps[t]]))) await db.query("INSERT INTO variant (experience_id, name) VALUES (?, 'Original')", [exps[t]]);
await db.query('UPDATE experience SET is_live=1, heatmap_enabled=1 WHERE id IN (?)', [[exps[1], exps[7], exps[10], exps[3]]]);

// 6. Goals: a click goal, a custom event goal and a 2-step funnel
async function goal(name, type, objectives) {
  let o = await one('SELECT id FROM objectives WHERE container_id=? AND name=?', [cont.id, name]);
  if (!o) { await api('POST', `/experience/custom-objectives/container/${cont.id}`, { name, type, objectives }); o = await one('SELECT id FROM objectives WHERE container_id=? AND name=?', [cont.id, name]); }
  return { id: o.id, actions: await all('SELECT id, name FROM objectiveactions WHERE objective_id=? ORDER BY id', [o.id]) };
}
const addToCart = await goal('Add to cart click', 100, [{ actiontype: 50, selectortype: 1, path: 'button.add-to-cart', name: 'Add to cart click' }]);
const signup = await goal('Signed up', 100, [{ actiontype: 53, selectortype: 0, path: 'signup_done', name: 'Signed up' }]);
const funnel = await goal('Checkout funnel', 101, [
  { actiontype: 53, selectortype: 0, path: 'checkout_start', name: 'Checkout started' },
  { actiontype: 53, selectortype: 0, path: 'order_placed', name: 'Order placed' },
]);
const pageviews = { id: 1 }; // preset "Pageviews" goal every test counts visits with
for (const [g, primary] of [[pageviews, 0], [addToCart, 1], [signup, 0], [funnel, 0]]) {
  if (!(await one('SELECT id FROM experience_objectives WHERE experience_id=? AND objective_id=?', [exps[1], g.id])))
    await db.query('INSERT INTO experience_objectives (experience_id, objective_id, isPrimary, status) VALUES (?,?,?,1)', [exps[1], g.id, primary]);
}

// 7. Made-up visits for the A/B test (B wins) and heatmap clicks. Same random seed → same numbers each run.
let seed = 42; const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const variants = await all('SELECT id, name FROM variant WHERE experience_id=? ORDER BY id', [exps[1]]);
const ids = Object.values(exps);
await db.query('DELETE FROM flattened_variantevents WHERE experienceId IN (?)', [ids]);
await db.query('DELETE FROM heatmap_clicks WHERE experience_id IN (?)', [ids]);
await db.query('DELETE FROM report_cache WHERE experience_id IN (?)', [ids]); // reports recompute from the new visits
const devices = ['Desktop', 'Desktop', 'Mobile', 'Mobile', 'Tablet'], sources = ['Direct', 'Organic Search', 'Paid', 'Social', 'Referral'];
const rows = []; let vid = 900000000;
for (let s = 0; s < 2000; s++) {
  const v = variants[s % variants.length]; const isB = v !== variants[0];
  const when = new Date(Date.now() - Math.floor(rnd() * 14 * 86400000));
  const sid = `demo_${s}`; const dev = devices[s % 5]; const src = sources[Math.floor(rnd() * 5)];
  const base = [when, when, 'Chrome', dev, src, SITE, exps[1], v.id, sid, 'IN'];
  rows.push([...base, 'Pageviews', pageviews.id, null, ++vid]);
  if (rnd() < (isB ? 0.112 : 0.081)) rows.push([...base, addToCart.actions[0].name, addToCart.id, addToCart.actions[0].id, ++vid]);
  if (rnd() < (isB ? 0.05 : 0.04)) rows.push([...base, signup.actions[0].name, signup.id, signup.actions[0].id, ++vid]);
  if (rnd() < 0.2) { rows.push([...base, funnel.actions[0].name, funnel.id, funnel.actions[0].id, ++vid]); if (rnd() < 0.45) rows.push([...base, funnel.actions[1].name, funnel.id, funnel.actions[1].id, ++vid]); }
}
await db.query('INSERT INTO flattened_variantevents (createdAt, logedDate, browser, device, traffic_source, page, experienceId, variantId, sessionId, geo_country, eventName, objectiveId, objectiveActionId, variantevents_id) VALUES ?', [rows]);
const hv = (await one('SELECT id FROM variant WHERE experience_id=? ORDER BY id LIMIT 1', [exps[10]]))?.id ?? 0;
const hrows = [];
for (let s = 0; s < 300; s++) {
  const clicks = Array.from({ length: 1 + Math.floor(rnd() * 4) }, () => { const hot = rnd() < 0.6; return { x: Math.round((hot ? 40 + rnd() * 20 : rnd() * 100) * 10) / 10, y: Math.round((hot ? 8 + rnd() * 6 : rnd() * 100) * 10) / 10, p: hot ? 'a.btn-primary' : 'div' }; });
  hrows.push([exps[10], hv, `demo_h${s}`, SITE, JSON.stringify(clicks), Math.floor(30 + rnd() * 70), s % 3 ? 'desktop' : 'mobile']);
}
await db.query('INSERT INTO heatmap_clicks (experience_id, variant_id, session_id, page_url, clicks, max_scroll, device) VALUES ?', [hrows]);

writeDemoIds({ workspace: wsId, container: cont.id, exps: { ab: exps[1], redirect: exps[2], popup: exps[8], banner: exps[3], slideIn: exps[11] } });
console.log(`Demo seeded: workspace ${wsId}, container ${cont.id}, experiences ${ids.length}, events ${rows.length}, heatmap sessions ${hrows.length}`);
await db.end();

// Checks that every dashboard "?" link points at a real help page. Needs the dashboard repo next to this one;
// without it, warns and passes (so a build server with only this repo never breaks).
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { parseHelpSlugs, checkLinks } from '../src/lib/help-check.mjs';

const file = new URL('../../ab-tool-angular/src/app/shared/help-links.ts', import.meta.url);
if (!existsSync(file)) { console.log('WARN: dashboard repo not found, skipped'); process.exit(0); }
const pages = readdirSync(new URL('../src/content/help/', import.meta.url)).filter(f => f.endsWith('.md')).map(f => f.slice(0, -3));
const slugs = parseHelpSlugs(readFileSync(file, 'utf8'));
const errors = checkLinks(slugs, pages);
if (errors.length) { errors.forEach(e => console.log('  - ' + e)); process.exit(1); }
console.log(`Dashboard help links: OK (${slugs.length} links)`);

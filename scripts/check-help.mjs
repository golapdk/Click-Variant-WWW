// Runs before every build: broken next links, missing screenshots, missing alt text, missing "Where to find it".
// --warn-only prints problems but doesn't fail the build.
import { fileURLToPath } from 'node:url';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { checkArticles, parseFrontmatter } from '../src/lib/help-check.mjs';

const dir = new URL('../src/content/help/', import.meta.url);
const pub = fileURLToPath(new URL('../public', import.meta.url));
const articles = readdirSync(dir).filter(f => f.endsWith('.md')).map(f => ({ slug: f.slice(0, -3), ...parseFrontmatter(readFileSync(new URL(f, dir), 'utf8')) }));
const errors = checkArticles(articles, p => existsSync(pub + p));
const warnOnly = process.argv.includes('--warn-only');
if (errors.length) {
  console.log(`Help check: ${errors.length} problem(s)${warnOnly ? ' (warnings only)' : ''}`);
  for (const e of errors) console.log('  - ' + e);
  if (!warnOnly) process.exit(1);
} else console.log(`Help check: OK (${articles.length} pages)`);

// IDs of the demo workspace, website and experiences. seed-demo.mjs writes raw/demo-ids.json
// (machine-local, git-ignored); shots.mjs reads it. Without it, the IDs from the original seed are used.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export const IDS_FILE = fileURLToPath(new URL('./raw/demo-ids.json', import.meta.url));
export const DEFAULT_IDS = { workspace: 101, container: 121, exps: { ab: 317, redirect: 318, popup: 320, banner: 321, slideIn: 322 } };

export function demoIds(file = IDS_FILE) {
  return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : DEFAULT_IDS;
}

export function writeDemoIds(ids, file = IDS_FILE) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, JSON.stringify(ids, null, 2) + '\n');
}

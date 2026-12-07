// Jenkins workspaces can have spaces in their path; the build check must still find the images.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('help check passes when the repo path has a space', () => {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const dir = join(mkdtempSync(join(tmpdir(), 'help check ')), 'my repo');
  try {
    for (const d of ['scripts/check-help.mjs', 'src/lib', 'src/content/help', 'public/help']) cpSync(join(root, d), join(dir, d), { recursive: true });
    const out = execFileSync('node', [join(dir, 'scripts/check-help.mjs')]).toString();
    assert.match(out, /Help check: OK/);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

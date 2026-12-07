// Checks the help screenshot list (scripts/docs-screenshots/shots.mjs).
// Entry: { name: '<slug>-<n>', route: '/path', waitFor: 'css', highlight?, clip?, before?: [{ click }] }
export function validateShots(shots) {
  const errors = [], seen = new Set();
  for (const s of shots) {
    const id = s.name || '(no name)';
    if (!/^[a-z0-9-]+-\d+$/.test(s.name ?? '')) errors.push(`${id}: name must look like <slug>-<n>`);
    if (seen.has(s.name)) errors.push(`${id}: duplicate name`);
    seen.add(s.name);
    if (!String(s.route ?? '').startsWith('/')) errors.push(`${id}: route must start with /`);
    if (!s.waitFor) errors.push(`${id}: waitFor is required`);
  }
  return errors;
}

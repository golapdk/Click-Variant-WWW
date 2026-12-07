import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkArticles, parseHelpSlugs, checkLinks, parseFrontmatter } from '../src/lib/help-check.mjs';

const art = (slug, data = {}, body = '') => ({ slug, data: { title: slug, section: 'Install', where: 'Websites › Settings', ...data }, body });
const yes = () => true, no = () => false;

test('fails on unknown next slug', () => {
  assert.match(checkArticles([art('a', { next: 'zzz' })], yes).join(), /a: next "zzz"/);
});
test('fails on missing image file', () => {
  assert.match(checkArticles([art('a', {}, '![Copy button](/help/images/a-1.webp)')], no).join(), /missing image/);
});
test('fails on empty alt text', () => {
  assert.match(checkArticles([art('a', {}, '![](/help/images/a-1.webp)')], yes).join(), /alt text/);
});
test('fails on how-to without where', () => {
  assert.match(checkArticles([art('a', { where: undefined })], yes).join(), /Where to find it/);
});
test('passes a Reference page without where', () => {
  assert.deepEqual(checkArticles([art('a', { section: 'Reference', where: undefined })], yes), []);
});
test('passes words-we-use without where', () => {
  assert.deepEqual(checkArticles([art('words-we-use', { section: 'Get started', where: undefined })], yes), []);
});
test('fails on duplicate start number', () => {
  assert.match(checkArticles([art('a', { start: 1 }), art('b', { start: 1 })], yes).join(), /start 1/);
});
test('parseHelpSlugs reads values', () => {
  const src = "export const HELP_SLUGS = {\n  install: 'install-on-any-website',\n  goals: \"goals\",\n} as const;";
  assert.deepEqual(parseHelpSlugs(src), ['install-on-any-website', 'goals']);
});
test('checkLinks fails on unknown slug', () => {
  assert.deepEqual(checkLinks(['goals', 'nope'], ['goals']), ['Dashboard links to /help/nope/ but no such page']);
});
test('parseFrontmatter reads flat yaml', () => {
  const { data, body } = parseFrontmatter('---\ntitle: "A: b"\norder: 3\nstart: 2\n---\nHello');
  assert.deepEqual(data, { title: 'A: b', order: 3, start: 2 });
  assert.equal(body, 'Hello');
});

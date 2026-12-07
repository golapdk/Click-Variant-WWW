import { test } from 'node:test';
import assert from 'node:assert/strict';
import { rehypeHelpImages } from '../src/lib/rehype-help-images.mjs';

const tree = () => ({ type: 'root', children: [{ type: 'element', tagName: 'p', properties: {}, children: [
  { type: 'element', tagName: 'img', properties: { src: '/help/images/a-1.webp', alt: 'A' }, children: [] },
  { type: 'element', tagName: 'img', properties: { src: '/blog/images/b.jpg', alt: 'B' }, children: [] },
] }] });

test('help images get lazy loading and size when known', () => {
  const t = tree();
  rehypeHelpImages({ sizes: { 'a-1.webp': [1440, 900] } })(t);
  const [help, blog] = t.children[0].children;
  assert.equal(help.properties.loading, 'lazy');
  assert.equal(help.properties.decoding, 'async');
  assert.equal(help.properties.width, 1440);
  assert.equal(help.properties.height, 900);
  assert.equal(blog.properties.loading, undefined);
});

test('help image without known size gets no width', () => {
  const t = tree();
  rehypeHelpImages({ sizes: {} })(t);
  assert.equal(t.children[0].children[0].properties.width, undefined);
});

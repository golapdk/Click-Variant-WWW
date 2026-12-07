// Rehype plugin: help screenshots (/help/images/...) load lazily and, when their size is known
// (public/help/images/sizes.json, written by the screenshot script), get width/height so the page doesn't jump.
import { existsSync, readFileSync } from 'node:fs';

function readSizes() {
  const f = new URL('../../public/help/images/sizes.json', import.meta.url);
  return existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : {};
}

export function rehypeHelpImages(options = {}) {
  return (tree) => {
    const sizes = options.sizes ?? readSizes();
    const walk = (node) => {
      if (node.type === 'element' && node.tagName === 'img' && String(node.properties?.src ?? '').startsWith('/help/images/')) {
        node.properties.loading = 'lazy';
        node.properties.decoding = 'async';
        const size = sizes[String(node.properties.src).slice('/help/images/'.length)];
        if (size) { node.properties.width = size[0]; node.properties.height = size[1]; }
      }
      (node.children ?? []).forEach(walk);
    };
    walk(tree);
  };
}

// Safety: the demo seed and the screenshot script only ever touch this computer.
const LOCAL = new Set(['localhost', '127.0.0.1', '::1', '[::1]']);

export function assertLocalDb(host) {
  if (!LOCAL.has(String(host ?? '').trim())) throw new Error(`Refusing: DB host "${host}" is not local`);
}

export function assertLocalUrl(url) {
  const h = new URL(url).hostname;
  if (!LOCAL.has(h)) throw new Error(`Refusing: ${url} is not a local address`);
}

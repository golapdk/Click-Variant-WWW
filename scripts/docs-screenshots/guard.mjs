// Safety: the demo seed and the screenshot script only ever touch this computer.
const LOCAL = new Set(['localhost', '127.0.0.1', '::1', '[::1]']);

export function assertLocalDb(host) {
  if (!LOCAL.has(String(host ?? '').trim())) throw new Error(`Refusing: DB host "${host}" is not local`);
}

export function assertLocalUrl(url) {
  const h = new URL(url).hostname;
  if (!LOCAL.has(h)) throw new Error(`Refusing: ${url} is not a local address`);
}

// While taking screenshots the browser may only talk to this computer. Fonts and inline data are fine;
// any API call, socket or anything from pulsecro.com that isn't local is stopped (in case the dashboard
// was built pointing at the live API).
const DATA_TYPES = new Set(['xhr', 'fetch', 'websocket', 'eventsource', 'other', 'document']);
export function blockRequest(url, type) {
  let u; try { u = new URL(url); } catch { return true; }
  if (u.protocol === 'data:' || u.protocol === 'blob:') return false;
  if (LOCAL.has(u.hostname)) return false;
  if (/(^|\.)pulsecro\.com$/.test(u.hostname)) return true;
  return DATA_TYPES.has(type);
}

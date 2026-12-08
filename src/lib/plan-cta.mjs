/** Stable label for a pricing plan's button, e.g. 'Pro Plus' → 'pro-plus'. Used by PulseCRO goals ([data-pcro-plan="pro"]). */
export function planSlug(name) {
  return String(name).trim().toLowerCase().replace(/\s+/g, '-');
}

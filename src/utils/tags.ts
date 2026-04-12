/** Convert a tag to a URL-safe slug. e.g. "a/b testing" → "ab-testing" */
export function tagToSlug(tag: string): string {
  return tag
    .toLowerCase()
    .replace(/\//g, '')      // remove slashes
    .replace(/[^a-z0-9]+/g, '-')  // non-alphanumeric → hyphen
    .replace(/^-|-$/g, '');  // trim leading/trailing hyphens
}

/** Reverse: from slug back to display label (best-effort, title case) */
export function slugToLabel(slug: string): string {
  return slug.replace(/-/g, ' ');
}

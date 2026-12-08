// Text versions of the help centre for AI agents: /llms.txt list, /llms-full.txt, /help/<slug>.md.
import { SECTIONS, sortArticles } from './help-nav.mjs';

const SITE = 'https://pulsecro.com';
// Site-relative links (/help/...) become full URLs, so an agent quoting the text gives working links.
const fullLinks = (md, site = SITE) => md.replace(/\]\(\//g, '](' + site + '/');
const bySection = (articles) => SECTIONS.map(s => [s, sortArticles(articles.filter(a => a.data.section === s))]).filter(([, l]) => l.length);

export function helpIndexSection(articles, site = SITE) {
  let out = '\n## Help and docs\n\nStep-by-step guides for the PulseCRO dashboard. Full text of every guide: ' + site + '/llms-full.txt\n';
  for (const [s, list] of bySection(articles)) {
    out += `\n### ${s}\n\n`;
    for (const a of list) out += `- [${a.data.title}](${site}/help/${a.slug}/) — ${a.data.description}\n`;
  }
  return out;
}

export function llmsTxt(base, articles) {
  return base.trimEnd() + '\n' + helpIndexSection(articles);
}

export function llmsFullTxt(articles, site = SITE) {
  let out = '# PulseCRO help and docs (full text)\n\nEvery PulseCRO help guide in one file, for AI agents. Index: ' + site + '/llms.txt\n';
  for (const [, list] of bySection(articles)) {
    for (const a of list) {
      out += `\n---\n\n## ${a.data.title}\n\nURL: ${site}/help/${a.slug}/\nSection: ${a.data.section}\n`;
      if (a.data.where) out += `Where to find it: ${a.data.where}\n`;
      out += `\n${fullLinks(a.body.trim(), site)}\n`;
    }
  }
  return out;
}

export function articleMarkdown(a) {
  return `# ${a.data.title}\n\n${a.data.description}\n\n` + (a.data.where ? `Where to find it: ${a.data.where}\n\n` : '') + `${fullLinks(a.body.trim())}\n`;
}

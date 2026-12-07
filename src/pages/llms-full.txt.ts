// /llms-full.txt: full text of every help page, for AI agents.
import { getCollection } from 'astro:content';
import { llmsFullTxt } from '../lib/help-ai.mjs';

export async function GET() {
  const help = (await getCollection('help')).map(a => ({ slug: a.slug, data: a.data, body: a.body }));
  return new Response(llmsFullTxt(help), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

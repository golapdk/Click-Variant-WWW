// /llms.txt: the hand-written overview (src/data/llms-base.txt) + a generated list of every help page.
import { getCollection } from 'astro:content';
import base from '../data/llms-base.txt?raw';
import { llmsTxt } from '../lib/help-ai.mjs';

export async function GET() {
  const help = (await getCollection('help')).map(a => ({ slug: a.slug, data: a.data, body: a.body }));
  return new Response(llmsTxt(base, help), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

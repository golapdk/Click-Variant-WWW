// /help/<slug>.md: one help page as plain Markdown (easy for AI agents to read).
import { getCollection } from 'astro:content';
import { articleMarkdown } from '../../lib/help-ai.mjs';

export async function getStaticPaths() {
  return (await getCollection('help')).map(a => ({ params: { slug: a.slug }, props: { a: { slug: a.slug, data: a.data, body: a.body } } }));
}

export async function GET({ props }) {
  return new Response(articleMarkdown(props.a), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}

import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const escapeXml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

export const GET: APIRoute = async ({ site }) => {
  const base = site?.toString() ?? 'http://localhost:4321/';

  const posts = (await getCollection('blog'))
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

  const items = posts
    .map((p) => {
      const link = new URL(`/blog/${p.slug}/`, base).toString();
      const title = escapeXml(p.data.title);
      const description = escapeXml(p.data.description);
      const pubDate = p.data.date.toUTCString();

      return `\n    <item>\n      <title>${title}</title>\n      <link>${link}</link>\n      <guid>${link}</guid>\n      <pubDate>${pubDate}</pubDate>\n      <description>${description}</description>\n    </item>`;
    })
    .join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>rupesh-sshhhSEC</title>
    <link>${escapeXml(base)}</link>
    <description>${escapeXml('Static blog powered by Astro Content Collections.')}</description>${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8'
    }
  });
};

export const prerender = true;

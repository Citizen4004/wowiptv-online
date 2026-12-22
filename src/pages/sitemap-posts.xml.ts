import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';

export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog')).filter((p) => !p.data.noIndex);
  const urls = posts
    .sort((a, b) => a.id.localeCompare(b.id))
    .map(
      (p) => `  <url>
    <loc>${SITE.url}/${p.id}/</loc>
    <lastmod>${p.data.dateModified}</lastmod>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};

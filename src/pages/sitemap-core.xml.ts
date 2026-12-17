import type { APIRoute } from 'astro';
import { CATEGORIES, DEVICE_SUBPAGES, SITE } from '../data/site';

export const GET: APIRoute = () => {
  const corePaths = [
    '/',
    '/installation-guide/',
    ...DEVICE_SUBPAGES.map((d) => `/installation-guide/${d.slug}/`),
    '/free-trial/',
    '/contact/',
    '/blog/',
    '/blog/all-articles/',
    ...CATEGORIES.map((c) => `/category/${c.slug}/`),
    '/privacy-policy/',
    '/terms-conditions/',
    '/refund-policy/',
    '/dmca-policy/',
  ];

  const urls = corePaths
    .map(
      (p) => `  <url>
    <loc>${SITE.url}${p}</loc>
    <lastmod>${SITE.dateModified}</lastmod>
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

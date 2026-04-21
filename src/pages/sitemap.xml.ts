import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const SITE = 'https://guia-midnight.example.com';

// Priority and changefreq by category
const CATEGORY_PRIORITY: Record<string, string> = {
  progressao: '0.9',
  pve: '0.8',
  economia: '0.8',
  profissoes: '0.7',
  social: '0.6',
};

function url(path: string, priority = '0.7', changefreq = 'weekly') {
  return `
  <url>
    <loc>${SITE}${path}</loc>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
}

export const GET: APIRoute = async () => {
  const guides = await getCollection('guides', ({ data }) => !data.draft);

  const ptGuides = guides
    .filter((g) => g.id.startsWith('pt/'))
    .map((g) => {
      const slug = g.slug.replace(/^pt\//, '');
      const priority = CATEGORY_PRIORITY[g.data.category] ?? '0.7';
      const lastmod = g.data.updated.toISOString().split('T')[0];
      return `
  <url>
    <loc>${SITE}/pt/guias/${slug}/</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
  </url>`;
    });

  const enGuides = guides
    .filter((g) => g.id.startsWith('en/'))
    .map((g) => {
      const slug = g.slug.replace(/^en\//, '');
      const priority = CATEGORY_PRIORITY[g.data.category] ?? '0.7';
      const lastmod = g.data.updated.toISOString().split('T')[0];
      return `
  <url>
    <loc>${SITE}/en/guides/${slug}/</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
  </url>`;
    });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  ${url('/', '1.0', 'daily')}
  ${url('/pt/', '1.0', 'daily')}
  ${url('/en/', '0.9', 'daily')}
  ${url('/pt/guias/', '0.8', 'weekly')}
  ${url('/en/guides/', '0.7', 'weekly')}
  ${url('/pt/buscar/', '0.5', 'monthly')}
  ${url('/en/search/', '0.5', 'monthly')}
  ${ptGuides.join('')}
  ${enGuides.join('')}
</urlset>`.trim();

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};

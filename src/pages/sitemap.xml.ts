import type { APIRoute } from 'astro';
import { languages, pageIds, pagePath, type Language } from '../data/site';

export const GET: APIRoute = ({ site }) => {
  const entries = pageIds.flatMap(page => {
    const url = (language: Language) => new URL(pagePath(language, page), site).href.replaceAll('&', '&amp;');
    const alternates = [...languages, 'x-default' as const].map(lang =>
      `    <xhtml:link rel="alternate" hreflang="${lang}" href="${url(lang === 'x-default' ? 'ar' : lang)}" />`);
    return languages.map(lang => ['  <url>', `    <loc>${url(lang)}</loc>`, ...alternates, '  </url>'].join('\n'));
  });
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    '</urlset>',
  ].join('\n');
  return new Response(xml + '\n', { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};

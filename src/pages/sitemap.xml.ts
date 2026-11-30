import type { APIRoute } from 'astro';
import { localePaths } from '../data/site';

export const GET: APIRoute = ({ site }) => {
  const entries = Object.values(localePaths).map(path => {
    const url = new URL(path, site).href.replaceAll('&', '&amp;');
    return `  <url><loc>${url}</loc></url>`;
  });
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
  ].join('\n');
  return new Response(xml + '\n', { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};

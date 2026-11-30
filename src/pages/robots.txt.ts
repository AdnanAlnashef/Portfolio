import type { APIRoute } from 'astro';
import { basePath } from '../data/site';

export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL(`${basePath}sitemap.xml`, site);
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap.href}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};

import type { APIRoute } from 'astro';
import { publicProfile } from '../lib/portfolio';

export const GET: APIRoute = ({ site }) => Response.json({
  ar: publicProfile('ar', site!),
  en: publicProfile('en', site!),
});

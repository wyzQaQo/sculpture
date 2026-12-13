import type { MetadataRoute } from 'next';
import { SITE_URL } from '../lib/seo';

/**
 * robots.txt — before 2026-11-30 public/robots.txt was empty (no Sitemap line).
 * This app route now serves a real robots.txt pointing at the XML sitemap.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
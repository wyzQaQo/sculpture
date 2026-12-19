import type { MetadataRoute } from 'next';
import { absUrl } from '../lib/seo';
import { routing } from '@/i18n/routing';
import { caseStudies } from '@/data/content';

/**
 * XML sitemap covering every real route in every locale.
 * Before 2026-11-30 /sitemap.xml returned 404 — this adds it.
 */
const topRoutes = [
  '',
  '/sculptures',
  '/materials',
  '/case-studies',
  '/custom-design',
  '/installation',
  '/about',
  '/contact',
  '/blog',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  for (const locale of routing.locales) {
    for (const r of topRoutes) {
      entries.push({
        url: absUrl(locale, r),
        changeFrequency: r === '' ? 'weekly' : 'monthly',
        priority: r === '' ? 1.0 : 0.8,
        lastModified: new Date(),
      });
    }
    for (const cs of caseStudies) {
      entries.push({
        url: absUrl(locale, `/case-studies/${cs.id}`),
        changeFrequency: 'monthly',
        priority: 0.6,
        lastModified: new Date(),
      });
    }
  }
  return entries;
}
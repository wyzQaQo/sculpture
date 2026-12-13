import type { Metadata } from 'next';
import { routing } from '@/i18n/routing';

/**
 * Central SEO metadata builder for the [locale] routes.
 *
 * Before 2026-11-30 the only generateMetadata in the app lived in
 * src/app/[locale]/layout.tsx and returned a single site-wide title plus
 * `canonical: '/${locale}'`, which made every sub-page canonicalise back to the
 * locale root. Each page now calls buildSeo() so canonical/hreflang are scoped
 * to the page that actually ranks.
 *
 * NOTE on SITE_URL: canonical/sitemap are hardcoded to the future apex
 * https://100sculpture.com per the 100valves precedent (2026-12-01 team decision):
 * the workers.dev mirror is a non-canonical host, so all signals converge to the
 * apex once the domain is registered and bound. Until 100sculpture.com resolves,
 * the workers.dev copy will not be indexed — that cost is accepted.
 * Do NOT change this back to the workers.dev host.
 */
export const SITE_URL = 'https://100sculpture.com';

const LOCALE_PATH = (l: string, path = '') => `/${l}${path}`;

export interface PageSeo {
  title: string;
  description: string;
  keywords?: string;
}

/**
 * Build page-scoped Metadata: unique title/description, absolute canonical on
 * the page itself, and full x-default + per-locale hreflang alternates.
 *
 * @param locale   current locale ('en' | 'ar' | 'es' | 'fr')
 * @param path     route path after the locale prefix, e.g. '' or '/sculptures'
 * @param seo      page-specific title/description/keywords
 */
export function buildSeo(
  locale: string,
  path: string,
  seo: PageSeo
): Metadata {
  const canonical = `${SITE_URL}${LOCALE_PATH(locale, path)}`;
  // NOTE: x-default is a key INSIDE languages (not a sibling of it) — putting it
  // at the alternates top level silently drops the hreflang tag.
  const alternates = {
    canonical,
    languages: {
      ...Object.fromEntries(
        routing.locales.map((l) => [l, `${SITE_URL}${LOCALE_PATH(l, path)}`])
      ),
      'x-default': `${SITE_URL}${LOCALE_PATH('en', path)}`,
    },
  } as Metadata['alternates'];

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates,
    openGraph: {
      title: seo.title,
      description: seo.description,
      locale,
      url: canonical,
      type: 'website',
      siteName: 'ArtisanSteel',
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
    },
  };
}

/** Absolute URL helper used by JSON-LD and the sitemap. */
export const absUrl = (locale: string, path = '') =>
  `${SITE_URL}${LOCALE_PATH(locale, path)}`;

/** Absolute sitemap URL (locale-agnostic). */
export const SITE_ROOT = SITE_URL;
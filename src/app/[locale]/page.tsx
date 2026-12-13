import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import SeoContent from '@/components/seo/SeoContent';
import { getSeo, getJsonLd, PAGE_PATHS } from '@/lib/pageSeo';
import { buildSeo } from '@/lib/seo';
import HomePage from './page-body';

/**
 * Home (locale root). Per-page generateMetadata replaces the old site-wide
 * layout metadata so canonical/hreflang scope to /{locale} instead of every
 * page collapsing to /{locale}.
 */
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildSeo(locale, PAGE_PATHS[''], getSeo(''));
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <>
      <JsonLd data={getJsonLd('', locale)} />
      <HomePage />
      <SeoContent page="home" />
    </>
  );
}

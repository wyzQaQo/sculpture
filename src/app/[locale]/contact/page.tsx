import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import SeoContent from '@/components/seo/SeoContent';
import { getSeo, getJsonLd, PAGE_PATHS } from '@/lib/pageSeo';
import { buildSeo } from '@/lib/seo';
import ContactPage from './page-body';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildSeo(locale, PAGE_PATHS.contact, getSeo('contact'));
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <>
      <JsonLd data={getJsonLd('contact', locale)} />
      <ContactPage />
      <SeoContent page="contact" />
    </>
  );
}

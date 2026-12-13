import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/seo/JsonLd';
import { caseStudies } from '@/data/content';
import { buildSeo, absUrl } from '@/lib/seo';
import CaseStudyDetailPage from './page-body';

/** Per-case-study metadata: title/description scoped to the actual project. */
export async function generateMetadata({ params }: { params: Promise<{ locale: string; id: string }> }): Promise<Metadata> {
  const { locale, id } = await params;
  const study = caseStudies.find((s) => s.id === id);
  if (!study) return {};
  return buildSeo(locale, `/case-studies/${id}`, {
    title: `${study.title} | ArtisanSteel`,
    description: study.description,
    keywords: 'public art sculpture, landmark sculpture, stainless steel sculpture installation, custom public art project',
  });
}

export default async function Page({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale, id } = await params;
  const study = caseStudies.find((s) => s.id === id);
  if (!study) notFound();

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: study.title,
          url: absUrl(locale, `/case-studies/${id}`),
          description: study.description,
          inLanguage: locale,
          publisher: { '@type': 'Organization', name: 'ArtisanSteel' },
        }}
      />
      <CaseStudyDetailPage />
    </>
  );
}

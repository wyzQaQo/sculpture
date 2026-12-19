import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/seo/JsonLd';
import { getArticleBySlug } from '@/data/articles';
import { buildSeo, absUrl } from '@/lib/seo';
import ArticlePage from './page-body';

/**
 * /blog/[slug] 文章详情路由（2026-12-19 新增）。
 * 从本站内容源读取文章；内容源当前为空，任何 slug 均 notFound（404）。
 * 与 case-studies/[id] 保持同一模式：find + notFound，不引入 generateStaticParams。
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return buildSeo(locale, `/blog/${slug}`, {
    title: `${article.title} | ArtisanSteel`,
    description: article.description,
    keywords:
      article.keywords ??
      'stainless steel sculpture, custom metal sculpture, public art, sculpture manufacturing, sculpture guide',
  });
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          url: absUrl(locale, `/blog/${slug}`),
          description: article.description,
          datePublished: article.date,
          inLanguage: locale,
          publisher: { '@type': 'Organization', name: 'ArtisanSteel' },
        }}
      />
      <ArticlePage article={article} />
    </>
  );
}

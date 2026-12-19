import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import { getSeo, getJsonLd, PAGE_PATHS } from '@/lib/pageSeo';
import { buildSeo } from '@/lib/seo';
import BlogPage from './page-body';

/**
 * /blog 列表页。文章渲染路由入口（2026-12-19 新增）：
 * 列表页 + [slug] 详情页共同构成文章渲染能力，此前本站无任何文章路由。
 */
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildSeo(locale, PAGE_PATHS.blog, getSeo('blog'));
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <>
      <JsonLd data={getJsonLd('blog', locale)} />
      <BlogPage />
    </>
  );
}

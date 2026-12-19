/**
 * 站点文章内容源 —— 驱动 /blog 渲染路由（列表页 + [slug] 详情页）。
 *
 * 这是本站自己的内容存储：成品文章（经 GEOFlow task 109 登记管线产出）在此
 * 以 `Article` 条目落位，然后被列表页与 [slug] 详情路由读取。正文以 markdown
 * 形式存放（react-markdown + remark-gfm 渲染，支持表格/代码块/图片/链接）。
 *
 * 截至 2026-12-19（路由引入时）内容源**有意为空**：尚无成品文章，且用户
 * 2026-12-19 授权仅覆盖「补渲染路由 + 部署」，不发布真实文章。GEOFlow task 109
 * 保持 paused / 0 篇，直到有成品文章登记进来（届时在此添加 `Article` 条目）。
 */
export interface Article {
  /** URL 段，如 'stainless-steel-mirror-finish-guide'。 */
  slug: string;
  /** 标题（H1 / 元数据 title）。 */
  title: string;
  /** 摘要（元数据 description / 卡片文案）。 */
  description: string;
  /** 发布日期，ISO，如 '2026-12-19'。 */
  date: string;
  /** 正文，markdown 格式（react-markdown + remark-gfm 兼容）。 */
  body: string;
  /** 可选头图 URL。 */
  image?: string;
  /** 可选搜索/关联关键词。 */
  keywords?: string;
}

/** 全部已发布文章。当前为空（尚无成品文章登记）。 */
export const articles: Article[] = [];

/** 按 slug 取文章；未找到返回 undefined（调用方 notFound()）。 */
export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

/** 取全部文章（列表页/生成静态参数用）。 */
export function getAllArticles(): Article[] {
  return articles;
}

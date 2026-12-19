import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { Article } from '@/data/articles';

/**
 * 文章详情正文（服务端组件）。正文以 markdown 渲染（react-markdown + remark-gfm，
 * 支持表格/代码块/图片/链接），样式见 globals.css 的 .article-body。
 */
export default function ArticlePage({ article }: { article: Article }) {
  return (
    <div className="min-h-screen pt-32 pb-32 bg-black">
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-12">
          <span className="text-xs px-3 py-1.5 rounded-full bg-white/5 text-white/60 border border-white/10">
            {article.date}
          </span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-8 tracking-tight">{article.title}</h1>
        <p className="text-white/50 text-lg leading-relaxed mb-12">{article.description}</p>
        <article className="article-body">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{article.body}</ReactMarkdown>
        </article>
      </div>
    </div>
  );
}

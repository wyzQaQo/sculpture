'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import FadeContent from '@/components/react-bits/Animations/FadeContent';
import ScrollReveal from '@/components/react-bits/TextAnimations/ScrollReveal';
import SpotlightCard from '@/components/react-bits/Components/SpotlightCard';
import { ArrowUpRight } from 'lucide-react';
import { getAllArticles } from '@/data/articles';

export default function BlogPage() {
  const t = useTranslations('blog');
  const items = getAllArticles();

  return (
    <div className="min-h-screen pt-32 pb-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <FadeContent blur={true} duration={1000} className="text-center mb-20">
          <ScrollReveal
            as="h1"
            containerClassName="text-5xl sm:text-6xl font-bold text-white mb-6 tracking-tight"
            textClassName="block"
          >
            {t('title')}
          </ScrollReveal>
          <p className="text-white/40 text-lg">{t('subtitle')}</p>
        </FadeContent>

        {items.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-white/40 text-lg">{t('empty')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {items.map((article, i) => (
              <FadeContent key={article.slug} blur={true} duration={800} delay={i * 150}>
                <Link href={`/blog/${article.slug}`} className="block group">
                  <SpotlightCard className="h-full p-0 overflow-hidden">
                    <div className="p-8">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-xs px-2 py-1 rounded-full bg-white/5 text-white/50 border border-white/5">
                          {article.date}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-slate-300 transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-white/40 text-sm leading-relaxed mb-6">{article.description}</p>
                      <div className="flex items-center gap-1 text-white/30 group-hover:text-white transition-colors text-sm font-semibold">
                        {t('read_more')} <ArrowUpRight size={16} />
                      </div>
                    </div>
                  </SpotlightCard>
                </Link>
              </FadeContent>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

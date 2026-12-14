// app/components/public/articles/related-articles.tsx
import { Link } from 'react-router';

import type { ArticleListItem } from '~/services/public/article.server';
import { cta } from '../shared/cta';
import { Reveal } from '../shared/reveal';
import { Container } from '../shared/section';
import { ArticleSet } from './article-set';

export function RelatedArticles({ articles }: { articles: ArticleListItem[] }) {
  if (articles.length === 0) return null;
  return (
    <section className="bg-soft py-20 md:py-28">
      <Container>
        <Reveal>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5 md:mb-12">
            <h2 className="text-[clamp(1.8rem,3.2vw,2.5rem)] leading-[1.15] font-semibold text-balance">Artikel lainnya</h2>
            <Link prefetch="viewport" to="/artikel" className={cta('line', 'whitespace-nowrap')}>
              Semua artikel
            </Link>
          </div>
        </Reveal>
        <ArticleSet articles={articles.slice(0, 3)} />
      </Container>
    </section>
  );
}

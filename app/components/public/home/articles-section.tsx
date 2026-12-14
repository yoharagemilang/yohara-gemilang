// app/components/public/home/articles-section.tsx
import { Link } from 'react-router';

import { cta } from '../shared/cta';
import { Reveal } from '../shared/reveal';
import { Container } from '../shared/section';
import { ArticleCard } from '../articles/article-card';
import type { HomeData } from '~/services/public/home.server';

export function ArticlesSection({ articles }: { articles: HomeData['articles'] }) {
  if (articles.length === 0) return null;
  const [main, ...side] = articles.slice(0, 4);
  return (
    <section className="bg-soft py-20 md:py-28">
      <Container>
        <Reveal>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5 md:mb-12">
            <h2 className="text-[clamp(1.6rem,3vw,2.3rem)] leading-[1.2] font-semibold text-balance">Artikel terbaru</h2>
            <Link prefetch="viewport" to="/artikel" className={cta('line', 'whitespace-nowrap')}>
              Semua artikel
            </Link>
          </div>
        </Reveal>
        {articles.length === 1 ? (
          <Reveal>
            <ArticleCard article={main!} variant="wide" />
          </Reveal>
        ) : articles.length === 2 ? (
          <div className="grid gap-10 min-[900px]:grid-cols-12 min-[900px]:gap-14">
            <Reveal className="min-[900px]:col-span-7">
              <ArticleCard article={main!} variant="main" />
            </Reveal>
            <Reveal delay={0.1} className="min-[900px]:col-span-5 min-[900px]:mt-20">
              <ArticleCard article={side[0]!} variant="main" />
            </Reveal>
          </div>
        ) : (
          <div className="grid gap-10 min-[900px]:grid-cols-[1.2fr_1fr] min-[900px]:gap-14">
            <Reveal>
              <ArticleCard article={main!} variant="main" />
            </Reveal>
            <div className="grid gap-9 min-[900px]:content-start min-[900px]:gap-10">
              {side.map((a, i) => (
                <Reveal key={a.id} delay={0.1 + i * 0.1}>
                  <ArticleCard article={a} variant="side" />
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}

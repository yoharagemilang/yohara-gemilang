// app/components/public/articles/article-grid-section.tsx
// Daftar artikel: filter kategori, susunan mengikuti jumlah artikel, penomoran halaman, atau pesan bila kosong.
import { Link } from 'react-router';

import { cn } from '~/lib/utils';
import { cta } from '../shared/cta';
import { Pagination } from '../shared/pagination';
import { Reveal } from '../shared/reveal';
import { Container } from '../shared/section';
import type { getArticleList } from '~/services/public/article.server';
import { ArticleCard } from './article-card';
import { ArticleFilter } from './article-filter';
import { ArticleSet } from './article-set';

type Data = Awaited<ReturnType<typeof getArticleList>>;

export function ArticleGridSection({ data }: { data: Data }) {
  const hrefFor = (page: number) => {
    const qs = new URLSearchParams();
    if (data.active) qs.set('kategori', data.active);
    if (page > 1) qs.set('halaman', String(page));
    const s = qs.toString();
    return s ? `/artikel?${s}` : '/artikel';
  };
  const items = data.articles;
  const [first, ...rest] = items;

  return (
    <section className="pb-20 md:pb-28">
      <Container>
        <ArticleFilter categories={data.categories} active={data.active} />
        <div className="mt-8 md:mt-10">
          {items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="mx-auto max-w-[44ch] text-mute">Belum ada artikel yang dipublikasikan.</p>
              <Link prefetch="viewport" to="/kontak" className={cta('red', 'mt-6')}>
                Hubungi kami
              </Link>
            </div>
          ) : items.length <= 3 ? (
            <ArticleSet articles={items} headingLevel="h2" />
          ) : (
            <div className="grid gap-y-14">
              <Reveal>
                <ArticleCard article={first!} variant="wide" headingLevel="h2" />
              </Reveal>
              <div className="grid items-start gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
                {rest.map((a, i) => (
                  <Reveal key={a.id} delay={(i % 3) * 0.08} className={cn(i % 3 === 1 && 'lg:mt-14')}>
                    <ArticleCard article={a} headingLevel="h2" />
                  </Reveal>
                ))}
              </div>
            </div>
          )}
        </div>
        <Pagination page={data.page} pages={data.pages} hrefFor={hrefFor} />
      </Container>
    </section>
  );
}

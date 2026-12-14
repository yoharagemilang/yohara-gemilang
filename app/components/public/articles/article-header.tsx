// app/components/public/articles/article-header.tsx
// Kepala halaman detail: tautan kembali, judul, ringkasan, kategori, tanggal, dan waktu baca.
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';

import { formatDateId } from '~/lib/format';
import { Container } from '../shared/section';
import type { ArticleDetail } from '~/services/public/article.server';

export function ArticleHeader({ article }: { article: ArticleDetail }) {
  return (
    <header className="pt-28 pb-12 md:pt-36 md:pb-16">
      <Container>
        <Link
          to="/artikel"
          className="-ml-1 mb-6 inline-flex min-h-11 items-center gap-2 rounded-md px-1 text-[0.95rem] font-medium text-mute transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          <ArrowLeft aria-hidden className="size-4" strokeWidth={1.6} />
          Semua artikel
        </Link>
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-16">
          <h1 className="text-[clamp(2.1rem,4.4vw,3.4rem)] leading-[1.1] font-semibold text-balance lg:col-span-8">{article.title}</h1>
          <p className="max-w-[44ch] text-[1.05rem] text-mute lg:col-span-4 lg:pb-2">{article.excerpt}</p>
        </div>
        <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-3 text-[0.95rem]">
          <div>
            <dt className="sr-only">Kategori</dt>
            <dd className="font-semibold text-brand">{article.category}</dd>
          </div>
          {article.publishedAt ? (
            <div>
              <dt className="sr-only">Tanggal terbit</dt>
              <dd className="text-mute">
                <time dateTime={article.publishedAt}>{formatDateId(article.publishedAt)}</time>
              </dd>
            </div>
          ) : null}
          <div>
            <dt className="sr-only">Waktu baca</dt>
            <dd className="text-mute tabular-nums">{article.readingMinutes} menit baca</dd>
          </div>
        </dl>
      </Container>
    </header>
  );
}

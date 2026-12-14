// app/components/public/articles/article-card.tsx
import { Link } from 'react-router';

import { CldImage } from '~/components/cld-image';
import { formatDateId } from '~/lib/format';
import { cn } from '~/lib/utils';
import type { PublicMedia } from '~/services/public/media';

export type ArticleCardItem = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string | null;
  cover: PublicMedia | null;
};

function Meta({ article }: { article: ArticleCardItem }) {
  if (!article.publishedAt) return null;
  return <p className="mb-2 text-[0.85rem] text-mute">{formatDateId(article.publishedAt)}</p>;
}

/** main: gambar besar dengan ringkasan. side: gambar kecil di kiri. wide: gambar dan teks berdampingan untuk satu artikel. Kategori berupa label putih di pojok gambar. */
export function ArticleCard({
  article,
  variant = 'main',
  className,
  headingLevel: H = 'h3',
}: {
  article: ArticleCardItem;
  variant?: 'main' | 'side' | 'wide';
  className?: string;
  /** h2 dipakai di halaman daftar yang tidak punya h2 di atasnya. */
  headingLevel?: 'h2' | 'h3';
}) {
  const wide = variant === 'wide';
  const main = variant === 'main' || wide;
  return (
    <Link
      prefetch="intent"
      to={`/artikel/${article.slug}`}
      className={cn(
        'group grid gap-5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand',
        !main && 'min-[520px]:grid-cols-[190px_1fr] min-[520px]:items-center',
        wide && 'lg:grid-cols-12 lg:items-center lg:gap-12',
        className,
      )}
    >
      <div className={cn('relative overflow-hidden rounded-xl bg-line', main ? 'aspect-video' : 'aspect-video min-[520px]:aspect-4/3', wide && 'lg:col-span-7')}>
        {article.cover ? (
          <CldImage
            media={article.cover}
            widths={main ? [480, 720, 1200] : [320, 480, 720]}
            sizes={main ? '(min-width: 900px) 55vw, 100vw' : '(min-width: 520px) 190px, 100vw'}
            className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none"
          />
        ) : null}
        <span className={cn('absolute rounded-md bg-white font-medium text-ink', main ? 'top-4 left-4 px-3 py-1.5 text-[0.82rem]' : 'top-2.5 left-2.5 px-2 py-1 text-[0.75rem]')}>{article.category}</span>
      </div>
      <div className={cn(wide && 'lg:col-span-5')}>
        <Meta article={article} />
        <H className={cn('leading-[1.25] font-semibold text-balance transition-colors group-hover:text-brand', wide ? 'text-[1.5rem] lg:text-[1.9rem]' : main ? 'text-[1.5rem]' : 'text-[1.1rem]')}>{article.title}</H>
        {main ? <p className="mt-3 max-w-[62ch] text-[0.96rem] text-mute">{article.excerpt}</p> : <p className="mt-2 line-clamp-2 text-[0.9rem] text-mute">{article.excerpt}</p>}
      </div>
    </Link>
  );
}

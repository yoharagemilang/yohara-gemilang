// app/components/public/portfolio/portfolio-card.tsx
import { Link } from 'react-router';

import { CldImage } from '~/components/cld-image';
import { formatNumberId } from '~/lib/format';
import { cn } from '~/lib/utils';
import type { PublicMedia } from '~/services/public/media';

export type PortfolioCardItem = {
  slug: string;
  title: string;
  city: string;
  year: number;
  guestCount: number | null;
  serviceTitle: string | null;
  cover: PublicMedia | null;
};

/**
 * Gambar di atas, judul dan keterangan di bawah.
 * Bawaan: jenis layanan melayang di sudut gambar (dipakai di beranda dan proyek terkait).
 * list: halaman daftar. Gambar bersih, jenis layanan masuk ke baris keterangan.
 * featured: proyek utama di halaman daftar, gambar lebar dan teks di sampingnya pada layar besar.
 * fill: gambar memanjang mengikuti tinggi kartu (untuk bento).
 */
export function PortfolioCard({
  project,
  sizes = '(min-width: 768px) 60vw, 100vw',
  className,
  fill,
  list,
  featured,
  headingLevel: H = 'h3',
}: {
  project: PortfolioCardItem;
  sizes?: string;
  className?: string;
  fill?: boolean;
  list?: boolean;
  featured?: boolean;
  /** h2 dipakai di halaman daftar yang tidak punya h2 di atasnya. */
  headingLevel?: 'h2' | 'h3';
}) {
  const meta = [list ? project.serviceTitle : null, project.city, String(project.year), project.guestCount ? `${formatNumberId(project.guestCount)} tamu` : null].filter(Boolean).join(', ');

  return (
    <Link
      prefetch="intent"
      to={`/portofolio/${project.slug}`}
      className={cn('group flex flex-col gap-4 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand', featured && 'md:grid md:grid-cols-12 md:items-end md:gap-8', className)}
    >
      <div className={cn('relative overflow-hidden rounded-xl bg-line', fill ? 'min-h-64 flex-1 md:min-h-80' : featured ? 'aspect-4/3 md:col-span-8 md:aspect-16/10' : 'aspect-4/3')}>
        {project.cover ? (
          <CldImage
            media={project.cover}
            widths={featured ? [960, 1400, 1800] : [640, 960, 1400]}
            sizes={sizes}
            className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none"
          />
        ) : null}
        {!list && project.serviceTitle ? <span className="absolute top-4 left-4 rounded-md bg-white px-3 py-1.5 text-[0.82rem] font-medium text-ink">{project.serviceTitle}</span> : null}
      </div>
      <div className={cn(featured && 'md:col-span-4 md:pb-2')}>
        <H className={cn('leading-tight font-semibold text-balance transition-colors group-hover:text-brand', featured ? 'text-[1.3rem] md:text-[1.8rem]' : 'text-[1.3rem]')}>{project.title}</H>
        <p className="mt-1.5 text-[0.92rem] text-mute">{meta}</p>
      </div>
    </Link>
  );
}

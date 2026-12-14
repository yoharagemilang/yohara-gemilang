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

/** Gambar di atas dengan jenis layanan di sudutnya, judul dan keterangan di bawah. fill: gambar memanjang mengikuti tinggi kartu (untuk bento). */
export function PortfolioCard({
  project,
  sizes = '(min-width: 768px) 60vw, 100vw',
  className,
  fill,
  headingLevel: H = 'h3',
}: {
  project: PortfolioCardItem;
  sizes?: string;
  className?: string;
  fill?: boolean;
  /** h2 dipakai di halaman daftar yang tidak punya h2 di atasnya. */
  headingLevel?: 'h2' | 'h3';
}) {
  const meta = [project.city, String(project.year), project.guestCount ? `${formatNumberId(project.guestCount)} tamu` : null].filter(Boolean).join(', ');

  return (
    <Link prefetch="intent" to={`/portofolio/${project.slug}`} className={cn('group flex flex-col gap-4 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand', className)}>
      <div className={cn('relative overflow-hidden rounded-xl bg-line', fill ? 'min-h-64 flex-1 md:min-h-80' : 'aspect-4/3')}>
        {project.cover ? (
          <CldImage media={project.cover} widths={[640, 960, 1400]} sizes={sizes} className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none" />
        ) : null}
        {project.serviceTitle ? <span className="absolute top-4 left-4 rounded-md bg-white px-3 py-1.5 text-[0.82rem] font-medium text-ink">{project.serviceTitle}</span> : null}
      </div>
      <div>
        <H className="text-[1.3rem] leading-[1.25] font-semibold text-balance transition-colors group-hover:text-brand">{project.title}</H>
        <p className="mt-1.5 text-[0.92rem] text-mute">{meta}</p>
      </div>
    </Link>
  );
}

// app/components/public/services/service-card.tsx
// Satu baris layanan: ikon dan judul di kiri, deskripsi di kanan. Tanpa kartu dan tanpa bingkai.
// large: dipakai halaman Layanan, ikon di dalam kotak abu dan ukuran lebih besar.
import * as m from 'motion/react-m';
import { Link } from 'react-router';

import { getServiceIcon } from '~/lib/icons';
import { cn } from '~/lib/utils';

export type ServiceItem = { id: string; title: string; description: string; iconKey: string };

export const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100, damping: 20 } },
};

export function ServiceCard({
  service,
  large,
  href,
  className,
  headingLevel: H = 'h3',
}: {
  service: ServiceItem;
  large?: boolean;
  /** Bila diisi, judul menjadi tautan dan seluruh baris bisa diklik. */
  href?: string;
  className?: string;
  /** h2 dipakai di halaman yang tidak punya h2 di atas daftar, agar urutan judul tidak melompat. */
  headingLevel?: 'h2' | 'h3';
}) {
  const Icon = getServiceIcon(service.iconKey);
  return (
    <m.article data-reveal variants={cardVariants} className={cn('group grid gap-x-12 gap-y-3 md:grid-cols-12', href && 'relative', large ? 'items-center py-9 md:py-12' : 'items-start py-8 md:py-10', className)}>
      <div className={cn('flex items-center md:col-span-6', large ? 'gap-6' : 'gap-5')}>
        {large ? (
          <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-soft">
            <Icon aria-hidden className="size-7 text-brand" strokeWidth={1.4} />
          </span>
        ) : (
          <Icon aria-hidden className="size-8 shrink-0 text-brand transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transition-none" strokeWidth={1.3} />
        )}
        <H className={cn('font-semibold', large ? 'text-[1.6rem] leading-[1.2]' : 'text-[1.3rem] leading-[1.25]')}>
          {href ? (
            <Link
              prefetch="intent"
              to={href}
              className="underline decoration-transparent decoration-2 underline-offset-[6px] transition-colors duration-200 group-hover:text-brand group-hover:decoration-brand/40 after:absolute after:inset-0 after:content-[''] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              {service.title}
            </Link>
          ) : (
            service.title
          )}
        </H>
      </div>
      <p className={cn('max-w-[52ch] text-mute md:col-span-6', large ? 'text-[1.05rem]' : 'text-[0.98rem]')}>{service.description}</p>
    </m.article>
  );
}

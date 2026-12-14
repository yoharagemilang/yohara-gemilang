// app/components/public/services/service-card.tsx
// Satu baris layanan: ikon dan judul besar di kiri, deskripsi di kanan. Tanpa kartu dan tanpa bingkai.
import * as m from 'motion/react-m';

import { getServiceIcon } from '~/lib/icons';
import { cn } from '~/lib/utils';

export type ServiceItem = { id: string; title: string; description: string; iconKey: string };

export const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100, damping: 20 } },
};

export function ServiceCard({
  service,
  className,
  headingLevel: H = 'h3',
}: {
  service: ServiceItem;
  className?: string;
  /** h2 dipakai di halaman yang tidak punya h2 di atas daftar, agar urutan judul tidak melompat. */
  headingLevel?: 'h2' | 'h3';
}) {
  const Icon = getServiceIcon(service.iconKey);
  return (
    <m.article data-reveal variants={cardVariants} className={cn('group grid items-start gap-x-12 gap-y-3 py-8 md:grid-cols-12 md:py-10', className)}>
      <div className="flex items-center gap-5 md:col-span-6">
        <Icon aria-hidden className="size-8 shrink-0 text-brand transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transition-none" strokeWidth={1.3} />
        <H className="text-[1.3rem] leading-[1.25] font-semibold">{service.title}</H>
      </div>
      <p className="max-w-[52ch] text-[0.98rem] text-mute md:col-span-6">{service.description}</p>
    </m.article>
  );
}

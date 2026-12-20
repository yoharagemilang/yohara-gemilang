// app/components/public/services/service-grid.tsx
// Daftar layanan: baris masuk satu per satu saat daftar terlihat, dipisah garis tipis.
import * as m from 'motion/react-m';

import { ServiceCard, type ServiceItem } from './service-card';

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.05 } },
};

export function ServiceGrid({
  services,
  headingLevel,
  large,
  hrefFor,
}: {
  services: ServiceItem[];
  headingLevel?: 'h2' | 'h3';
  large?: boolean;
  /** Mengubah judul tiap layanan menjadi tautan ke alamat yang dikembalikan. */
  hrefFor?: (service: ServiceItem) => string;
}) {
  return (
    <m.div variants={gridVariants} initial="hidden" whileInView="show" viewport={{ once: true, margin: '0px 0px -80px 0px' }} className="divide-y divide-line">
      {services.map((s) => (
        <ServiceCard key={s.id} service={s} headingLevel={headingLevel} large={large} href={hrefFor?.(s)} />
      ))}
    </m.div>
  );
}

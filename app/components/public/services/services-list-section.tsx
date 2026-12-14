// app/components/public/services/services-list-section.tsx
// Isi halaman Layanan. Susunan mengikuti jumlah layanan: 1 panel lebar, 2 panel berdampingan, 3 atau lebih daftar baris.
import { Link } from 'react-router';

import { getServiceIcon } from '~/lib/icons';
import { cta } from '../shared/cta';
import { Reveal } from '../shared/reveal';
import { Container } from '../shared/section';
import { ServiceGrid } from './service-grid';
import type { ServiceView } from '~/services/public/services.server';

function IconTile({ iconKey }: { iconKey: string }) {
  const Icon = getServiceIcon(iconKey);
  return (
    <span className="grid size-14 place-items-center rounded-xl bg-white">
      <Icon aria-hidden className="size-7 text-brand" strokeWidth={1.4} />
    </span>
  );
}

export function ServicesListSection({ services }: { services: ServiceView[] }) {
  const n = services.length;
  return (
    <section className="pb-20 md:pb-28">
      <Container>
        {n === 0 ? (
          <div className="py-10 text-center">
            <p className="text-mute">Daftar layanan sedang kami siapkan. Ceritakan kebutuhan acara Anda langsung kepada kami.</p>
            <Link prefetch="viewport" to="/kontak" className={cta('red', 'mt-6')}>
              Hubungi kami
            </Link>
          </div>
        ) : n === 1 ? (
          <Reveal>
            <article className="grid items-center gap-8 rounded-xl bg-soft p-8 md:grid-cols-12 md:gap-14 md:p-14">
              <div className="md:col-span-5">
                <IconTile iconKey={services[0]!.iconKey} />
                <h2 className="mt-6 text-[clamp(1.8rem,3vw,2.4rem)] leading-[1.15] font-semibold text-balance">{services[0]!.title}</h2>
              </div>
              <p className="max-w-[52ch] text-[1.1rem] text-mute md:col-span-7">{services[0]!.description}</p>
            </article>
          </Reveal>
        ) : n === 2 ? (
          <div className="grid gap-6 md:grid-cols-2 md:gap-8">
            {services.map((s, i) => (
              <Reveal key={s.id} delay={i * 0.1} className={i === 1 ? 'md:mt-14' : undefined}>
                <article className="h-full rounded-xl bg-soft p-8 md:p-12">
                  <IconTile iconKey={s.iconKey} />
                  <h2 className="mt-8 text-[1.6rem] leading-[1.2] font-semibold">{s.title}</h2>
                  <p className="mt-3 max-w-[46ch] text-[1.02rem] text-mute">{s.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <ServiceGrid services={services} headingLevel="h2" large />
        )}
      </Container>
    </section>
  );
}

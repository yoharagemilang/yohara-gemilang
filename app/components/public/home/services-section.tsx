// app/components/public/home/services-section.tsx
import { Link } from 'react-router';

import { cta } from '../shared/cta';
import { Reveal } from '../shared/reveal';
import { Container } from '../shared/section';
import { ServiceGrid } from '../services/service-grid';
import type { HomeData } from '~/services/public/home.server';

export function ServicesSection({ services }: { services: HomeData['services'] }) {
  if (services.length === 0) return null;
  return (
    <section className="bg-soft py-20 md:py-28">
      <Container>
        <Reveal>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5 md:mb-10">
            <div>
              <h2 className="text-[clamp(1.6rem,3vw,2.3rem)] leading-[1.2] font-semibold text-balance">Jenis acara yang kami tangani</h2>
              <p className="mt-3 max-w-[56ch] text-mute">Dari acara 50 orang sampai festival ribuan pengunjung.</p>
            </div>
            <Link prefetch="viewport" to="/layanan" className={cta('line', 'whitespace-nowrap')}>
              Semua layanan
            </Link>
          </div>
        </Reveal>
        <ServiceGrid services={services} hrefFor={(s) => `/portofolio?layanan=${encodeURIComponent(s.id)}`} />
      </Container>
    </section>
  );
}

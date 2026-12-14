// app/components/public/portfolio/portfolio-grid-section.tsx
// Daftar proyek: filter, susunan mengikuti jumlah proyek, penomoran halaman, atau pesan bila kosong.
import { Link } from 'react-router';

import { cn } from '~/lib/utils';
import { cta } from '../shared/cta';
import { Pagination } from '../shared/pagination';
import { Reveal } from '../shared/reveal';
import { Container } from '../shared/section';
import type { getPortfolioList } from '~/services/public/portfolio.server';
import { PortfolioCard } from './portfolio-card';
import { PortfolioFilter } from './portfolio-filter';

type Data = Awaited<ReturnType<typeof getPortfolioList>>;

export function PortfolioGridSection({ data }: { data: Data }) {
  const hrefFor = (page: number) => {
    const qs = new URLSearchParams();
    if (data.activeId) qs.set('layanan', data.activeId);
    if (page > 1) qs.set('halaman', String(page));
    const s = qs.toString();
    return s ? `/portofolio?${s}` : '/portofolio';
  };
  const items = data.projects;
  const n = items.length;

  return (
    <section className="pb-20 md:pb-28">
      <Container>
        <PortfolioFilter filters={data.filters} activeId={data.activeId} />
        <div className="mt-8 md:mt-10">
          {n === 0 ? (
            <div className="py-16 text-center">
              <p className="mx-auto max-w-[44ch] text-mute">Belum ada proyek untuk ditampilkan. Ceritakan acara Anda, kami siap membantu.</p>
              <Link prefetch="viewport" to="/kontak" className={cta('red', 'mt-6')}>
                Hubungi kami
              </Link>
            </div>
          ) : n === 1 ? (
            <Reveal>
              <PortfolioCard fill project={items[0]!} headingLevel="h2" sizes="(min-width: 1280px) 1120px, 100vw" className="md:h-120" />
            </Reveal>
          ) : n === 2 ? (
            <div className="grid items-start gap-x-8 gap-y-12 md:grid-cols-12">
              {items.map((p, i) => (
                <Reveal key={p.id} delay={i * 0.08} className={i === 0 ? 'md:col-span-7' : 'md:col-span-5 md:mt-20'}>
                  <PortfolioCard project={p} headingLevel="h2" sizes={i === 0 ? '(min-width: 768px) 60vw, 100vw' : '(min-width: 768px) 40vw, 100vw'} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="grid items-start gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {items.map((p, i) => (
                <Reveal key={p.id} delay={(i % 3) * 0.08} className={cn(i % 3 === 1 && 'lg:mt-14')}>
                  <PortfolioCard project={p} headingLevel="h2" sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw" />
                </Reveal>
              ))}
            </div>
          )}
        </div>
        <Pagination page={data.page} pages={data.pages} hrefFor={hrefFor} />
      </Container>
    </section>
  );
}

// app/components/public/portfolio/portfolio-grid-section.tsx
// Daftar proyek: filter dropdown, proyek utama besar lalu grid rata, penomoran halaman, atau pesan bila kosong.
import { Link } from 'react-router';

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
    if (data.activeYear) qs.set('tahun', String(data.activeYear));
    if (page > 1) qs.set('halaman', String(page));
    const s = qs.toString();
    return s ? `/portofolio?${s}` : '/portofolio';
  };
  const items = data.projects;
  const n = items.length;
  const filtered = data.activeId !== null || data.activeYear !== null;
  const featured = n === 1 || n >= 4 ? items[0]! : null;
  const rest = featured ? items.slice(1) : items;
  const restCols = rest.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3';

  return (
    <section className="pb-20 md:pb-28">
      <Container>
        <PortfolioFilter services={data.filters} years={data.years} activeId={data.activeId} activeYear={data.activeYear} total={data.total} />
        <div className="mt-8 md:mt-10">
          {n === 0 ? (
            <div className="py-16 text-center">
              <p className="mx-auto max-w-[44ch] text-mute">{filtered ? 'Belum ada proyek untuk pilihan ini. Coba layanan atau tahun lain.' : 'Belum ada proyek untuk ditampilkan. Ceritakan acara Anda, kami siap membantu.'}</p>
              {filtered ? (
                <Link to="/portofolio" className={cta('red', 'mt-6')}>
                  Lihat semua proyek
                </Link>
              ) : (
                <Link prefetch="viewport" to="/kontak" className={cta('red', 'mt-6')}>
                  Hubungi kami
                </Link>
              )}
            </div>
          ) : (
            <div className="space-y-12 md:space-y-16">
              {featured ? (
                <Reveal>
                  <PortfolioCard list featured project={featured} headingLevel="h2" sizes="(min-width: 1280px) 760px, (min-width: 768px) 66vw, 100vw" />
                </Reveal>
              ) : null}
              {rest.length > 0 ? (
                <div className={`grid gap-x-8 gap-y-12 ${restCols}`}>
                  {rest.map((p, i) => (
                    <Reveal key={p.id} delay={(i % 3) * 0.08}>
                      <PortfolioCard list project={p} headingLevel="h2" sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw" />
                    </Reveal>
                  ))}
                </div>
              ) : null}
            </div>
          )}
        </div>
        <Pagination page={data.page} pages={data.pages} hrefFor={hrefFor} />
      </Container>
    </section>
  );
}

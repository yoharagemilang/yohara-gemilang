// app/components/public/portfolio/related-projects.tsx
// Proyek serupa di bawah detail. Susunan mengikuti jumlah proyek: 1 lebar, 2 berdampingan, 3 tiga kolom dengan yang tengah turun.
import { Link } from 'react-router';

import { cn } from '~/lib/utils';
import type { PortfolioListItem } from '~/services/public/portfolio.server';
import { cta } from '../shared/cta';
import { Reveal } from '../shared/reveal';
import { Container } from '../shared/section';
import { PortfolioCard } from './portfolio-card';

export function RelatedProjects({ projects }: { projects: PortfolioListItem[] }) {
  const n = projects.length;
  if (n === 0) return null;
  return (
    <section className="bg-soft py-20 md:py-28">
      <Container>
        <Reveal>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-4 md:mb-14">
            <h2 className="max-w-[20ch] text-[clamp(1.8rem,3.2vw,2.5rem)] leading-[1.15] font-semibold text-balance">Acara serupa yang pernah kami kerjakan</h2>
            <Link prefetch="viewport" to="/portofolio" className={cta('line')}>
              Semua portofolio
            </Link>
          </div>
        </Reveal>
        {n === 1 ? (
          <Reveal>
            <PortfolioCard fill project={projects[0]!} sizes="(min-width: 1280px) 1120px, 100vw" className="md:h-112" />
          </Reveal>
        ) : n === 2 ? (
          <div className="grid items-start gap-x-8 gap-y-12 md:grid-cols-12">
            {projects.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.08} className={i === 0 ? 'md:col-span-7' : 'md:col-span-5 md:mt-16'}>
                <PortfolioCard project={p} sizes={i === 0 ? '(min-width: 768px) 60vw, 100vw' : '(min-width: 768px) 40vw, 100vw'} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="grid items-start gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.08} className={cn(i % 3 === 1 && 'lg:mt-14')}>
                <PortfolioCard project={p} sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw" />
              </Reveal>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}

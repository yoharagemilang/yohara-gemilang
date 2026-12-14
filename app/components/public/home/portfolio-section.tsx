// app/components/public/home/portfolio-section.tsx
import { Link } from 'react-router';

import { cta } from '../shared/cta';
import { Reveal } from '../shared/reveal';
import { Container } from '../shared/section';
import { PortfolioCard } from '../portfolio/portfolio-card';
import type { HomeData } from '~/services/public/home.server';

// Tata letak bento 7/5 lalu 5/7. Kelas ditulis utuh supaya terbaca Tailwind.
const spans: Record<number, string[]> = {
  1: ['md:col-span-12'],
  2: ['md:col-span-7', 'md:col-span-5'],
  3: ['md:col-span-7', 'md:col-span-5', 'md:col-span-12'],
  4: ['md:col-span-7', 'md:col-span-5', 'md:col-span-5', 'md:col-span-7'],
};

export function PortfolioSection({ projects }: { projects: HomeData['projects'] }) {
  if (projects.length === 0) return null;
  const layout = spans[projects.length] ?? spans[4]!;
  return (
    <section className="py-20 md:py-28">
      <Container>
        <Reveal>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5 md:mb-12">
            <h2 className="text-[clamp(1.6rem,3vw,2.3rem)] leading-[1.2] font-semibold text-balance">Proyek pilihan</h2>
            <Link prefetch="viewport" to="/portofolio" className={cta('line', 'whitespace-nowrap')}>
              Lihat semua portofolio
            </Link>
          </div>
        </Reveal>
        <div className="grid gap-x-6 gap-y-12 md:grid-cols-12">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={(i % 2) * 0.1} className={layout[i]}>
              <PortfolioCard project={p} fill className="h-full" />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

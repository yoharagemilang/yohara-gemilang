// app/components/public/home/faq-section.tsx
import { Link } from 'react-router';

import { Reveal } from '../shared/reveal';
import { Container } from '../shared/section';
import { FaqAccordion } from '../faq/faq-accordion';
import type { HomeData } from '~/services/public/home.server';

export function FaqSection({ faqs }: { faqs: HomeData['faqs'] }) {
  if (faqs.length === 0) return null;
  return (
    <section className="py-20 md:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <h2 className="text-[clamp(1.6rem,3vw,2.3rem)] leading-[1.2] font-semibold text-balance">Pertanyaan yang sering diajukan</h2>
            <p className="mt-4 max-w-[34ch] text-mute">Tidak menemukan jawabannya? Hubungi kami, biasanya dibalas dalam satu hari kerja.</p>
            <Link
              prefetch="viewport"
              to="/faq"
              className="mt-6 inline-flex min-h-11 items-center text-[0.95rem] font-semibold underline decoration-line decoration-2 underline-offset-[7px] transition-colors hover:decoration-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              Semua pertanyaan
            </Link>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-8">
            <FaqAccordion items={faqs} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

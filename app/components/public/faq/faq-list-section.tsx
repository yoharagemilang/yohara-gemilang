// app/components/public/faq/faq-list-section.tsx
// Isi halaman FAQ: catatan kontak yang menempel di kiri, seluruh pertanyaan terbit di kanan, atau pesan singkat bila belum ada.
import { Link } from 'react-router';

import { waLink } from '~/lib/contact';
import { useSite } from '../layout/use-site';
import { cta } from '../shared/cta';
import { Reveal } from '../shared/reveal';
import { Container } from '../shared/section';
import { FaqAccordion } from './faq-accordion';
import type { FaqView } from '~/services/public/faq.server';

const textLink =
  'inline-flex min-h-11 items-center text-[0.95rem] font-semibold underline decoration-line decoration-2 underline-offset-[7px] transition-colors hover:decoration-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand';

export function FaqListSection({ faqs }: { faqs: FaqView[] }) {
  const site = useSite();
  return (
    <section className="pb-20 md:pb-28">
      <Container>
        {faqs.length === 0 ? (
          <div className="py-16 text-center">
            <p className="mx-auto max-w-[44ch] text-mute">Belum ada pertanyaan yang dipublikasikan. Silakan tanyakan langsung kepada kami.</p>
            <Link prefetch="viewport" to="/kontak" className={cta('red', 'mt-6')}>
              Hubungi kami
            </Link>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
              <p className="max-w-[32ch] text-[1.05rem] text-mute">Pertanyaan Anda belum terjawab? Kami biasanya membalas dalam satu hari kerja.</p>
              <div className="mt-4 flex flex-wrap gap-x-8">
                <Link prefetch="viewport" to="/kontak" className={textLink}>
                  Kirim pesan
                </Link>
                {site?.whatsapp ? (
                  <a href={waLink(site.whatsapp, 'Halo Yohara Gemilang Management, saya ingin bertanya.')} target="_blank" rel="noopener noreferrer" className={textLink}>
                    Chat WhatsApp
                  </a>
                ) : null}
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-8">
              <FaqAccordion items={faqs} />
            </Reveal>
          </div>
        )}
      </Container>
    </section>
  );
}

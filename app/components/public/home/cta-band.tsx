// app/components/public/home/cta-band.tsx
import { Link } from 'react-router';

import { waLink } from '~/lib/contact';
import { useSite } from '../layout/use-site';
import { cta } from '../shared/cta';
import { Reveal } from '../shared/reveal';
import { Container } from '../shared/section';

export function CtaBand() {
  const site = useSite();
  return (
    <section className="bg-brand py-16 text-white md:py-24">
      <Container>
        <Reveal className="grid items-end gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 className="max-w-[18ch] text-[clamp(1.9rem,3.8vw,3rem)] leading-[1.12] font-semibold text-balance">Sudah punya tanggal acara?</h2>
            <p className="mt-5 max-w-[48ch] text-[1.05rem]">Kirim tanggal dan perkiraan jumlah tamu. Kami cek ketersediaan tim dan membalas dalam satu hari kerja.</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 lg:col-span-5 lg:justify-end">
            <Link prefetch="viewport" to="/kontak" className={cta('white', 'whitespace-nowrap')}>
              Cek ketersediaan
            </Link>
            {site?.whatsapp ? (
              <a
                href={waLink(site.whatsapp, 'Halo Yohara Gemilang Management, saya ingin konsultasi acara.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-[0.95rem] font-semibold whitespace-nowrap underline decoration-white decoration-1 underline-offset-[7px] transition-all hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Chat WhatsApp
              </a>
            ) : null}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

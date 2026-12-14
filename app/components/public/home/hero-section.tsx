// app/components/public/home/hero-section.tsx
// Hero: teks dan satu tombol utama di kiri, carousel di kanan. Titik di akhir judul dibuang saat render.
import { SmartLink } from '../shared/smart-link';
import { cta } from '../shared/cta';
import { Container } from '../shared/section';
import type { HomeData } from '~/services/public/home.server';
import { HeroCarousel } from './hero-carousel';

const trimDot = (s: string) => s.replace(/\.+$/, '');

export function HeroSection({ hero }: { hero: HomeData['hero'] }) {
  const accent = trimDot(hero.headingAccent ?? '');
  const heading = accent ? hero.heading : trimDot(hero.heading);
  return (
    <section className="pt-28 pb-16 md:pt-36 md:pb-24 lg:flex lg:min-h-[min(46rem,100svh)] lg:items-center">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <h1 className="text-[clamp(2.1rem,4.2vw,3.3rem)] leading-[1.12] font-semibold text-balance">
              {heading}
              {accent ? ' ' : null}
              {accent ? <span className="text-brand">{accent}</span> : null}
            </h1>
            <p className="mt-6 max-w-[44ch] text-[1.08rem] text-mute">{hero.description}</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
              <SmartLink href={hero.primaryHref} className={cta('red', 'whitespace-nowrap')}>
                {hero.primaryLabel}
              </SmartLink>
              {hero.secondaryLabel && hero.secondaryHref ? (
                <SmartLink
                  href={hero.secondaryHref}
                  className="inline-flex min-h-11 items-center text-[0.95rem] font-semibold whitespace-nowrap underline decoration-line decoration-2 underline-offset-[7px] transition-colors hover:decoration-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                >
                  {hero.secondaryLabel}
                </SmartLink>
              ) : null}
            </div>
          </div>
          <div className="lg:col-span-7">
            <HeroCarousel slides={hero.slides} />
          </div>
        </div>
      </Container>
    </section>
  );
}

// app/components/public/home/hero-section.tsx
// Hero satu layar: carousel sebagai latar penuh, judul dan deskripsi di atasnya. Titik di akhir judul dibuang saat render.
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
    <section className="relative isolate min-h-svh bg-[#141414]">
      <HeroCarousel slides={hero.slides} variant="full" />
      <Container className="pointer-events-none relative z-10 flex min-h-svh items-end pt-32 pb-24 md:pb-28">
        <div className="pointer-events-auto max-w-4xl text-white">
          <h1 className="text-[clamp(2.1rem,5vw,4.2rem)] leading-[1.08] font-semibold text-balance">
            {heading}
            {accent ? (
              <>
                <br />
                {accent}
              </>
            ) : null}
          </h1>
          <p className="mt-6 max-w-[56ch] text-[1.02rem] leading-relaxed text-white/85 md:text-[1.12rem]">{hero.description}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
            <SmartLink href={hero.primaryHref} className={cta('red', 'whitespace-nowrap')}>
              {hero.primaryLabel}
            </SmartLink>
            {hero.secondaryLabel && hero.secondaryHref ? (
              <SmartLink
                href={hero.secondaryHref}
                className="inline-flex min-h-11 items-center text-[0.95rem] font-semibold whitespace-nowrap text-white underline decoration-white/40 decoration-2 underline-offset-[7px] transition-colors hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {hero.secondaryLabel}
              </SmartLink>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}

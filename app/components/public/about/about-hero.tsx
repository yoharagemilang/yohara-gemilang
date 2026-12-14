// app/components/public/about/about-hero.tsx
// Kepala halaman Tentang: judul dan ringkasan berdampingan, foto sampul lebar, dan blok angka yang menumpuk di tepi foto.
import { CldImage } from '~/components/cld-image';
import type { AboutData } from '~/services/public/about.server';
import { Reveal } from '../shared/reveal';
import { Container } from '../shared/section';

export function AboutHero({ about }: { about: AboutData['about'] }) {
  const stats = [about.foundedYear ? { label: 'Berdiri sejak', value: String(about.foundedYear) } : null, about.yearsActive ? { label: 'Pengalaman', value: `${about.yearsActive} tahun` } : null].filter(
    (s): s is { label: string; value: string } => !!s,
  );

  const statList =
    stats.length > 0 ? (
      <dl className={about.cover ? 'mt-6 flex gap-10 md:absolute md:right-8 md:-bottom-9 md:mt-0 md:gap-12 md:rounded-xl md:bg-white md:px-10 md:py-7 md:shadow-[0_14px_32px_-14px_rgba(18,18,18,0.22)]' : 'mt-10 flex gap-12'}>
        {stats.map((s) => (
          <div key={s.label}>
            <dd className="text-[2rem] leading-none font-semibold text-brand tabular-nums md:text-[2.2rem]">{s.value}</dd>
            <dt className="mt-2 text-[0.85rem] text-mute">{s.label}</dt>
          </div>
        ))}
      </dl>
    ) : null;

  return (
    <header className="pt-32 pb-8 md:pt-40 md:pb-16">
      <Container>
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-16">
          <h1 className="text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.1] font-semibold text-balance lg:col-span-7">{about.title}</h1>
          {about.subtitle ? <p className="max-w-[44ch] text-[1.1rem] text-mute lg:col-span-5 lg:pb-2">{about.subtitle}</p> : null}
        </div>
        {about.cover ? (
          <Reveal className="relative mt-12 md:mt-16">
            <div className="relative aspect-4/3 overflow-hidden rounded-xl bg-soft md:aspect-21/9">
              <CldImage media={about.cover} priority widths={[640, 960, 1280, 1800]} sizes="(min-width: 1280px) 1120px, 100vw" className="absolute inset-0 size-full object-cover" />
            </div>
            {statList}
          </Reveal>
        ) : (
          statList
        )}
      </Container>
    </header>
  );
}

// app/components/public/about/about-story.tsx
// Cerita perusahaan: judul di atas, isi editor mengalir dua kolom di layar lebar.
import type { AboutData } from '~/services/public/about.server';
import { Prose } from '../shared/prose';
import { Reveal } from '../shared/reveal';
import { Container } from '../shared/section';

export function AboutStory({ about }: { about: AboutData['about'] }) {
  if (!about.contentHtml) return null;
  return (
    <section className="bg-soft py-20 md:py-28">
      <Container>
        <Reveal>
          <h2 className="mb-10 text-[clamp(1.6rem,3vw,2.3rem)] leading-[1.2] font-semibold text-balance md:mb-12">Perjalanan kami</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <Prose html={about.contentHtml} className="max-w-none lg:columns-2 lg:gap-16 [&_h2]:break-after-avoid [&_img]:break-inside-avoid [&_ul]:break-inside-avoid" />
        </Reveal>
      </Container>
    </section>
  );
}

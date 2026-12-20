// app/components/public/about/vision-mission.tsx
// Visi dan misi sejajar dalam dua kolom sama lebar, dipisah garis tipis. Misi satu poin per baris. Yang kosong dilewati.
import type { AboutData } from '~/services/public/about.server';
import { cn } from '~/lib/utils';
import { Reveal } from '../shared/reveal';
import { Container } from '../shared/section';

export function VisionMission({ about }: { about: AboutData['about'] }) {
  const vision = about.vision.trim();
  const mission = about.mission.trim();
  const missionItems = mission
    .split(/\r?\n/)
    .map((line) => line.replace(/^\s*[-*\u2022]\s*/, '').trim())
    .filter(Boolean);
  if (!vision && missionItems.length === 0) return null;
  const both = !!vision && missionItems.length > 0;
  return (
    <section className="py-20 md:py-28">
      <Container>
        <div className={cn('grid gap-12 lg:gap-0', both && 'lg:grid-cols-2')}>
          {vision ? (
            <Reveal className={cn(both && 'lg:pr-16')}>
              <h2 className="text-[1.5rem] font-semibold">Visi</h2>
              <p className="mt-5 max-w-[48ch] text-[1.15rem] leading-[1.75] whitespace-pre-line">{vision}</p>
            </Reveal>
          ) : null}
          {missionItems.length > 0 ? (
            <Reveal delay={0.1} className={cn(both && 'border-t border-line pt-12 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-16')}>
              <h2 className="text-[1.5rem] font-semibold">Misi</h2>
              <ul className="mt-5 max-w-[48ch] space-y-4 text-[1.15rem] leading-[1.75]">
                {missionItems.map((item, i) => (
                  <li key={i} className="relative pl-6 before:absolute before:top-[0.875em] before:left-0 before:size-1.5 before:-translate-y-1/2 before:rounded-full before:bg-brand">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ) : null}
        </div>
      </Container>
    </section>
  );
}

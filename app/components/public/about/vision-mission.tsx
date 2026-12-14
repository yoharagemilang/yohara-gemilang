// app/components/public/about/vision-mission.tsx
// Visi di permukaan putih (7 kolom), misi di panel merah (5 kolom). Yang kosong dilewati.
import type { AboutData } from '~/services/public/about.server';
import { cn } from '~/lib/utils';
import { Reveal } from '../shared/reveal';
import { Container } from '../shared/section';

export function VisionMission({ about }: { about: AboutData['about'] }) {
  const vision = about.vision.trim();
  const mission = about.mission.trim();
  if (!vision && !mission) return null;
  const both = !!vision && !!mission;
  return (
    <section className="py-20 md:py-28">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          {vision ? (
            <Reveal className={cn(both ? 'lg:col-span-7' : 'lg:col-span-12', both && 'lg:py-10 lg:pr-6')}>
              <h2 className="text-[1.5rem] font-semibold">Visi</h2>
              <p className="mt-5 max-w-[56ch] text-[1.2rem] leading-[1.7] whitespace-pre-line">{vision}</p>
            </Reveal>
          ) : null}
          {mission ? (
            <Reveal delay={0.1} className={both ? 'lg:col-span-5' : 'lg:col-span-12'}>
              <div className="h-full rounded-xl bg-brand p-8 text-white md:p-10">
                <h2 className="text-[1.5rem] font-semibold">Misi</h2>
                <p className="mt-5 text-[1.1rem] leading-[1.7] whitespace-pre-line">{mission}</p>
              </div>
            </Reveal>
          ) : null}
        </div>
      </Container>
    </section>
  );
}

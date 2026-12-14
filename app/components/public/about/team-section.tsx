// app/components/public/about/team-section.tsx
// Susunan mengikuti jumlah anggota: 1 atau 2 berupa baris zig-zag, 3 berupa tiga kolom, 4 atau lebih berupa empat kolom.
import type { AboutData } from '~/services/public/about.server';
import { Reveal } from '../shared/reveal';
import { Container } from '../shared/section';
import { TeamCard } from './team-card';

export function TeamSection({ team }: { team: AboutData['team'] }) {
  if (team.length === 0) return null;
  const rows = team.length <= 2;
  const cols = team.length === 3 ? 'gap-x-8 gap-y-12 sm:grid-cols-3 sm:[&>*:nth-child(2)]:mt-14' : 'gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:[&>*:nth-child(even)]:mt-14';
  return (
    <section className="bg-soft py-20 md:py-28">
      <Container>
        <Reveal>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-5 md:mb-16">
            <h2 className="max-w-[18ch] text-[clamp(1.6rem,3vw,2.3rem)] leading-[1.2] font-semibold text-balance">Orang di balik setiap acara</h2>
            <p className="max-w-[40ch] text-mute">Tim yang mendampingi Anda dari perencanaan sampai hari pelaksanaan.</p>
          </div>
        </Reveal>
        <div className={rows ? 'grid gap-16 md:gap-20' : `grid ${cols}`}>
          {team.map((m, i) => (
            <Reveal key={m.id} delay={rows ? 0 : (i % 4) * 0.08}>
              <TeamCard member={m} wide={rows} flip={rows && i % 2 === 1} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

// app/components/public/about/team-section.tsx
// Tiap kelompok punya section sendiri, latarnya selang-seling. Leadership dan Core team berfoto potret, Our team berisi foto tim landscape tanpa teks.
import { TEAM_GROUPS, TEAM_GROUP_LABEL, type TeamGroup } from '~/lib/team-groups';
import type { AboutData } from '~/services/public/about.server';
import { cn } from '~/lib/utils';
import { Reveal } from '../shared/reveal';
import { Container } from '../shared/section';
import { TeamCard } from './team-card';

type Members = AboutData['team'];

/** Kolom menyesuaikan jumlah anggota: makin sedikit, makin lebar fotonya. */
function gridClass(group: TeamGroup, count: number) {
  if (group === 'LEADERSHIP') {
    if (count === 1) return 'max-w-xs';
    if (count === 2) return 'max-w-3xl grid-cols-2 gap-x-8 gap-y-12';
    return count === 3 ? 'grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 sm:gap-x-8' : 'grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4';
  }
  if (group === 'CORE') {
    if (count === 1) return 'max-w-xs';
    if (count === 2) return 'max-w-3xl grid-cols-2 gap-x-8 gap-y-12';
    return count === 3 ? 'grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 sm:gap-x-8 sm:[&>*:nth-child(2)]:mt-14' : 'grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4 lg:[&>*:nth-child(even)]:mt-14';
  }
  return count === 1 ? '' : 'gap-6 sm:grid-cols-2';
}

function GroupSection({ group, members, soft }: { group: TeamGroup; members: Members; soft: boolean }) {
  return (
    <section className={cn('py-20 md:py-28', soft && 'bg-soft')}>
      <Container>
        <Reveal>
          <h2 className="text-[clamp(1.6rem,3vw,2.3rem)] leading-tight font-semibold text-balance">{TEAM_GROUP_LABEL[group]}</h2>
          <span aria-hidden className="mt-3 mb-12 block h-1 w-10 rounded-full bg-brand md:mb-16" />
        </Reveal>
        <div className={cn('grid', gridClass(group, members.length))}>
          {members.map((m, i) => (
            <Reveal key={m.id} delay={(i % 4) * 0.08}>
              <TeamCard member={m} landscape={group === 'TEAM'} full={members.length === 1} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function TeamSection({ team }: { team: Members }) {
  const groups = TEAM_GROUPS.map((group) => ({ group, members: team.filter((m) => m.group === group) })).filter((g) => g.members.length > 0);
  return (
    <>
      {groups.map((g, i) => (
        <GroupSection key={g.group} group={g.group} members={g.members} soft={i % 2 === 0} />
      ))}
    </>
  );
}

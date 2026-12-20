// app/components/public/about/team-card.tsx
import { CldImage } from '~/components/cld-image';
import { cn } from '~/lib/utils';
import type { TeamMemberView } from '~/services/public/about.server';

function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join('');
}

const socialClass = 'text-[0.85rem] font-medium underline decoration-line decoration-2 underline-offset-[6px] transition-colors hover:text-brand hover:decoration-brand';

function Photo({ member, landscape, full }: { member: TeamMemberView; landscape?: boolean; full?: boolean }) {
  return (
    <div className={cn('relative overflow-hidden rounded-xl bg-line', landscape ? 'aspect-3/2' : 'aspect-9/16')}>
      {member.photo ? (
        <CldImage
          media={member.photo}
          aspect={landscape ? 3 / 2 : 9 / 16}
          gravity="face"
          widths={landscape ? [640, 960, 1280, 1800] : [240, 360, 480]}
          sizes={landscape ? (full ? '(min-width: 1280px) 1120px, 100vw' : '(min-width: 1280px) 550px, (min-width: 640px) 50vw, 100vw') : '(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw'}
          alt={member.name}
          className="absolute inset-0 size-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      ) : (
        <span aria-hidden className="absolute inset-0 grid place-items-center text-4xl font-semibold text-mute">
          {initials(member.name)}
        </span>
      )}
    </div>
  );
}

/** landscape: hanya foto tim mendatar tanpa teks (full: selebar kolom konten). Selain itu foto potret dengan panel putih yang menimpa bagian bawahnya. */
export function TeamCard({ member, landscape, full }: { member: TeamMemberView; landscape?: boolean; full?: boolean }) {
  if (landscape) {
    return (
      <article className="group">
        <Photo member={member} landscape full={full} />
      </article>
    );
  }

  const socials = [
    { label: 'Instagram', href: member.instagramUrl },
    { label: 'LinkedIn', href: member.linkedinUrl },
  ].filter((s): s is { label: string; href: string } => !!s.href);

  return (
    <article className="group">
      <Photo member={member} />
      <div className="relative mx-2 -mt-14 rounded-lg bg-white p-3.5 shadow-[0_14px_30px_-14px_rgba(18,18,18,0.38)] ring-1 ring-ink/5 sm:mx-3 sm:p-4">
        <h3 className="text-[1rem] leading-tight font-bold sm:text-[1.1rem]">{member.name}</h3>
        <p className="mt-1 text-[0.82rem] font-semibold text-brand sm:text-[0.88rem]">{member.position}</p>
        {member.bio ? <p className="mt-2.5 text-[0.82rem] leading-normal text-mute sm:text-[0.88rem]">{member.bio}</p> : null}
        {socials.length > 0 ? (
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} ${member.name}`} className={socialClass}>
                {s.label}
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}

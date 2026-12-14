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

const socialClass = 'text-[0.9rem] font-medium underline decoration-line decoration-2 underline-offset-[6px] transition-colors hover:text-brand hover:decoration-brand';

/** wide: foto dan teks berdampingan (untuk tim kecil); flip membalik sisinya di layar lebar. */
export function TeamCard({ member, wide, flip }: { member: TeamMemberView; wide?: boolean; flip?: boolean }) {
  const socials = [
    { label: 'Instagram', href: member.instagramUrl },
    { label: 'LinkedIn', href: member.linkedinUrl },
  ].filter((s): s is { label: string; href: string } => !!s.href);

  return (
    <article className={cn(wide && 'grid items-center gap-8 md:grid-cols-12 md:gap-14')}>
      <div className={cn('relative aspect-4/5 overflow-hidden rounded-xl bg-line', wide && 'max-w-sm md:col-span-5 md:max-w-none', wide && flip && 'md:order-2')}>
        {member.photo ? (
          <CldImage
            media={member.photo}
            aspect={4 / 5}
            gravity="face"
            widths={[320, 480, 640]}
            sizes={wide ? '(min-width: 768px) 42vw, 100vw' : '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw'}
            alt={member.name}
            className="absolute inset-0 size-full object-cover"
          />
        ) : (
          <span aria-hidden className="absolute inset-0 grid place-items-center text-4xl font-semibold text-mute">
            {initials(member.name)}
          </span>
        )}
      </div>
      <div className={cn(!wide && 'mt-4', wide && 'md:col-span-7', wide && flip && 'md:order-1')}>
        <h3 className={cn('font-semibold', wide ? 'text-[1.6rem] leading-[1.2]' : 'text-[1.15rem] leading-[1.25]')}>{member.name}</h3>
        <p className="mt-1 text-[0.92rem] font-medium text-brand">{member.position}</p>
        {member.bio ? <p className={cn('mt-3 text-mute', wide ? 'max-w-[52ch] text-[1.02rem]' : 'text-[0.92rem]')}>{member.bio}</p> : null}
        {socials.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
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

// app/components/public/contact/contact-socials.tsx
import type { SiteInfo } from '~/services/site.server';

export function ContactSocials({ site }: { site: SiteInfo }) {
  const socials = [
    { label: 'Instagram', href: site.instagramUrl },
    { label: 'LinkedIn', href: site.linkedinUrl },
    { label: 'YouTube', href: site.youtubeUrl },
  ].filter((s): s is { label: string; href: string } => !!s.href);
  if (socials.length === 0) return null;
  return (
    <div className="mt-6">
      <p className="text-[0.8rem] text-mute">Ikuti kami</p>
      <div className="mt-1 flex flex-wrap gap-x-7">
        {socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-[0.95rem] font-semibold underline decoration-line decoration-2 underline-offset-[7px] transition-colors hover:decoration-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            {s.label}
          </a>
        ))}
      </div>
    </div>
  );
}

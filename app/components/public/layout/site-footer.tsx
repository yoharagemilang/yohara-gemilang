// app/components/public/layout/site-footer.tsx
import { Link } from 'react-router';

import type { SiteInfo } from '~/services/site.server';
import { Container } from '../shared/section';
import { DEFAULT_TAGLINE, legalNav, publicNav } from './nav';

const linkClass = 'inline-flex min-h-8 items-center rounded-sm transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';
const colTitle = 'mb-4 text-[0.95rem] font-semibold text-white';

export function SiteFooter({ site }: { site: SiteInfo }) {
  const social = [
    { label: 'Instagram', href: site.instagramUrl },
    { label: 'LinkedIn', href: site.linkedinUrl },
    { label: 'YouTube', href: site.youtubeUrl },
  ].filter((s): s is { label: string; href: string } => !!s.href);

  return (
    <footer className="bg-ink pt-20 pb-24 text-white/70 md:pb-8">
      <Container>
        <div className="grid gap-12 border-b border-white/15 pb-14 md:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <img src="/logo-all-light.png" alt={site.companyName} width={560} height={233} loading="lazy" className="block h-auto w-full max-w-68" />
            <p className="mt-5 max-w-[34ch] text-[0.95rem]">{site.tagline || DEFAULT_TAGLINE}</p>
            {social.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-x-6">
                {social.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center text-[0.92rem] font-medium text-white underline decoration-white/30 decoration-2 underline-offset-[7px] transition-colors hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          <div>
            <h2 className={colTitle}>Navigasi</h2>
            <ul className="grid gap-1 text-[0.95rem]">
              {publicNav.map((item) => (
                <li key={item.to}>
                  <Link prefetch="viewport" to={item.to} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={colTitle}>Layanan</h2>
            <ul className="grid gap-1 text-[0.95rem]">
              {site.serviceNames.map((name) => (
                <li key={name} className="py-1">
                  {name}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={colTitle}>Kontak</h2>
            <ul className="grid gap-1 text-[0.95rem]">
              {site.address ? <li className="py-1">{site.address}</li> : null}
              {site.phone ? (
                <li>
                  <a href={`tel:${site.phone.replace(/[^\d+]/g, '')}`} className={linkClass}>
                    {site.phone}
                  </a>
                </li>
              ) : null}
              {site.email ? (
                <li>
                  <a href={`mailto:${site.email}`} className={linkClass}>
                    {site.email}
                  </a>
                </li>
              ) : null}
              {site.openingHours ? <li className="py-1">{site.openingHours}</li> : null}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 pt-6 text-[0.88rem]">
          <span className="py-1.5">
            &copy; {new Date().getFullYear()} {site.companyName}. Hak cipta dilindungi.
          </span>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6">
            {legalNav.map((item) => (
              <Link prefetch="viewport" key={item.to} to={item.to} className={linkClass}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  );
}

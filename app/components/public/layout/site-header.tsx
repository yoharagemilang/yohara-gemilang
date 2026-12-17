// app/components/public/layout/site-header.tsx
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';

import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '~/components/ui/sheet';
import { cn } from '~/lib/utils';
import type { SiteInfo } from '~/services/site.server';
import { cta } from '../shared/cta';
import { Container } from '../shared/section';
import { publicNav } from './nav';

const logo = 'col-start-1 row-start-1 h-12 w-auto transition-opacity duration-300 md:h-16';
const iconBtn = 'grid size-11.5 place-items-center rounded-lg transition-colors hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand';

export function SiteHeader({ site }: { site: SiteInfo }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  // Di beranda, header transparan di atas hero dan baru putih setelah halaman digulir
  const overHero = pathname === '/' && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Cadangan: menu juga tertutup bila halaman berganti lewat cara lain (tombol kembali, tautan di luar menu)
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className={cn('fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300', overHero ? 'border-transparent bg-transparent' : cn('bg-white/95 backdrop-blur-md', scrolled ? 'border-line' : 'border-transparent'))}>
      <Container className="flex h-18 items-center justify-between md:h-24">
        <Link prefetch="viewport" to="/" aria-label={`${site.companyName}, ke beranda`} className="grid items-center justify-items-start">
          <img src="/logo-yg.png" alt="" width={560} height={232} fetchPriority="high" className={cn(logo, overHero && 'opacity-0')} />
          <img src="/logo-yg-light.png" alt="" aria-hidden="true" width={560} height={232} className={cn(logo, !overHero && 'opacity-0')} />
        </Link>

        <div className="flex items-center gap-3">
          <Link prefetch="viewport" to="/kontak" className={cta('red', 'hidden px-6 py-3 text-[0.88rem] md:inline-flex')}>
            Hubungi kami
          </Link>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger aria-label="Buka menu" className={cn(iconBtn, overHero && 'text-white hover:bg-white/15')}>
              <Menu className="size-6" strokeWidth={1.5} />
            </SheetTrigger>
            <SheetContent
              showCloseButton={false}
              className="fixed inset-y-0 right-0 z-60 flex h-full w-[min(400px,100%)] flex-col gap-0 border-0 bg-white px-7 pt-6 pb-8 shadow-xl transition-transform duration-600 ease-[cubic-bezier(0.32,0.72,0,1)] data-ending-style:duration-400 data-starting-style:opacity-100 data-ending-style:opacity-100 data-[side=right]:data-starting-style:translate-x-full data-[side=right]:data-ending-style:translate-x-full motion-reduce:transition-none"
            >
              <div className="flex h-11.5 items-center justify-between">
                <SheetTitle className="text-[0.95rem] font-semibold text-mute">Menu</SheetTitle>
                <SheetClose aria-label="Tutup menu" className={iconBtn}>
                  <X className="size-5" strokeWidth={1.6} />
                </SheetClose>
              </div>
              <SheetDescription className="sr-only">Navigasi situs {site.companyName}</SheetDescription>

              <nav
                aria-label="Menu utama"
                className="flex flex-1 flex-col overflow-y-auto overscroll-contain pt-5 scrollbar-thin [scrollbar-color:transparent_transparent] hover:[scrollbar-color:#d3d1cc_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-transparent hover:[&::-webkit-scrollbar-thumb]:bg-[#d3d1cc]"
              >
                {publicNav.map((item) => (
                  <NavLink
                    prefetch="viewport"
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) => cn('border-b border-line py-4.5 text-[1.3rem] font-semibold transition-colors hover:text-brand', isActive && 'text-brand')}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>

              <div className="grid gap-1 pt-6 text-[0.9rem] text-mute">
                {site.phone ? <b className="font-semibold text-ink">{site.phone}</b> : null}
                {site.email ? <span>{site.email}</span> : null}
                <Link prefetch="viewport" to="/kontak" onClick={() => setOpen(false)} className={cta('red', 'mt-4')}>
                  Konsultasi gratis
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </Container>
    </header>
  );
}

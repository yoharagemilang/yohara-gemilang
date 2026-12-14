// app/components/public/portfolio/portfolio-filter.tsx
// Filter jenis layanan berupa tautan (?layanan=...), jadi bisa dibagikan dan bekerja tanpa JavaScript.
import { Link } from 'react-router';

import { cn } from '~/lib/utils';

export function PortfolioFilter({ filters, activeId }: { filters: { id: string; title: string }[]; activeId: string | null }) {
  if (filters.length === 0) return null;
  const items = [{ id: '', title: 'Semua', to: '/portofolio' }].concat(filters.map((f) => ({ id: f.id, title: f.title, to: `/portofolio?layanan=${encodeURIComponent(f.id)}` })));
  return (
    <nav aria-label="Filter layanan" className="-mx-3 flex flex-wrap gap-x-1 gap-y-1">
      {items.map((f) => {
        const active = (activeId ?? '') === f.id;
        return (
          <Link
            key={f.id || 'all'}
            to={f.to}
            aria-current={active ? 'true' : undefined}
            className={cn(
              'inline-flex min-h-11 items-center rounded-lg px-4 text-[0.95rem] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
              active ? 'bg-ink text-white' : 'text-mute hover:bg-soft hover:text-ink',
            )}
          >
            {f.title}
          </Link>
        );
      })}
    </nav>
  );
}

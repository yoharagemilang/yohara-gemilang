// app/components/public/portfolio/portfolio-filter.tsx
// Layanan berupa tombol tautan (?layanan=...), tahun berupa dropdown berikon (?tahun=...). Keduanya tersimpan di alamat.
import { CalendarDays } from 'lucide-react';
import { Link, useNavigate } from 'react-router';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '~/components/ui/select';
import { cn } from '~/lib/utils';

const ALL = 'all';

type Props = {
  services: { id: string; title: string }[];
  years: number[];
  activeId: string | null;
  activeYear: number | null;
  total: number;
};

function hrefFor(layanan: string | null, tahun: number | null) {
  const qs = new URLSearchParams();
  if (layanan) qs.set('layanan', layanan);
  if (tahun) qs.set('tahun', String(tahun));
  const q = qs.toString();
  return q ? `/portofolio?${q}` : '/portofolio';
}

export function PortfolioFilter({ services, years, activeId, activeYear, total }: Props) {
  const navigate = useNavigate();
  if (services.length === 0 && years.length === 0) return null;

  const tabs = [{ id: '', title: 'Semua' }, ...services];
  const yearItems = [{ value: ALL, label: 'Semua tahun' }, ...years.map((y) => ({ value: String(y), label: String(y) }))];

  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      {services.length > 0 ? (
        <nav aria-label="Filter layanan" className="-mx-3 flex flex-wrap gap-x-1 gap-y-1">
          {tabs.map((t) => {
            const active = (activeId ?? '') === t.id;
            return (
              <Link
                key={t.id || 'all'}
                to={hrefFor(t.id || null, activeYear)}
                preventScrollReset
                aria-current={active ? 'true' : undefined}
                className={cn(
                  'inline-flex min-h-11 items-center rounded-lg px-4 text-[0.95rem] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
                  active ? 'bg-ink text-white' : 'text-mute hover:bg-soft hover:text-ink',
                )}
              >
                {t.title}
              </Link>
            );
          })}
        </nav>
      ) : (
        <span />
      )}

      <div className="flex items-center justify-between gap-4 md:justify-end">
        <p aria-live="polite" className="text-[0.92rem] text-mute tabular-nums">
          {total} proyek
        </p>
        {years.length > 0 ? (
          <Select items={yearItems} value={activeYear ? String(activeYear) : ALL} onValueChange={(v) => v && navigate(hrefFor(activeId, v === ALL ? null : Number(v)), { preventScrollReset: true })}>
            <SelectTrigger
              aria-label="Filter tahun"
              className="h-11 w-auto min-w-36 gap-2 rounded-lg border border-line bg-white px-3.5 text-[0.95rem] font-medium shadow-none focus-visible:border-ink focus-visible:ring-2 focus-visible:ring-ink/15"
            >
              <CalendarDays aria-hidden className="size-4.5 shrink-0 text-mute" strokeWidth={2} />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {yearItems.map((i) => (
                <SelectItem key={i.value} value={i.value}>
                  {i.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        ) : null}
      </div>
    </div>
  );
}

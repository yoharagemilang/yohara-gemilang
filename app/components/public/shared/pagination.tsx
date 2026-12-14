// app/components/public/shared/pagination.tsx
// Penomoran halaman berupa tautan biasa (bekerja tanpa JavaScript, ramah mesin pencari).
// Bila halamannya banyak, angka di tengah diringkas dengan tanda titik tiga.
import { Link } from 'react-router';

import { cn } from '~/lib/utils';

const item = 'inline-grid min-h-11 min-w-11 place-items-center rounded-lg px-3 text-[0.95rem] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand';

function visiblePages(page: number, pages: number): (number | 'gap')[] {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1);
  const keep = new Set([1, pages, page - 1, page, page + 1]);
  const out: (number | 'gap')[] = [];
  let last = 0;
  for (let n = 1; n <= pages; n++) {
    if (!keep.has(n)) continue;
    if (n - last > 1) out.push('gap');
    out.push(n);
    last = n;
  }
  return out;
}

export function Pagination({ page, pages, hrefFor }: { page: number; pages: number; hrefFor: (page: number) => string }) {
  if (pages <= 1) return null;
  return (
    <nav aria-label="Halaman" className="mt-14 flex flex-wrap items-center justify-center gap-1">
      {page > 1 ? (
        <Link to={hrefFor(page - 1)} rel="prev" className={cn(item, 'mr-2 font-semibold hover:bg-soft')}>
          Sebelumnya
        </Link>
      ) : null}
      {visiblePages(page, pages).map((n, i) =>
        n === 'gap' ? (
          <span key={`gap-${i}`} aria-hidden className="grid min-h-11 min-w-8 place-items-center text-mute">
            ...
          </span>
        ) : (
          <Link key={n} to={hrefFor(n)} aria-current={n === page ? 'page' : undefined} aria-label={`Halaman ${n}`} className={cn(item, 'tabular-nums', n === page ? 'bg-ink text-white' : 'text-mute hover:bg-soft hover:text-ink')}>
            {n}
          </Link>
        ),
      )}
      {page < pages ? (
        <Link to={hrefFor(page + 1)} rel="next" className={cn(item, 'ml-2 font-semibold hover:bg-soft')}>
          Berikutnya
        </Link>
      ) : null}
    </nav>
  );
}

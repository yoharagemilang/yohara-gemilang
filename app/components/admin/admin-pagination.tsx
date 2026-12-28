// app/components/admin/admin-pagination.tsx
// Penomoran halaman untuk tabel admin. Berupa tautan biasa, jadi pencarian dan filter di alamat ikut terbawa lewat hrefFor.
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router';

import { buttonVariants } from '~/components/ui/button';
import { cn } from '~/lib/utils';

function windowed(page: number, pages: number): (number | 'gap')[] {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1);
  const set = new Set([1, pages, page - 1, page, page + 1]);
  const nums = [...set].filter((n) => n >= 1 && n <= pages).sort((a, b) => a - b);
  const out: (number | 'gap')[] = [];
  nums.forEach((n, i) => {
    if (i > 0 && n - nums[i - 1]! > 1) out.push('gap');
    out.push(n);
  });
  return out;
}

export function AdminPagination({ page, pages, total, pageSize, hrefFor }: { page: number; pages: number; total: number; pageSize: number; hrefFor: (page: number) => string }) {
  if (total === 0) return null;
  const from = (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm text-muted-foreground tabular-nums">
        Menampilkan {from} sampai {to} dari {total}
      </p>
      {pages > 1 ? (
        <nav aria-label="Halaman" className="flex items-center gap-1">
          {page > 1 ? (
            <Link to={hrefFor(page - 1)} preventScrollReset aria-label="Halaman sebelumnya" className={buttonVariants({ variant: 'outline', size: 'icon-sm' })}>
              <ChevronLeft />
            </Link>
          ) : (
            <span aria-hidden className={cn(buttonVariants({ variant: 'outline', size: 'icon-sm' }), 'pointer-events-none opacity-40')}>
              <ChevronLeft />
            </span>
          )}
          {windowed(page, pages).map((n, i) =>
            n === 'gap' ? (
              <span key={`g${i}`} aria-hidden className="px-1 text-sm text-muted-foreground">
                ...
              </span>
            ) : (
              <Link
                key={n}
                to={hrefFor(n)}
                preventScrollReset
                aria-label={`Halaman ${n}`}
                aria-current={n === page ? 'page' : undefined}
                className={cn(buttonVariants({ variant: n === page ? 'default' : 'ghost', size: 'icon-sm' }), 'tabular-nums')}
              >
                {n}
              </Link>
            ),
          )}
          {page < pages ? (
            <Link to={hrefFor(page + 1)} preventScrollReset aria-label="Halaman berikutnya" className={buttonVariants({ variant: 'outline', size: 'icon-sm' })}>
              <ChevronRight />
            </Link>
          ) : (
            <span aria-hidden className={cn(buttonVariants({ variant: 'outline', size: 'icon-sm' }), 'pointer-events-none opacity-40')}>
              <ChevronRight />
            </span>
          )}
        </nav>
      ) : null}
    </div>
  );
}

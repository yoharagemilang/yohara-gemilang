// app/components/public/articles/article-filter.tsx
// Filter kategori berupa tautan (?kategori=...), jadi bisa dibagikan dan bekerja tanpa JavaScript.
import { Link } from 'react-router';

import { cn } from '~/lib/utils';

export function ArticleFilter({ categories, active }: { categories: string[]; active: string | null }) {
  if (categories.length === 0) return null;
  const items = [{ key: '', label: 'Semua', to: '/artikel' }].concat(categories.map((c) => ({ key: c, label: c, to: `/artikel?kategori=${encodeURIComponent(c)}` })));
  return (
    <nav aria-label="Filter kategori" className="-mx-3 flex flex-wrap gap-x-1 gap-y-1">
      {items.map((f) => {
        const on = (active ?? '') === f.key;
        return (
          <Link
            key={f.key || 'all'}
            to={f.to}
            aria-current={on ? 'true' : undefined}
            className={cn(
              'inline-flex min-h-11 items-center rounded-lg px-4 text-[0.95rem] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
              on ? 'bg-ink text-white' : 'text-mute hover:bg-soft hover:text-ink',
            )}
          >
            {f.label}
          </Link>
        );
      })}
    </nav>
  );
}

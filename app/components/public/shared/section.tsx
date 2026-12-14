// app/components/public/shared/section.tsx
import type { ComponentProps } from 'react';

import { cn } from '~/lib/utils';

/** Lebar isi halaman dan jarak kiri-kanan. Setiap bagian halaman mengatur jarak atas-bawahnya sendiri. */
export function Container({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('mx-auto w-full max-w-300 px-5 md:px-10', className)} {...props} />;
}

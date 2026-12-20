// app/components/public/shared/page-hero.tsx
// Kepala halaman dalam: judul di kiri, deskripsi sejajar di kanan. Memberi ruang untuk navbar yang menempel.
import type { ReactNode } from 'react';

import { Container } from './section';

export function PageHero({ title, description, children }: { title: ReactNode; description?: string; children?: ReactNode }) {
  return (
    <header className="pt-32 pb-12 md:pt-40 md:pb-16">
      <Container>
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-16">
          <h1 className="text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.1] font-semibold text-balance lg:col-span-7 uppercase">{title}</h1>
          {description ? <p className="max-w-[44ch] text-[1.1rem] text-mute lg:col-span-5 lg:pb-2">{description}</p> : null}
        </div>
        {children}
      </Container>
    </header>
  );
}

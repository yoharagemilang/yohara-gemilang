// app/components/public/portfolio/project-gallery.tsx
// Galeri foto proyek. Susunan mengikuti jumlah foto: 1 lebar, 2 berdampingan, 3 atau lebih berpola dengan foto besar. Klik foto membuka modal.
import { Maximize2 } from 'lucide-react';
import { useState } from 'react';

import { CldImage } from '~/components/cld-image';
import { cn } from '~/lib/utils';
import type { PublicMedia } from '~/services/public/media';
import { Reveal } from '../shared/reveal';
import { Container } from '../shared/section';
import { GalleryLightbox } from './gallery-lightbox';

/** Foto besar (2x2 kolom) bergantian kiri dan kanan, hanya bila masih ada dua foto kecil sesudahnya. */
function bigSlot(i: number, n: number) {
  if (n < 3 || i + 2 >= n) return null;
  if (i % 6 === 0) return 'left';
  if (i % 6 === 3) return 'right';
  return null;
}

export function ProjectGallery({ images, title }: { images: PublicMedia[]; title: string }) {
  const [active, setActive] = useState<number | null>(null);
  const n = images.length;
  if (n === 0) return null;
  return (
    <section className="py-20 md:py-28">
      <Container>
        <Reveal>
          <h2 className="mb-10 text-[clamp(1.8rem,3.2vw,2.5rem)] leading-[1.15] font-semibold text-balance md:mb-12">Dokumentasi acara</h2>
        </Reveal>
        <div className={cn('grid gap-3 md:gap-4', n === 1 ? '' : 'sm:grid-cols-2', n >= 3 && 'lg:grid-cols-3 lg:grid-flow-dense')}>
          {images.map((img, i) => {
            const slot = bigSlot(i, n);
            return (
              <Reveal key={img.publicId} delay={(i % 3) * 0.06} className={cn(slot && 'lg:col-span-2 lg:row-span-2', slot === 'right' && 'lg:col-start-2')}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Perbesar foto ${i + 1} dari ${n}`}
                  className={cn(
                    'group relative block w-full cursor-zoom-in overflow-hidden rounded-xl bg-soft focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand',
                    n === 1 ? 'aspect-video md:aspect-21/9' : 'aspect-3/2',
                    slot && 'lg:aspect-auto lg:h-full',
                  )}
                >
                  <CldImage
                    media={img}
                    aspect={3 / 2}
                    alt=""
                    widths={slot || n === 1 ? [800, 1200, 1800] : [480, 800, 1200]}
                    sizes={slot || n === 1 ? '(min-width: 1280px) 740px, 100vw' : '(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw'}
                    className="absolute inset-0 size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                  />
                  <span
                    aria-hidden
                    className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-full bg-white text-ink opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 pointer-coarse:opacity-100"
                  >
                    <Maximize2 className="size-4" strokeWidth={1.7} />
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>
        <GalleryLightbox images={images} title={title} index={active} onIndexChange={setActive} />
      </Container>
    </section>
  );
}

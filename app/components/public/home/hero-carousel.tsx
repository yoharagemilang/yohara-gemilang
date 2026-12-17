// app/components/public/home/hero-carousel.tsx
// Carousel hero: gambar dan video pendek tanpa suara. Slide pertama selalu gambar dan dimuat lebih dulu.
// Berganti tiap 3 detik dengan geser ke kiri. Berhenti sendiri saat kursor/fokus di atasnya atau untuk pengguna reduced-motion.
import { useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';

import { CldImage } from '~/components/cld-image';
import { cldUrl, cldVideoSources, useCloudName } from '~/lib/cloudinary-url';
import { cn } from '~/lib/utils';
import type { HeroSlideView } from '~/services/public/home.server';

const IMAGE_MS = 3000;

function SlideVideo({ slide, active, playing, loop, onEnded }: { slide: HeroSlideView; active: boolean; playing: boolean; loop: boolean; onEnded: () => void }) {
  const cloud = useCloudName();
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (active && playing) {
      v.play().catch(() => {});
      return;
    }
    v.pause();
    if (active) return;
    // Kembali ke awal setelah slide selesai bergeser keluar
    const t = setTimeout(() => {
      v.currentTime = 0;
    }, 1000);
    return () => clearTimeout(t);
  }, [active, playing]);

  if (!cloud) return null;
  return (
    <video
      ref={ref}
      muted
      playsInline
      loop={loop}
      preload={active ? 'auto' : 'none'}
      poster={cldUrl(cloud, slide.publicId, { w: 1280, kind: 'VIDEO' })}
      aria-label={slide.alt || undefined}
      onEnded={onEnded}
      className="absolute inset-0 size-full object-cover"
    >
      {cldVideoSources(cloud, slide.publicId).map((s) => (
        <source key={s.src} src={s.src} type={s.type} />
      ))}
    </video>
  );
}

export function HeroCarousel({ slides, className, variant = 'box' }: { slides: HeroSlideView[]; className?: string; variant?: 'box' | 'full' }) {
  const full = variant === 'full';
  const n = slides.length;
  const reduced = useReducedMotion();
  const [pos, setPos] = useState({ index: 0, prev: -1 });
  const { index, prev } = pos;
  const [interacting, setInteracting] = useState(false);
  // Hanya slide yang sedang dan akan tampil yang dimuat, supaya hemat data
  const [seen, setSeen] = useState<Set<number>>(() => new Set(n > 1 ? [0, 1] : [0]));

  const playing = n > 1 && !interacting && !reduced;
  const go = useCallback(
    (i: number) =>
      setPos((p) => {
        const next = ((i % n) + n) % n;
        return next === p.index ? p : { index: next, prev: p.index };
      }),
    [n],
  );

  useEffect(() => {
    setSeen((prev) => {
      const next = new Set(prev).add(index).add((index + 1) % n);
      return next.size === prev.size ? prev : next;
    });
  }, [index, n]);

  useEffect(() => {
    if (!playing) return;
    const s = slides[index];
    // Video lanjut saat selesai diputar (onEnded). Pewaktu ini hanya cadangan kalau video gagal dimuat.
    const ms = s?.kind === 'VIDEO' ? Math.max(8000, ((s.duration ?? 15) + 2) * 1000) : IMAGE_MS;
    const t = setTimeout(() => go(index + 1), ms);
    return () => clearTimeout(t);
  }, [playing, index, slides, go]);

  const caption = slides[index];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Foto dan video acara"
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      onFocusCapture={() => setInteracting(true)}
      onBlurCapture={() => setInteracting(false)}
      className={cn('overflow-hidden bg-linear-to-br from-[#2b2b2b] to-[#141414]', full ? 'absolute inset-0' : 'relative aspect-4/3 rounded-xl md:aspect-21/9', className)}
    >
      {slides.map((s, i) =>
        seen.has(i) ? (
          <div
            key={s.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} dari ${n}`}
            aria-hidden={i !== index}
            className={cn(
              'absolute inset-0',
              i === index && 'translate-x-0 transition-transform duration-[900ms] ease-[cubic-bezier(0.77,0,0.18,1)] motion-reduce:transition-none',
              i === prev && 'pointer-events-none -translate-x-full transition-transform duration-[900ms] ease-[cubic-bezier(0.77,0,0.18,1)] motion-reduce:transition-none',
              i !== index && i !== prev && 'pointer-events-none translate-x-full',
            )}
          >
            {s.kind === 'VIDEO' ? (
              <SlideVideo slide={s} active={i === index} playing={playing || (n === 1 && !reduced)} loop={n === 1} onEnded={() => n > 1 && go(index + 1)} />
            ) : (
              <CldImage media={s} priority={i === 0} widths={full ? [960, 1280, 1800, 2400] : [640, 960, 1280, 1800]} sizes={full ? '100vw' : '(min-width: 1280px) 1120px, 100vw'} className="size-full object-cover" />
            )}
          </div>
        ) : null,
      )}

      <div aria-hidden className={cn('pointer-events-none absolute inset-0', full ? 'bg-black/30' : 'bg-black/15')} />

      {full ? (
        <>
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-black/80 via-black/35 to-transparent" />
          <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 hidden w-2/3 bg-linear-to-r from-black/50 to-transparent md:block" />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-linear-to-b from-black/55 to-transparent" />
        </>
      ) : caption && (caption.captionTitle || caption.captionMeta || n > 1) ? (
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/70 via-black/25 to-transparent" />
      ) : null}

      {caption && (caption.captionTitle || caption.captionMeta) ? (
        <div className={cn('absolute flex flex-col text-[0.84rem] text-white', full ? 'right-10 bottom-24 hidden max-w-[26%] text-right lg:flex' : 'right-5 bottom-5 left-5 md:right-auto md:max-w-[60%]')}>
          {caption.captionTitle ? <b className="text-[0.95rem] font-semibold">{caption.captionTitle}</b> : null}
          {caption.captionMeta ? <span className="opacity-85">{caption.captionMeta}</span> : null}
        </div>
      ) : null}

      {n > 1 ? (
        <div className={cn('absolute flex items-center', full ? 'bottom-6 left-3.5 md:right-10 md:bottom-10 md:left-auto' : 'top-4 right-3 md:top-auto md:right-4 md:bottom-4')}>
          {slides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Ke slide ${i + 1}`}
              aria-current={i === index || undefined}
              onClick={() => go(i)}
              className="group grid h-11 place-items-center px-1.5 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white"
            >
              <span className={cn('block h-1.5 rounded-full bg-white transition-all duration-300 motion-reduce:transition-none', i === index ? 'w-6 opacity-100' : 'w-1.5 opacity-50 group-hover:opacity-80')} />
            </button>
          ))}
        </div>
      ) : null}

      <p aria-live={playing ? 'off' : 'polite'} className="sr-only">
        Slide {index + 1} dari {n}
      </p>
    </div>
  );
}

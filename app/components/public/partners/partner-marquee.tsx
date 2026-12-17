// app/components/public/partners/partner-marquee.tsx
// Daftar klien berjalan pelan dan bisa digeser dengan mouse atau jari. Logo abu-abu, berwarna saat di-hover. Reduced-motion: tampil diam dan rapi.
import { useEffect, useRef } from 'react';

import { CldImage } from '~/components/cld-image';
import type { PublicMedia } from '~/services/public/media';

export type PartnerItem = { id: string; name: string; logo: PublicMedia | null };

const SPEED = 45;
const MAX_FLICK = 1200;

function Item({ partner }: { partner: PartnerItem }) {
  return (
    <span className="group/logo flex items-center px-10 text-xl font-bold tracking-[-0.01em] whitespace-nowrap text-[#767570] transition-colors duration-300 group-hover/logo:text-ink">
      {partner.logo ? (
        <CldImage
          media={partner.logo}
          alt={partner.name}
          widths={[160, 320]}
          sizes="150px"
          className="h-9 w-auto max-w-37.5 object-contain transition duration-300 [@media(hover:hover)]:opacity-60 [@media(hover:hover)]:grayscale [@media(hover:hover)]:group-hover/logo:opacity-100 [@media(hover:hover)]:group-hover/logo:grayscale-0"
        />
      ) : (
        partner.name
      )}
    </span>
  );
}

export function PartnerMarquee({ partners }: { partners: PartnerItem[] }) {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const first = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = viewport.current;
    const el = track.current;
    const copy = first.current;
    if (!root || !el || !copy) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let x = 0;
    let v = 0;
    let width = copy.offsetWidth;
    let hover = false;
    let drag = false;
    let lastX = 0;
    let lastT = 0;
    let prev = 0;
    let raf = 0;

    const apply = () => {
      if (width > 0) {
        x %= width;
        if (x > 0) x -= width;
      }
      el.style.transform = `translate3d(${x}px,0,0)`;
    };

    const tick = (now: number) => {
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;
      if (!drag) {
        x += ((hover ? 0 : -SPEED) + v) * dt;
        v *= Math.exp(-4 * dt);
        if (Math.abs(v) < 1) v = 0;
        apply();
      }
      raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (raf) return;
      prev = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      drag = true;
      v = 0;
      lastX = e.clientX;
      lastT = e.timeStamp;
      root.setPointerCapture(e.pointerId);
      root.dataset.dragging = 'true';
    };
    const onMove = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - lastX;
      v = (dx / Math.max(e.timeStamp - lastT, 1)) * 1000;
      x += dx;
      lastX = e.clientX;
      lastT = e.timeStamp;
      apply();
    };
    const onUp = (e: PointerEvent) => {
      if (!drag) return;
      drag = false;
      delete root.dataset.dragging;
      if (e.timeStamp - lastT > 80) v = 0;
      v = Math.max(-MAX_FLICK, Math.min(MAX_FLICK, v));
    };
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') hover = true;
    };
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') hover = false;
    };
    const onDragStart = (e: Event) => e.preventDefault();

    const io = new IntersectionObserver(([entry]) => (entry?.isIntersecting ? start() : stop()));
    const ro = new ResizeObserver(() => {
      width = copy.offsetWidth;
    });
    io.observe(root);
    ro.observe(copy);
    root.addEventListener('pointerdown', onDown);
    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerup', onUp);
    root.addEventListener('pointercancel', onUp);
    root.addEventListener('pointerenter', onEnter);
    root.addEventListener('pointerleave', onLeave);
    root.addEventListener('dragstart', onDragStart);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      root.removeEventListener('pointerdown', onDown);
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerup', onUp);
      root.removeEventListener('pointercancel', onUp);
      root.removeEventListener('pointerenter', onEnter);
      root.removeEventListener('pointerleave', onLeave);
      root.removeEventListener('dragstart', onDragStart);
      el.style.transform = '';
    };
  }, []);

  // Ulangi isi sampai satu set cukup lebar, supaya tidak ada celah kosong saat berjalan
  const reps = Math.max(1, Math.ceil(8 / partners.length));
  const set = Array.from({ length: reps }, () => partners).flat();

  return (
    <div ref={viewport} className="cursor-grab touch-pan-y overflow-hidden select-none data-[dragging=true]:cursor-grabbing motion-reduce:cursor-auto [&_img]:pointer-events-none">
      <div ref={track} className="flex w-max will-change-transform motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:justify-center">
        {[0, 1].map((n) => (
          <div
            key={n}
            ref={n === 0 ? first : undefined}
            aria-hidden={n === 1 || undefined}
            className={n === 1 ? 'flex flex-none items-center motion-reduce:hidden' : 'flex flex-none items-center motion-reduce:flex-wrap motion-reduce:justify-center'}
          >
            {set.map((p, i) => (
              <Item key={`${p.id}-${i}`} partner={p} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

// app/components/public/layout/scroll-to-top.tsx
import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import { cn } from '~/lib/utils';

const SHOW_AFTER = 480;

export function ScrollToTop({ className }: { className?: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > SHOW_AFTER);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <button
      type="button"
      aria-label="Kembali ke atas"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0 })}
      className={cn(
        'grid size-12 place-items-center rounded-full bg-white text-ink shadow-[0_10px_24px_-10px_rgba(18,18,18,0.35)] transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-soft active:translate-y-0 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ink motion-reduce:transition-none',
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0',
        className,
      )}
    >
      <ArrowUp className="size-5" strokeWidth={2} aria-hidden="true" />
    </button>
  );
}

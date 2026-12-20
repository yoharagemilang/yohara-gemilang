// app/components/public/layout/whatsapp-button.tsx
import { useEffect, useState } from 'react';

import { waLink } from '~/lib/contact';
import { InstagramIcon } from '../shared/instagram-icon';
import { WhatsAppIcon } from '../shared/whatsapp-icon';
import { ScrollToTop } from './scroll-to-top';
import { useSite } from './use-site';
import { cn } from '~/lib/utils';

const SHOW_AFTER = 480;

export function WhatsAppButton({ whatsapp }: { whatsapp: string }) {
  const instagramUrl = useSite()?.instagramUrl;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > SHOW_AFTER);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <aside
      aria-label="Pintasan"
      inert={!visible}
      className={cn(
        'fixed right-4 bottom-4 z-30 flex flex-col items-center gap-3 transition duration-300 ease-out motion-reduce:transition-none md:right-6 md:bottom-6',
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0',
      )}
    >
      <ScrollToTop />
      {instagramUrl ? (
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram kami"
          className="grid size-14 place-items-center rounded-full bg-brand text-white shadow-[0_12px_28px_-10px_rgba(200,32,46,0.7)] transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-brand-dark active:translate-y-0 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand motion-reduce:transition-none"
        >
          <InstagramIcon className="size-7" />
        </a>
      ) : null}
      {whatsapp ? (
        <a
          href={waLink(whatsapp, 'Halo Yohara Gemilang Management, saya ingin konsultasi acara.')}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat lewat WhatsApp"
          className="grid size-14 place-items-center rounded-full bg-[#128c7e] text-white shadow-[0_12px_28px_-10px_rgba(18,140,126,0.7)] transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#0b6f64] active:translate-y-0 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#128c7e] motion-reduce:transition-none"
        >
          <WhatsAppIcon className="size-7" />
        </a>
      ) : null}
    </aside>
  );
}

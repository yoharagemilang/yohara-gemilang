// app/components/public/layout/page-transition.tsx
import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';

const DURATION = 380;

export function PageTransition() {
  const { pathname } = useLocation();
  const previous = useRef(pathname);

  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    if (pathname.startsWith('/admin')) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const main = document.querySelector('main');
    main?.animate(
      [
        { opacity: 0, transform: 'translateY(14px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: DURATION, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
    );
  }, [pathname]);

  return null;
}

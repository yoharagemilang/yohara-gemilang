// app/components/public/layout/site-splash.tsx
import { useEffect, useRef } from 'react';

const KEY = 'yg-splash';
const MIN_MS = 900;
const MAX_MS = 3000;
const LEAVE_MS = 700;

const STYLE = `
#yg-splash{position:fixed;inset:0;z-index:100;display:grid;place-items:center;align-content:center;gap:1.75rem;background:#fff;touch-action:none;animation:yg-failsafe 0s linear 6s forwards}
html[data-splash="done"] #yg-splash{display:none}
#yg-splash img{height:4.5rem;width:auto;animation:yg-in .7s cubic-bezier(.16,1,.3,1) both}
#yg-splash .yg-bar{height:2px;width:6rem;overflow:hidden;border-radius:2px;background:#e3e1dd;animation:yg-in .7s .15s cubic-bezier(.16,1,.3,1) both}
#yg-splash .yg-bar::after{content:"";display:block;height:100%;width:40%;background:#c8202e;animation:yg-run 1.1s ease-in-out infinite}
#yg-splash[data-state="leaving"]{transform:translateY(-100%);transition:transform ${LEAVE_MS}ms cubic-bezier(.76,0,.24,1)}
#yg-splash[data-state="leaving"] img,#yg-splash[data-state="leaving"] .yg-bar{opacity:0;transition:opacity .25s ease-out}
@keyframes yg-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes yg-run{from{transform:translateX(-100%)}to{transform:translateX(250%)}}
@keyframes yg-failsafe{to{visibility:hidden}}
@media (min-width:768px){#yg-splash img{height:5.5rem}}
@media (prefers-reduced-motion:reduce){
#yg-splash img,#yg-splash .yg-bar,#yg-splash .yg-bar::after{animation:none}
#yg-splash[data-state="leaving"]{transform:none;opacity:0;transition:opacity .3s}
}`;

const GUARD = `try{if(sessionStorage.getItem("${KEY}")||/^\\/admin/.test(location.pathname))document.documentElement.dataset.splash="done"}catch(e){}`;

export function SiteSplash() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const el = ref.current;
    if (!el || root.dataset.splash === 'done') return;

    let left = false;
    let minDone = false;
    let doneTimer = 0;

    const finish = () => {
      root.dataset.splash = 'done';
      try {
        sessionStorage.setItem(KEY, '1');
      } catch {}
    };
    const leave = () => {
      if (left) return;
      left = true;
      el.dataset.state = 'leaving';
      doneTimer = window.setTimeout(finish, LEAVE_MS);
    };
    const onLoad = () => {
      if (minDone) leave();
    };

    const minTimer = window.setTimeout(
      () => {
        minDone = true;
        if (document.readyState === 'complete') leave();
      },
      Math.max(0, MIN_MS - performance.now()),
    );
    const maxTimer = window.setTimeout(leave, Math.max(MIN_MS, MAX_MS - performance.now()));
    window.addEventListener('load', onLoad);

    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener('load', onLoad);
    };
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STYLE }} />
      <div id="yg-splash" ref={ref} aria-hidden="true">
        <img src="/logo-yg.png" alt="" width={560} height={232} fetchPriority="high" />
        <span className="yg-bar" />
      </div>
      <script dangerouslySetInnerHTML={{ __html: GUARD }} />
    </>
  );
}

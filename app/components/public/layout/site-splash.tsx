// app/components/public/layout/site-splash.tsx
import { useEffect, useRef } from 'react';

const MIN_MS = 1800;
const MAX_MS = 4500;
const SLIDE_MS = 950;
const LEAVE_MS = 1550;

const STYLE = `
#yg-splash{position:fixed;inset:0;z-index:100;touch-action:none;animation:yg-failsafe 0s linear 8s forwards}
html[data-splash="done"] #yg-splash{display:none}
#yg-splash .yg-red,#yg-splash .yg-white{position:absolute;inset:0}
#yg-splash .yg-red{background:#c8202e}
#yg-splash .yg-white{display:grid;place-content:center;justify-items:center;gap:1.75rem;background:#fff}
#yg-splash img{height:4.5rem;width:auto;animation:yg-logo 1s cubic-bezier(.16,1,.3,1) backwards}
#yg-splash .yg-bar{height:2px;width:7rem;overflow:hidden;border-radius:2px;background:#e3e1dd;animation:yg-in .7s .35s cubic-bezier(.16,1,.3,1) backwards}
#yg-splash .yg-bar::after{content:"";display:block;height:100%;background:#c8202e;transform:scaleX(.88);transform-origin:left;animation:yg-fill 2.4s .4s cubic-bezier(.22,1,.36,1) backwards}
#yg-splash[data-state="leaving"] img{opacity:0;transform:scale(1.06);transition:opacity .3s ease-out,transform .4s ease-out}
#yg-splash[data-state="leaving"] .yg-bar::after{transform:scaleX(1);transition:transform .25s ease-out}
#yg-splash[data-state="leaving"] .yg-bar{opacity:0;transition:opacity .2s .25s}
#yg-splash[data-state="leaving"] .yg-white{transform:translateY(-100%);transition:transform ${SLIDE_MS}ms cubic-bezier(.76,0,.24,1) .3s}
#yg-splash[data-state="leaving"] .yg-red{transform:translateY(-100%);transition:transform ${SLIDE_MS}ms cubic-bezier(.76,0,.24,1) .45s}
@keyframes yg-logo{from{opacity:0;transform:translateY(14px) scale(.96);clip-path:inset(0 100% 0 0)}to{opacity:1;transform:none;clip-path:inset(0 0 0 0)}}
@keyframes yg-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes yg-fill{from{transform:scaleX(0)}to{transform:scaleX(.88)}}
@keyframes yg-failsafe{to{visibility:hidden}}
@media (min-width:768px){#yg-splash img{height:5.5rem}#yg-splash .yg-bar{width:8rem}}
@media (prefers-reduced-motion:reduce){
#yg-splash img,#yg-splash .yg-bar,#yg-splash .yg-bar::after{animation:none}
#yg-splash .yg-red{display:none}
#yg-splash[data-state="leaving"] img,#yg-splash[data-state="leaving"] .yg-bar{transition:none}
#yg-splash[data-state="leaving"] .yg-white{transform:none;opacity:0;transition:opacity .3s}
}`;

const GUARD = `try{if(/^\\/admin/.test(location.pathname))document.documentElement.dataset.splash="done"}catch(e){}`;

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
        <div className="yg-red" />
        <div className="yg-white">
          <img src="/logo-yg.png" alt="" width={560} height={232} fetchPriority="high" />
          <span className="yg-bar" />
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: GUARD }} />
    </>
  );
}

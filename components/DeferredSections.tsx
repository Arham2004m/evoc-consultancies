'use client';

import { useEffect } from 'react';

// globals.css leaves the layout of off-screen sections until later (content-visibility), which
// keeps loading fast on phones. On the visitor's first touch, scroll or key press this finishes
// them one per idle moment. A click on an in-page link finishes them all at once, because the
// jump needs every section's real height.
// It also marks the page as settled, which lets the decorative animations start.
const FIRST_SIGNS = ['pointerdown', 'pointermove', 'touchstart', 'wheel', 'scroll', 'keydown'];

export function DeferredSections() {
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main > section'));
    const canIdle = 'requestIdleCallback' in window;
    const whenIdle = (run: () => void, timeout: number) =>
      canIdle ? window.requestIdleCallback(run, { timeout }) : window.setTimeout(run, 50);
    let id = 0;

    const finishOne = () => {
      const section = sections.shift();
      if (!section) return;
      section.style.contentVisibility = 'visible';
      id = whenIdle(finishOne, 250);
    };
    const begin = () => {
      for (const type of FIRST_SIGNS) window.removeEventListener(type, begin);
      finishOne();
    };
    const onClick = (event: MouseEvent) => {
      if (!(event.target as Element).closest('a[href^="#"]')) return;
      for (const section of sections.splice(0)) section.style.contentVisibility = 'visible';
    };
    for (const type of FIRST_SIGNS) window.addEventListener(type, begin, { passive: true });
    document.addEventListener('click', onClick, { capture: true });

    const settle = () => {
      whenIdle(() => {
        document.documentElement.setAttribute('data-settled', '');
        window.dispatchEvent(new Event('page-settled'));
      }, 2000);
    };
    if (document.readyState === 'complete') settle();
    else window.addEventListener('load', settle, { once: true });

    return () => {
      if (canIdle) window.cancelIdleCallback(id);
      else clearTimeout(id);
      for (const type of FIRST_SIGNS) window.removeEventListener(type, begin);
      document.removeEventListener('click', onClick, { capture: true });
      window.removeEventListener('load', settle);
    };
  }, []);

  return null;
}

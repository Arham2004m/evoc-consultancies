'use client';

import { useEffect } from 'react';

// Matches the reference site: Lenis smooth scrolling, plus a scroll-scrubbed reveal
// (fade in and rise 4rem, power2.inOut, from "top 100%" to "top 60%", smoothed over ~1s).
// Performance: starts once the page has settled, only follows blocks near the viewport, reads
// all positions before writing any style, and its frame loop sleeps whenever nothing is moving.
const TARGETS = 'main .section-head, main li, main figure, main details, main form, main [data-reveal]';
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2); // power2.inOut
const clamp = (n: number) => Math.min(1, Math.max(0, n));

type Item = { el: HTMLElement; shown: number };

export function Motion() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let cancelled = false;
    let cleanup = () => {};

    const start = async () => {
      // Touch screens already scroll smoothly on their own, so they never download Lenis.
      const Lenis = window.matchMedia('(pointer: fine)').matches ? (await import('lenis')).default : null;
      if (cancelled) return;

      const all = Array.from(document.querySelectorAll<HTMLElement>(TARGETS));
      const inside = new Set<Element>();
      for (const el of all) for (const child of el.querySelectorAll(TARGETS.replaceAll('main ', ''))) inside.add(child);
      const items = new Map<Element, Item>();
      for (const el of all) {
        if (!inside.has(el) && !el.closest('[data-motion-skip]')) items.set(el, { el, shown: -1 });
      }

      const near = new Set<Item>();
      const rise = 4 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
      let frame = 0;
      let last = 0;

      const tick = (time: number) => {
        const dt = Math.min(0.1, (time - last) / 1000);
        last = time;
        const vh = window.innerHeight;
        const k = 1 - Math.exp(-dt / 0.35); // ~1s of scrub smoothing
        const targets = Array.from(near, (item) => {
          // The block's own offset is taken off, so its movement never feeds back into its position.
          const offset = item.shown < 0 ? 0 : (1 - easeInOut(item.shown)) * rise;
          return [item, clamp((vh - item.el.getBoundingClientRect().top + offset) / (vh * 0.4))] as const;
        });
        let moving = false;
        for (const [item, target] of targets) {
          if (item.shown === target) continue;
          item.shown = item.shown < 0 ? target : item.shown + (target - item.shown) * k;
          if (Math.abs(target - item.shown) < 0.001) item.shown = target;
          else moving = true;
          const e = easeInOut(item.shown);
          item.el.style.opacity = e >= 1 ? '' : String(e);
          item.el.style.transform = e >= 1 ? '' : `translate3d(0, ${(1 - e) * rise}px, 0)`;
        }
        frame = moving ? requestAnimationFrame(tick) : 0;
      };
      const wake = () => {
        if (frame) return;
        last = performance.now();
        frame = requestAnimationFrame(tick);
      };

      const io = new IntersectionObserver(
        (entries) => {
          for (const { target, isIntersecting, boundingClientRect } of entries) {
            const item = items.get(target)!;
            if (isIntersecting) near.add(item);
            else {
              near.delete(item);
              // Left above the screen: make sure it is fully shown.
              if (boundingClientRect.top < 0 && item.shown !== 1) {
                item.shown = 1;
                item.el.style.opacity = '';
                item.el.style.transform = '';
              }
            }
          }
          wake();
        },
        { rootMargin: '25% 0px 50% 0px' },
      );
      for (const el of items.keys()) io.observe(el);

      const lenis = Lenis && new Lenis({ autoRaf: true, anchors: true });
      window.addEventListener('scroll', wake, { passive: true });
      window.addEventListener('resize', wake);

      cleanup = () => {
        cancelAnimationFrame(frame);
        io.disconnect();
        window.removeEventListener('scroll', wake);
        window.removeEventListener('resize', wake);
        lenis?.destroy();
        for (const { el } of items.values()) {
          el.style.opacity = '';
          el.style.transform = '';
        }
      };
    };

    // Once DeferredSections marks the page as settled, so it never competes with loading.
    const run = () => void start();
    if (document.documentElement.hasAttribute('data-settled')) run();
    else window.addEventListener('page-settled', run, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener('page-settled', run);
      cleanup();
    };
  }, []);

  return null;
}

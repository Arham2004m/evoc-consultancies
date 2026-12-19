'use client';

import { useEffect } from 'react';

// The stat cards start as a tilted stack sitting inside the headline gap and fan out into a
// full-width row as the first screen scrolls away. Scroll-scrubbed with ~0.25s smoothing.
// Also drives the fade of the intro text and the parallax of the background graphics via
// CSS variables on the hero root. Does nothing when the user prefers reduced motion; the CSS
// then shows the plain layout.
// Performance: the page is only measured on load and resize, never per frame, and the loop only
// runs while scrolling. The idle sway of the stack is a CSS animation, off the main thread.
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

export function HeroMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('[data-hero]');
    const first = root?.firstElementChild as HTMLElement | null;
    const gap = root?.querySelector<HTMLElement>('[data-hero-gap]');
    const list = root?.querySelector<HTMLElement>('[data-hero-cards]');
    if (!root || !first || !gap || !list) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cards = Array.from(list.children) as HTMLElement[];
    const mid = (cards.length - 1) / 2;

    let frame = 0;
    let shown = -1;
    let visible = true;
    let last = performance.now();
    let heroHeight = 1;
    let start: { dx: number; dy: number; scale: number }[] = [];

    // Distance from each card's place in the row to its place in the headline.
    const measure = () => {
      heroHeight = first.offsetHeight;
      const g = gap.getBoundingClientRect();
      const l = list.getBoundingClientRect();
      start = cards.map((card, i) => {
        const w = card.offsetWidth;
        const h = card.offsetHeight;
        const scale = Math.min(1, (g.width * 0.7) / w, g.height / h);
        return {
          dx: g.left + g.width / 2 - (l.left + card.offsetLeft + w / 2) + (i - mid) * w * scale * 0.2,
          dy: g.top + g.height / 2 - (l.top + card.offsetTop + h / 2),
          scale,
        };
      });
    };

    const tick = (time: number) => {
      const dt = Math.min(0.1, (time - last) / 1000);
      last = time;
      const target = clamp(window.scrollY / (heroHeight * 0.85));
      const before = shown;
      shown = shown < 0 ? target : shown + (target - shown) * (1 - Math.exp(-dt / 0.25));
      if (Math.abs(target - shown) < 0.0005) shown = target;
      const away = 1 - easeInOut(shown);

      cards.forEach((card, i) => {
        const { dx, dy, scale } = start[i];
        card.style.transform = away
          ? `translate3d(${dx * away}px, ${dy * away}px, 0) rotate(${(i - mid) * 9 * away}deg) scale(${1 - (1 - scale) * away})`
          : '';
      });
      if (shown !== before) {
        root.style.setProperty('--away', String(away));
        root.style.setProperty('--p', String(shown * heroHeight));
        root.style.setProperty('--cue', String(1 - clamp(shown * 6)));
        root.style.setProperty('--lead', String(1 - clamp(shown * 2.2)));
        root.toggleAttribute('data-landed', !away);
      }
      frame = visible && shown !== target ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (frame || !visible) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const remeasure = () => { measure(); wake(); };

    cards.forEach((card, i) => { card.style.zIndex = String(cards.length - Math.abs(i - mid)); });
    measure();
    wake();
    root.setAttribute('data-ready', '');

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      root.toggleAttribute('data-offscreen', !visible);
      wake();
    });
    io.observe(root);
    // Also fires when the web font arrives and changes the headline's size.
    const ro = new ResizeObserver(remeasure);
    ro.observe(gap.parentElement!);
    ro.observe(list);
    ro.observe(first);
    window.addEventListener('scroll', wake, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('scroll', wake);
      root.removeAttribute('data-ready');
      for (const card of cards) { card.style.transform = ''; card.style.zIndex = ''; }
    };
  }, []);

  return null;
}

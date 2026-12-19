'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import wordmark from '@/assets/evoc-wordmark-clear.png';
import { cta, nav, site } from '@/content/site';
import styles from './Header.module.css';

export function Header() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState('');
  const close = () => setOpen(false);

  // Marks the menu link of the section in the middle of the screen.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          const href = `#${target.id}`;
          if (isIntersecting) setCurrent(href);
          else setCurrent((was) => (was === href ? '' : was));
        }
      },
      { rootMargin: '-45% 0px -54% 0px' },
    );
    for (const { href } of nav) {
      const section = document.querySelector(href);
      if (section) io.observe(section);
    }
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    const wide = window.matchMedia('(min-width: 60rem)');
    const onWide = () => setOpen(false);
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    document.documentElement.style.overflow = 'hidden'; // The page stays put behind the open menu.
    return () => {
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  return (
    <header className={styles.header}>
      <div className={`wrap ${styles.bar}`}>
        <a href="#main" className={styles.brand} onClick={close}>
          <Image src={wordmark} alt={site.name} width={107} height={36} loading="eager" className={styles.logo} />
        </a>
        <button type="button" className={styles.toggle} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="site-menu" className={styles.menu} data-open={open} aria-label="Main">
          {nav.map((item) => (
            <a key={item.href} href={item.href} aria-current={current === item.href ? 'location' : undefined} onClick={close}>{item.label}</a>
          ))}
          <a href={cta.href} className={`button ${styles.cta}`} onClick={close}>{cta.label}</a>
        </nav>
      </div>
    </header>
  );
}

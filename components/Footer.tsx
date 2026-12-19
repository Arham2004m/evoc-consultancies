import { hero, nav, site } from '@/content/site';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="wrap">
        <p className={styles.tagline}>
          {(hero.headline.match(/[^.]+\./g) ?? [hero.headline]).map((line) => <span key={line}>{line.trim()} </span>)}
        </p>
        <div className={styles.base}>
          <p>© {new Date().getFullYear()} {site.name}</p>
          <nav aria-label="Footer" className={styles.links}>
            {nav.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
          </nav>
        </div>
      </div>
    </footer>
  );
}

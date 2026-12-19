import { banner } from '@/content/site';
import styles from './CtaBanner.module.css';

export function CtaBanner() {
  return (
    <section className={styles.outer} aria-label="Ratings and reach">
      <div className={`wrap ${styles.banner}`} data-reveal>
        <p className={styles.rating}>
          <strong>{banner.rating.value}</strong>
          <span>{banner.rating.label}<br />{banner.rating.note}</span>
        </p>
        <p className={styles.trusted}>
          <span>{banner.trusted.label}</span>
          <strong>{banner.trusted.places}</strong>
        </p>
      </div>
    </section>
  );
}

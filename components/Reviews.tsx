import { reviews } from '@/content/site';
import styles from './Reviews.module.css';

const STAR = 'M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.9l-6.4 3.5L7 14.3l-5.3-5 7.2-.9z';

// Five stars, filled to the exact score. Two layers: grey below, lime on top cut to width.
function Stars({ value, className }: { value: number; className?: string }) {
  const row = (
    <svg viewBox="0 0 128 24" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((n) => <path key={n} d={STAR} transform={`translate(${n * 26})`} />)}
    </svg>
  );
  return (
    <span className={`${styles.stars} ${className ?? ''}`} role="img" aria-label={`${value} out of 5 stars`}>
      {row}
      <span className={styles.lit} style={{ clipPath: `inset(0 ${100 - value * 20}% 0 0)` }}>{row}</span>
    </span>
  );
}

export function Reviews() {
  if (!reviews.items.length) return null;

  return (
    <section id="reviews" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>{reviews.heading}</h2>
          <div>
            <p>{reviews.intro}</p>
            {reviews.sample && <p className="sample">Sample content for testing</p>}
          </div>
        </div>
        <div className={styles.layout}>
          <div className={styles.summary} data-reveal>
            <div className={styles.total}>
              <strong>{reviews.score}</strong>
              <Stars value={reviews.score} className={styles.big} />
              <span>{reviews.count}</span>
            </div>
            <ul className={styles.bars} aria-label="Share of reviews by star rating">
              {reviews.breakdown.map(({ stars, share }) => (
                <li key={stars}>
                  <span aria-hidden="true">{stars}</span>
                  <span className={styles.track} role="img" aria-label={`${stars} stars: ${share}%`}>
                    <span style={{ width: `${share}%` }} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <ul className={styles.list}>
            {reviews.items.map((item) => (
              <li key={item.name} className={styles.review}>
                <div className={styles.person}>
                  <span className={styles.avatar} aria-hidden="true">{item.name[0]}</span>
                  <p><strong>{item.name}</strong><br />{item.about}</p>
                </div>
                <p className={styles.meta}><Stars value={item.stars} /> {item.when}</p>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

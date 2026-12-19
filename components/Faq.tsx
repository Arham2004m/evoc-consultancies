import { faq } from '@/content/site';
import styles from './Faq.module.css';

export function Faq() {
  return (
    <section id="faq" className={`section ${styles.section}`}>
      <div className={`wrap ${styles.layout}`}>
        <div className="section-head">
          <h2>{faq.heading}</h2>
        </div>
        <div className={styles.list}>
          {faq.items.map((item) => (
            <details key={item.q} name="faq" className={styles.item}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

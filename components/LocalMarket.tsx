import { local } from '@/content/site';
import styles from './LocalMarket.module.css';

export function LocalMarket() {
  return (
    <section className={`section ${styles.section}`}>
      <div className={`wrap ${styles.layout}`}>
        <div data-reveal>
          <h2 className={styles.heading}>{local.heading}</h2>
          {local.paragraphs.map((text) => <p key={text} className={styles.text}>{text}</p>)}
        </div>
        <div className={styles.map} data-reveal>
          <p className={styles.centre}>{local.centre}</p>
          <ul className={styles.channels}>
            {local.channels.map((channel) => (
              <li key={channel.name}>
                <strong>{channel.name}</strong>
                <span>{channel.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

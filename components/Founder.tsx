import Image from 'next/image';
import background from '@/assets/gym-interior-stock.jpg';
import { founder } from '@/content/site';
import styles from './Founder.module.css';

export function Founder() {
  return (
    <section className={styles.section} aria-label={`A word from ${founder.name}`}>
      <Image src={background} alt="" fill sizes="100vw" quality={60} className={styles.background} />
      <figure className={`wrap ${styles.content}`}>
        <span className={styles.mark} aria-hidden="true">“</span>
        <blockquote>{founder.quote}</blockquote>
        <figcaption>
          <span className={styles.avatar} aria-hidden="true">{founder.name[0]}</span>
          <span><strong>{founder.name}</strong><br />{founder.role}</span>
        </figcaption>
      </figure>
    </section>
  );
}

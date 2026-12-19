import Image, { type StaticImageData } from 'next/image';
import dumbbells from '@/assets/clients/dumbbells.jpg';
import cardio from '@/assets/clients/treadmills.jpg';
import floor from '@/assets/clients/weights-floor.jpg';
import { testimonials } from '@/content/site';
import styles from './Testimonials.module.css';

// One photo per client, keyed by id. Alt text is empty because the gym's name is beside it.
const photos: Record<string, StaticImageData> = { floor, cardio, dumbbells };

export function Testimonials() {
  if (!testimonials.items.length) return null;

  return (
    <section id="testimonials" className={`section ${styles.section}`}>
      <div className="wrap">
        <div className="section-head">
          <h2>{testimonials.heading}</h2>
          <div>
            <p>{testimonials.intro}</p>
            {testimonials.sample && <p className="sample">Sample content for testing</p>}
          </div>
        </div>
        {/* Focusable so keyboard users can scroll the row on small screens. */}
        <ul className={styles.cards} tabIndex={0} aria-label={testimonials.heading} data-scroller>
          {testimonials.items.map((item) => (
            <li key={item.id} className={styles.card}>
              <div className={styles.media}>
                <Image src={photos[item.id]} alt="" fill sizes="(min-width: 84rem) 26rem, (min-width: 60rem) 31vw, 84vw" className={styles.photo} />
                <div className={styles.client}>
                  <h3>{item.gym}</h3>
                  <p>{item.city}</p>
                </div>
              </div>
              <figure>
                <blockquote>{item.quote}</blockquote>
                <figcaption><strong>{item.name}</strong><br />{item.role}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import Image, { type StaticImageData } from 'next/image';
import reception from '@/assets/gyms/1000-reception.jpg';
import floor1000 from '@/assets/gyms/1000-floor.jpg';
import centre from '@/assets/gyms/1000-training-centre.jpg';
import floor300 from '@/assets/gyms/300-floor.jpg';
import dumbbells from '@/assets/gyms/350-dumbbells.jpg';
import exterior from '@/assets/gyms/500-exterior.jpg';
import hall from '@/assets/gyms/500-hall.jpg';
import team from '@/assets/gyms/600-team.jpg';
import { cta, results } from '@/content/site';
import type { CSSProperties } from 'react';
import styles from './Gallery.module.css';

// The member count is printed on each photo, so photos are never cropped. Instead, every row is
// made of photos whose widths are set from their proportions, so they share one height and
// both edges line up. `order` is the phone order (rows of two); the list order is for wide screens.
const TILE = 1.2; // Proportions of the "your gym next" tile on wide screens.
type Photo = { src: StaticImageData; alt: string; order: number };
const rows: Photo[][] = [
  [
    { src: reception, order: 1, alt: 'Fitness First reception desk. Scaled to 1000+ members.' },
    { src: floor300, order: 3, alt: 'Plate-loaded machines in a long gym hall. Scaled to 300+ members.' },
    { src: hall, order: 2, alt: 'High-ceilinged training hall with weight machines. Scaled to 500+ members.' },
  ],
  [
    { src: team, order: 4, alt: 'Two people standing on a gym floor. Scaled to 600+ members.' },
    { src: exterior, order: 8, alt: 'Snap Fitness club above a shopping street at night. Scaled to 500+ members.' },
    { src: floor1000, order: 5, alt: 'Busy strength floor at Fitness Cartel. Scaled to 1000+ members.' },
  ],
  [
    { src: centre, order: 6, alt: 'Two people at a Hammer Strength training centre sign. Scaled to 1000+ members.' },
    { src: dumbbells, order: 7, alt: 'Dumbbell rack and bench. Scaled to 350+ members.' },
  ],
];

const ratio = ({ src }: Photo) => src.width / src.height;
const all = rows.flat();
const byOrder = [...all].sort((a, b) => a.order - b.order);

const photos = rows.flatMap((row, r) => {
  const wide = row.reduce((sum, photo) => sum + ratio(photo), r === rows.length - 1 ? TILE : 0);
  return row.map((photo) => {
    const pair = byOrder.filter(({ order }) => Math.ceil(order / 2) === Math.ceil(photo.order / 2));
    const narrow = pair.reduce((sum, other) => sum + ratio(other), 0);
    return { ...photo, wide: ratio(photo) / wide, narrow: ratio(photo) / narrow };
  });
});
const lastRow = rows[rows.length - 1].reduce((sum, photo) => sum + ratio(photo), TILE);
const share = (wide: number, narrow: number, order: number) =>
  ({ '--wide': wide.toFixed(5), '--narrow': narrow.toFixed(5), '--order': order }) as CSSProperties;

export function Gallery() {
  return (
    <section id="results" className={`section ${styles.results}`}>
      <div className="wrap">
        <div className="section-head">
          <h2>{results.heading}</h2>
          <p>{results.intro}</p>
        </div>
        <ul className={styles.grid}>
          {photos.map((photo) => (
            <li key={photo.src.src} style={share(photo.wide, photo.narrow, photo.order)}>
              <Image
                src={photo.src}
                alt={photo.alt}
                sizes={`(min-width: 84rem) ${Math.ceil(photo.wide * 78)}rem, (min-width: 48rem) ${Math.ceil(photo.wide * 92)}vw, ${Math.ceil(photo.narrow * 92)}vw`}
                className={styles.photo}
              />
            </li>
          ))}
          <li className={styles.next} style={share(TILE / lastRow, 1, 9)}>
            <a href={cta.href} className={styles.tile}>
              <strong>{results.tile.title}</strong>
              <span>{results.tile.text}</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

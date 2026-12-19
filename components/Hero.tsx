import Image from 'next/image';
import { cta, hero } from '@/content/site';
import bg from '@/assets/hero-bg.webp';
import { HeroMotion } from './HeroMotion';
import styles from './Hero.module.css';

// The last sentence of the headline is split so the card stack can sit in the gap
// ("Every [cards] month."). Screen readers read the full headline.
function splitHeadline(text: string) {
  const sentences = text.match(/[^.]+\./g) ?? [text];
  const last = sentences.pop() ?? '';
  const [before, ...after] = last.trim().split(' ');
  return { top: sentences.map((line) => line.trim()), before, after: after.join(' ') };
}

// Decorative gym vectors. Purely visual, hidden from assistive tech.
function Decor() {
  return (
    <div className={styles.deco} aria-hidden="true">
      <svg className={styles.dumbbell} viewBox="0 0 120 120"><path d="M16 44v32M28 34v52M92 34v52M104 44v32M28 60h64M8 60h8M104 60h8" /></svg>
      <svg className={styles.kettle} viewBox="0 0 120 120"><path d="M34 108h52a36 36 0 1 0-52 0z" /><path d="M40 54V28a8 8 0 0 1 8-8h24a8 8 0 0 1 8 8v26" /><path d="M44 82a18 18 0 0 1 8-14" opacity=".5" /></svg>
      <svg className={styles.plate} viewBox="0 0 120 120"><g><circle cx="60" cy="60" r="52" stroke="#fff" opacity=".25" /><circle cx="60" cy="60" r="34" stroke="#fff" opacity=".25" /><circle cx="60" cy="60" r="10" /><path d="M60 8v10M60 102v10M8 60h10M102 60h10" /></g></svg>
      <svg className={styles.bolt} viewBox="0 0 120 120"><path className={styles.fill} d="M68 4 24 68h32l-8 48 50-70H64z" /></svg>
      <svg className={styles.watch} viewBox="0 0 120 120"><circle cx="60" cy="68" r="36" stroke="#fff" opacity=".25" /><path d="M50 14h20M60 14v18M60 68V46M94 40l8-8" /></svg>
      <svg className={styles.spark} viewBox="0 0 120 120"><path className={styles.fill} d="M60 2C64 40 80 56 118 60 80 64 64 80 60 118 56 80 40 64 2 60 40 56 56 40 60 2Z" /></svg>
      <div className={styles.pulse}><svg viewBox="0 0 300 80"><path d="M3 40h93l14-30 22 62 18-46 12 14h135" /></svg></div>
    </div>
  );
}

export function Hero() {
  const { top, before, after } = splitHeadline(hero.headline);
  return (
    <section className={styles.root} data-hero data-motion-skip>
      <div className={styles.hero}>
        <div className={styles.bg} aria-hidden="true">
          <Image src={bg} alt="" fill loading="eager" sizes="100vw" quality={60} className={styles.photo} />
        </div>
        <Decor />
        <h1 className={styles.headline}>
          {top.map((line) => <span key={line} className={styles.line}>{line} </span>)}
          <span className={styles.line}>
            {before} <span className={styles.gap} data-hero-gap aria-hidden="true" /> {after}
          </span>
        </h1>
        <p className={styles.lead}>{hero.intro}</p>
        <a href={cta.href} className={`button ${styles.cta}`}>{cta.label}</a>
        <p className={styles.cue} aria-hidden="true"><span>&darr;</span> {hero.scrollCue}</p>
      </div>

      <div className={styles.row}>
        <ul className={styles.cards} data-hero-cards>
          {hero.cards.map((card) => (
            <li key={card.value} className={styles.slot}>
              <div className={styles.card}>
                <strong>{card.value}</strong>
                <span>{card.text}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <HeroMotion />
    </section>
  );
}

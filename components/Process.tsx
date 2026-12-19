import Image from 'next/image';
import expansion from '@/assets/steps/4-revenue.webp';
import marketing from '@/assets/steps/1-marketing.webp';
import retention from '@/assets/steps/3-retention.png';
import sales from '@/assets/steps/2-sales.webp';
import { cta, process_ } from '@/content/site';
import styles from './Process.module.css';

// One photo per stage, keyed by step id. Alt text is empty because the headings carry the meaning.
const photos: Record<string, typeof marketing> = { leads: marketing, sales, retention, expansion };
const KPI = 'KPI: '; // Points that start with this are shown apart from the list, as what we measure.

export function Process() {
  return (
    <section id="process" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>{process_.heading}</h2>
          <p>{process_.intro}</p>
        </div>
        <ol className={styles.steps}>
          {process_.steps.map((step) => {
            const kpi = step.points.find((point) => point.startsWith(KPI));
            return (
              <li key={step.id} className={styles.step}>
                <div className={styles.media}>
                  <Image src={photos[step.id]} alt="" fill sizes="(min-width: 84rem) 33rem, (min-width: 60rem) 40vw, 92vw" className={styles.photo} />
                </div>
                <div className={styles.body}>
                  <h3>{step.title}</h3>
                  <p className={styles.summary}>{step.summary}</p>
                  <ul className={styles.points}>
                    {step.points.filter((point) => point !== kpi).map((point) => <li key={point}>{point}</li>)}
                  </ul>
                  {kpi && <p className={styles.kpi}><strong>KPI</strong> {kpi.slice(KPI.length)}</p>}
                  <a href={cta.href} className={styles.link}>{step.action}</a>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

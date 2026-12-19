import { contact, founder, site } from '@/content/site';
import { ContactForm } from './ContactForm';
import styles from './Contact.module.css';

export function Contact() {
  const { phone, email } = site.contact;

  return (
    <section id="contact" className={`section on-light ${styles.section}`}>
      <div className={`wrap ${styles.layout}`}>
        <div className={styles.copy} data-reveal>
          <div>
            <h2>{contact.heading}</h2>
            <p className={styles.intro}>{contact.intro}</p>
            {(phone || email) && (
              <ul className={styles.details}>
                {phone && <li><a href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a></li>}
                {email && <li><a href={`mailto:${email}`}>{email}</a></li>}
              </ul>
            )}
          </div>
          <p className={styles.person}>
            <span className={styles.avatar} aria-hidden="true">{founder.name[0]}</span>
            <span><strong>{founder.name}</strong><br />{founder.role}</span>
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

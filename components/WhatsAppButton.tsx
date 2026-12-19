import { site } from '@/content/site';
import styles from './WhatsAppButton.module.css';

export function WhatsAppButton() {
  const number = site.contact.whatsapp;
  if (!number) return null;

  return (
    <a className={styles.button} href={`https://wa.me/${number}`} target="_blank" rel="noopener noreferrer">
      WhatsApp us
    </a>
  );
}

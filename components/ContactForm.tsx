'use client';

import { useState, type FormEvent } from 'react';
import { emptyLead, submitLead, validateLead, type LeadErrors, type LeadField } from '@/lib/lead';
import styles from './ContactForm.module.css';

type FieldConfig = {
  name: LeadField;
  label: string;
  type?: 'text' | 'tel' | 'email' | 'textarea';
  autoComplete?: string;
  optional?: boolean;
  wide?: boolean; // Takes the full row on wide screens.
};

// Add a field here and to the Lead type in lib/lead.ts.
const fields: FieldConfig[] = [
  { name: 'name', label: 'Your name', autoComplete: 'name' },
  { name: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', optional: true },
  { name: 'gymName', label: 'Gym name', autoComplete: 'organization' },
  { name: 'city', label: 'City', autoComplete: 'address-level2', wide: true },
  { name: 'message', label: 'What would you like help with?', type: 'textarea', optional: true, wide: true },
];

const endpoint = process.env.NEXT_PUBLIC_LEAD_ENDPOINT ?? '';

const messages = {
  sent: 'Enquiry sent. We will be in touch.',
  'not-configured': 'Your enquiry was not sent. Online enquiries are not open yet.',
  failed: 'Your enquiry was not sent. Check your connection and try again.',
};

export function ContactForm() {
  const [errors, setErrors] = useState<LeadErrors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | keyof typeof messages>('idle');

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get('website')) return; // Hidden field that only bots fill in.

    const lead = { ...emptyLead };
    for (const { name } of fields) lead[name] = String(data.get(name) ?? '').trim();

    const found = validateLead(lead);
    setErrors(found);
    const firstInvalid = fields.find(({ name }) => found[name]);
    if (firstInvalid) {
      setStatus('idle');
      form.querySelector<HTMLElement>(`[name="${firstInvalid.name}"]`)?.focus();
      return;
    }

    setStatus('sending');
    const result = await submitLead(lead, endpoint);
    if (result.ok) form.reset();
    setStatus(result.ok ? 'sent' : result.reason);
  }

  return (
    // method="post" keeps personal details out of the URL if scripts have not loaded yet.
    <form className={styles.form} method="post" noValidate onSubmit={onSubmit}>
      {fields.map(({ name, label, type = 'text', autoComplete, optional, wide }) => {
        const id = `lead-${name}`;
        const shared = {
          id,
          name,
          autoComplete,
          required: !optional,
          'aria-invalid': Boolean(errors[name]),
          'aria-describedby': errors[name] ? `${id}-error` : undefined,
        };

        return (
          <div key={name} className={wide ? styles.wide : undefined}>
            <label htmlFor={id}>{label}{optional && ' (optional)'}</label>
            {type === 'textarea'
              ? <textarea {...shared} rows={4} maxLength={1000} />
              : <input {...shared} type={type} maxLength={120} />}
            {errors[name] && <p id={`${id}-error`} className={styles.error}>{errors[name]}</p>}
          </div>
        );
      })}
      <input className={styles.trap} name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className={styles.wide}>
        <button type="submit" className="button" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending enquiry' : 'Send enquiry'}
        </button>
        <p role="status" className={styles.status}>
          {status !== 'idle' && status !== 'sending' && messages[status]}
        </p>
      </div>
    </form>
  );
}

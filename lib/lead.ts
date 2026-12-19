export type Lead = {
  name: string;
  phone: string;
  email: string;
  gymName: string;
  city: string;
  message: string;
};

export type LeadField = keyof Lead;
export type LeadErrors = Partial<Record<LeadField, string>>;
export type SubmitResult = { ok: true } | { ok: false; reason: 'not-configured' | 'failed' };

export const emptyLead: Lead = { name: '', phone: '', email: '', gymName: '', city: '', message: '' };

export function validateLead(lead: Lead): LeadErrors {
  const errors: LeadErrors = {};
  const phone = lead.phone.replace(/[\s()+-]/g, '');

  if (!lead.name.trim()) errors.name = 'Enter your name.';
  if (!/^\d{10,15}$/.test(phone)) errors.phone = 'Enter a phone number with 10 to 15 digits.';
  if (lead.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email.trim())) {
    errors.email = 'Check the email address, for example name@gym.com.';
  }
  if (!lead.gymName.trim()) errors.gymName = 'Enter your gym’s name.';
  if (!lead.city.trim()) errors.city = 'Enter your city.';

  return errors;
}

// The server that receives this must validate again; browser checks can be bypassed.
export async function submitLead(
  lead: Lead,
  endpoint: string,
  send: typeof fetch = fetch,
): Promise<SubmitResult> {
  if (!endpoint) return { ok: false, reason: 'not-configured' };
  try {
    const response = await send(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(10_000),
    });
    return response.ok ? { ok: true } : { ok: false, reason: 'failed' };
  } catch {
    return { ok: false, reason: 'failed' };
  }
}

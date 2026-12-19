import { faq, founder, site } from '@/content/site';

// Machine-readable facts for search engines and AI tools. Only repeats what the page says.
// Ratings are left out on purpose: search engines reject self-published review scores.
const { phone, email } = site.contact;
const data = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': `${site.url}/#business`,
      name: site.name,
      url: site.url,
      slogan: site.title,
      description: site.description,
      areaServed: { '@type': 'Country', name: 'India' },
      founder: { '@type': 'Person', name: founder.name, jobTitle: founder.role },
      ...(phone && { telephone: phone }),
      ...(email && { email }),
    },
    {
      '@type': 'FAQPage',
      '@id': `${site.url}/#faq`,
      mainEntity: faq.items.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ],
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

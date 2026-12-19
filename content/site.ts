// Every word and contact detail on the page lives here. Edit this file, not the components.
// Copy marked DRAFT was written for layout and should be replaced with the Miro board text.

export const site = {
  name: 'EVOC Consultancies',
  title: 'More members. Less churn. Every month.',
  description:
    'Consulting for gym owners in India: local lead generation, enquiry follow-up, sales and member retention.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  contact: {
    // Leave a value empty to hide it everywhere.
    phone: '', // e.g. '+91 98765 43210'
    email: '', // e.g. 'hello@yourdomain.com'
    whatsapp: '', // digits only with country code, e.g. '919876543210'
  },
};

export const cta = { label: 'Book a consultation', href: '#contact' };

// Board text: tagline "More members. Less churn. Every month." (first words of the heading are cut off in the export - confirm).
export const hero = {
  scrollCue: 'Scroll for more',
  headline: 'More members. Less churn. Every month.',
  intro:
    'We help gym owners in India bring in local enquiries, turn them into memberships and keep those members coming back.',
  cards: [
    { value: '4%', text: 'Churn rate' },
    { value: '350+', text: 'Gyms trusted' },
    { value: '10x', text: 'Up to more growth' },
  ],
};

export const results = {
  heading: 'Gyms we scaled',
  intro: 'Membership numbers reached by gyms we have worked with.',
  tile: { title: 'Your gym next', text: 'Tell us where you are today.' },
};

// Board text is small in the export; confirm exact wording ("4.3 of total ratings", "342+ reviews across the globe").
export const banner = {
  rating: { value: '4.3', label: 'of total ratings', note: '342+ reviews across the globe' },
  trusted: { label: 'Trusted by', places: 'India, USA, Canada, UAE, Malaysia' },
};

export const process_ = {
  heading: 'How we do it',
  intro: 'A 4-way structure to grow a gym.',
  steps: [
    {
      id: 'leads',
      title: '1. Marketing & Lead Generation',
      summary: 'Get more customers',
      points: [
        'Instagram Reels and fitness content',
        'Meta Ads (Facebook and Instagram)',
        'Google Maps and local SEO',
        'Influencer and local partnerships',
        'Free 1-day or 3-day trial campaigns',
        'Referral campaigns',
        'KPI: Leads generated, cost per lead, enquiries',
      ],
      action: 'Get more customers',
    },
    {
      id: 'sales',
      title: '2. Sales & Conversion',
      summary: 'Convert leads into members',
      points: [
        'Dedicated sales executive',
        'WhatsApp and phone follow-ups',
        'Free fitness consultation',
        'Membership packages (monthly, quarterly, yearly)',
        'Couple and family memberships',
        'Limited-time joining offers',
        'KPI: Lead-to-membership conversion rate, revenue per sale',
      ],
      action: 'Convert more leads',
    },
    {
      id: 'retention',
      title: '3. Customer Retention & Experience',
      summary: 'Keep members for longer',
      points: [
        'Personalised workout plans',
        'Weekly progress tracking',
        'Monthly body transformation challenges',
        'Diet and nutrition guidance',
        'Member rewards and referral bonuses',
        'Automated renewal reminders',
        'KPI: Renewal rate, churn rate, member attendance',
      ],
      action: 'Keep more members',
    },
    {
      id: 'expansion',
      title: '4. Revenue Expansion & Scaling',
      summary: 'Increase business revenue',
      points: [
        'Personal training packages',
        'Group fitness and Zumba classes',
        'Nutrition and diet consultation',
        'Supplement and merchandise sales',
        'Corporate gym memberships',
        'Premium VIP memberships',
        'Second branch expansion',
      ],
      action: 'Grow revenue',
    },
  ],
};

// SAMPLE CONTENT, for testing the layout only. The people, gyms, quotes and star breakdown in
// `testimonials` and `reviews` are invented. Replace them with real, permitted ones before
// publishing, then set `sample` to false to remove the "Sample" note shown on the page.
// Empty a list and its section and menu link disappear.
export const testimonials = {
  heading: 'Clients and testimonials',
  intro: 'What gym owners say after working with us.',
  sample: true,
  items: [
    {
      id: 'floor',
      gym: 'Sample Strength Club',
      city: 'Pune',
      quote: 'We were getting enquiries and losing them. Now every call is followed up the same day, and the front desk knows exactly what to say.',
      name: 'Rohan M.',
      role: 'Owner',
    },
    {
      id: 'cardio',
      gym: 'Sample Fitness Studio',
      city: 'Hyderabad',
      quote: 'Renewals used to be guesswork. The reminders and progress check-ins gave members a reason to stay past the first three months.',
      name: 'Ayesha K.',
      role: 'Founder',
    },
    {
      id: 'dumbbells',
      gym: 'Sample Barbell House',
      city: 'Jaipur',
      quote: 'They looked at our locality before touching our ads. The trial offer finally brought in people who live close enough to join.',
      name: 'Vikram S.',
      role: 'Managing partner',
    },
  ],
};

export const reviews = {
  heading: 'Reviews',
  intro: 'Ratings from gym owners we have worked with.',
  sample: true,
  // Same score and count as the ratings strip (`banner`).
  score: 4.3,
  count: '342+ reviews',
  breakdown: [
    { stars: 5, share: 68 },
    { stars: 4, share: 14 },
    { stars: 3, share: 6 },
    { stars: 2, share: 5 },
    { stars: 1, share: 7 },
  ],
  items: [
    { name: 'Imran S.', about: 'Gym owner, Mumbai', stars: 5, when: '2 months ago', text: 'Clear plan from the first call. The team trained our sales staff and stayed with us until the new process became routine.' },
    { name: 'Neha P.', about: 'Studio owner, Bengaluru', stars: 5, when: '4 months ago', text: 'Supportive and professional. They explained every number in simple words, so I always knew what we were spending on ads and why.' },
    { name: 'Karan D.', about: 'Gym owner, Delhi', stars: 4, when: '7 months ago', text: 'Good experience overall. Lead quality improved a lot. Setting up the follow-up system took longer than we expected.' },
    { name: 'Farah A.', about: 'Gym manager, Lucknow', stars: 5, when: '11 months ago', text: 'Our members noticed the difference. Weekly progress tracking keeps them consistent, and renewals are much easier to talk about.' },
  ],
};

export const nav = [
  { label: 'Results', href: '#results' },
  { label: 'How we work', href: '#process' },
  ...(testimonials.items.length ? [{ label: 'Clients', href: '#testimonials' }] : []),
  ...(reviews.items.length ? [{ label: 'Reviews', href: '#reviews' }] : []),
  { label: 'FAQ', href: '#faq' },
];

export const founder = {
  quote: 'Turning empty floors into fully booked fitness spaces.',
  name: 'Nishant',
  role: 'Founder and CEO',
};

// DRAFT
export const local = {
  heading: 'We work across India. Your gym still grows locally.',
  paragraphs: [
    'A gym does not sell to a whole country. It sells to the people who can reach it before work, after work or on a Sunday morning.',
    'So each branch gets its own plan, based on its locality, competition, commute and audience.',
  ],
  centre: 'Your gym',
  channels: [
    { name: 'Google Search', text: 'People already looking for a gym nearby' },
    { name: 'Social media', text: 'A look inside before the first visit' },
    { name: 'Meta ads', text: 'Offers shown to people around you' },
    { name: 'Google Maps', text: 'Where nearby members compare options' },
  ],
};

// DRAFT
export const faq = {
  heading: 'Have a question?',
  items: [
    {
      q: 'What kind of gyms do you work with?',
      a: 'Independent gyms, fitness studios and multi-branch chains. The plan changes with your size and locality.',
    },
    {
      q: 'My gym has only just opened. Can you help?',
      a: 'Yes. A new gym usually starts with local visibility, a launch offer and a follow-up routine.',
    },
    {
      q: 'Do I need a website before we start?',
      a: 'No. A Google Business Profile and a working phone or WhatsApp number are enough to begin.',
    },
    {
      q: 'How soon will I see results?',
      a: 'It depends on your area, offer and follow-up. We agree what to measure first, then review it with you.',
    },
    {
      q: 'Who handles the enquiries?',
      a: 'Your team stays in charge of members. We set up the process and train the people who use it.',
    },
  ],
};

export const contact = {
  heading: 'Talk to us about your gym',
  intro: 'Send your details and the best number to reach you on.',
};

export interface Tier {
    id: string;
    name: string;
    monthly: number;
    annual: number;
    blurb: string;
    features: string[];
    stripeMonthly: string; // '' until Stripe links exist (Task 10)
    stripeAnnual: string;
    highlight?: boolean;
}

export interface Rebuild {
    price: number;
    blurb: string;
    stripeLink: string;
}

export const TIERS: Tier[] = [
    {
        id: 'starter', name: 'Starter', monthly: 49, annual: 450,
        blurb: 'Your business, finally online.',
        features: ['Bespoke website built for you', 'Hosting + SSL included', 'Google Business Profile setup', '2 rounds of edits per year'],
        stripeMonthly: '', stripeAnnual: '',
    },
    {
        id: 'growth', name: 'Growth', monthly: 99, annual: 900,
        blurb: 'Turn visitors into customers.',
        features: ['Everything in Starter', 'Booking & lead-capture forms', 'Monthly content edits', 'Automated Google review collection', 'Basic local SEO'],
        stripeMonthly: '', stripeAnnual: '', highlight: true,
    },
    {
        id: 'pro', name: 'Pro', monthly: 199, annual: 1800,
        blurb: 'Never miss another call.',
        features: ['Everything in Growth', 'AI missed-call receptionist (up to 250 min/mo)', 'Your own Renaissance CRM', 'Automated lead follow-up'],
        stripeMonthly: '', stripeAnnual: '',
    },
    {
        id: 'voice-pro', name: 'Voice Pro', monthly: 349, annual: 3150,
        blurb: 'A full-time AI front desk.',
        features: ['Everything in Pro', 'Full-time AI receptionist (up to 600 min/mo)', 'Appointment reminders', 'Priority support'],
        stripeMonthly: '', stripeAnnual: '',
    },
];

export const REBUILD: Rebuild = {
    price: 499,
    blurb: 'Already have hosting you like? We rebuild your site, you keep it. One-time fee — or free when you host with us on any plan.',
    stripeLink: '',
};

import { industries } from './industries';

// Site-wide settings. Fill in the [bracketed] values when you have them.
export const site = {
  name: 'NibblPay',
  tagline: 'Payments for the businesses other processors turn away.',
  description:
    'Accept debit card and ACH payments, send instant payouts, and verify every customer and bank account, all on one platform.',
  legalName: '[Legal company name]',
  supportEmail: 'info@nibblpay.com',
  applyUrl: 'https://onboarding.nibblpay.com/',
  docsUrl: 'https://api-docs.nibblpay.com/',
  // Shown as an announcement pill in the hero. Set to null to hide it.
  announcement: null as { label: string; text: string; href: string } | null,
};

export const nav = [
  { label: 'Products', href: '/products' },
  { label: 'Payment methods', href: '/payment-methods' },
  { label: 'Industries', href: '/industries' },
  { label: 'Developers', href: '/developers' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Company', href: '/about' },
];

// Placeholder stats: replace with real figures before launch, or remove.
export const stats = [
  { value: '[X days]', label: 'Typical time from application to approval' },
  { value: '[X sec]', label: 'Typical instant payout time' },
  { value: String(industries.length), label: 'Industries served' },
  { value: '24/7', label: 'Real-time payouts, including weekends' },
];


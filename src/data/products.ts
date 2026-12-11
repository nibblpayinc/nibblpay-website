// The four core services. Every product page, nav entry, footer link and homepage card comes from this list.
// To add a service, add an entry here. Its page appears at /products/<slug>.

import type { MethodKey } from './methods';

export type Product = {
  slug: string;
  name: string;
  tag: string;
  short: string;
  bullets: string[];
  headline: string;
  intro: string;
  methods: { key: MethodKey; note: string }[];
  benefits: { title: string; body: string }[];
  steps: { title: string; body: string }[];
  options?: { name: string; detail: string; price: string }[];
  demo: 'checkout' | 'payout' | 'identity' | 'account';
  api: string;
};

export const products: Product[] = [
  {
    slug: 'money-in',
    name: 'Money in',
    tag: 'Accept payments',
    short: 'Collect payments directly from your customers\u2019 debit cards and bank accounts, with same-day and guaranteed options.',
    bullets: ['Debit card payments', 'Standard and same-day ACH', 'Guaranteed funds options'],
    headline: 'Get paid directly from your customers\u2019 bank accounts.',
    intro:
      'Collect payments by debit card and ACH through one checkout and one account. A cost-efficient alternative to credit cards, with same-day and guaranteed options so funds are ready when you need them.',
    methods: [
      { key: 'debit', note: 'Real-time approval' },
      { key: 'ach', note: 'Standard, same-day or guaranteed' },
    ],
    benefits: [
      { title: 'Lower cost than credit cards', body: 'Debit card and bank payments cost less to accept and give your customers a familiar way to pay.' },
      { title: 'Faster access to funds', body: 'Choose same-day or guaranteed ACH when you need funds available right away, for better cash flow.' },
      { title: 'Fewer returns and disputes', body: 'Verify the customer and their bank account before you charge them.' },
    ],
    steps: [
      { title: 'Get approved', body: 'We review your business and set up your account for the methods you need.' },
      { title: 'Add the checkout', body: 'Use our hosted checkout or connect your own through the API.' },
      { title: 'Get paid', body: 'Payments settle to your account, with a status update for every transaction.' },
    ],
    options: [
      { name: 'Debit card payments', detail: 'Real-time', price: '1.3%' },
      { name: 'ACH payments', detail: 'Standard ACH debit', price: '0.33% + $0.50' },
      { name: 'ACH payments (same-day)', detail: 'Funds available faster', price: '1.5%' },
      { name: 'ACH payments (same-day, guaranteed)', detail: 'Funds guaranteed', price: '3%' },
    ],
    demo: 'checkout',
    api: 'Create a payment with one request and get a webhook when it settles.',
  },
  {
    slug: 'money-out',
    name: 'Money out',
    tag: 'Send payouts',
    short: 'Pay out to debit cards and bank accounts in seconds over RTP and card, or at lower cost by ACH.',
    bullets: ['Instant payouts to debit cards', 'Real-time payments (RTP)', 'Standard and same-day ACH'],
    headline: 'Pay out in seconds, not days.',
    intro:
      'Send money to debit cards and bank accounts in real time or by ACH, one at a time or in bulk, with the account verified before funds leave.',
    methods: [
      { key: 'debit', note: 'Push to card in seconds' },
      { key: 'rtp', note: 'Real-time to bank accounts' },
      { key: 'ach', note: 'Standard or same-day' },
    ],
    benefits: [
      { title: 'Real-time, around the clock', body: 'Instant payouts to debit cards and over RTP, 24/7/365, including evenings and weekends.' },
      { title: 'Lower-cost options', body: 'Standard and same-day ACH for payouts that do not need to land in seconds.' },
      { title: 'Single or bulk', body: 'Send one payout or thousands in a batch, with a status for each one.' },
    ],
    steps: [
      { title: 'Verify the recipient', body: 'Confirm who they are and that the account belongs to them.' },
      { title: 'Route the payout', body: 'Smart routing picks the fastest available rail, or choose debit card, RTP or ACH yourself.' },
      { title: 'Track delivery', body: 'Get a status update at every step through to delivery.' },
    ],
    options: [
      { name: 'Instant debit card payouts', detail: 'Push to card', price: '$1.55' },
      { name: 'Real-time payments', detail: 'RTP', price: '$1.20' },
      { name: 'ACH payouts', detail: 'Standard ACH credit', price: '$0.65' },
      { name: 'ACH payouts (same-day)', detail: 'Same-day ACH', price: '$0.90' },
    ],
    demo: 'payout',
    api: 'Send single or bulk payouts and track each one by webhook.',
  },
  {
    slug: 'id-verification',
    name: 'ID verification',
    tag: 'Know your customer',
    short: 'Verify customers in real time against 6,000+ ID types from 180+ countries, with selfie matching.',
    bullets: ['6,000+ ID types, 180+ countries', 'ID document and selfie match', 'Results in real time'],
    headline: 'Know who you are dealing with before money moves.',
    intro:
      'Verify customers in real time with ID document capture and selfie matching, across 6,000+ ID types from 180+ countries. Onboard faster, cut manual review and keep fraud out.',
    methods: [],
    benefits: [
      { title: 'Works on any device', body: 'Send a link by SMS or email, or show a QR code. Customers finish on their phone.' },
      { title: 'Broad document coverage', body: '6,000+ ID types from 180+ countries, so legitimate customers are not turned away.' },
      { title: 'Decisions in real time', body: 'Get the result back in seconds and store it against the customer.' },
    ],
    steps: [
      { title: 'Start a check', body: 'Create a verification and send the link to your customer.' },
      { title: 'Customer completes it', body: 'They capture their ID and a selfie on their phone.' },
      { title: 'Get the decision', body: 'Approve, decline or review, based on the result.' },
    ],
    options: [{ name: 'ID verification', detail: 'Per completed verification', price: '$0.60' }],
    demo: 'identity',
    api: 'Create a verification session and receive the decision by webhook.',
  },
  {
    slug: 'bank-verification',
    name: 'Bank account verification',
    tag: 'Verify accounts',
    short: 'Confirm a bank account is real and belongs to your customer, using open banking, in real time.',
    bullets: ['Account ownership and name match', 'Account details and balance', 'Transaction history'],
    headline: 'Make sure the account is real before money moves.',
    intro:
      'Use open banking to confirm account ownership, account details and transaction data in real time, so bad account details never turn into failed payments or fraud.',
    methods: [{ key: 'ach', note: 'Verify before ACH debits and payouts' }],
    benefits: [
      { title: 'Ownership match', body: 'Confirm the account holder matches the customer you are paying or charging.' },
      { title: 'Balance and status', body: 'See whether an account is open and has funds before an ACH debit.' },
      { title: 'Less manual work', body: 'Automate account checks for compliance instead of chasing bank letters and statements.' },
    ],
    steps: [
      { title: 'Customer connects their bank', body: 'A secure bank connection inside your flow.' },
      { title: 'We check the account', body: 'Ownership, status and balance, in real time.' },
      { title: 'Act on the result', body: 'Go ahead with the payment or payout, or ask for another account.' },
    ],
    options: [{ name: 'Bank account verification', detail: 'Per verification', price: '$0.75' }],
    demo: 'account',
    api: 'Start an account check and get ownership and account data back by API.',
  },
];

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);

// Every industry page, nav entry, footer link and homepage card comes from this list.
// To add an industry, add an entry here. Its page appears at /industries/<slug>.

export type Industry = {
  slug: string;
  name: string;
  short: string;
  headline: string;
  problem: string;
  segments?: { name: string; body: string }[];
  products: { slug: string; how: string }[];
  featured?: boolean;
};

export const industries: Industry[] = [
  {
    slug: 'gaming',
    name: 'Gaming',
    short: 'Social casino, sweepstakes casino, sweepstakes sportsbook, skill-based gaming.',
    headline: 'Payments for social and sweepstakes gaming.',
    problem:
      'High chargeback exposure, card network scrutiny and the need for fast deposits and payouts mean most processors decline gaming outright, or bury operators in reserves and delays.',
    segments: [
      { name: 'Social casino', body: 'Deposit-driven platforms with virtual or social gameplay.' },
      { name: 'Sweepstakes casino', body: 'Sweepstakes-model casinos with deposit, payout and identity needs.' },
      { name: 'Sweepstakes sportsbook', body: 'Sweepstakes-model sports platforms.' },
      { name: 'Skill-based and hybrid', body: 'Skill mechanics blended with sweepstakes or social play.' },
    ],
    products: [
      { slug: 'money-in', how: 'Player deposits by debit card and instant ACH.' },
      { slug: 'money-out', how: 'Winnings paid out in seconds to cards and bank accounts.' },
      { slug: 'id-verification', how: 'Players verified before withdrawals are released.' },
      { slug: 'bank-verification', how: 'Payout accounts confirmed before funds leave.' },
    ],
    featured: true,
  },
  {
    slug: 'supplements',
    name: 'Nutraceuticals and supplements',
    short: 'Subscriptions, trials and the compliance that comes with them.',
    headline: 'Payments for supplement and nutraceutical brands.',
    problem:
      'Subscription billing, product claims and chargeback thresholds put supplement brands on most processors’ decline lists, or under reserves that strangle cash flow.',
    products: [
      { slug: 'money-in', how: 'One-time orders and subscriptions by card and ACH.' },
      { slug: 'bank-verification', how: 'Bank accounts checked before recurring ACH debits.' },
    ],
    featured: true,
  },
  {
    slug: 'cbd',
    name: 'CBD and hemp',
    short: 'Processing for a category most banks still avoid.',
    headline: 'Payments for CBD and hemp-derived product brands.',
    problem:
      'Despite federal legalization of hemp-derived products, inconsistent state rules and card network restrictions mean compliant CBD brands get declined alongside the ones that are not.',
    products: [
      { slug: 'money-in', how: 'Orders and subscriptions by card and ACH.' },
      { slug: 'id-verification', how: 'Age and identity checks where your model needs them.' },
    ],
    featured: true,
  },
  {
    slug: 'debt-relief',
    name: 'Debt relief and credit repair',
    short: 'Recurring ACH built around the sector’s rules.',
    headline: 'Payments for debt relief and credit repair.',
    problem:
      'Strict rules on when and how fees can be collected make this sector hard to board, and most processors would rather not try.',
    products: [
      { slug: 'money-in', how: 'Recurring ACH collections on the schedule your program requires.' },
      { slug: 'bank-verification', how: 'Accounts verified before the first debit.' },
      { slug: 'money-out', how: 'Settlement payments sent by ACH.' },
    ],
    featured: true,
  },
  {
    slug: 'skincare',
    name: 'Skincare and beauty',
    short: 'Stable accounts for direct-to-consumer brands.',
    headline: 'Payments for skincare and beauty brands.',
    problem:
      'Trial offers, subscriptions and product claims lead to held funds and closed accounts for many direct-to-consumer skincare brands.',
    products: [
      { slug: 'money-in', how: 'Orders and subscriptions by card and ACH.' },
      { slug: 'bank-verification', how: 'Bank accounts verified for recurring ACH.' },
    ],
  },
  {
    slug: 'fitness',
    name: 'Fitness and sports nutrition',
    short: 'Equipment, programs and supplement subscriptions.',
    headline: 'Payments for fitness and sports nutrition brands.',
    problem:
      'Ingredient scrutiny, subscription disputes and high-ticket equipment orders make fitness brands a hard fit for mainstream processors.',
    products: [
      { slug: 'money-in', how: 'Orders, memberships and subscriptions by card and ACH.' },
      { slug: 'money-out', how: 'Payouts to coaches, trainers and affiliates.' },
    ],
  },
  {
    slug: 'info-products',
    name: 'Info products and coaching',
    short: 'Courses, memberships and high-ticket coaching.',
    headline: 'Payments for courses, memberships and coaching.',
    problem:
      'Income claims, refund disputes and high-ticket sales make info product and coaching businesses a frequent target for account closures.',
    products: [
      { slug: 'money-in', how: 'One-time, installment and subscription payments.' },
      { slug: 'money-out', how: 'Payouts to affiliates and coaches.' },
      { slug: 'id-verification', how: 'Buyers verified on high-ticket sales.' },
    ],
  },
  {
    slug: 'online-pharmacy',
    name: 'Online pharmacy',
    short: 'For licensed pharmacies with the right certifications.',
    headline: 'Payments for licensed online pharmacies.',
    problem:
      'Online pharmacies face strict acquirer checks and certification requirements before most processors will consider them.',
    products: [
      { slug: 'money-in', how: 'Orders and refills by card and ACH.' },
      { slug: 'id-verification', how: 'Patients verified at sign-up.' },
    ],
  },
  {
    slug: 'telehealth',
    name: 'Telehealth',
    short: 'Subscriptions and visits for telehealth providers.',
    headline: 'Payments for telehealth providers.',
    problem:
      'Subscriptions, prescriptions and certification requirements put telehealth brands through extra underwriting that slows or stops approval elsewhere.',
    products: [
      { slug: 'money-in', how: 'Visit fees and memberships by card and ACH.' },
      { slug: 'id-verification', how: 'Patients verified before care.' },
    ],
  },
];

export const industryBySlug = (slug: string) => industries.find((i) => i.slug === slug);

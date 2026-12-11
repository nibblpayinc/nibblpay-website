// Payment methods. Add a method here and it appears on the Payment methods page,
// the homepage strip and any product that lists it.

export type MethodKey = 'debit' | 'ach' | 'rtp';

export type Method = {
  key: MethodKey;
  name: string;
  short: string;
  speed: string;
  directions: ('Money in' | 'Money out')[];
  body: string;
  uses: string[];
  // Set to 'Coming soon' to label a method that is not live yet.
  status?: string;
};

export const methods: Method[] = [
  {
    key: 'debit',
    name: 'Debit card',
    short: 'Pay-ins and instant payouts to debit cards.',
    speed: 'Seconds',
    directions: ['Money in', 'Money out'],
    body: 'Collect payments from customers’ debit cards with real-time approval, and push payouts straight back to them in seconds.',
    uses: ['Deposits', 'Instant withdrawals', 'Refunds and rebates'],
  },
  {
    key: 'ach',
    name: 'ACH',
    short: 'Bank payments and payouts, standard or same-day.',
    speed: 'Same day, or 1 to 2 business days',
    directions: ['Money in', 'Money out'],
    body: 'Low-cost bank transfers straight from and to your customers\u2019 bank accounts, with same-day options and guaranteed funds when speed matters.',
    uses: ['Recurring billing', 'Large payments', 'Lower-cost payouts'],
  },
  {
    key: 'rtp',
    name: 'RTP',
    short: 'Real-time payments to bank accounts, around the clock.',
    speed: 'Seconds, 24/7',
    directions: ['Money out'],
    body: 'Send money to bank accounts in seconds, 24/7/365, including evenings and weekends, on the Real-Time Payments network.',
    uses: ['Winnings and withdrawals', 'Urgent payouts', 'Weekend and after-hours payouts'],
  },
];

export const methodByKey = (key: MethodKey) => methods.find((m) => m.key === key)!;

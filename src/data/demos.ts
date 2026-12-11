// Step-by-step demos used on the homepage and product pages.
// Each demo plays its steps in order. Add a new one here and reference it by key.

export type Demo = {
  key: 'payout' | 'identity' | 'account';
  label: string;
  title: string;
  body: string;
  panel: string;
  ref: string;
  result: string;
  steps: [string, string][];
};

export const demos: Demo[] = [
  {
    key: 'payout',
    label: 'Money out',
    title: 'Pay out winnings in seconds',
    body: 'Verify the account, pick the fastest rail available and confirm delivery, all from one API call.',
    panel: 'Payout · $1,250.00',
    ref: 'wd_2210',
    result: '✓ Funds delivered to Visa debit ••4242',
    steps: [
      ['Payout requested', 'Player withdrawal from wallet'],
      ['Identity checked', 'KYC on file, verified'],
      ['Account verified', 'Owner name matches'],
      ['Routed to fastest rail', 'RTP available at receiving bank'],
      ['Delivered', 'Confirmation webhook sent'],
    ],
  },
  {
    key: 'identity',
    label: 'ID verification',
    title: 'Verify customers before they transact',
    body: 'Send a link or QR code, capture an ID and a selfie, and get a decision back in real time.',
    panel: 'ID check · Jordan Lee',
    ref: 'idv_8841',
    result: '✓ Identity verified · ready to onboard',
    steps: [
      ['Session created', 'Link sent by SMS'],
      ['ID captured', 'Driver license, front and back'],
      ['Selfie matched', 'Liveness check passed'],
      ['Watchlists screened', 'No matches'],
      ['Decision returned', 'Approved'],
    ],
  },
  {
    key: 'account',
    label: 'Bank account verification',
    title: 'Know the account is real before money moves',
    body: 'Confirm ownership, status and balance of a bank account in real time, before a deposit or a payout.',
    panel: 'Account · First Bank ••6789',
    ref: 'acv_3307',
    result: '✓ Account verified · owner matches',
    steps: [
      ['Customer connects bank', 'Secure bank login'],
      ['Account found', 'Checking, open and active'],
      ['Owner matched', 'Name matches customer'],
      ['Balance checked', 'Sufficient funds'],
      ['Result returned', 'Ready for ACH debit'],
    ],
  },
];

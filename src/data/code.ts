// Code samples shown on the homepage and developer page.
// Endpoints follow the current API docs. Update when the docs change.
export const codeSamples = [
  {
    label: 'Take a deposit',
    code: `curl https://api.nibblpay.com/pull-card/create \\
  -H "nptoken: $NIBBLPAY_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "identityId": 58213,
    "instrumentId": "ins_9f2c",
    "amount": 84.00,
    "referenceId": "dep_1042"
  }'`,
  },
  {
    label: 'Send a payout',
    code: `curl https://api.nibblpay.com/disbursements/add \\
  -H "nptoken: $NIBBLPAY_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "identityId": 58213,
    "amount": 1250.00,
    "transactionType": "RTP",
    "referenceId": "wd_2210"
  }'`,
  },
  {
    label: 'Verify identity',
    code: `curl https://api.nibblpay.com/identity/vp/sendverificationlink \\
  -H "nptoken: $NIBBLPAY_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "firstName": "Jordan",
    "lastName": "Lee",
    "phone": "+15555550123"
  }'`,
  },
];

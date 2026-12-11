# NibblPay website

Built with [Astro](https://astro.build). Static output, so it can be hosted on Cloudflare Pages, Netlify, Vercel or any web server.

## Run it locally

Requires Node.js 22.23.4 or newer (https://nodejs.org).

```
npm install
npm run dev
```

Then open http://localhost:4321.

## Build for production

```
npm run build
```

The finished site is written to `dist/`.

## Where things live

| What | File |
| --- | --- |
| Company name, email, links, stats | `src/data/site.ts` |
| Services (Money in, Money out, ID verification, Bank account verification) | `src/data/products.ts` |
| Payment methods (debit card, ACH, RTP) | `src/data/methods.ts` |
| Industries | `src/data/industries.ts` |
| Step-by-step demos | `src/data/demos.ts` |
| Code samples | `src/data/code.ts` |
| Colors, fonts, buttons | `src/styles/global.css` |
| Logo | `src/components/Logo.astro` |
| Pages | `src/pages/` |

To add a service, payment method or industry, add an entry to its data file. Its page, navigation links, footer links and homepage cards update automatically.

## Still to do

- Contact us and Book a meeting forms (`src/pages/contact.astro`, `src/pages/book.astro`)
- Privacy policy and terms text
- Replace the bracketed placeholders in `src/data/site.ts` (legal name, stats)
- Official logo SVG

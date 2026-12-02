# Sarah’s Cleaning Services

A bilingual website proposal for a residential cleaning service in Riyadh. The English and Arabic pages share the same service, coverage and enquiry information. The quote builder creates an editable WhatsApp message with the visitor’s selections. Sarah confirms the scope, price and availability directly.

## Local setup

Use Node.js 22 or 24 and npm.

```bash
npm ci
npm run dev
```

Open http://localhost:3000. Use `/en` or `/ar` to open a particular language. The language switcher remembers the most recently selected language for visits to the root URL.

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

The application uses statically generated App Router pages. The root redirect uses a small locale preference cookie. Next.js serves responsive WebP or AVIF variants of the locally stored images. GSAP, ScrollTrigger and Lenis load on the homepage, with native layout and scrolling available under reduced motion.

## Vercel deployment

1. Import the GitHub repository into Vercel with the Next.js preset and choose Node.js 22 or 24. Use the repository root as the project directory and `main` as the production branch.
2. The site uses Vercel’s production URL for canonicals and the sitemap. To select a specific canonical domain, set `NEXT_PUBLIC_SITE_URL` in production to its full HTTPS origin with no path. See `.env.example`.
3. Deploy and check the English and Arabic routes, the contact links, and the generated WhatsApp message. Open `/robots.txt` and `/sitemap.xml` to confirm the production domain and indexability.
4. Confirm the preview with Sarah before making the production domain public. Preview deployments and builds without a production domain disable indexing.

The enquiry flow runs in the browser. The WhatsApp link opens a draft for the visitor to review and send.

## Verification

- ESLint, TypeScript and the production build passed.
- Chrome verified all 24 English and Arabic content routes and checked the homepages at 320, 375, 390, 768, 1024 and 1440 pixels.
- Browser checks covered service and frequency prefill, quote validation, the encoded WhatsApp draft, language persistence, mobile navigation, FAQ disclosures, gallery filters and lightbox, and mouse, keyboard and touch comparison input. Desktop room pinning and timeline progress, mobile fallback and reduced motion also passed.
- Both homepages passed the automated axe WCAG A/AA checks used in the test. The local image endpoint returned an optimised WebP variant, and the sitemap, canonical links, language alternatives and preview indexing settings were checked.
- Desktop and mobile screenshots were reviewed. Browser verification used Chrome, and Lighthouse scores remain unmeasured.

## What Sarah should confirm before launch

- Final production domain and any future changes to the supplied branding.
- Ownership and ongoing availability of the listed phone, WhatsApp number and email.
- Cleaning checklists, any exclusions, suitable equipment and supplies, and what customers need to provide.
- District availability, visit times and whether recurring visits can be arranged.
- Any booking, payment, changes or cancellation practices to include in the terms and privacy copy.
- Permission and usage rights for authentic replacement photos and testimonials. With permission, use genuine before and after pairs shot from the same position. The testimonial section renders when approved entries are added.

The public listing confirms the four cleaning categories, contact details and request-based pricing. The supplied business website also lists hourly, daily, weekly, monthly, live-in and live-out cleaning enquiries. [Public listing](https://expatriatesksa.com/ad/sarah-s-cleaning-services-within-riyadh) · [Business website](https://wispy-fog-79e9.naojohnson724.workers.dev/)

## Content and assets

- `src/lib/content.ts` holds bilingual service data, room descriptions, frequencies, district examples, contact details and FAQs. Articles live in `src/lib/articles.ts`.
- `public/images/` contains the optimised WebP photography organised by use. Replace images at their current names or update paths and alternative text together. `public/branding/` contains the supplied logo and its favicon, Apple touch icon and social-preview variants.
- The compressed Cairo, Inter and Manrope fonts and their SIL Open Font Licenses are in `src/app/fonts/`.
- The built-in ImageGen tool generated the illustrative photography for this proposal. All photos, including the comparison examples and skyline, are marked as illustrative.

### ImageGen prompt set

- Hero photograph of a cleaner wiping a travertine coffee table in a Riyadh-inspired apartment. Warm afternoon light, linen, oak and a forest-green apron.
- Four service photographs showing a hand cleaning a kitchen tap, a vacuum beside a sage chair, an upholstery tool on a cream sofa and a vacuum head on a textured rug.
- Four architectural photographs showing a sunlit living room, a stone and oak kitchen, a neutral linen bedroom and a stone bathroom.
- Four editorial detail photographs showing hands opening curtains, folded cleaning cloths, the Riyadh skyline and sunlight on a rug.
- Two same-angle comparison pairs showing small marks on a linen sofa and crumbs on a kitchen counter before and after cleaning.

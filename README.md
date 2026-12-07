# Gods Relief Foundation

A demonstration NGO website for Gods Relief Foundation. Black, ice white and aurora green. React 19, Vinext, TypeScript, Cloudflare D1 and Drizzle.

## Working features
- Responsive navigation, keyboard-operated programme tabs, FAQs, native accessible dialogs.
- Volunteer, partnership, newsletter and naira pledge submissions persist in D1.
- Shared server validation, same-origin checks, request length cap, honeypot, consent and pending/error/success states.
- Self-hosted Manrope fonts and licensed photos. No tracking analytics, payment collection or outbound email.

## Development
`npm run dev` (managed environments use sites-preview).
`node --experimental-strip-types tests/submission.test.mjs`
`node node_modules/typescript/bin/tsc --noEmit`
`npm run build`

Schema is in db/schema.ts; append migrations through npm run db:generate. Hosting applies committed SQL migrations. Local and production databases are separate.

## Content and launch
The user approved a demo identity. Replace it with the real NGO name, verified contact details, registration, mission, programmes, safeguarding and privacy policies. Replace illustrative photos with approved organisation photographs if available. Connect a payment provider and email provider before offering payments or newsletters. Monthly pledges are records, never subscriptions. The current audience is owner-private. There is no public data-listing API or admin UI; submissions are managed through the hosting database. Before a public launch add operational spam/rate controls and decide retention and staff access.

## Imagery
Doug Linstedt, Children sitting on chairs inside classroom, Lagos Nigeria, Unsplash licence: https://unsplash.com/photos/children-sitting-on-chairs-inside-classroom-jEEYZsaxbH4
Katerina Holmes, Smart kids studying with teacher in classroom, Pexels licence: https://www.pexels.com/photo/smart-kids-studying-with-teacher-in-classroom-5905921/
Photos use responsive crops and are credited in the site. They are not claimed as the NGO's beneficiaries or programmes.

## Verification
Production build and TypeScript passed. Fourteen validation cases passed. Browser-tested all four successful form submissions, programme switching and inherited volunteer interest, mobile menu, FAQ expansion, desktop and 390/768px embedded responsive viewports, and phone pledge dialog. D1 query confirmed persisted monthly amount and volunteer interest. Desktop visual review included hero, programmes, approach, involvement, FAQ and footer. Automated browser inspector was not run because this environment requires the provided browser control tool; manual browser review was used. No live payment or email delivery is claimed.

## Interface refinement
Dark opening and footer, editorial programme layouts and aurora-green closing. Motion includes masked headlines, scroll-responsive imagery, a sliding programme selector, image crossfades, disclosure transitions and dialog feedback. The footer preference persists locally and system reduced-motion is respected. Content stays visible without animation. Scroll updates use passive listeners and one scheduled animation frame.

Refinement verified with TypeScript, 14 validation cases, desktop and 390/768px browser review, keyboard programme switching, FAQ expansion, pause/resume and a successful newsletter demo submission.

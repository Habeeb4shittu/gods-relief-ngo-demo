# Gods Relief Foundation

Standard Next.js source for deployment on Vercel. Includes the current design,
continuous orbiting hero animation, responsive layouts, programme selection,
FAQs, dialogs and forms. No Cloudflare Workers, D1, Vinext, Vite or ChatGPT
hosting dependency remains in this project.

## Deploy to Vercel

1. Extract this ZIP. Replace the old repository contents with the contents of
   this folder. Do not just copy these files over the old Cloudflare project:
   remove its old tracked files so old build tooling cannot be detected.
   Keep your repository's `.git` directory if working in a local Git checkout.
2. Ensure `package.json`, `package-lock.json`, `app/`, `public/`,
   `next.config.ts` and `vercel.json` sit at the selected project root.
   Upload extracted files to GitHub, not the ZIP itself.
3. Import the GitHub repository into Vercel, or update the existing project:
   - Framework preset: **Next.js**
   - Root Directory: the folder containing `package.json`
   - Build Command: `npm run build`
   - Install Command: `npm ci`
   - Output Directory: leave the override **disabled** (Next.js default)
   - Node.js: see `engines.node` in `package.json`
4. Deploy. For the first retry of an existing failed project, redeploy without
   its previous build cache. Clear old Vite/Vinext build/output overrides.

The website builds and renders without environment variables. You do not need
ChatGPT sign-in. Form storage requires the optional setup below. Until configured,
submissions return a clear error and never report a fabricated success.

## Enable form storage with Supabase

1. Use your own Supabase project. Open its SQL Editor and run
   `supabase/schema.sql`. Ensure the project's Data API is enabled.
2. Add these server-side variables under Vercel project settings > Environment
   Variables for the environments where forms should work:
   - `SUPABASE_URL`: your project's HTTPS URL
   - `SUPABASE_SECRET_KEY`: a server secret key
   A legacy `SUPABASE_SERVICE_ROLE_KEY` is also supported instead of the new
   secret key. Never use an anon/publishable key here, and never prefix either
   secret variable with `NEXT_PUBLIC_`.
3. Redeploy after adding or changing the environment variables.
4. Submit test details in the website. Check `public.grf_submissions` in your
   Supabase dashboard to confirm the stored record and reference ID.

For local use, copy `.env.example` to `.env.local` and fill in the values.
The browser calls the same-origin `/api/submissions` route. Only the server
uses the secret. Row-level security is enabled, with no direct browser access
to records. The schema contains no public read policy.

This starts a new database. Existing Cloudflare D1 records are not exported or
migrated. No credentials, personal records, environment files or cloud-account
access are included in the ZIP. No Supabase project is provisioned by this code.

## Local development

Install a Node version matching `package.json`, then run:

```sh
npm ci
npm run dev
```

Open the URL printed by Next.js, normally http://localhost:3000.

```sh
npm test
npm run typecheck
npm run build
npm start
```

## What changed from the previous source ZIP

- Standard `next dev`, `next build` and `next start` scripts.
- Minimal pinned dependencies and a freshly generated npm lockfile.
- Vercel framework configuration and standard Next.js Node route.
- Supabase HTTP persistence replaces Cloudflare D1 runtime bindings.
- All assets and fonts remain local. The design and hero motion are preserved.
- Removed unused component starter files, hosting helper scripts and connectors.

Key files: `app/page.tsx` (website), `components/hope-scene.tsx` (hero),
`app/refinements.css` (motion/layout), `hooks/use-site-motion.ts` (preferences),
`lib/submission-handler.ts` (validated server persistence), and
`supabase/schema.sql` (database setup).

## Current product scope

The organisation name is Gods Relief Foundation. Programme descriptions and
photographs remain illustrative. These forms save demo volunteer applications,
partnership enquiries, newsletter requests and pledges; they do not charge money,
send email or create recurring payments. Review organisation details, privacy,
retention, safeguarding and abuse controls before collecting real submissions.
For a public campaign, apply appropriate rate limiting/bot protection to the form
endpoint; the current honeypot and validation are not comprehensive rate limiting.

## Image credits

- Doug Linstedt, Lagos classroom: https://unsplash.com/photos/jEEYZsaxbH4
- Katerina Holmes, mentoring: https://www.pexels.com/photo/5905921/

Retain the in-site credits and the applicable Unsplash/Pexels licences.
The photographs are not claimed to depict Gods Relief Foundation beneficiaries.

## Reference documentation

- https://nextjs.org/docs/app/getting-started/deploying
- https://vercel.com/docs/frameworks/full-stack/nextjs
- https://supabase.com/docs/guides/api/creating-routes
- https://supabase.com/docs/guides/getting-started/api-keys

## Verification of this package

Verified using Node 24.22.3: clean `npm ci`, `npm test` (17 API-handler tests
and 14 validation cases), `npm run typecheck`, and a standard Next.js production
build. Production HTTP checks passed for the homepage, hero markup, four assets,
eight JavaScript/CSS resources, missing-config response (503), malformed JSON
(400), and cross-origin rejection (403). Run `node scripts/smoke-test.mjs` after
building in a clean checkout without credentials to repeat the HTTP checks.

Supabase persistence was tested with a controlled mock; no live Supabase project
or credentials were provided. This ZIP has not been deployed to your Vercel
account. Existing CSS, assets and animation components were preserved.

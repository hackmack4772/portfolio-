# Hackmack · Aamir Saleem Lone

React 19, Vite and statically pre-rendered route HTML, hydrated by React. The public portfolio uses a canonical profile with deferred optional CMS reads and validated cached data. Admin is lazy-loaded and requires a Firebase Auth administrator custom claim.

## Development and quality gates

- Node.js 22 recommended. Run `npm ci`, then `npm run dev`.
- `npm run lint` — full repository lint, zero warnings required.
- `npm test` — canonical data unit tests.
- `npm run build` — client + SSR build and generated route HTML.
- `npm run test:e2e` — public regression suite (install Playwright browsers first: `npx playwright install chromium firefox webkit`).
- `npm ci --prefix functions && npm --prefix functions test` — Cloud Function authorization unit tests.
- `npx firebase-tools@16.0.1 emulators:exec --only auth,firestore,storage --project demo-portfolio "npm run test:rules && npm run test:admin"` — isolated rules and admin UI tests (Java 25 needed). Never run against a live project.
- `VITE_PROFILE=true npm run dev` enables development-only React Profiler commit samples at `window.__portfolioProfile`.

GitHub Actions reruns these quality gates on main. The public suite tests the built site using a static server with explicit route handling. Use an actual Vercel preview/production URL to validate deployed status and headers.

## Optional motion and 3D

Public layout motion is progressively enhanced by `src/public/usePortfolioMotion.js`: one-time viewport entry reveals, bounded pointer-based card tilt and hero parallax. The original cyber artwork and all content render without JavaScript motion. The homepage's Three.js orbital scene is a separate, interaction-loaded chunk (`HeroOrbit.jsx` / `orbitScene.js`), and is gated to desktop fine pointers with reduced motion and data saving disabled. Machines without suitable WebGL receive a CSS fallback. The canvas renders on demand and disposes all GPU objects on route/media changes; it is not a continuous full-screen render loop.

The public motion scale is defined in `src/public/portfolio.css` (160 ms control feedback, 240 ms entries, 320 ms reveals, 420 ms decorative emphasis) with one easing curve shared by CSS and Web Animations. Page transitions animate headings only after client-side navigation; initial paint stays visible, native dialogs retain immediate focus, and chapter links smooth-scroll only on explicit same-page navigation. The document's ordinary scrolling remains native, and reduced-motion preferences disable the enhancements.

## Deployment

`dist/` is intentionally tracked: the existing Vercel project uses dist as its root directory. Always run the build before committing. The output includes the generated HTML, current assets and Vercel routing configuration. The broad SPA catch-all is removed so unmatched URLs can serve the static 404 with HTTP 404. Validate live Home, About, Projects, Résumé, Education, Contact, Admin, unknown URL and asset URLs after deployment. Public route metadata and the 1200×630 social-preview PNG are built into the HTML.

## Security and Firebase release procedure

The checked-in `firestore.rules` and `storage.rules` are deny-by-default outside known public records and restrict all writes to administrators. Pushing this Git repository **does not deploy Firebase rules or Cloud Functions**.

Before manually deploying Firebase changes, use the Firebase/Google Cloud console to verify the existing rules and administrator UID, back up current data/rules, and run the emulator suite. Then, from an authenticated project-owner machine:

1. Install locked functions dependencies (`npm ci --prefix functions`).
2. Grant the existing authorized administrator the custom claim using the audited script: `GOOGLE_CLOUD_PROJECT=hackmack4772 node scripts/provision-admin.mjs VERIFIED_UID --apply`. The script requires Application Default Credentials. Never guess a UID. The user must sign out and back in.
3. Set the Cloudinary connection URL through Secret Manager (`firebase functions:secrets:set CLOUDINARY_URL --project hackmack4772`) only if the separate delete function is required. Do not commit secrets or service-account files.
4. After checking rules/emulator tests, deploy Firestore and Storage rules with `firebase deploy --only firestore:rules,storage --project hackmack4772`. Deploy functions separately with `firebase deploy --only functions --project hackmack4772` after checking Node 22 and Secret Manager. Existing first-generation names are retained to avoid silently migrating function generations.
5. Verify ordinary sign-in is denied, admin can manage permitted content/images, and logged-out users can still read the public records. No destructive live test is required.

**Important:** after the website release, accounts without the new `admin: true` claim cannot enter the admin workspace. Public visitors are unaffected. Firebase and EmailJS public identifiers are not administrator secrets. EmailJS client throttling is not abuse protection: limit allowed origins/templates in the EmailJS dashboard, enable service-side protection if available, and verify a single real delivery with the owner. No provider settings are changed by this repo.

## Content

`src/data/profile.js` is the canonical fallback. `node scripts/sync-profile.mjs` is a no-network dry run; an explicit `--write` with project-owner ADC merges records, never deletes them. Public visual tokens are fixed for consistency; admin palette customization does not override public design. The original real portrait is kept. Remote profile image and CV URLs can be used when valid; the local PDF is always available as fallback. Verify the updated CV, education details and career claims before using it for applications. Regenerate the local PDF with `python scripts/generate-resume.py` (ReportLab).

### SEO and social previews

The public route registry in `src/data/metadata.js` drives canonical URLs, metadata,
route-specific JSON-LD and the production sitemap generated by `npm run build`.
The three case-study/recruiter share cards are committed JPEG assets in
`public/social`. To regenerate their original artwork locally when Inkscape and
ImageMagick are installed, run `node scripts/generate-social-previews.mjs`.
The normal build does not require those image tools.

### Public visual system

The portfolio uses a shared midnight/cyan/lavender palette, spacing and typography, with a dark cinematic hero in both themes. Home highlights the enterprise loyalty platform in an editorial project grid on desktop; the same cards preserve reading order on narrower screens. Project artwork is lightweight, CSS-rendered conceptual illustration based on public project descriptions, not client screenshots or production data. The motion scale, original portrait sprite, offline-rendered content, and reduced-motion behavior remain intact.

The home career explorer presents the published roles chronologically and defaults to the latest role. Its project links are evidence-based; detailed role descriptions remain accessible and the résumé retains the complete work history. The technology selector matches actual project technology lists, and the lab diagrams reflect the same local simulation state as the results. No live client data or external runtime is required.

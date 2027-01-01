# Portfolio release audit — 2027-01-01

Production: [hackmack.vercel.app](https://hackmack.vercel.app)  
Audited application revision: [22b8ac8](https://github.com/hackmack4772/portfolio-/commit/22b8ac82838cac292a5437231ea4a9bf6b32433d)  
Full regression: [GitHub Actions run 53101118588](https://github.com/hackmack4772/portfolio-/actions/runs/53101118588) (successful).

## Production Lighthouse

Google PageSpeed Insights, Lighthouse 13.9.0, January 1, 2027, around 12:09–12:11 IST. These are lab results, not real-user field measurements.

| Page | Device | Performance | Accessibility | Best practices | SEO |
| --- | --- | ---: | ---: | ---: | ---: |
| [Home](https://pagespeed.web.dev/analysis/https-hackmack-vercel-app/bqfm51suut584z6u02dtwe?form_factor=mobile) | Mobile | 100 | 100 | 100 | 100 |
| [Home](https://pagespeed.web.dev/analysis/https-hackmack-vercel-app/bqfm51suut584z6u02dtwe?form_factor=desktop) | Desktop | 100 | 100 | 100 | 100 |
| [Projects](https://pagespeed.web.dev/analysis/https-hackmack-vercel-app-projects/mbwlfuam5bx3accm8u3mee?form_factor=mobile) | Mobile | 100 | 100 | 100 | 100 |
| [Projects](https://pagespeed.web.dev/analysis/https-hackmack-vercel-app-projects/mbwlfuam5bx3accm8u3mee?form_factor=desktop) | Desktop | 100 | 100 | 100 | 100 |
| [Recruiter](https://pagespeed.web.dev/analysis/https-hackmack-vercel-app-recruiter/rs6l17pnvh39s8vyw0us0s?form_factor=mobile) | Mobile | 100 | 100 | 100 | 100 |
| [Recruiter](https://pagespeed.web.dev/analysis/https-hackmack-vercel-app-recruiter/rs6l17pnvh39s8vyw0us0s?form_factor=desktop) | Desktop | 100 | 100 | 100 | 100 |

### Home performance: before vs. release

The baseline comes from the portfolio improvement plan; identical test environments have not been established.

| Metric | Recorded mobile baseline | Mobile release | Mobile target |
| --- | ---: | ---: | ---: |
| Performance | 78 | 100 | 95+ |
| Largest Contentful Paint | 2.07 s | 1.5 s | ≤ 1.8 s |
| Total Blocking Time | 908 ms | 0 ms | ≤ 200 ms |
| Cumulative Layout Shift | 0 | 0.001 | ≤ 0.05 |
| Accessibility | 100 | 100 | 100 |

Additional home lab metrics: mobile First Contentful Paint 0.9 s, Speed Index 1.5 s; desktop First Contentful Paint 0.2 s, Largest Contentful Paint 0.4 s, Total Blocking Time 0 ms, Cumulative Layout Shift 0.001, Speed Index 0.6 s.

## Regression evidence

- 162/162 public Playwright tests passed across Chromium, Firefox and WebKit.
- 11 unit tests, 1 Cloud Functions test, 2 Firebase security-rule tests and 2 admin browser tests passed.
- Production build and lint passed; frontend and functions npm audits reported zero vulnerabilities.
- Responsive public-route tests checked 320×568, 390×844, 768×1024 and 1440×900 viewports for document overflow and uncaught JavaScript page errors. Additional engineering article and feature checks passed.
- Axe checks using WCAG 2.0/2.1/2.2 A/AA-related tags passed in the tested scenarios. Keyboard menu, modal and terminal Escape/focus restoration, and reduced-motion behavior are covered.
- Résumé PDF content, filename and download paths, recruiter PDF, mocked contact delivery, and contact privacy and fallback behavior passed.

## Scope and follow-up

- Physical devices, branded Microsoft Edge and every possible viewport were not separately tested. Playwright WebKit is not a physical Safari device.
- Automated accessibility checks and keyboard interaction tests are useful evidence but not a full manual WCAG 2.2 AA conformance audit.
- The console assertion covers uncaught page errors within tested flows; it is not a claim of zero logs or errors across every browser/device/network condition.
- Contact delivery was simulated during automated testing; a real recipient delivery was not verified by this audit.
- Lighthouse field data was unavailable. Lab scores can vary by device, network, server timing and Lighthouse version. Only the three listed production pages received this PageSpeed audit.
- Google Search Console indexing remains unverified because the connected account did not have property access.
- Dependency audits and security rules tests do not constitute penetration testing. Consider testing a restrictive Content Security Policy and cross-origin policies before enforcing them.
- Minor PageSpeed suggestions (image delivery, cache lifetimes, unused JavaScript, render-blocking resources and compositing) are optional follow-ups; the measured release targets were met.

## Reproduction

Run `npm ci`, `npm run lint`, `npm test`, `npm run build`, install Playwright browsers with `npx playwright install --with-deps chromium firefox webkit`, then run `npm run test:e2e`. For emulator-based admin and rules verification, use the repository's GitHub Actions workflow and Firebase emulator setup. Repeat the public-page Lighthouse checks with PageSpeed Insights in both device modes after substantial changes.

This audit adds documentation only; application source and behavior remain unchanged.

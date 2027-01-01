# Design release audit — 2027-01-01

Production: [hackmack.vercel.app](https://hackmack.vercel.app)  
Audited source: [d2b86f9](https://github.com/hackmack4772/portfolio-/commit/d2b86f9ebe0254de52221d814679bf8b0a9e61d0)

## Validation

- Vercel deployment succeeded. The deployed home, projects, and contact documents returned HTTP 200 and served the updated CSS and navigation markup.
- Lint, production build and all 11 unit tests passed.
- 35 targeted Chromium browser tests passed, including responsive public pages (320–1440 px), keyboard focus restoration, reduced motion, fragment hydration, landscape navigation, tap targets and project filtering.
- Cross-browser CI: [run 53159018618](https://github.com/hackmack4772/portfolio-/actions/runs/53159018618). This is the authoritative status for the full suite.

## Fresh production Lighthouse lab audit

Lighthouse 13.9.1 / Headless Chromium 158. Each listed run fetched the public Vercel page through the workspace network proxy. The mobile and desktop default simulated throttling presets were used. This is a single observation per page/preset, not field data. Certificate checks were bypassed only in this temporary proxy-connected audit browser; production configuration was not changed.

| Page | Mode | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Home | Mobile | 65 | 100 | 100 | 100 | 2.5 s | 1,060 ms | 0 |
| Home | Desktop | 92 | 100 | 100 | 100 | 0.7 s | 100 ms | 0.001 |
| Projects | Mobile | 68 | 100 | 100 | 100 | 1.1 s | 1,180 ms | 0 |
| Projects | Desktop | 85 | 100 | 100 | 100 | 0.7 s | 230 ms | 0 |
| Recruiter | Mobile | 68 | 100 | 100 | 100 | 1.4 s | 1,200 ms | 0 |
| Recruiter | Desktop | 79 | 100 | 100 | 100 | 0.9 s | 300 ms | 0.001 |

A separate local production-build mobile home test (uncompressed HTTP server, no Vercel CDN) measured 89 performance, 100 accessibility, 100 best practices, 100 SEO, 2.9 s LCP, 270 ms TBT and 0 CLS. The network/proxy, compression, server and CPU setup differ; do not treat the figures as a controlled before/after comparison with the earlier Google PageSpeed report in [RELEASE-AUDIT.md](RELEASE-AUDIT.md).

## Findings and next work

- Layout shift is minimal and all six Lighthouse runs reported 100 for accessibility, best practices and SEO. Automated scores are not a complete manual accessibility audit.
- Performance remains below the target of 95+. In this environment mobile TBT was 1.06–1.20 s. Initial rendering and framework hydration deserve investigation; the exact repeatable contribution of each cause is not yet established.
- The home audit reported style/layout work, render-blocking CSS, and unused JavaScript. Measure with a controlled repeated build and consider route-level code splitting, less early layout work, and responsive portrait delivery without changing the existing image sequence.
- Verify with repeated Google PageSpeed Insights and real-user field metrics when available. The PageSpeed API returned HTTP 429 during this audit, so it was not used for these results.
- No real-device or field INP measurements were performed. Contact delivery tests use a mock, not a real email.

This document records evidence; it does not alter the application.

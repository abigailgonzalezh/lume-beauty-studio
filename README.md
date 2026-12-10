# Lumé Beauty Studio

Lumé Beauty Studio is a fictional beauty and wellness studio and a reusable template for commercial demonstrations.

## Architecture

- `src/app/` contains the Next.js App Router pages, root layout, metadata, and Tailwind CSS theme. The home and privacy pages are prerendered by the production build.
- `src/components/` contains the layout, sections, and reusable controls. Server Components render the page and business data. Client Components handle the menu, service filters, gallery, booking form, and floating action position.
- `src/config/site.ts` holds the business configuration. Service, gallery, and testimonial data live in `src/data/`. The booking and WhatsApp message logic lives in `src/lib/`.
- `public/images/` contains the template imagery. The UI uses React, Motion, and Lucide React.

## Installation and development

Use Node.js 24, the version used in CI, and npm. The production build requires access to Google Fonts to fetch the existing Cormorant Garamond and Manrope fonts.

```sh
npm ci
npm run dev
```

The development server runs at `http://localhost:3000`. To run a local production build, use `npm run build` and then `npm start`.

## Testing

Install Playwright's pinned browser builds once after installing dependencies.

```sh
npx playwright install chromium firefox webkit
```

On Linux, use `npx playwright install --with-deps chromium firefox webkit` if the system browser libraries are missing.

| Command | What it runs |
| --- | --- |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript without emitting files |
| `npm run test:unit` | Compiles only the booking tests and runs them with Node's test runner |
| `npm run test:e2e` | Playwright projects for Chromium, Firefox, and WebKit against one production server |
| `npm run test:e2e -- --project=webkit` | Runs just the WebKit project. Use `chromium` or `firefox` for the other projects. |
| `npm run test:performance` | Three Lighthouse mobile and three desktop runs against one production server, with median scores and metrics |
| `npm run qa` | Lint, type checking, unit tests, a production build, and all browser tests. Any failed step exits nonzero. |

Run `npm run build` first when running E2E or Lighthouse directly. Those commands manage their own server at `http://127.0.0.1:4187` and should run one at a time. Keep this port free. Lighthouse uses the installed Playwright Chromium build by default. Set `QA_CHROME_PATH` to a Chrome executable when reproducing a baseline measured with a specific Chrome version.

Test reports are written to `qa-reports/`. Open `qa-reports/e2e/html/index.html` for browser results and failure traces. JUnit files are available for browser and unit tests. Lighthouse writes an HTML and JSON report for each run and a `qa-reports/performance/summary.json` with medians. The mobile targets are performance of at least 90, LCP at most 2.5 seconds, and CLS at most 0.1. The desktop CLS target is 0.1. Both profiles must pass the visible label and accessible name check.

## Continuous Integration

[Quality checks](.github/workflows/qa.yml) runs on pull requests to `master` and pushes to `master`. It installs from the lockfile using `npm ci`, provisions the three browser engines, runs `npm run qa`, and uploads any reports produced. GitHub cancels superseded runs for the same ref.

[Lighthouse](.github/workflows/performance.yml) is a manually triggered workflow. It runs independently from the browser suite to avoid competing for resources during performance measurements. Both workflows use Node.js 24 and retain their report artifacts for 14 days.

## Lighthouse baseline

These are the medians of three runs per profile on the local production build on December 9, 2026. Lighthouse 13.8.0 used headless Chromium 159 with simulated conditions.

| Metric | Mobile | Desktop |
| --- | ---: | ---: |
| Performance | 99 | 100 |
| Accessibility | 100 | 100 |
| Best practices | 100 | 100 |
| SEO | 63 | 63 |
| FCP | 0.91 s | 0.25 s |
| LCP | 2.03 s | 0.47 s |
| Total blocking time | 69 ms | 0 ms |
| CLS | 0 | 0 |

All six runs passed the visible label and accessible name check. Lighthouse counts the demo's intentional `noindex` directive in its SEO score.

## Template customization and demo mode

- Update the business name, contact details, opening hours, booking preferences, and business time zone in `src/config/site.ts`.
- Update services, categories, prices, duration, availability, gallery captions, and testimonials in the corresponding files under `src/data/`.
- Replace images under `public/images/` and update their paths and alternative text in the configuration or data. Brand tokens live in `src/app/globals.css`.

Keep `isDemo: true` for public demonstrations of the fictional studio. The demo publishes `noindex, follow`, keeps the floating WhatsApp link inside the site, and prepares a copyable booking message without sending it or storing a reservation. Prices, gallery images, testimonials, and the location are illustrative.

## Known limitations

- Playwright covers browser engines and responsive viewports. WebKit results do not establish behavior in installed Safari or on physical devices.
- Clipboard behavior can vary by browser and platform. The booking screen offers manual copying when access is denied.
- WebKit may report an access error when navigation cancels a same-origin Next.js prefetch. Browser reports retain the cancellation or replacement document response as evidence. Unexpected page and HTTP errors still fail the tests.
- Lighthouse results are laboratory measurements. A deployed server, CDN, network, and device can produce different results.
- The template prepares requests. It does not track availability or confirm bookings.

# Test report

Date: 2026-12-23 / 2026-12-24
Environment: local Windows, Node 25.2.0, Next.js 16.5.3

## Commands executed

| Command | Result |
| --- | --- |
| `npm run lint` | Passed |
| `npm run typecheck` | Passed |
| `npm test` | 9 unit tests passed |
| `npm run build` | Passed |
| `npx playwright test --project=chromium` | Functional and visual capture passed after fixes |
| `npx playwright test e2e/portfolio.spec.ts --project=mobile` | 6 tests passed |

## Covered flows

- `/` redirects to `/en`
- `/en` and `/pt-br` render
- Project case study `/en/projects/atlas`
- Language switch
- Command palette
- Payment demo
- WhatsApp, email and LinkedIn links
- Resume PDF download routes
- Assistant API in local search mode without Ollama

## Visual review

Three review cycles were executed with Playwright screenshots in `e2e/screenshots/`.

Corrections made after review:

- Header overlap on section titles
- Lattice framing
- Mobile CTA stacking
- Hash navigation
- Monogram readability
- Button contrast
- Floating assistant overlap on small screens

## Not claimed

INP was not measured by the Lighthouse run. Performance targets are reported separately in `docs/PERFORMANCE.md`.

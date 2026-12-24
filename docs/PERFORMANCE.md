# Performance report

Measured with Lighthouse against the production server at `http://localhost:3000/en`.
These are local measurements, not a production CDN result.

## Latest isolated run

- Date: 2026-12-24T01:01:03.368Z
- Performance: 69
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- LCP: 0.9 s
- CLS: 0
- FCP: 0.9 s
- TBT: 7,870 ms
- Speed Index: 3.1 s
- TTI: 8.9 s
- INP: not measured

## Other measured runs on the same machine

| Run | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| First production measurement, port 3001 | 73 | 97 | 100 | 92 | 0.9 s | 0 | 1,730 ms |
| After contrast and canonical fixes | 64 | 100 | 100 | 100 | 0.9 s | 0 | 5,650 ms |
| Repeat | 69 | 100 | 100 | 100 | 0.9 s | 0 | 9,520 ms |
| Isolated | 67 | 100 | 100 | 100 | 0.9 s | 0 | 3,810 ms |
| After deferring WebGL | 78 | 100 | 100 | 100 | 0.9 s | 0 | 990 ms |
| After longer WebGL deferral | 79 | 100 | 100 | 100 | 0.9 s | 0 | 920 ms |
| Latest isolated run | 69 | 100 | 100 | 100 | 0.9 s | 0 | 7,870 ms |

## Targets

| Target | Status |
| --- | --- |
| Performance >= 90 | Not met in the measured runs |
| Accessibility >= 95 | Met in the latest runs |
| Best Practices >= 95 | Met |
| SEO >= 95 | Met after canonical correction |
| LCP <= 2.5 s | Met in the measured runs |
| CLS <= 0.1 | Met in the measured runs |
| INP <= 200 ms | Not measured |

The raw latest report is in `docs/lighthouse-en.json`.

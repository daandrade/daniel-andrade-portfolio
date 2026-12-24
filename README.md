# Daniel Andrade — Portfolio

International portfolio for Daniel Andrade, Senior Software Engineer.

The site presents verified professional information, case studies with honest status labels, and local engineering demos. It does not invent jobs, metrics or availability.

## Run locally

```shell
npm install
npm run dev
```

Open [http://localhost:3000/en](http://localhost:3000/en) or [http://localhost:3000/pt-br](http://localhost:3000/pt-br).

Public site: [https://daandrade.github.io/daniel-andrade-portfolio/](https://daandrade.github.io/daniel-andrade-portfolio/)

## Scripts

- `npm run dev` — local development
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — ESLint
- `npm run typecheck` — TypeScript
- `npm test` — unit tests
- `npm run test:e2e` — Playwright

## Optional local model

The assistant works without Ollama. To try a local model, copy `.env.example` to `.env.local` and keep Ollama on `127.0.0.1`. See [docs/OLLAMA.md](docs/OLLAMA.md).

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Content updates](docs/CONTENT.md)
- [Publishing](docs/PUBLISHING.md)
- [Test report](docs/TEST_REPORT.md)
- [Unconfirmed information](docs/UNCONFIRMED.md)

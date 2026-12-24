# Architecture

The portfolio is a Next.js App Router application. Professional facts live in typed content modules, not in UI components.

## Routes

- `/` redirects to `/en`
- `/en` and `/pt-br` render the home experience
- `/[locale]/projects/[slug]` renders a case study
- `/api/assistant` answers from the local knowledge base and may call Ollama on the server

## Content

- `src/config/site.ts` — contact and public identity
- `src/content/*` — profile, experience, skills, projects, knowledge base
- `messages/en.json` and `messages/pt-br.json` — interface copy

## Interactive systems

- Hero lattice: React Three Fiber with an SVG fallback
- Payment playground: deterministic state machine
- SQL playground: locked scenarios over local fixtures
- RAG visualizer: local BM25 retrieval
- Ask Daniel AI: lexical retrieval, optional local model

## Rendering

Most sections are Server Components. Client Components are used for the header, timeline, demos, assistant and command palette.

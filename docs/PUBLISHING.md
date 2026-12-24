# Publishing

The public GitHub Pages URL is:

https://daandrade.github.io/daniel-andrade-portfolio/

GitHub Pages serves a static export from the `gh-pages` branch. The assistant uses local search in that environment, because the optional Ollama API route is not available on Pages.

For another host:

1. Set `NEXT_PUBLIC_SITE_URL` to the production URL.
2. Run `npm run build`.
3. Serve with `npm run start` or a Node host that supports Next.js.


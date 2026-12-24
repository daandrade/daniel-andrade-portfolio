# Optional Ollama setup

The assistant does not require Ollama. Without a local model it stays in search mode and says so.

1. Install Ollama locally.
2. Pull a model, for example `ollama pull llama3.2`.
3. Copy `.env.example` to `.env.local`.
4. Keep `OLLAMA_BASE_URL=http://127.0.0.1:11434`.
5. Restart `npm run dev`.

The browser never talks to Ollama directly. The Next.js route calls the local server. Do not expose port 11434 publicly.

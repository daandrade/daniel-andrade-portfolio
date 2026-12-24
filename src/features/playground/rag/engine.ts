export type RagDocument = {
  id: string;
  title: string;
  body: string;
};

export type RagChunk = {
  id: string;
  documentId: string;
  title: string;
  text: string;
};

export const ragDocuments: RagDocument[] = [
  {
    id: "idempotency",
    title: "Webhook idempotency",
    body: "A payment webhook can arrive more than once. The service stores the provider event identifier before applying a second financial effect. If the identifier already exists, the handler acknowledges the event and leaves the payment unchanged.",
  },
  {
    id: "queues",
    title: "Asynchronous payment work",
    body: "Checkout should acknowledge quickly. Capture, reconciliation and notification move to a queue. A worker retries provider failures without creating a second charge when the original idempotency key is reused.",
  },
  {
    id: "atlas",
    title: "Atlas evidence model",
    body: "Atlas follows a change across repositories and labels each relation as proven, inferred or unknown. A language model may explain a result later. It does not create the relation. Unresolved client code is reported as a blind spot.",
  },
  {
    id: "migration",
    title: "SQL migration review",
    body: "A MySQL to SQL Server migration needs result comparison, not only syntax translation. NULL handling, pagination and ordering can change the page a report returns even when both queries succeed.",
  },
];

export function chunkDocuments(documents: RagDocument[], size = 180): RagChunk[] {
  const chunks: RagChunk[] = [];
  for (const document of documents) {
    const sentences = document.body.split(/(?<=\.)\s+/);
    let buffer = "";
    let index = 0;
    for (const sentence of sentences) {
      if ((buffer + " " + sentence).trim().length > size && buffer) {
        chunks.push({
          id: `${document.id}-${index}`,
          documentId: document.id,
          title: document.title,
          text: buffer.trim(),
        });
        index += 1;
        buffer = sentence;
      } else {
        buffer = `${buffer} ${sentence}`.trim();
      }
    }
    if (buffer) {
      chunks.push({
        id: `${document.id}-${index}`,
        documentId: document.id,
        title: document.title,
        text: buffer.trim(),
      });
    }
  }
  return chunks;
}

function tokenize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length > 2);
}

export function rankChunks(query: string, chunks: RagChunk[]) {
  const docs = chunks.map((chunk) => tokenize(chunk.text));
  const queryTokens = tokenize(query);
  const df = new Map<string, number>();
  for (const tokens of docs) {
    for (const token of new Set(tokens)) {
      df.set(token, (df.get(token) ?? 0) + 1);
    }
  }

  const avgdl = docs.reduce((sum, tokens) => sum + tokens.length, 0) / Math.max(docs.length, 1);
  const k1 = 1.2;
  const b = 0.75;

  return chunks
    .map((chunk, index) => {
      const tokens = docs[index];
      const tf = new Map<string, number>();
      for (const token of tokens) tf.set(token, (tf.get(token) ?? 0) + 1);
      let score = 0;
      for (const token of queryTokens) {
        const freq = tf.get(token) ?? 0;
        if (!freq) continue;
        const idf = Math.log(1 + (chunks.length - (df.get(token) ?? 0) + 0.5) / ((df.get(token) ?? 0) + 0.5));
        score += idf * ((freq * (k1 + 1)) / (freq + k1 * (1 - b + b * (tokens.length / avgdl))));
      }
      return { chunk, score };
    })
    .sort((a, b) => b.score - a.score);
}

export function runRag(query: string) {
  const chunks = chunkDocuments(ragDocuments);
  const ranking = rankChunks(query, chunks);
  const selected = ranking.filter((item) => item.score > 0).slice(0, 3);
  const context = selected.map((item) => item.chunk.text).join(" ");
  const answer = selected.length
    ? selected.map((item) => item.chunk.text).join(" ")
    : "";

  return {
    method: "bm25" as const,
    chunks,
    ranking,
    selected,
    context,
    answer,
  };
}

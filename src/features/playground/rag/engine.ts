import type { Locale } from "@/types/content";

export type RagDocument = {
  id: string;
  title: Record<Locale, string>;
  body: Record<Locale, string>;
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
    title: { en: "Webhook idempotency", "pt-br": "Idempotência de webhook" },
    body: {
      en: "A payment webhook can arrive more than once. The service stores the provider event identifier before applying a second financial effect. If the identifier already exists, the handler acknowledges the event and leaves the payment unchanged.",
      "pt-br":
        "Um webhook de pagamento pode chegar mais de uma vez. O serviço grava o identificador do evento do provedor antes de aplicar um segundo efeito financeiro. Se o identificador já existe, o handler confirma o evento e mantém o pagamento inalterado.",
    },
  },
  {
    id: "queues",
    title: { en: "Asynchronous payment work", "pt-br": "Trabalho assíncrono de pagamento" },
    body: {
      en: "Checkout should acknowledge quickly. Capture, reconciliation and notification move to a queue. A worker retries provider failures without creating a second charge when the original idempotency key is reused.",
      "pt-br":
        "O checkout deve confirmar rapidamente. Captura, conciliação e notificação seguem para uma fila. Um worker repete falhas do provedor sem criar uma segunda cobrança quando a chave de idempotência original é reutilizada.",
    },
  },
  {
    id: "atlas",
    title: { en: "Atlas evidence model", "pt-br": "Modelo de evidência do Atlas" },
    body: {
      en: "Atlas follows a change across repositories and labels each relation as proven, inferred or unknown. A language model may explain a result later. It does not create the relation. Unresolved client code is reported as a blind spot.",
      "pt-br":
        "O Atlas acompanha uma mudança entre repositórios e classifica cada relação como comprovada, inferida ou desconhecida. Um modelo de linguagem pode explicar o resultado depois. Ele não cria a relação. Código de cliente não resolvido é informado como ponto cego.",
    },
  },
  {
    id: "migration",
    title: { en: "SQL migration review", "pt-br": "Revisão de migração SQL" },
    body: {
      en: "A MySQL to SQL Server migration needs result comparison, not only syntax translation. NULL handling, pagination and ordering can change the page a report returns even when both queries succeed.",
      "pt-br":
        "Uma migração de MySQL para SQL Server precisa comparar resultados, não apenas traduzir sintaxe. O tratamento de NULL, a paginação e a ordenação podem alterar a página retornada por um relatório mesmo quando as duas consultas funcionam.",
    },
  },
];

export function chunkDocuments(documents: RagDocument[], locale: Locale, size = 180): RagChunk[] {
  const chunks: RagChunk[] = [];
  for (const document of documents) {
    const sentences = document.body[locale].split(/(?<=\.)\s+/);
    let buffer = "";
    let index = 0;
    for (const sentence of sentences) {
      if ((buffer + " " + sentence).trim().length > size && buffer) {
        chunks.push({
          id: `${document.id}-${index}`,
          documentId: document.id,
          title: document.title[locale],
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
        title: document.title[locale],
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

export function runRag(query: string, locale: Locale = "en") {
  const chunks = chunkDocuments(ragDocuments, locale);
  const ranking = rankChunks(query, chunks);
  const selected = ranking.filter((item) => item.score > 0).slice(0, 3);
  const context = selected.map((item) => item.chunk.text).join(" ");
  const answer = selected.length ? selected.map((item) => item.chunk.text).join(" ") : "";

  return {
    method: "bm25" as const,
    chunks,
    ranking,
    selected,
    context,
    answer,
  };
}

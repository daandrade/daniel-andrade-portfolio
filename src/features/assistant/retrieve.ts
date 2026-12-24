import { buildKnowledgeBase, type KnowledgeChunk } from "@/content/knowledge";
import type { Locale } from "@/types/content";

function tokenize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length > 2);
}

export function retrieveKnowledge(query: string, locale: Locale, limit = 4) {
  const chunks = buildKnowledgeBase(locale);
  const queryTokens = tokenize(query);

  const ranked = chunks
    .map((chunk) => {
      const titleTokens = new Set(tokenize(chunk.title));
      const textTokens = new Set(tokenize(chunk.text));
      const score = queryTokens.reduce((sum, token) => {
        if (titleTokens.has(token)) return sum + 3;
        if (textTokens.has(token)) return sum + 1;
        return sum;
      }, 0);
      return { chunk, score };
    })
    .filter((item) => item.score >= 2 || (queryTokens.length === 1 && item.score > 0))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);

  return ranked;
}

export function composeSearchAnswer(
  query: string,
  locale: Locale,
): { answer: string; sources: KnowledgeChunk[]; mode: "search" } {
  const ranked = retrieveKnowledge(query, locale);
  if (ranked.length === 0) {
    return {
      mode: "search",
      sources: [],
      answer:
        locale === "pt-br"
          ? "Não tenho informação verificada sobre isso."
          : "I do not have verified information about that.",
    };
  }

  const answer = ranked
    .map((item) => `${item.chunk.title}: ${item.chunk.text}`)
    .join(" ")
    .slice(0, 900);

  return {
    mode: "search",
    sources: ranked.map((item) => item.chunk),
    answer,
  };
}

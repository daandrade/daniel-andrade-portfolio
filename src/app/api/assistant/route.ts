import { NextResponse } from "next/server";
import { z } from "zod";
import { composeSearchAnswer } from "@/features/assistant/retrieve";
import { isLocale } from "@/lib/locale";

const bodySchema = z.object({
  query: z.string().trim().min(2).max(500),
  locale: z.string(),
});

async function askOllama(prompt: string) {
  const base = process.env.OLLAMA_BASE_URL;
  const model = process.env.OLLAMA_MODEL;
  if (!base || !model) return null;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(`${base.replace(/\/$/, "")}/api/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        prompt,
        stream: false,
      }),
      signal: controller.signal,
    });
    if (!response.ok) return null;
    const data = (await response.json()) as { response?: string };
    return data.response?.trim() || null;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export async function POST(request: Request) {
  const json = await request.json().catch(() => null);
  const parsed = bodySchema.safeParse(json);
  if (!parsed.success || !isLocale(parsed.data.locale)) {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  const search = composeSearchAnswer(parsed.data.query, parsed.data.locale);
  const prompt = [
    "Answer only with the verified notes below.",
    "If the notes are not enough, say you do not have verified information.",
    "Do not invent jobs, metrics, availability, salary or private data.",
    `Question: ${parsed.data.query}`,
    `Notes: ${search.sources.map((source) => source.text).join("\n")}`,
  ].join("\n");

  const modelAnswer = search.sources.length > 0 ? await askOllama(prompt) : null;

  return NextResponse.json({
    mode: modelAnswer ? "model" : "search",
    answer: modelAnswer ?? search.answer,
    sources: search.sources.map((source) => ({
      id: source.id,
      title: source.title,
      href: source.href,
    })),
  });
}

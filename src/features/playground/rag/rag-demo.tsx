"use client";

import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import type { Locale } from "@/types/content";
import { runRag } from "./engine";

export function RagDemo() {
  const t = useTranslations("Rag");
  const locale = useLocale() as Locale;
  const defaultQuery = t("defaultQuery");
  const [query, setQuery] = useState(defaultQuery);
  const [result, setResult] = useState(() => runRag(defaultQuery, locale));

  return (
    <div className="surface rounded-[2rem] p-5 md:p-7">
      <p className="text-sm text-muted">{t("method")}</p>
      <form
        className="mt-5 flex flex-col gap-3 md:flex-row"
        onSubmit={(event) => {
          event.preventDefault();
          setResult(runRag(query, locale));
        }}
      >
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t("placeholder")}
          className="flex-1 rounded-full border border-line bg-bg px-4 py-3"
        />
        <button type="submit" className="rounded-full bg-blue-strong px-5 py-3 text-sm text-white">
          {t("run")}
        </button>
      </form>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Block title={t("chunks")} items={result.chunks.map((chunk) => `${chunk.title}: ${chunk.text}`)} />
        <Block
          title={t("ranking")}
          items={result.ranking.slice(0, 5).map((item) => `${item.score.toFixed(3)} · ${item.chunk.title}`)}
        />
        <Block title={t("context")} items={result.context ? [result.context] : [t("empty")]} />
        <Block title={t("answer")} items={result.answer ? [result.answer] : [t("empty")]} />
      </div>
      <div className="mt-4">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-cyan">{t("sources")}</p>
        <ul className="mt-2 text-sm text-muted">
          {result.selected.map((item) => (
            <li key={item.chunk.id}>{item.chunk.title}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Block({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl border border-line p-4">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-cyan">{title}</p>
      <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

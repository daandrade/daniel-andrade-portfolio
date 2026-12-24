"use client";

import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { useAppState } from "@/components/layout/app-providers";
import { siteConfig } from "@/config/site";
import { composeSearchAnswer } from "@/features/assistant/retrieve";
import { mailtoHref, whatsappHref } from "@/lib/contact";
import { withBasePath } from "@/lib/paths";
import type { Locale } from "@/types/content";

type Message = {
  role: "user" | "assistant";
  text: string;
  sources?: { id: string; title: string; href?: string }[];
};

const suggestions = {
  en: [
    "Tell me about Daniel.",
    "Why should I hire Daniel?",
    "What is his experience with financial systems?",
    "Has he worked as a Tech Lead?",
    "What is his experience with AWS?",
    "What AI projects has he developed?",
    "How can I contact him?",
  ],
  "pt-br": [
    "Fale sobre o Daniel.",
    "Por que contratar o Daniel?",
    "Qual a experiência dele com sistemas financeiros?",
    "Ele já atuou como Tech Lead?",
    "Qual a experiência dele com AWS?",
    "Quais projetos de IA ele desenvolveu?",
    "Como posso falar com ele?",
  ],
} as const;

export function AskDanielPanel() {
  const t = useTranslations("Assistant");
  const locale = useLocale() as Locale;
  const { assistantOpen, setAssistantOpen } = useAppState();
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [mode, setMode] = useState<"search" | "model">("search");
  const [messages, setMessages] = useState<Message[]>([]);

  const chips = useMemo(() => suggestions[locale], [locale]);

  const send = async (query: string) => {
    const trimmed = query.trim();
    if (!trimmed) return;
    setMessages((current) => [...current, { role: "user", text: trimmed }]);
    setInput("");
    setLoading(true);
    setError("");
    try {
      const response = await fetch(withBasePath("/api/assistant"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: trimmed, locale }),
      });
      if (!response.ok) throw new Error("failed");
      const data = (await response.json()) as {
        mode: "search" | "model";
        answer: string;
        sources: { id: string; title: string; href?: string }[];
      };
      setMode(data.mode);
      setMessages((current) => [
        ...current,
        { role: "assistant", text: data.answer, sources: data.sources },
      ]);
    } catch {
      const local = composeSearchAnswer(trimmed, locale);
      setMode("search");
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          text: local.answer,
          sources: local.sources.map((source) => ({
            id: source.id,
            title: source.title,
            href: source.href,
          })),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (!assistantOpen) {
    return (
      <button
        type="button"
        onClick={() => setAssistantOpen(true)}
        className="fixed bottom-3 right-3 z-40 hidden rounded-full bg-blue-strong px-4 py-3 text-sm text-white shadow-lg sm:inline-flex"
      >
        {t("open")}
      </button>
    );
  }

  return (
    <div className="fixed inset-x-3 bottom-3 z-50 mx-auto flex max-h-[80vh] w-auto max-w-lg flex-col overflow-hidden rounded-[1.6rem] border border-line bg-bg-secondary shadow-2xl md:inset-x-auto md:right-5">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div>
          <p className="font-display">{t("name")}</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-cyan">
            {mode === "model" ? t("modeModel") : t("modeSearch")}
          </p>
        </div>
        <button type="button" onClick={() => setAssistantOpen(false)} className="text-sm text-muted">
          {t("close")}
        </button>
      </div>
      <div className="flex-1 space-y-3 overflow-auto px-4 py-4">
        <p className="text-sm text-muted">{t("intro")}</p>
        <div className="flex flex-wrap gap-2">
          {chips.map((chip) => (
            <button
              key={chip}
              type="button"
              className="rounded-full border border-line px-3 py-1 text-xs"
              onClick={() => send(chip)}
            >
              {chip}
            </button>
          ))}
        </div>
        {messages.map((message, index) => (
          <div
            key={`${message.role}-${index}`}
            className={`rounded-2xl px-3 py-2 text-sm leading-6 ${
              message.role === "user" ? "bg-blue/20" : "bg-surface"
            }`}
          >
            <p>{message.text}</p>
            {message.sources?.length ? (
              <ul className="mt-2 space-y-1 text-xs text-cyan">
                {message.sources.map((source) => (
                  <li key={source.id}>
                    {source.href ? <a href={source.href}>{source.title}</a> : source.title}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ))}
        {loading ? <p className="text-sm text-muted">{t("loading")}</p> : null}
        {error ? <p className="text-sm text-cyan">{error}</p> : null}
      </div>
      <div className="border-t border-line p-3">
        <div className="mb-2 flex gap-3 text-xs text-muted">
          <a href={mailtoHref()}>{siteConfig.email}</a>
          <a href={whatsappHref(locale)} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
        </div>
        <form
          className="flex gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            void send(input);
          }}
        >
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder={t("placeholder")}
            className="flex-1 rounded-full border border-line bg-bg px-3 py-2 text-sm"
          />
          <button type="submit" className="rounded-full bg-blue-strong px-4 py-2 text-sm text-white">
            {t("send")}
          </button>
        </form>
      </div>
    </div>
  );
}

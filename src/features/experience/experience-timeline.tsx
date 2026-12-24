"use client";

import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { experience } from "@/content/experience";
import type { Locale } from "@/types/content";

export function ExperienceTimeline() {
  const t = useTranslations("Experience");
  const locale = useLocale() as Locale;
  const [activeId, setActiveId] = useState(experience[0]?.id ?? "");
  const active = experience.find((item) => item.id === activeId) ?? experience[0];

  if (!active) return null;

  return (
    <div className="mt-12 grid gap-8 lg:grid-cols-[280px_1fr]">
      <div className="flex gap-3 overflow-x-auto pb-2 lg:flex-col" role="tablist" aria-label={t("select")}>
        {experience.map((item) => {
          const selected = item.id === active.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              className={`min-w-[220px] rounded-2xl border px-4 py-4 text-left ${
                selected ? "border-blue bg-surface" : "border-line bg-transparent"
              }`}
              onClick={() => setActiveId(item.id)}
            >
              <span className="block font-display text-lg">{item.company}</span>
              <span className="mt-1 block text-sm text-muted">{item.role[locale]}</span>
              <span className="mt-2 block font-mono text-xs text-cyan">{item.period[locale]}</span>
            </button>
          );
        })}
      </div>
      <article className="surface rounded-[2rem] p-6 md:p-8" role="tabpanel">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan">{active.period[locale]}</p>
        <h3 className="mt-3 font-display text-3xl">{active.company}</h3>
        <p className="mt-2 text-muted">{active.role[locale]}</p>
        <Section title={t("context")} items={[active.context[locale]]} />
        <Section title={t("responsibilities")} items={active.responsibilities[locale]} />
        <Section title={t("problems")} items={active.problems[locale]} />
        <Section title={t("decisions")} items={active.decisions[locale]} />
        <Section title={t("outcomes")} items={active.outcomes[locale]} />
        <div className="mt-6">
          <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-cyan">{t("technologies")}</h4>
          <p className="mt-3 text-sm text-muted">{active.technologies.join(" · ")}</p>
        </div>
      </article>
    </div>
  );
}

function Section({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mt-6">
      <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-cyan">{title}</h4>
      <ul className="mt-3 space-y-2 text-sm leading-7 text-muted">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

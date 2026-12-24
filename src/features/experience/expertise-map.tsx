"use client";

import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { skillCategories } from "@/content/skills";
import type { Locale, SkillEvidence } from "@/types/content";

const layers = [
  { id: "frontend", label: "Interface" },
  { id: "backend", label: "API / Domain" },
  { id: "database", label: "Data" },
  { id: "cloud", label: "Runtime" },
  { id: "architecture", label: "Architecture" },
  { id: "ai", label: "Applied AI" },
] as const;

export function ExpertiseMap() {
  const t = useTranslations("Expertise");
  const locale = useLocale() as Locale;
  const [active, setActive] = useState<(typeof layers)[number]["id"]>("backend");
  const category = skillCategories.find((item) => item.id === active) ?? skillCategories[0];

  const evidenceLabel = (evidence: SkillEvidence) => {
    if (evidence === "professional") return t("professional");
    if (evidence === "study") return t("study");
    return t("portfolio");
  };

  return (
    <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="surface rounded-[2rem] p-6">
        <div className="space-y-3">
          {layers.map((layer, index) => (
            <button
              key={layer.id}
              type="button"
              onClick={() => setActive(layer.id)}
              className={`flex w-full items-center justify-between rounded-2xl border px-4 py-4 text-left ${
                active === layer.id ? "border-cyan bg-bg-secondary" : "border-line"
              }`}
              style={{ marginLeft: `${index * 8}px`, width: `calc(100% - ${index * 8}px)` }}
            >
              <span className="font-display text-lg">{layer.label}</span>
              <span className="font-mono text-xs text-muted">0{index + 1}</span>
            </button>
          ))}
        </div>
      </div>
      <div>
        <h3 className="font-display text-3xl">{category.title[locale]}</h3>
        <p className="mt-3 text-muted">{category.summary[locale]}</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {category.skills.map((skill) => (
            <li key={skill.name} className="rounded-2xl border border-line px-4 py-3">
              <p>{skill.name}</p>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-cyan">
                {evidenceLabel(skill.evidence)}
              </p>
            </li>
          ))}
        </ul>
        <details className="mt-8 rounded-2xl border border-line p-4">
          <summary className="cursor-pointer text-sm">{t("accessible")}</summary>
          <div className="mt-4 space-y-4 text-sm text-muted">
            {skillCategories.map((item) => (
              <div key={item.id}>
                <p className="text-text">{item.title[locale]}</p>
                <p>
                  {item.skills
                    .map((skill) => `${skill.name} (${evidenceLabel(skill.evidence)})`)
                    .join(", ")}
                </p>
              </div>
            ))}
          </div>
        </details>
      </div>
    </div>
  );
}

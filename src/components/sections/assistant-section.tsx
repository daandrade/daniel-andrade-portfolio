"use client";

import { useTranslations } from "next-intl";
import { useAppState } from "@/components/layout/app-providers";

export function AssistantSection() {
  const t = useTranslations("Assistant");
  const { setAssistantOpen } = useAppState();

  return (
    <section id="assistant" className="section-shell section-space relative z-10">
      <div className="surface rounded-[2rem] p-8">
        <p className="kicker">{t("kicker")}</p>
        <h2 className="fluid-title font-display mt-4">{t("title")}</h2>
        <p className="mt-4 max-w-2xl text-muted">{t("intro")}</p>
        <button
          type="button"
          onClick={() => setAssistantOpen(true)}
          className="mt-6 rounded-full bg-blue-strong px-5 py-3 text-sm text-white"
        >
          {t("open")}
        </button>
      </div>
    </section>
  );
}

"use client";

import { useLocale, useTranslations } from "next-intl";
import { PaymentDemo } from "./payment/payment-demo";
import { RagDemo } from "./rag/rag-demo";
import { SqlDemo } from "./sql/sql-demo";

export function PlaygroundSection() {
  const t = useTranslations("Playground");
  const locale = useLocale();

  return (
    <section id="ai-lab" className="section-shell section-space relative z-10">
      <p className="kicker">{t("kicker")}</p>
      <h2 className="fluid-title font-display mt-4 max-w-3xl">{t("title")}</h2>
      <p className="mt-5 max-w-2xl text-muted">{t("intro")}</p>
      <div className="mt-12 space-y-10">
        <div id="payments">
          <h3 className="mb-4 font-display text-2xl">{t("payments")}</h3>
          <PaymentDemo />
        </div>
        <div id="sql">
          <h3 className="mb-4 font-display text-2xl">{t("sql")}</h3>
          <SqlDemo />
        </div>
        <div id="rag">
          <h3 className="mb-4 font-display text-2xl">{t("rag")}</h3>
          <RagDemo key={locale} />
        </div>
      </div>
    </section>
  );
}

import { getTranslations } from "next-intl/server";
import { ExpertiseMap } from "@/features/experience/expertise-map";

export async function ExpertiseSection() {
  const t = await getTranslations("Expertise");

  return (
    <section id="expertise" className="section-shell section-space relative z-10">
      <p className="kicker">{t("kicker")}</p>
      <h2 className="fluid-title font-display mt-4 max-w-3xl">{t("title")}</h2>
      <p className="mt-5 max-w-2xl text-muted">{t("intro")}</p>
      <ExpertiseMap />
    </section>
  );
}

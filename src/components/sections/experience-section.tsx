import { getTranslations } from "next-intl/server";
import { ExperienceTimeline } from "@/features/experience/experience-timeline";

export async function ExperienceSection() {
  const t = await getTranslations("Experience");

  return (
    <section id="experience" className="section-shell section-space relative z-10">
      <p className="kicker">{t("kicker")}</p>
      <h2 className="fluid-title font-display mt-4 max-w-3xl">{t("title")}</h2>
      <p className="mt-5 max-w-2xl text-muted">{t("intro")}</p>
      <ExperienceTimeline />
    </section>
  );
}

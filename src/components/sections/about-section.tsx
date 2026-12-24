import { getLocale, getTranslations } from "next-intl/server";
import { Monogram } from "@/components/ui/monogram";
import { profile } from "@/content/profile";
import type { Locale } from "@/types/content";

export async function AboutSection() {
  const t = await getTranslations("About");
  const locale = (await getLocale()) as Locale;

  return (
    <section id="about" className="section-shell relative z-10 py-24">
      <p className="kicker">{t("kicker")}</p>
      <div className="mt-6 grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="surface relative overflow-hidden rounded-[2rem] p-8">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-blue/20 blur-3xl" />
          <Monogram className="h-24 w-24" />
          <p className="mt-8 font-display text-3xl">Daniel Andrade</p>
          <p className="mt-2 text-muted">Senior Software Engineer</p>
          <p className="sr-only">{t("portrait")}</p>
          <dl className="mt-10 space-y-5 text-sm">
            <div>
              <dt className="font-mono text-xs uppercase tracking-[0.16em] text-cyan">{t("education")}</dt>
              <dd className="mt-2">
                {profile.education.degree[locale]}
                <br />
                {profile.education.school}
                <br />
                {profile.education.period}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-[0.16em] text-cyan">{t("languages")}</dt>
              <dd className="mt-2 space-y-1">
                {profile.languages.map((language) => (
                  <p key={language.name.en}>
                    {language.name[locale]} — {language.level[locale]}
                  </p>
                ))}
              </dd>
            </div>
          </dl>
        </div>
        <div>
          <h2 className="fluid-title font-display">{t("title")}</h2>
          <div className="mt-8 space-y-5 text-base leading-8 text-muted">
            {profile.about[locale].map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-10">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-cyan">{t("courses")}</h3>
            <ul className="mt-4 grid gap-2 text-sm text-muted md:grid-cols-2">
              {profile.courses.map((course) => (
                <li key={course}>{course}</li>
              ))}
            </ul>
          </div>
          <div className="mt-10 space-y-5">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-cyan">{t("recommendations")}</h3>
            {profile.recommendations.map((item) => (
              <blockquote key={item.author} className="border-l border-line pl-4 text-sm leading-7 text-muted">
                “{item.quote[locale]}”
                <footer className="mt-2 text-text">
                  {item.author} · {item.source}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

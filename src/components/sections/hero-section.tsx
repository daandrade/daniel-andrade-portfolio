import { getLocale, getTranslations } from "next-intl/server";
import { HeroLattice } from "@/components/three/hero-lattice";
import { siteConfig } from "@/config/site";
import { profile } from "@/content/profile";
import { mailtoHref, whatsappHref } from "@/lib/contact";
import { withBasePath } from "@/lib/paths";
import { getResume } from "@/lib/resume";
import type { Locale } from "@/types/content";
import { LocalClock } from "./local-clock";

export async function HeroSection() {
  const t = await getTranslations("Hero");
  const locale = (await getLocale()) as Locale;
  const resume = getResume(locale);

  return (
    <section id="hero" className="section-shell relative z-10 grid min-h-screen items-center gap-10 pb-24 pt-28 lg:grid-cols-[1.05fr_0.95fr]">
      <div>
        <p className="kicker">{t("role")}</p>
        <h1 className="fluid-hero font-display mt-5">{siteConfig.name}</h1>
        <p className="mt-6 max-w-xl font-display text-xl text-cyan md:text-2xl">{t("pillars")}</p>
        <p className="mt-5 max-w-xl text-base leading-7 text-muted md:text-lg">
          {profile.headline[locale]} {profile.summary[locale]}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={whatsappHref(locale)}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-blue-strong px-5 py-3 text-center text-sm text-white"
          >
            {t("talk")}
          </a>
          <a href={withBasePath(`/${locale}#projects`)} className="rounded-full border border-line px-5 py-3 text-center text-sm">
            {t("work")}
          </a>
          <a
            href={withBasePath(resume.path)}
            download={resume.fileName}
            className="rounded-full border border-line px-5 py-3 text-center text-sm"
          >
            {t("resume")}
          </a>
        </div>
        <div className="mt-8 flex flex-wrap gap-4 text-sm text-muted">
          <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">
            {t("linkedin")}
          </a>
          <a href={siteConfig.github} target="_blank" rel="noreferrer">
            {t("github")}
          </a>
          <a href={mailtoHref()}>{t("email")}</a>
          <a href={whatsappHref(locale)} target="_blank" rel="noreferrer">
            {t("whatsapp")}
          </a>
        </div>
        <div className="mt-8 mb-10 flex flex-wrap gap-6 font-mono text-xs uppercase tracking-[0.16em] text-muted sm:mb-0">
          <span>{t("location")}</span>
          <LocalClock label={t("localTime")} />
        </div>
      </div>
      <div className="relative min-h-[380px] overflow-hidden rounded-[2rem] border border-line bg-bg-secondary/40 lg:min-h-[560px]">
        <div className="absolute inset-0">
          <HeroLattice label={t("lattice")} />
        </div>
      </div>
    </section>
  );
}

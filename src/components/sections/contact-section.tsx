"use client";

import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { siteConfig } from "@/config/site";
import { mailtoHref, whatsappHref } from "@/lib/contact";
import { withBasePath } from "@/lib/paths";
import { getResume } from "@/lib/resume";
import type { Locale } from "@/types/content";

export function ContactSection() {
  const t = useTranslations("Contact");
  const locale = useLocale() as Locale;
  const resume = getResume(locale);
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(siteConfig.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="contact" className="section-shell section-space relative z-10">
      <div className="overflow-hidden rounded-[2.2rem] border border-line bg-bg-secondary px-6 py-10 md:px-12 md:py-12">
        <p className="kicker">{t("kicker")}</p>
        <h2 className="fluid-title font-display mt-4 max-w-3xl">{t("title")}</h2>
        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href={whatsappHref(locale)}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-blue-strong px-5 py-3 text-sm text-white"
          >
            {t("whatsapp")}
          </a>
          <a href={mailtoHref()} className="rounded-full border border-line px-5 py-3 text-sm">
            {t("email")}
          </a>
          <button type="button" onClick={copyEmail} className="rounded-full border border-line px-5 py-3 text-sm">
            {copied ? t("copied") : t("copy")}
          </button>
          <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" className="rounded-full border border-line px-5 py-3 text-sm">
            {t("linkedin")}
          </a>
          <a href={siteConfig.github} target="_blank" rel="noreferrer" className="rounded-full border border-line px-5 py-3 text-sm">
            {t("github")}
          </a>
          <a href={withBasePath(resume.path)} download={resume.fileName} className="rounded-full border border-line px-5 py-3 text-sm">
            {t("resume")}
          </a>
        </div>
      </div>
    </section>
  );
}

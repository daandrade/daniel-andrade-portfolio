"use client";

import { Menu, X } from "lucide-react";
import dynamic from "next/dynamic";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";

const CommandPalette = dynamic(
  () => import("@/features/command-palette/command-palette").then((mod) => mod.CommandPalette),
  { ssr: false },
);
const AskDanielPanel = dynamic(
  () => import("@/features/assistant/ask-daniel-panel").then((mod) => mod.AskDanielPanel),
  { ssr: false },
);
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { whatsappHref } from "@/lib/contact";
import { withBasePath } from "@/lib/paths";
import type { Locale } from "@/types/content";
import { Monogram } from "@/components/ui/monogram";
import { useAppState } from "./app-providers";

const sections = [
  { id: "about", key: "about" },
  { id: "experience", key: "experience" },
  { id: "projects", key: "projects" },
  { id: "ai-lab", key: "aiLab" },
  { id: "contact", key: "contact" },
] as const;

export function SiteHeader() {
  const t = useTranslations("Nav");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const { setCommandOpen, setAssistantOpen } = useAppState();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["hero", ...sections.map((section) => section.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.15, 0.4] },
    );
    ids.forEach((id) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setCommandOpen]);

  const switchLocale = () => {
    const next = locale === "en" ? "pt-br" : "en";
    router.replace(pathname, { locale: next });
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors ${
          scrolled ? "border-b border-line bg-bg/80 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="section-shell flex h-[4.5rem] items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3" aria-label={t("home")}>
            <Monogram className="h-9 w-9" />
          </Link>
          <nav className="hidden items-center gap-6 lg:flex" aria-label={t("primary")}>
            {sections.map((section) => (
              <a
                key={section.id}
                href={withBasePath(`/${locale}#${section.id}`)}
                className={`text-sm ${active === section.id ? "text-text" : "text-muted hover:text-text"}`}
              >
                {t(section.key)}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              className="hidden rounded-full border border-line px-3 py-2 font-mono text-xs text-muted md:inline-flex"
            >
              Ctrl K
            </button>
            <button
              type="button"
              onClick={switchLocale}
              className="rounded-full border border-line px-3 py-2 text-xs uppercase tracking-wider"
              aria-label={`${t("language")} ${locale === "en" ? "PT" : "EN"}`}
            >
              {locale === "en" ? "PT" : "EN"}
            </button>
            <a
              href={whatsappHref(locale)}
              className="hidden rounded-full bg-blue-strong px-4 py-2 text-sm text-white sm:inline-flex"
              target="_blank"
              rel="noreferrer"
            >
              {t("talk")}
            </a>
            <button
              type="button"
              className="inline-flex rounded-full border border-line p-2 lg:hidden"
              aria-expanded={open}
              aria-label={open ? t("close") : t("menu")}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        {open ? (
          <div className="border-t border-line bg-bg-secondary px-4 py-4 lg:hidden">
            <nav className="flex flex-col gap-3" aria-label={t("mobile")}>
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={withBasePath(`/${locale}#${section.id}`)}
                  className="py-2 text-base"
                  onClick={() => setOpen(false)}
                >
                  {t(section.key)}
                </a>
              ))}
              <button
                type="button"
                className="py-2 text-left"
                onClick={() => {
                  setAssistantOpen(true);
                  setOpen(false);
                }}
              >
                {t("assistant")}
              </button>
              <a href={whatsappHref(locale)} target="_blank" rel="noreferrer" className="py-2">
                {t("talk")}
              </a>
            </nav>
          </div>
        ) : null}
      </header>
      <CommandPalette />
      <AskDanielPanel key={locale} />
    </>
  );
}

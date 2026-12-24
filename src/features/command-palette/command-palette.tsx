"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useMemo, useState } from "react";
import { useAppState } from "@/components/layout/app-providers";
import { siteConfig } from "@/config/site";
import { projects } from "@/content/projects";
import { usePathname, useRouter } from "@/i18n/navigation";
import { whatsappHref } from "@/lib/contact";
import { withBasePath } from "@/lib/paths";
import { getResume } from "@/lib/resume";
import type { Locale } from "@/types/content";

type Command = {
  id: string;
  label: string;
  group: string;
  run: () => void;
};

export function CommandPalette() {
  const t = useTranslations("Command");
  const nav = useTranslations("Nav");
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();
  const { commandOpen, setCommandOpen, setAssistantOpen, reduceMotion, setMotion } = useAppState();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const commands = useMemo<Command[]>(() => {
    const resume = getResume(locale);
    const go = (hash: string) => {
      router.push(`/${hash}`);
      const id = hash.replace("#", "");
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };

    return [
      { id: "about", label: nav("about"), group: t("navigate"), run: () => go("#about") },
      { id: "experience", label: nav("experience"), group: t("navigate"), run: () => go("#experience") },
      { id: "projects", label: nav("projects"), group: t("navigate"), run: () => go("#projects") },
      { id: "ai", label: nav("aiLab"), group: t("navigate"), run: () => go("#ai-lab") },
      { id: "contact", label: nav("contact"), group: t("navigate"), run: () => go("#contact") },
      ...projects.map((project) => ({
        id: project.slug,
        label: project.name[locale],
        group: t("projects"),
        run: () => router.push(`/projects/${project.slug}`),
      })),
      {
        id: "copy",
        label: t("copyEmail"),
        group: t("actions"),
        run: () => navigator.clipboard.writeText(siteConfig.email),
      },
      {
        id: "whatsapp",
        label: t("whatsapp"),
        group: t("actions"),
        run: () => window.open(whatsappHref(locale), "_blank", "noopener,noreferrer"),
      },
      {
        id: "linkedin",
        label: t("linkedin"),
        group: t("actions"),
        run: () => window.open(siteConfig.linkedin, "_blank", "noopener,noreferrer"),
      },
      {
        id: "github",
        label: t("github"),
        group: t("actions"),
        run: () => window.open(siteConfig.github, "_blank", "noopener,noreferrer"),
      },
      {
        id: "resume",
        label: t("resume"),
        group: t("actions"),
        run: () => {
          const link = document.createElement("a");
          link.href = withBasePath(resume.path);
          link.download = resume.fileName;
          link.click();
        },
      },
      {
        id: "lang",
        label: t("language"),
        group: t("actions"),
        run: () => router.replace(pathname, { locale: locale === "en" ? "pt-br" : "en" }),
      },
      {
        id: "assistant",
        label: t("assistant"),
        group: t("actions"),
        run: () => setAssistantOpen(true),
      },
      {
        id: "motion",
        label: reduceMotion ? t("motionOn") : t("motionOff"),
        group: t("actions"),
        run: () => setMotion(reduceMotion ? "full" : "reduce"),
      },
    ];
  }, [locale, nav, pathname, reduceMotion, router, setAssistantOpen, setMotion, t]);

  const filtered = commands.filter((command) =>
    command.label.toLowerCase().includes(query.toLowerCase()),
  );

  useEffect(() => {
    if (!commandOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCommandOpen(false);
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActive((value) => Math.min(value + 1, filtered.length - 1));
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        setActive((value) => Math.max(value - 1, 0));
      }
      if (event.key === "Enter" && filtered[active]) {
        event.preventDefault();
        filtered[active].run();
        setCommandOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, commandOpen, filtered, setCommandOpen]);

  if (!commandOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 p-4" onClick={() => setCommandOpen(false)}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t("placeholder")}
        className="mx-auto mt-24 w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-bg-secondary"
        onClick={(event) => event.stopPropagation()}
      >
        <input
          autoFocus
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t("placeholder")}
          className="w-full border-b border-line bg-transparent px-4 py-4 outline-none"
        />
        <ul className="max-h-80 overflow-auto p-2">
          {filtered.length === 0 ? (
            <li className="px-3 py-4 text-sm text-muted">{t("empty")}</li>
          ) : (
            filtered.map((command, index) => (
              <li key={command.id}>
                <button
                  type="button"
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-sm ${
                    index === active ? "bg-surface" : ""
                  }`}
                  onMouseEnter={() => setActive(index)}
                  onClick={() => {
                    command.run();
                    setCommandOpen(false);
                  }}
                >
                  <span>{command.label}</span>
                  <span className="font-mono text-xs text-muted">{command.group}</span>
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}

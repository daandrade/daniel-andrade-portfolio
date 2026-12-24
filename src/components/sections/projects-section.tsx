import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { projects } from "@/content/projects";
import { withBasePath } from "@/lib/paths";
import type { Locale } from "@/types/content";

export async function ProjectsSection() {
  const t = await getTranslations("Projects");
  const locale = (await getLocale()) as Locale;

  return (
    <section id="projects" className="section-shell section-space relative z-10">
      <p className="kicker">{t("kicker")}</p>
      <h2 className="fluid-title font-display mt-4 max-w-3xl">{t("title")}</h2>
      <div className="mt-12 grid gap-6">
        {projects.map((project, index) => (
          <article
            key={project.slug}
            className={`grid gap-6 rounded-[2rem] border border-line p-6 md:grid-cols-[120px_1fr_auto] md:items-center md:p-8 ${
              index % 2 === 0 ? "bg-surface/70" : "bg-transparent"
            }`}
          >
            <p className="font-mono text-sm text-cyan">0{index + 1}</p>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                {project.statusLabel[locale]}
              </p>
              <h3 className="mt-2 font-display text-2xl md:text-3xl">{project.name[locale]}</h3>
              <p className="mt-3 max-w-2xl text-muted">{project.summary[locale]}</p>
            </div>
            <div className="flex flex-col gap-3">
              <Link href={`/projects/${project.slug}`} className="rounded-full border border-line px-4 py-2 text-sm">
                {t("open")}
              </Link>
              {project.demoAnchor ? (
                <a href={withBasePath(`/${locale}#${project.demoAnchor}`)} className="text-sm text-cyan">
                  {t("demo")}
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

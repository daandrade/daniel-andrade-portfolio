import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { getProject, projects } from "@/content/projects";
import { routing } from "@/i18n/routing";
import { isLocale } from "@/lib/locale";
import { withBasePath } from "@/lib/paths";
import type { Locale } from "@/types/content";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    projects.map((project) => ({ locale, slug: project.slug })),
  );
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!project || !isLocale(locale)) return {};
  return {
    title: `${project.name[locale]} — Daniel Andrade`,
    description: project.summary[locale],
  };
}

export default async function ProjectPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const project = getProject(slug);
  if (!project) notFound();
  const t = await getTranslations("ProjectPage");
  const nav = await getTranslations("Projects");
  const typedLocale = locale as Locale;

  return (
    <main className="section-shell hero-shell relative z-10 pb-16">
      <Link href="/#projects" className="text-sm text-cyan">
        {nav("back")}
      </Link>
      <p className="kicker mt-8">{project.kicker[typedLocale]}</p>
      <h1 className="fluid-title font-display mt-4">{project.name[typedLocale]}</h1>
      <p className="mt-4 max-w-3xl text-lg text-muted">{project.summary[typedLocale]}</p>
      <p className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-cyan">
        {t("status")}: {project.statusLabel[typedLocale]}
      </p>
      <CaseBlock title={t("problem")} text={project.problem[typedLocale]} />
      <CaseBlock title={t("context")} text={project.context[typedLocale]} />
      <CaseBlock title={t("solution")} text={project.solution[typedLocale]} />
      <ListBlock title={t("architecture")} items={project.architecture[typedLocale]} />
      <ListBlock title={t("decisions")} items={project.decisions[typedLocale]} />
      <ListBlock title={t("challenges")} items={project.challenges[typedLocale]} />
      <ListBlock title={t("tradeoffs")} items={project.tradeoffs[typedLocale]} />
      <ListBlock title={t("results")} items={project.results[typedLocale]} />
      <div className="mt-10">
        <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-cyan">{t("technologies")}</h2>
        <p className="mt-3 text-muted">{project.technologies.join(" · ")}</p>
      </div>
      {project.demoAnchor ? (
        <a href={withBasePath(`/${locale}#${project.demoAnchor}`)} className="mt-10 inline-flex rounded-full bg-blue-strong px-5 py-3 text-sm text-white">
          {t("demo")}
        </a>
      ) : null}
    </main>
  );
}

function CaseBlock({ title, text }: { title: string; text: string }) {
  return (
    <section className="mt-10">
      <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-cyan">{title}</h2>
      <p className="mt-3 max-w-3xl leading-8 text-muted">{text}</p>
    </section>
  );
}

function ListBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="mt-10">
      <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-cyan">{title}</h2>
      <ul className="mt-3 max-w-3xl space-y-2 leading-7 text-muted">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

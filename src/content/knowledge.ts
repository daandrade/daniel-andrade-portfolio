import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { skillCategories } from "@/content/skills";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/types/content";

export type KnowledgeChunk = {
  id: string;
  title: string;
  text: string;
  href?: string;
};

export function buildKnowledgeBase(locale: Locale): KnowledgeChunk[] {
  const chunks: KnowledgeChunk[] = [
    {
      id: "profile",
      title: siteConfig.name,
      text: `${profile.headline[locale]} ${profile.summary[locale]} ${profile.about[locale].join(" ")}`,
      href: "#about",
    },
    {
      id: "contact",
      title: locale === "pt-br" ? "Contato" : "Contact",
      text:
        locale === "pt-br"
          ? `E-mail ${siteConfig.email}. LinkedIn ${siteConfig.linkedin}. GitHub ${siteConfig.github}. WhatsApp disponível no site. Localização: Brasil.`
          : `Email ${siteConfig.email}. LinkedIn ${siteConfig.linkedin}. GitHub ${siteConfig.github}. WhatsApp is available on the site. Location: Brazil.`,
      href: "#contact",
    },
    {
      id: "education",
      title: locale === "pt-br" ? "Formação" : "Education",
      text: `${profile.education.degree[locale]}, ${profile.education.school}, ${profile.education.period}.`,
      href: "#about",
    },
  ];

  for (const item of experience) {
    chunks.push({
      id: `exp-${item.id}`,
      title: `${item.company} — ${item.role[locale]}`,
      text: [
        item.period[locale],
        item.context[locale],
        ...item.responsibilities[locale],
        ...item.problems[locale],
        ...item.decisions[locale],
        ...item.outcomes[locale],
        item.technologies.join(", "),
      ].join(" "),
      href: "#experience",
    });
  }

  for (const project of projects) {
    chunks.push({
      id: `project-${project.slug}`,
      title: project.name[locale],
      text: [
        project.statusLabel[locale],
        project.summary[locale],
        project.problem[locale],
        project.solution[locale],
        ...project.results[locale],
      ].join(" "),
      href: `/projects/${project.slug}`,
    });
  }

  for (const category of skillCategories) {
    chunks.push({
      id: `skill-${category.id}`,
      title: category.title[locale],
      text: `${category.summary[locale]} ${category.skills
        .map((skill) => {
          const evidence =
            locale === "pt-br"
              ? skill.evidence === "professional"
                ? "profissional"
                : skill.evidence === "study"
                  ? "estudo"
                  : "portfólio"
              : skill.evidence;
          return `${skill.name[locale]} (${evidence})`;
        })
        .join(", ")}`,
      href: "#expertise",
    });
  }

  return chunks;
}

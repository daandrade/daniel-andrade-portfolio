import { getSiteUrl, siteConfig } from "@/config/site";
import { projects } from "@/content/projects";
import type { Locale } from "@/types/content";

export function JsonLd({ locale }: { locale: Locale }) {
  const siteUrl = getSiteUrl();
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: siteConfig.role,
    email: siteConfig.email,
    url: `${siteUrl}/${locale}`,
    address: {
      "@type": "PostalAddress",
      addressCountry: "BR",
    },
    sameAs: [siteConfig.linkedin, siteConfig.github],
    knowsAbout: [
      "Backend Engineering",
      "PHP",
      "Laravel",
      "Software Architecture",
      "Financial Systems",
      "Applied AI",
    ],
  };

  const works = projects.map((project) => ({
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name[locale],
    description: project.summary[locale],
    url: `${siteUrl}/${locale}/projects/${project.slug}`,
    creator: { "@type": "Person", name: siteConfig.name },
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      {works.map((work) => (
        <script
          key={work.url}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(work) }}
        />
      ))}
    </>
  );
}

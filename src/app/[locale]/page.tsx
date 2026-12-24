import { setRequestLocale } from "next-intl/server";
import { AboutSection } from "@/components/sections/about-section";
import { AssistantSection } from "@/components/sections/assistant-section";
import { ContactSection } from "@/components/sections/contact-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { ExpertiseSection } from "@/components/sections/expertise-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { JsonLd } from "@/components/seo/json-ld";
import { PlaygroundSection } from "@/features/playground/playground-section";
import { isLocale } from "@/lib/locale";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  if (isLocale(locale)) setRequestLocale(locale);

  return (
    <main>
      <JsonLd locale={isLocale(locale) ? locale : "en"} />
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ExpertiseSection />
      <ProjectsSection />
      <PlaygroundSection />
      <AssistantSection />
      <ContactSection />
    </main>
  );
}

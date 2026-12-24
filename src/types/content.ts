export type Locale = "en" | "pt-br";

export type LocalizedText = Record<Locale, string>;

export type ExperienceItem = {
  id: string;
  company: string;
  role: LocalizedText;
  period: LocalizedText;
  start: string;
  end: string;
  context: LocalizedText;
  responsibilities: Record<Locale, string[]>;
  problems: Record<Locale, string[]>;
  decisions: Record<Locale, string[]>;
  technologies: string[];
  outcomes: Record<Locale, string[]>;
};

export type ProjectStatus = "illustrative" | "experimental" | "in-development" | "demo";

export type ProjectItem = {
  slug: string;
  name: LocalizedText;
  kicker: LocalizedText;
  summary: LocalizedText;
  status: ProjectStatus;
  statusLabel: LocalizedText;
  problem: LocalizedText;
  context: LocalizedText;
  solution: LocalizedText;
  architecture: Record<Locale, string[]>;
  technologies: string[];
  decisions: Record<Locale, string[]>;
  challenges: Record<Locale, string[]>;
  tradeoffs: Record<Locale, string[]>;
  results: Record<Locale, string[]>;
  links: { label: LocalizedText; href: string }[];
  demoAnchor?: string;
};

export type SkillEvidence = "professional" | "study" | "portfolio";

export type SkillItem = {
  name: LocalizedText;
  evidence: SkillEvidence;
};

export type SkillCategory = {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  skills: SkillItem[];
};

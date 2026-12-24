export const siteConfig = {
  name: "Daniel Andrade",
  legalName: "Daniel Andrade Meireles",
  role: "Senior Software Engineer",
  location: "Brazil",
  timezone: "America/Sao_Paulo",
  email: "andradedaniel467@gmail.com",
  whatsapp: "https://wa.me/5511989012825",
  linkedin: "https://www.linkedin.com/in/profissional-daniel-andradeti/",
  github: "https://github.com/daandrade",
  availabilityConfirmed: false,
  defaultUrl: "http://localhost:3000",
  resumePath: "/resume/CV_Daniel_Andrade.pdf",
  resumeFileName: "CV_Daniel_Andrade.pdf",
} as const;

export function getSiteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || siteConfig.defaultUrl;
}

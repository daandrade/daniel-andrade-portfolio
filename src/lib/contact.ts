import { siteConfig } from "@/config/site";
import type { Locale } from "@/types/content";

export function whatsappHref(locale: Locale): string {
  const text =
    locale === "pt-br"
      ? "Olá, Daniel. Vi seu portfólio e gostaria de conversar sobre uma oportunidade."
      : "Hello Daniel, I saw your portfolio and would like to talk about an opportunity.";

  return `${siteConfig.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function mailtoHref(): string {
  return `mailto:${siteConfig.email}`;
}

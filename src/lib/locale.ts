import type { Locale } from "@/types/content";

export function isLocale(value: string): value is Locale {
  return value === "en" || value === "pt-br";
}

export function t<T>(value: Record<Locale, T>, locale: Locale): T {
  return value[locale];
}

import type { Locale } from "@/types/content";

export const resumes = {
  en: {
    path: "/resume/CV_Daniel_Andrade_EN.pdf",
    fileName: "CV_Daniel_Andrade_EN.pdf",
  },
  "pt-br": {
    path: "/resume/CV_Daniel_Andrade_PT.pdf",
    fileName: "CV_Daniel_Andrade_PT.pdf",
  },
} as const;

export function getResume(locale: Locale) {
  return resumes[locale];
}

import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/config/site";

export async function SiteFooter() {
  const t = await getTranslations("Footer");

  return (
    <footer className="section-shell relative z-10 border-t border-line py-10 pb-16 text-sm text-muted">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <p>
          {siteConfig.name} · {siteConfig.role}
        </p>
        <p>{t("note")}</p>
      </div>
    </footer>
  );
}

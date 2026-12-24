import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/config/site";

export async function SiteFooter() {
  const t = await getTranslations("Footer");
  const hero = await getTranslations("Hero");

  return (
    <footer className="section-shell relative z-10 border-t border-line py-8 pb-14 text-sm text-muted">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <p>
          {siteConfig.name} · {hero("role")}
        </p>
        <p>{t("note")}</p>
      </div>
    </footer>
  );
}

import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("NotFound");

  return (
    <main className="section-shell hero-shell relative z-10">
      <h1 className="font-display text-4xl">{t("title")}</h1>
      <Link href="/" className="mt-6 inline-block text-cyan">
        {t("back")}
      </Link>
    </main>
  );
}

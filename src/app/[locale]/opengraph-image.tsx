import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "pt-br" }];
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const role = locale === "pt-br" ? "Engenheiro de Software Sênior" : "Senior Software Engineer";
  const pillars =
    locale === "pt-br"
      ? "Engenharia de backend. Design de sistemas. IA aplicada."
      : "Backend Engineering. System Design. Applied AI.";

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#06080C",
          color: "#F4F7FA",
          padding: "72px",
        }}
      >
        <div style={{ color: "#57E5FF", fontSize: 24, letterSpacing: 4 }}>DANIEL ANDRADE</div>
        <div style={{ fontSize: 64, lineHeight: 1.05, maxWidth: 900 }}>
          {pillars}
        </div>
        <div style={{ color: "#9CA9BA", fontSize: 28 }}>{role}</div>
      </div>
    ),
    size,
  );
}

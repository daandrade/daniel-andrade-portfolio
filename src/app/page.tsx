import { withBasePath } from "@/lib/paths";

export default function RootPage() {
  const target = withBasePath("/en/");

  return (
    <html lang="en">
      <head>
        <meta httpEquiv="refresh" content={`0;url=${target}`} />
        <title>Daniel Andrade</title>
      </head>
      <body style={{ background: "#06080C", color: "#F4F7FA", fontFamily: "sans-serif" }}>
        <p style={{ padding: "4rem" }}>
          <a href={target} style={{ color: "#57E5FF" }}>
            Continue to the portfolio
          </a>
        </p>
      </body>
    </html>
  );
}

import { withBasePath } from "@/lib/paths";

export default function NotFound() {
  return (
    <html lang="en">
      <body style={{ background: "#06080C", color: "#F4F7FA", fontFamily: "sans-serif" }}>
        <main style={{ padding: "4rem" }}>
          <h1>Page not found</h1>
          <a href={withBasePath("/en/")} style={{ color: "#57E5FF" }}>
            Back home
          </a>
        </main>
      </body>
    </html>
  );
}


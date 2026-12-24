import { withBasePath } from "@/lib/paths";

export default function NotFound() {
  return (
    <html lang="pt-BR">
      <body style={{ background: "#06080C", color: "#F4F7FA", fontFamily: "sans-serif" }}>
        <main style={{ padding: "4rem" }}>
          <h1>Página não encontrada / Page not found</h1>
          <p style={{ marginTop: "1.5rem" }}>
            <a href={withBasePath("/pt-br/")} style={{ color: "#57E5FF" }}>
              Voltar ao início
            </a>
            {" · "}
            <a href={withBasePath("/en/")} style={{ color: "#57E5FF" }}>
              Back home
            </a>
          </p>
        </main>
      </body>
    </html>
  );
}

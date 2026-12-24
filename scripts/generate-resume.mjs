import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "resume");
mkdirSync(outDir, { recursive: true });

function escapePdf(text) {
  return text.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function buildPdf(lines) {
  const content = [
    "BT",
    "/F1 16 Tf",
    "50 780 Td",
    `(${escapePdf(lines[0])}) Tj`,
    "/F1 11 Tf",
    "0 -24 Td",
    ...lines.slice(1).flatMap((line) => [`(${escapePdf(line)}) Tj`, "0 -16 Td"]),
    "ET",
  ].join("\n");

  const objects = [
    "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj",
    "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj",
    "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj",
    `4 0 obj << /Length ${content.length} >> stream\n${content}\nendstream endobj`,
    "5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj",
  ];

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  for (const object of objects) {
    offsets.push(pdf.length);
    pdf += `${object}\n`;
  }
  const xref = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i < offsets.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return pdf;
}

const en = [
  "Daniel Andrade",
  "Senior Software Engineer",
  "Brazil  |  andradedaniel467@gmail.com",
  "linkedin.com/in/profissional-daniel-andradeti  |  github.com/daandrade",
  "",
  "Software engineer with over 10 years of experience building scalable",
  "applications, financial platforms and complex integrations.",
  "",
  "Experience",
  "Sync Pay - Senior Developer - 05/2025 to 11/2026",
  "Dubpay - Tech Lead - 05/2024 to 06/2025",
  "Proesc - Senior Developer - 02/2024 to 05/2024",
  "TradeUp - Senior Developer - 04/2023 to 03/2024",
  "Opah IT - Senior Developer - 11/2022 to 04/2023",
  "Magna Sistemas - Front-End Developer - 09/2021 to 10/2022",
  "Acordo Online - Developer - 02/2020 to 06/2021",
  "Lideranca Cobrancas - Developer - 07/2017 to 12/2019",
  "",
  "Education",
  "Systems Analysis and Development - UNIP - 2020 to 2022",
  "",
  "Skills",
  "PHP, Laravel, Symfony, Yii, React, Next.js, Vue.js",
  "MySQL, PostgreSQL, SQL Server, AWS, Docker, CI/CD",
  "Clean Architecture, REST APIs, queues, webhooks",
];

const pt = [
  "Daniel Andrade",
  "Engenheiro de Software Senior",
  "Brasil  |  andradedaniel467@gmail.com",
  "linkedin.com/in/profissional-daniel-andradeti  |  github.com/daandrade",
  "",
  "Engenheiro de software com mais de 10 anos de experiencia construindo",
  "aplicacoes escalaveis, plataformas financeiras e integracoes complexas.",
  "",
  "Experiencia",
  "Sync Pay - Desenvolvedor Senior - 05/2025 a 11/2026",
  "Dubpay - Tech Lead - 05/2024 a 06/2025",
  "Proesc - Desenvolvedor Senior - 02/2024 a 05/2024",
  "TradeUp - Desenvolvedor Senior - 04/2023 a 03/2024",
  "Opah IT - Desenvolvedor Senior - 11/2022 a 04/2023",
  "Magna Sistemas - Desenvolvedor Front-End - 09/2021 a 10/2022",
  "Acordo Online - Desenvolvedor - 02/2020 a 06/2021",
  "Lideranca Cobrancas - Desenvolvedor - 07/2017 a 12/2019",
  "",
  "Formacao",
  "Analise e Desenvolvimento de Sistemas - UNIP - 2020 a 2022",
  "",
  "Competencias",
  "PHP, Laravel, Symfony, Yii, React, Next.js, Vue.js",
  "MySQL, PostgreSQL, SQL Server, AWS, Docker, CI/CD",
  "Clean Architecture, APIs REST, filas, webhooks",
];

writeFileSync(join(outDir, "daniel-andrade-en.pdf"), buildPdf(en));
writeFileSync(join(outDir, "daniel-andrade-pt-br.pdf"), buildPdf(pt));
console.log("Resume PDFs written to public/resume");

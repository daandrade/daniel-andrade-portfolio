import type { LocalizedText, SkillCategory } from "@/types/content";

const tech = (name: string): LocalizedText => ({ en: name, "pt-br": name });

export const skillCategories: SkillCategory[] = [
  {
    id: "backend",
    title: { en: "Backend", "pt-br": "Backend" },
    summary: {
      en: "Professional work in PHP backends, APIs and service layers.",
      "pt-br": "Experiência profissional em backends PHP, APIs e camadas de serviço.",
    },
    skills: [
      { name: tech("PHP"), evidence: "professional" },
      { name: tech("Laravel"), evidence: "professional" },
      { name: tech("Symfony"), evidence: "professional" },
      { name: tech("Yii"), evidence: "professional" },
    ],
  },
  {
    id: "frontend",
    title: { en: "Frontend", "pt-br": "Frontend" },
    summary: {
      en: "Confirmed product work in React, Next.js and Vue.js. TypeScript on this site is portfolio work.",
      "pt-br":
        "Trabalho confirmado em React, Next.js e Vue.js. TypeScript neste site é uso de portfólio.",
    },
    skills: [
      { name: tech("React"), evidence: "professional" },
      { name: tech("Next.js"), evidence: "professional" },
      { name: tech("Vue.js"), evidence: "professional" },
      { name: tech("JavaScript"), evidence: "professional" },
      { name: tech("TypeScript"), evidence: "portfolio" },
    ],
  },
  {
    id: "database",
    title: { en: "Database", "pt-br": "Banco de dados" },
    summary: {
      en: "Relational modeling, query analysis, indexing and performance work.",
      "pt-br": "Modelagem relacional, análise de queries, indexação e performance.",
    },
    skills: [
      { name: tech("MySQL"), evidence: "professional" },
      { name: tech("PostgreSQL"), evidence: "professional" },
      { name: tech("SQL Server"), evidence: "professional" },
    ],
  },
  {
    id: "cloud",
    title: { en: "Cloud & Infrastructure", "pt-br": "Cloud e infraestrutura" },
    summary: {
      en: "AWS services used in delivery, plus containers and CI/CD.",
      "pt-br": "Serviços AWS usados em entrega, além de containers e CI/CD.",
    },
    skills: [
      { name: tech("AWS"), evidence: "professional" },
      { name: tech("EC2"), evidence: "professional" },
      { name: tech("S3"), evidence: "professional" },
      { name: tech("SQS"), evidence: "professional" },
      { name: tech("Docker"), evidence: "professional" },
      { name: tech("CI/CD"), evidence: "professional" },
    ],
  },
  {
    id: "architecture",
    title: { en: "Architecture", "pt-br": "Arquitetura" },
    summary: {
      en: "Design of APIs, async processing and systems that must stay consistent.",
      "pt-br": "Desenho de APIs, processamento assíncrono e sistemas que precisam permanecer consistentes.",
    },
    skills: [
      { name: tech("Clean Architecture"), evidence: "professional" },
      { name: tech("SOLID"), evidence: "professional" },
      { name: { en: "Microservices", "pt-br": "Microsserviços" }, evidence: "professional" },
      { name: { en: "REST APIs", "pt-br": "APIs REST" }, evidence: "professional" },
      { name: { en: "Messaging", "pt-br": "Mensageria" }, evidence: "professional" },
      { name: { en: "Queues", "pt-br": "Filas" }, evidence: "professional" },
      { name: { en: "Distributed systems", "pt-br": "Sistemas distribuídos" }, evidence: "professional" },
    ],
  },
  {
    id: "ai",
    title: { en: "Applied AI", "pt-br": "IA aplicada" },
    summary: {
      en: "Studies and experimental projects. Not presented as production ML ownership.",
      "pt-br":
        "Estudos e projetos experimentais. Não apresentados como responsabilidade de ML em produção.",
    },
    skills: [
      { name: tech("LLMs"), evidence: "study" },
      { name: tech("RAG"), evidence: "study" },
      { name: tech("Embeddings"), evidence: "study" },
      { name: { en: "Agents", "pt-br": "Agentes" }, evidence: "study" },
      { name: { en: "Tools", "pt-br": "Ferramentas" }, evidence: "study" },
      { name: { en: "Context retrieval", "pt-br": "Recuperação de contexto" }, evidence: "study" },
      { name: { en: "Evaluations", "pt-br": "Avaliações" }, evidence: "study" },
    ],
  },
];

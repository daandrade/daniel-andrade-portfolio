import type { SkillCategory } from "@/types/content";

export const skillCategories: SkillCategory[] = [
  {
    id: "backend",
    title: { en: "Backend", "pt-br": "Backend" },
    summary: {
      en: "Professional work in PHP backends, APIs and service layers.",
      "pt-br": "Experiência profissional em backends PHP, APIs e camadas de serviço.",
    },
    skills: [
      { name: "PHP", evidence: "professional" },
      { name: "Laravel", evidence: "professional" },
      { name: "Symfony", evidence: "professional" },
      { name: "Yii", evidence: "professional" },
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
      { name: "React", evidence: "professional" },
      { name: "Next.js", evidence: "professional" },
      { name: "Vue.js", evidence: "professional" },
      { name: "JavaScript", evidence: "professional" },
      { name: "TypeScript", evidence: "portfolio" },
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
      { name: "MySQL", evidence: "professional" },
      { name: "PostgreSQL", evidence: "professional" },
      { name: "SQL Server", evidence: "professional" },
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
      { name: "AWS", evidence: "professional" },
      { name: "EC2", evidence: "professional" },
      { name: "S3", evidence: "professional" },
      { name: "SQS", evidence: "professional" },
      { name: "Docker", evidence: "professional" },
      { name: "CI/CD", evidence: "professional" },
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
      { name: "Clean Architecture", evidence: "professional" },
      { name: "SOLID", evidence: "professional" },
      { name: "Microservices", evidence: "professional" },
      { name: "REST APIs", evidence: "professional" },
      { name: "Messaging", evidence: "professional" },
      { name: "Queues", evidence: "professional" },
      { name: "Distributed systems", evidence: "professional" },
    ],
  },
  {
    id: "ai",
    title: { en: "Applied AI", "pt-br": "IA aplicada" },
    summary: {
      en: "Studies and experimental projects. Not presented as production ML ownership.",
      "pt-br":
        "Estudos e projetos experimentais. Não apresentados como ownership de ML em produção.",
    },
    skills: [
      { name: "LLMs", evidence: "study" },
      { name: "RAG", evidence: "study" },
      { name: "Embeddings", evidence: "study" },
      { name: "Agents", evidence: "study" },
      { name: "Tools", evidence: "study" },
      { name: "Context retrieval", evidence: "study" },
      { name: "Evaluations", evidence: "study" },
    ],
  },
];

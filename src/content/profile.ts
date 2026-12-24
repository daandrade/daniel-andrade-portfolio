import type { LocalizedText } from "@/types/content";

export const profile = {
  headline: {
    en: "I build scalable software, reliable financial systems and intelligent applications.",
    "pt-br":
      "Construo software escalável, sistemas financeiros confiáveis e aplicações inteligentes.",
  } satisfies LocalizedText,
  summary: {
    en: "Software engineer with over 10 years of experience building scalable applications, financial platforms and complex integrations. Currently exploring applied AI, intelligent agents and retrieval systems.",
    "pt-br":
      "Engenheiro de software com mais de 10 anos de experiência construindo aplicações escaláveis, plataformas financeiras e integrações complexas. Atualmente exploro IA aplicada, agentes inteligentes e sistemas de recuperação de informação.",
  } satisfies LocalizedText,
  about: {
    en: [
      "I have spent more than a decade turning operational problems into software that has to stay correct under load. Most of that work lives in backend systems: APIs, queues, databases and the integrations that keep money and data moving.",
      "Financial platforms shaped how I design. Checkout, acquirers, webhooks and asynchronous processing leave little room for duplicated charges or silent failures. That is why I treat idempotency, consistency and observability as product requirements, not afterthoughts.",
      "As a Tech Lead, I moved from writing the critical path myself to setting architecture, reviewing code and raising the quality bar of the team. The work stayed hands-on: the decisions still had to survive production.",
      "I am now studying applied AI with the same constraint I use in payments: a model may help interpret or explain, but facts, prices and financial state still need a deterministic source of truth.",
    ],
    "pt-br": [
      "Passei mais de uma década transformando problemas operacionais em software que precisa continuar correto sob carga. A maior parte desse trabalho está no backend: APIs, filas, bancos de dados e as integrações que mantêm dinheiro e dados em movimento.",
      "Plataformas financeiras moldaram a forma como eu desenho sistemas. Checkout, adquirentes, webhooks e processamento assíncrono deixam pouco espaço para cobrança duplicada ou falha silenciosa. Por isso trato idempotência, consistência e observabilidade como requisito de produto.",
      "Como Tech Lead, passei de escrever o caminho crítico sozinho para definir arquitetura, revisar código e elevar o padrão de qualidade do time. O trabalho continuou hands-on: a decisão ainda precisava sobreviver à produção.",
      "Agora estudo IA aplicada com a mesma restrição que uso em pagamentos: um modelo pode ajudar a interpretar ou explicar, mas fatos, preços e estado financeiro ainda precisam de uma fonte determinística de verdade.",
    ],
  },
  education: {
    degree: {
      en: "Technologist in Systems Analysis and Development",
      "pt-br": "Tecnólogo em Análise e Desenvolvimento de Sistemas",
    } satisfies LocalizedText,
    school: "Universidade Paulista — UNIP",
    period: "2020 — 2022",
  },
  languages: [
    {
      name: { en: "Portuguese", "pt-br": "Português" } satisfies LocalizedText,
      level: { en: "Native", "pt-br": "Nativo" } satisfies LocalizedText,
    },
    {
      name: { en: "English", "pt-br": "Inglês" } satisfies LocalizedText,
      level: {
        en: "Professional working proficiency",
        "pt-br": "Proficiência profissional",
      } satisfies LocalizedText,
    },
  ],
  courses: [
    {
      en: "RESTful API with Laravel and Passport — Udemy",
      "pt-br": "API RESTful com Laravel e Passport — Udemy",
    },
    {
      en: "AWS for Developers — EC2, S3 and RDS — Udemy",
      "pt-br": "AWS para Desenvolvedores — EC2, S3 e RDS — Udemy",
    },
    {
      en: "Clean Code and Software Architecture — Alura",
      "pt-br": "Clean Code e Arquitetura de Software — Alura",
    },
    {
      en: "Web Development with PHP and Laravel — Alura",
      "pt-br": "Desenvolvimento Web com PHP e Laravel — Alura",
    },
    {
      en: "Docker and Kubernetes for Developers — Digital Innovation One",
      "pt-br": "Docker e Kubernetes para Desenvolvedores — Digital Innovation One",
    },
    {
      en: "React.js with Redux and Next.js — Udemy",
      "pt-br": "React.js com Redux e Next.js — Udemy",
    },
    {
      en: "Scrum Fundamentals Certified (SFC) — SCRUMstudy",
      "pt-br": "Scrum Fundamentals Certified (SFC) — SCRUMstudy",
    },
    {
      en: "Automated Tests with PHP: TDD in practice — Alura",
      "pt-br": "Testes Automatizados com PHP: TDD na prática — Alura",
    },
  ] satisfies LocalizedText[],
  recommendations: [
    {
      author: "Gabriel Vasconcelos",
      source: "LinkedIn",
      quote: {
        en: "I had the honor of working with Daniel at Dubpay, where he started as my senior and later took on the Tech Lead role. He was a true mentor: patient, willing to teach, and encouraging me through payment-provider integrations and deploys. Any team will find an exceptional technical leader.",
        "pt-br":
          "Tive a honra de trabalhar com o Daniel na Dubpay, onde ele começou como meu sênior e depois assumiu o papel de Tech Lead. Além de ser um profissional brilhante, ele foi um verdadeiro mentor para mim. Qualquer equipe terá um líder técnico excepcional.",
      } satisfies LocalizedText,
    },
    {
      author: "Gustavo Gumieiro",
      source: "LinkedIn",
      quote: {
        en: "Daniel is a natural leader. He managed demand with clients, translated requirements and supported delivery as a technical lead. He looks for simple, solid solutions and cares about code quality.",
        "pt-br":
          "Daniel é um líder nato. Ele gerenciava as demandas entendendo-as com os clientes, levantando requisitos e transmitindo-as com acompanhamento de líder técnico. Sempre trouxe soluções simples e sofisticadas e prezou pela qualidade do código.",
      } satisfies LocalizedText,
    },
  ],
};

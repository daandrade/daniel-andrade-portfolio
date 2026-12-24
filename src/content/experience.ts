import type { ExperienceItem } from "@/types/content";

export const experience: ExperienceItem[] = [
  {
    id: "sync-pay",
    company: "Sync Pay",
    role: { en: "Senior Developer", "pt-br": "Desenvolvedor Sênior" },
    period: { en: "May 2025 — Nov 2026", "pt-br": "Mai 2025 — Nov 2026" },
    start: "2025-05",
    end: "2026-11",
    context: {
      en: "Payment platform work focused on checkout and the financial flows around it.",
      "pt-br":
        "Atuação em plataforma de pagamentos, com foco em checkout e nos fluxos financeiros ao redor dele.",
    },
    responsibilities: {
      en: [
        "Built checkout flows, including order bump, upsell and downsell.",
        "Integrated acquirers and financial APIs.",
        "Implemented queues, jobs and idempotent webhooks for asynchronous processing.",
        "Optimized Laravel APIs with Clean Architecture, Service/Repository and SOLID.",
      ],
      "pt-br": [
        "Desenvolvi fluxos de checkout, incluindo order bump, upsell e downsell.",
        "Integrei adquirentes e APIs financeiras.",
        "Implementei filas, jobs e webhooks idempotentes para processamento assíncrono.",
        "Otimizei APIs Laravel com Clean Architecture, Service/Repository e SOLID.",
      ],
    },
    problems: {
      en: [
        "Checkout and payment confirmation cannot depend on a single synchronous request.",
        "Provider callbacks can arrive more than once and must not create duplicate financial effects.",
      ],
      "pt-br": [
        "Checkout e confirmação de pagamento não podem depender de uma única requisição síncrona.",
        "Callbacks de provedores podem chegar mais de uma vez e não podem gerar efeito financeiro duplicado.",
      ],
    },
    decisions: {
      en: [
        "Keep business rules out of controllers and behind application services.",
        "Treat webhook handling as an idempotent, queue-backed operation.",
      ],
      "pt-br": [
        "Manter regra de negócio fora dos controllers e atrás de application services.",
        "Tratar webhook como operação idempotente apoiada em fila.",
      ],
    },
    technologies: ["Laravel", "PHP", "Queues", "Webhooks", "Clean Architecture", "SOLID"],
    outcomes: {
      en: [
        "Contributed to more robust, scalable and performance-oriented financial flows, strengthening transactional reliability.",
      ],
      "pt-br": [
        "Contribuição para soluções financeiras mais robustas, escaláveis e orientadas à performance, fortalecendo a confiabilidade dos fluxos transacionais.",
      ],
    },
  },
  {
    id: "dubpay",
    company: "Dubpay",
    role: { en: "Tech Lead", "pt-br": "Tech Lead" },
    period: { en: "May 2024 — Jun 2025", "pt-br": "Mai 2024 — Jun 2025" },
    start: "2024-05",
    end: "2025-06",
    context: {
      en: "Technical leadership on critical financial systems, including checkout evolution and payment integrations.",
      "pt-br":
        "Liderança técnica em sistemas financeiros críticos, incluindo evolução de checkout e integrações de pagamento.",
    },
    responsibilities: {
      en: [
        "Defined architecture, scalability direction and development standards.",
        "Led code review and hands-on delivery.",
        "Built integrations and critical financial flows with a focus on consistency and data integrity.",
        "Managed AWS EC2/S3 infrastructure and introduced automated tests.",
      ],
      "pt-br": [
        "Defini arquitetura, direção de escalabilidade e padrões de desenvolvimento.",
        "Conduzi code review e entrega hands-on.",
        "Desenvolvi integrações e fluxos financeiros críticos com foco em consistência e integridade dos dados.",
        "Gerenciei infraestrutura AWS EC2/S3 e implantei testes automatizados.",
      ],
    },
    problems: {
      en: [
        "Critical payment flows needed stronger consistency, security controls and review discipline.",
        "The public LinkedIn project record describes a checkout rewrite aimed at PCI DSS alignment, including HMAC-signed webhooks and idempotent critical operations.",
      ],
      "pt-br": [
        "Fluxos críticos de pagamento precisavam de mais consistência, controles de segurança e disciplina de revisão.",
        "O registro público de projeto no LinkedIn descreve a reescrita do checkout com alinhamento a PCI DSS, incluindo webhooks com HMAC e idempotência em operações críticas.",
      ],
    },
    decisions: {
      en: [
        "Raise the engineering bar through architecture standards, review and automated tests.",
        "Keep sensitive payment operations explicit, authenticated and safe to retry.",
      ],
      "pt-br": [
        "Elevar o padrão de engenharia com arquitetura, revisão e testes automatizados.",
        "Manter operações sensíveis de pagamento explícitas, autenticadas e seguras para retry.",
      ],
    },
    technologies: ["Laravel", "AWS", "EC2", "S3", "Automated tests", "Code review", "Architecture"],
    outcomes: {
      en: [
        "Contributed to architecture evolution, code quality, application stability and incident reduction through practices and tests.",
      ],
      "pt-br": [
        "Contribuição para a evolução da arquitetura, qualidade do código, estabilidade das aplicações e redução de incidentes por meio de boas práticas e testes.",
      ],
    },
  },
  {
    id: "proesc",
    company: "Proesc",
    role: { en: "Senior Developer", "pt-br": "Desenvolvedor Sênior" },
    period: { en: "Feb 2024 — May 2024", "pt-br": "Fev 2024 — Mai 2024" },
    start: "2024-02",
    end: "2024-05",
    context: {
      en: "Financial module work spanning Laravel, PostgreSQL and a React/Next.js interface.",
      "pt-br":
        "Atuação em módulo financeiro com Laravel, PostgreSQL e interface em React/Next.js.",
    },
    responsibilities: {
      en: [
        "Structured financial business rules and persistence in Laravel and PostgreSQL.",
        "Implemented React and Next.js interfaces integrated with REST APIs.",
        "Optimized queries and indexes, containerized services with Docker and integrated AWS S3.",
      ],
      "pt-br": [
        "Estruturei regras de negócio e persistência do módulo financeiro com Laravel e PostgreSQL.",
        "Implementei interfaces React e Next.js integradas a APIs REST.",
        "Otimizei queries e índices, containerizei serviços com Docker e integrei AWS S3.",
      ],
    },
    problems: {
      en: [
        "Financial screens and backend rules needed to stay consistent while query performance improved.",
      ],
      "pt-br": [
        "Telas financeiras e regras de backend precisavam permanecer consistentes enquanto a performance das queries melhorava.",
      ],
    },
    decisions: {
      en: [
        "Treat query and index work as part of the financial module, not as a later tuning pass.",
      ],
      "pt-br": [
        "Tratar otimização de queries e índices como parte do módulo financeiro, não como ajuste posterior.",
      ],
    },
    technologies: ["Laravel", "PostgreSQL", "React", "Next.js", "Docker", "AWS S3"],
    outcomes: {
      en: [
        "Contributed to stronger consistency between backend and frontend and better performance on critical financial flows.",
      ],
      "pt-br": [
        "Contribuição para maior consistência entre backend e frontend e melhoria da performance dos fluxos críticos do módulo financeiro.",
      ],
    },
  },
  {
    id: "tradeup",
    company: "TradeUp",
    role: { en: "Senior Developer", "pt-br": "Desenvolvedor Sênior" },
    period: { en: "Apr 2023 — Mar 2024", "pt-br": "Abr 2023 — Mar 2024" },
    start: "2023-04",
    end: "2024-03",
    context: {
      en: "Backend development with Laravel, PHP and SQL Server, including query performance work.",
      "pt-br":
        "Desenvolvimento backend com Laravel, PHP e SQL Server, incluindo trabalho de performance de queries.",
    },
    responsibilities: {
      en: [
        "Built scalable backend applications with Laravel 9 and PHP 8.1.",
        "Integrated SQL Server and optimized queries and database performance.",
        "Mentored teammates and worked in agile squads.",
      ],
      "pt-br": [
        "Desenvolvi aplicações backend escaláveis com Laravel 9 e PHP 8.1.",
        "Integrei SQL Server e otimizei queries e performance de banco.",
        "Atuei com mentoria técnica e em squads ágeis.",
      ],
    },
    problems: {
      en: [
        "Database bottlenecks were limiting application performance.",
      ],
      "pt-br": [
        "Gargalos de banco de dados limitavam a performance das aplicações.",
      ],
    },
    decisions: {
      en: [
        "Investigate query plans and SQL Server behavior before changing application code.",
      ],
      "pt-br": [
        "Investigar planos de query e o comportamento do SQL Server antes de alterar o código da aplicação.",
      ],
    },
    technologies: ["PHP", "Laravel", "SQL Server", "Query optimization"],
    outcomes: {
      en: [
        "Contributed to technical quality, application stability and the optimization of performance bottlenecks.",
      ],
      "pt-br": [
        "Contribuição para evolução da qualidade técnica, estabilidade das aplicações e otimização de gargalos de performance.",
      ],
    },
  },
  {
    id: "opah-it",
    company: "Opah IT",
    role: { en: "Senior Developer", "pt-br": "Desenvolvedor Sênior" },
    period: { en: "Nov 2022 — Apr 2023", "pt-br": "Nov 2022 — Abr 2023" },
    start: "2022-11",
    end: "2023-04",
    context: {
      en: "Backend work with Yii, plus AWS infrastructure and MySQL optimization.",
      "pt-br":
        "Trabalho backend com Yii, além de infraestrutura AWS e otimização de MySQL.",
    },
    responsibilities: {
      en: [
        "Developed backend applications with Yii and frontend pieces with Bootstrap and jQuery.",
        "Deployed and managed AWS infrastructure and containerized applications with Docker.",
        "Optimized MySQL and used GitHub in collaborative delivery.",
      ],
      "pt-br": [
        "Desenvolvi aplicações backend com Yii e frontend com Bootstrap e jQuery.",
        "Implantei e gerenciei infraestrutura AWS e containerizei aplicações com Docker.",
        "Otimizei MySQL e usei GitHub em entregas colaborativas.",
      ],
    },
    problems: {
      en: ["Availability, scalability and database performance needed continuous attention."],
      "pt-br": ["Disponibilidade, escalabilidade e performance de banco exigiam atenção contínua."],
    },
    decisions: {
      en: ["Pair application changes with infrastructure and MySQL tuning."],
      "pt-br": ["Acompanhar mudanças de aplicação com ajuste de infraestrutura e MySQL."],
    },
    technologies: ["Yii", "PHP", "MySQL", "AWS", "Docker", "Bootstrap", "jQuery"],
    outcomes: {
      en: [
        "Contributed to availability, scalability, performance and stability of the systems under development.",
      ],
      "pt-br": [
        "Contribuição para maior disponibilidade, escalabilidade, performance e estabilidade dos sistemas desenvolvidos.",
      ],
    },
  },
  {
    id: "magna",
    company: "Magna Sistemas",
    role: { en: "Front-End Developer", "pt-br": "Desenvolvedor Front-End" },
    period: { en: "Sep 2021 — Oct 2022", "pt-br": "Set 2021 — Out 2022" },
    start: "2021-09",
    end: "2022-10",
    context: {
      en: "Frontend delivery from UI/UX prototypes, including a public-sector portal described on LinkedIn as Remédio em Casa.",
      "pt-br":
        "Entrega de frontend a partir de protótipos de UI/UX, incluindo o portal público descrito no LinkedIn como Remédio em Casa.",
    },
    responsibilities: {
      en: [
        "Built responsive interfaces with React, Next.js and Material-UI from UI/UX prototypes.",
        "Integrated backend APIs and implemented dynamic features with a focus on performance.",
        "Applied accessibility practices in a Scrum environment.",
      ],
      "pt-br": [
        "Desenvolvi interfaces responsivas com React, Next.js e Material-UI a partir de protótipos de UI/UX.",
        "Integrei APIs de backend e implementei funcionalidades dinâmicas com foco em performance.",
        "Apliquei práticas de acessibilidade em ambiente Scrum.",
      ],
    },
    problems: {
      en: ["Prototypes needed to become accessible, responsive and performant production interfaces."],
      "pt-br": ["Protótipos precisavam virar interfaces de produção acessíveis, responsivas e performáticas."],
    },
    decisions: {
      en: ["Use a component system and accessibility checks instead of one-off page styling."],
      "pt-br": ["Usar sistema de componentes e checagens de acessibilidade em vez de estilo pontual por página."],
    },
    technologies: ["React", "Next.js", "Material-UI", "REST APIs", "Accessibility", "Scrum"],
    outcomes: {
      en: [
        "Contributed to more responsive, accessible interfaces aligned with usability requirements.",
      ],
      "pt-br": [
        "Contribuição para interfaces mais responsivas, acessíveis e alinhadas aos requisitos de usabilidade.",
      ],
    },
  },
  {
    id: "acordo-online",
    company: "Acordo Online",
    role: { en: "Developer", "pt-br": "Desenvolvedor" },
    period: { en: "Feb 2020 — Jun 2021", "pt-br": "Fev 2020 — Jun 2021" },
    start: "2020-02",
    end: "2021-06",
    context: {
      en: "Bank negotiation platform built with PHP, Laravel and Vue.js.",
      "pt-br":
        "Plataforma de negociações bancárias construída com PHP, Laravel e Vue.js.",
    },
    responsibilities: {
      en: [
        "Developed features with PHP, Laravel and Vue.js for online debt negotiation.",
        "Evolved interfaces, business rules and negotiation processes.",
        "Integrated frontend and backend and aligned delivery with business stakeholders.",
      ],
      "pt-br": [
        "Desenvolvi funcionalidades com PHP, Laravel e Vue.js para negociação de dívidas online.",
        "Evoluí interfaces, regras de negócio e processos de negociação.",
        "Integrei frontend e backend e alinhei a entrega com stakeholders de negócio.",
      ],
    },
    problems: {
      en: ["Negotiation flows needed to stay stable while product rules evolved."],
      "pt-br": ["Fluxos de negociação precisavam permanecer estáveis enquanto as regras de produto evoluíam."],
    },
    decisions: {
      en: ["Keep frontend and backend changes aligned with the negotiation process, not only with screens."],
      "pt-br": ["Alinhar mudanças de frontend e backend ao processo de negociação, não apenas às telas."],
    },
    technologies: ["PHP", "Laravel", "Vue.js"],
    outcomes: {
      en: [
        "Contributed to more stable, usable and operationally efficient platform flows.",
      ],
      "pt-br": [
        "Contribuição para fluxos mais estáveis, usáveis e eficientes na operação da plataforma.",
      ],
    },
  },
  {
    id: "lideranca",
    company: "Liderança Cobranças",
    role: { en: "Developer", "pt-br": "Desenvolvedor" },
    period: { en: "Jul 2017 — Dec 2019", "pt-br": "Jul 2017 — Dez 2019" },
    start: "2017-07",
    end: "2019-12",
    context: {
      en: "Internal portal, custom CRM and operational systems for a collections business.",
      "pt-br":
        "Portal interno, CRM personalizado e sistemas operacionais para uma operação de cobranças.",
    },
    responsibilities: {
      en: [
        "Built an internal portal with PHP and jQuery and a custom CRM with Laravel.",
        "Introduced Git and structured the development flow.",
        "Revitalized systems and institutional sites for operational demand.",
      ],
      "pt-br": [
        "Desenvolvi um portal interno com PHP e jQuery e um CRM personalizado com Laravel.",
        "Implantei Git e estruturei o fluxo de desenvolvimento.",
        "Revitalizei sistemas e sites institucionais para demandas operacionais.",
      ],
    },
    problems: {
      en: ["The operation depended on external tools and unstructured delivery."],
      "pt-br": ["A operação dependia de ferramentas externas e de um fluxo de entrega pouco estruturado."],
    },
    decisions: {
      en: ["Replace recurring external tooling with an internal CRM and version control."],
      "pt-br": ["Substituir ferramenta externa recorrente por CRM interno e controle de versão."],
    },
    technologies: ["PHP", "Laravel", "jQuery", "Git"],
    outcomes: {
      en: [
        "The custom CRM contributed to lower costs with external tools and better support for operations.",
      ],
      "pt-br": [
        "O CRM próprio contribuiu para redução de custos com ferramentas externas e melhoria do suporte às operações.",
      ],
    },
  },
];

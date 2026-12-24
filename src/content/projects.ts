import type { ProjectItem } from "@/types/content";

export const projects: ProjectItem[] = [
  {
    slug: "sql-migration-validator",
    name: {
      en: "SQL Migration Validator",
      "pt-br": "SQL Migration Validator",
    },
    kicker: {
      en: "Illustrative engineering demo",
      "pt-br": "Demo ilustrativa de engenharia",
    },
    summary: {
      en: "A local demonstration of how MySQL and SQL Server queries can be compared during a database migration. The original internal tool is not published here.",
      "pt-br":
        "Demonstração local de como queries MySQL e SQL Server podem ser comparadas em uma migração de banco. A ferramenta interna original não é publicada aqui.",
    },
    status: "illustrative",
    statusLabel: {
      en: "Illustrative demo with fictional data",
      "pt-br": "Demo ilustrativa com dados fictícios",
    },
    problem: {
      en: "Moving from MySQL to SQL Server is not a syntax rename. NULL ordering, pagination, concatenation and type behavior can change a result set without an obvious error.",
      "pt-br":
        "Migrar de MySQL para SQL Server não é só renomear sintaxe. Ordenação de NULL, paginação, concatenação e comportamento de tipos podem mudar o resultado sem um erro óbvio.",
    },
    context: {
      en: "Daniel has professional experience with MySQL, SQL Server, query optimization and database migration support. This page does not expose employer code, schemas or production data.",
      "pt-br":
        "Daniel tem experiência profissional com MySQL, SQL Server, otimização de queries e apoio a migração de bancos. Esta página não expõe código, schemas ou dados de produção de empregadores.",
    },
    solution: {
      en: "The playground runs predefined scenarios against local fixtures. Each scenario shows both dialects, the result tables and the divergences that a migration review should catch.",
      "pt-br":
        "O playground executa cenários pré-definidos sobre fixtures locais. Cada cenário mostra os dois dialetos, as tabelas de resultado e as divergências que uma revisão de migração deveria capturar.",
    },
    architecture: {
      en: [
        "Scenario catalog with locked SQL pairs",
        "In-memory fixtures",
        "Dialect-aware result engine",
        "Diff of rows, ordering and null handling",
      ],
      "pt-br": [
        "Catálogo de cenários com pares de SQL travados",
        "Fixtures em memória",
        "Motor de resultado consciente do dialeto",
        "Diff de linhas, ordenação e tratamento de nulos",
      ],
    },
    technologies: ["SQL", "MySQL dialect", "SQL Server dialect", "TypeScript"],
    decisions: {
      en: [
        "Visitors cannot submit arbitrary SQL.",
        "The comparison is a local fixture engine, not a live MySQL or SQL Server instance.",
      ],
      "pt-br": [
        "O visitante não envia SQL arbitrário.",
        "A comparação é um motor local de fixtures, não uma instância viva de MySQL ou SQL Server.",
      ],
    },
    challenges: {
      en: [
        "Show dialect behavior clearly without pretending a full database server is running in the browser.",
      ],
      "pt-br": [
        "Mostrar o comportamento dos dialetos com clareza sem fingir que um servidor de banco completo está rodando no browser.",
      ],
    },
    tradeoffs: {
      en: [
        "A fixture engine is honest and portable. It does not replace a migration run against real engines.",
      ],
      "pt-br": [
        "Um motor de fixtures é honesto e portátil. Ele não substitui uma migração executada contra engines reais.",
      ],
    },
    results: {
      en: [
        "No production migration metrics are published. The demo exists to show the review method.",
      ],
      "pt-br": [
        "Nenhuma métrica de migração em produção é publicada. A demo existe para mostrar o método de revisão.",
      ],
    },
    links: [],
    demoAnchor: "sql",
  },
  {
    slug: "atlas",
    name: { en: "Atlas — AI Code Intelligence", "pt-br": "Atlas — inteligência de código com IA" },
    kicker: { en: "Experimental project", "pt-br": "Projeto experimental" },
    summary: {
      en: "An experimental system that answers what is affected by a change across repositories, with evidence, paths and visible blind spots.",
      "pt-br":
        "Sistema experimental que responde o que é afetado por uma mudança entre repositórios, com evidência, caminho e pontos cegos visíveis.",
    },
    status: "experimental",
    statusLabel: {
      en: "Experimental — MVP in progress",
      "pt-br": "Experimental — MVP em andamento",
    },
    problem: {
      en: "Text search misses indirect dependencies. A language model can sound confident without saying what it failed to check.",
      "pt-br":
        "Busca textual perde dependências indiretas. Um modelo de linguagem pode soar confiante sem dizer o que deixou de verificar.",
    },
    context: {
      en: "Atlas is a local Python project. Static analysis already follows Laravel and TypeScript contracts in a reference ecosystem. Language-model answering has not been measured yet.",
      "pt-br":
        "Atlas é um projeto Python local. A análise estática já segue contratos Laravel e TypeScript em um ecossistema de referência. A resposta com modelo de linguagem ainda não foi medida.",
    },
    solution: {
      en: "Deterministic analysis builds the graph. Search retrieves context. A model may plan or explain later, but it does not create relations. Unresolved code is reported as a blind spot.",
      "pt-br":
        "A análise determinística constrói o grafo. A busca recupera contexto. Um modelo poderá planejar ou explicar depois, mas não cria relações. Código não resolvido é reportado como ponto cego.",
    },
    architecture: {
      en: [
        "Git snapshot indexing",
        "Facts, relations and evidence status",
        "Impact traversal",
        "Lexical and vector search",
        "Answer validation and abstention",
      ],
      "pt-br": [
        "Indexação de snapshot Git",
        "Fatos, relações e status de evidência",
        "Travessia de impacto",
        "Busca lexical e vetorial",
        "Validação de resposta e abstenção",
      ],
    },
    technologies: ["Python", "PostgreSQL", "Static analysis", "BM25", "RAG design"],
    decisions: {
      en: [
        "Facts come from code, not from a model.",
        "A location without repository, commit, path and lines is not evidence.",
      ],
      "pt-br": [
        "Fatos vêm do código, não de um modelo.",
        "Um local sem repositório, commit, caminho e linhas não é evidência.",
      ],
    },
    challenges: {
      en: [
        "Cross the HTTP boundary without inventing client usage.",
        "Keep unfavourable retrieval results visible.",
      ],
      "pt-br": [
        "Atravessar a fronteira HTTP sem inventar uso no cliente.",
        "Manter visíveis resultados desfavoráveis de recuperação.",
      ],
    },
    tradeoffs: {
      en: [
        "The current MVP favors measured static analysis over a fluent but unverified assistant.",
      ],
      "pt-br": [
        "O MVP atual privilegia análise estática medida em vez de um assistente fluente e não verificado.",
      ],
    },
    results: {
      en: [
        "On the MVP test split, impact analysis reported recall 0.90 and precision 0.90 against execution-only ground truth. These figures come from the Atlas results notes dated 2026-12-23.",
        "No language-model evaluation has been executed yet. Vue and ky client support is still a known gap.",
      ],
      "pt-br": [
        "No split de teste do MVP, a análise de impacto reportou recall 0.90 e precision 0.90 contra ground truth só de execução. Esses números vêm das notas de resultado do Atlas em 2026-12-23.",
        "Nenhuma avaliação com modelo de linguagem foi executada ainda. O suporte a clientes Vue e ky continua sendo uma lacuna conhecida.",
      ],
    },
    links: [],
  },
  {
    slug: "vitta",
    name: {
      en: "AI Health Insurance Platform",
      "pt-br": "Plataforma de planos de saúde com IA",
    },
    kicker: { en: "In development", "pt-br": "Em desenvolvimento" },
    summary: {
      en: "VITTA is a local project for health-plan research, comparison and assisted service. It is under construction and is not a finished product.",
      "pt-br":
        "VITTA é um projeto local para pesquisa, comparação e atendimento assistido de planos de saúde. Está em construção e não é um produto finalizado.",
    },
    status: "in-development",
    statusLabel: {
      en: "In development — not a release",
      "pt-br": "Em desenvolvimento — sem release",
    },
    problem: {
      en: "Choosing a health plan usually means comparing incomplete prices and hospital lists without a clear source or date.",
      "pt-br":
        "Escolher um plano de saúde costuma significar comparar preços incompletos e listas de hospitais sem fonte ou data claras.",
    },
    context: {
      en: "The repository currently records foundation work. Docker, catalog engines, contracting and the assistant are not complete. All operators and prices in that project are intended to be synthetic.",
      "pt-br":
        "O repositório registra trabalho de fundação. Docker, motores de catálogo, contratação e o assistente não estão completos. Operadoras e preços nesse projeto devem ser sintéticos.",
    },
    solution: {
      en: "The intended design keeps prices and eligibility in deterministic engines. A model may interpret a request or explain a result, but it should not invent a number.",
      "pt-br":
        "O desenho pretendido mantém preços e elegibilidade em motores determinísticos. Um modelo pode interpretar um pedido ou explicar um resultado, mas não deve inventar um número.",
    },
    architecture: {
      en: [
        "Next.js web application",
        "Laravel API",
        "Deterministic catalog and pricing engines",
        "Assistant constrained by those engines",
      ],
      "pt-br": [
        "Aplicação web Next.js",
        "API Laravel",
        "Motores determinísticos de catálogo e preço",
        "Assistente limitado por esses motores",
      ],
    },
    technologies: ["Next.js", "Laravel", "Applied AI design", "Synthetic data"],
    decisions: {
      en: [
        "Present the project as in development until complete operation is verified.",
        "Do not publish real operator coverage as if it were confirmed.",
      ],
      "pt-br": [
        "Apresentar o projeto como em desenvolvimento até que o funcionamento completo seja verificado.",
        "Não publicar cobertura real de operadora como se estivesse confirmada.",
      ],
    },
    challenges: {
      en: ["Health data, pricing and recommendation quality all need separate evidence."],
      "pt-br": ["Dados de saúde, preço e qualidade de recomendação precisam de evidências separadas."],
    },
    tradeoffs: {
      en: ["A slower, labelled build is preferable to a demo that looks finished without proof."],
      "pt-br": ["Uma construção mais lenta e rotulada é preferível a uma demo que parece pronta sem prova."],
    },
    results: {
      en: ["No product results are claimed. The current recorded stage is foundation in progress."],
      "pt-br": ["Nenhum resultado de produto é declarado. O estágio registrado atual é fundação em andamento."],
    },
    links: [],
  },
  {
    slug: "payment-engineering",
    name: { en: "Payment Engineering", "pt-br": "Engenharia de pagamentos" },
    kicker: { en: "Independent technical demo", "pt-br": "Demo técnica independente" },
    summary: {
      en: "A fictional payment pipeline that shows idempotency, queues, retries and webhook handling. It is based on professional experience and uses no real transactions.",
      "pt-br":
        "Um pipeline fictício de pagamentos que mostra idempotência, filas, retries e tratamento de webhook. Baseia-se em experiência profissional e não usa transações reais.",
    },
    status: "demo",
    statusLabel: {
      en: "Independent demo with fictional data",
      "pt-br": "Demo independente com dados fictícios",
    },
    problem: {
      en: "Payment providers retry. Clients double-click. Networks fail after the charge succeeded. A system that is not idempotent will eventually charge twice.",
      "pt-br":
        "Provedores de pagamento fazem retry. Clientes clicam duas vezes. A rede falha depois que a cobrança já passou. Um sistema sem idempotência uma hora cobra duas vezes.",
    },
    context: {
      en: "Daniel has worked on checkout, acquirer integrations, queues and idempotent webhooks. This demo is a new educational implementation, not employer source code.",
      "pt-br":
        "Daniel trabalhou com checkout, integração com adquirentes, filas e webhooks idempotentes. Esta demo é uma implementação educacional nova, não código de empregador.",
    },
    solution: {
      en: "A deterministic state machine moves a payment through gateway, service, queue, worker, provider, webhook and database. Duplicate keys are recorded and ignored.",
      "pt-br":
        "Uma máquina de estados determinística move o pagamento por gateway, serviço, fila, worker, provedor, webhook e banco. Chaves duplicadas são registradas e ignoradas.",
    },
    architecture: {
      en: [
        "Client",
        "API Gateway",
        "Payment Service",
        "Queue",
        "Worker",
        "Payment Provider",
        "Webhook",
        "Database",
      ],
      "pt-br": [
        "Cliente",
        "API Gateway",
        "Payment Service",
        "Fila",
        "Worker",
        "Provedor de pagamento",
        "Webhook",
        "Banco de dados",
      ],
    },
    technologies: ["State machines", "Idempotency", "Queues", "Webhooks", "TypeScript"],
    decisions: {
      en: [
        "Idempotency is checked before a second financial effect is created.",
        "Provider failure is retried without inventing a successful charge.",
      ],
      "pt-br": [
        "A idempotência é verificada antes de criar um segundo efeito financeiro.",
        "Falha do provedor gera retry sem inventar uma cobrança bem-sucedida.",
      ],
    },
    challenges: {
      en: ["Make the pipeline visible without turning the page into decorative terminal noise."],
      "pt-br": ["Tornar o pipeline visível sem transformar a página em ruído decorativo de terminal."],
    },
    tradeoffs: {
      en: ["The simulator is deterministic and local. It does not connect to a real acquirer."],
      "pt-br": ["O simulador é determinístico e local. Ele não se conecta a um adquirente real."],
    },
    results: {
      en: ["The demo reports only the events produced in the current simulation session."],
      "pt-br": ["A demo reporta apenas os eventos produzidos na sessão atual de simulação."],
    },
    links: [],
    demoAnchor: "payments",
  },
];

export function getProject(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}

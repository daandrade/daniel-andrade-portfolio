export type SqlRow = Record<string, string | number | null>;

export type SqlScenario = {
  id: string;
  title: { en: string; "pt-br": string };
  mysql: string;
  sqlserver: string;
  mysqlResult: SqlRow[];
  sqlServerResult: SqlRow[];
  notes: { en: string; "pt-br": string };
};

const payments: SqlRow[] = [
  { id: 1, customer: "Aline", amount: 120, paid_at: "2026-01-02", note: null },
  { id: 2, customer: "Bruno", amount: 80, paid_at: "2026-01-03", note: "retry" },
  { id: 3, customer: "Caio", amount: 80, paid_at: null, note: null },
  { id: 4, customer: "Dora", amount: 200, paid_at: "2026-01-04", note: "manual" },
];

function sortByAmountThenId(rows: SqlRow[]) {
  return [...rows].sort((a, b) => {
    const left = Number(a.amount);
    const right = Number(b.amount);
    if (left === right) return Number(a.id) - Number(b.id);
    return left - right;
  });
}

export const sqlScenarios: SqlScenario[] = [
  {
    id: "null-order",
    title: { en: "NULL ordering", "pt-br": "Ordenação de NULL" },
    mysql: "SELECT id, customer, paid_at FROM payments ORDER BY paid_at ASC;",
    sqlserver: "SELECT id, customer, paid_at FROM payments ORDER BY paid_at ASC;",
    mysqlResult: [
      { id: 3, customer: "Caio", paid_at: null },
      { id: 1, customer: "Aline", paid_at: "2026-01-02" },
      { id: 2, customer: "Bruno", paid_at: "2026-01-03" },
      { id: 4, customer: "Dora", paid_at: "2026-01-04" },
    ],
    sqlServerResult: [
      { id: 3, customer: "Caio", paid_at: null },
      { id: 1, customer: "Aline", paid_at: "2026-01-02" },
      { id: 2, customer: "Bruno", paid_at: "2026-01-03" },
      { id: 4, customer: "Dora", paid_at: "2026-01-04" },
    ],
    notes: {
      en: "Both engines place NULL first in ascending order by default. Equivalence here is a real migration check, not a difference.",
      "pt-br":
        "Os dois engines colocam NULL primeiro na ordem ascendente por padrão. A equivalência aqui é uma checagem real de migração, não uma diferença.",
    },
  },
  {
    id: "pagination",
    title: { en: "Pagination syntax", "pt-br": "Sintaxe de paginação" },
    mysql: "SELECT id, customer, amount FROM payments ORDER BY id LIMIT 2 OFFSET 1;",
    sqlserver:
      "SELECT id, customer, amount FROM payments ORDER BY id OFFSET 1 ROWS FETCH NEXT 2 ROWS ONLY;",
    mysqlResult: [
      { id: 2, customer: "Bruno", amount: 80 },
      { id: 3, customer: "Caio", amount: 80 },
    ],
    sqlServerResult: [
      { id: 2, customer: "Bruno", amount: 80 },
      { id: 3, customer: "Caio", amount: 80 },
    ],
    notes: {
      en: "LIMIT/OFFSET and OFFSET/FETCH can return the same page when ORDER BY is stable.",
      "pt-br": "LIMIT/OFFSET e OFFSET/FETCH podem devolver a mesma página quando o ORDER BY é estável.",
    },
  },
  {
    id: "division",
    title: { en: "Integer division", "pt-br": "Divisão inteira" },
    mysql: "SELECT 5 / 2 AS value;",
    sqlserver: "SELECT 5 / 2 AS value;",
    mysqlResult: [{ value: 2.5 }],
    sqlServerResult: [{ value: 2 }],
    notes: {
      en: "MySQL returns a decimal for 5 / 2. SQL Server integer division returns 2. The queries succeed and still disagree.",
      "pt-br":
        "O MySQL devolve decimal em 5 / 2. A divisão inteira do SQL Server devolve 2. As queries passam e ainda assim divergem.",
    },
  },
  {
    id: "concat",
    title: { en: "String concatenation with NULL", "pt-br": "Concatenação com NULL" },
    mysql: "SELECT id, CONCAT(customer, IFNULL(note, '')) AS label FROM payments;",
    sqlserver: "SELECT id, customer + note AS label FROM payments;",
    mysqlResult: payments.map((row) => ({
      id: row.id,
      label: `${row.customer}${row.note ?? ""}`,
    })),
    sqlServerResult: payments.map((row) => ({
      id: row.id,
      label: row.note === null ? null : `${row.customer}${row.note}`,
    })),
    notes: {
      en: "A defensive MySQL CONCAT with IFNULL does not match SQL Server + when note is NULL. The SQL Server expression becomes NULL.",
      "pt-br":
        "Um CONCAT defensivo no MySQL com IFNULL não equivale a + no SQL Server quando note é NULL. A expressão do SQL Server vira NULL.",
    },
  },
  {
    id: "amount-sort",
    title: { en: "Amount ordering", "pt-br": "Ordenação por valor" },
    mysql: "SELECT id, customer, amount FROM payments ORDER BY amount ASC, id ASC;",
    sqlserver: "SELECT id, customer, amount FROM payments ORDER BY amount ASC, id ASC;",
    mysqlResult: sortByAmountThenId(payments).map((row) => ({
      id: row.id,
      customer: row.customer,
      amount: row.amount,
    })),
    sqlServerResult: sortByAmountThenId(payments).map((row) => ({
      id: row.id,
      customer: row.customer,
      amount: row.amount,
    })),
    notes: {
      en: "A stable secondary key keeps equivalent ordering across engines.",
      "pt-br": "Uma chave secundária estável mantém ordenação equivalente entre engines.",
    },
  },
  {
    id: "null-equality",
    title: { en: "NULL equality", "pt-br": "Igualdade com NULL" },
    mysql: "SELECT id, customer FROM payments WHERE note = NULL;",
    sqlserver: "SELECT id, customer FROM payments WHERE note = NULL;",
    mysqlResult: [],
    sqlServerResult: [],
    notes: {
      en: "Both engines reject = NULL. The correct predicate is IS NULL. Empty results are equivalent and still a migration finding.",
      "pt-br":
        "Os dois engines rejeitam = NULL. O predicado correto é IS NULL. Resultados vazios são equivalentes e ainda assim um achado de migração.",
    },
  },
];

export function compareScenario(id: string) {
  const scenario = sqlScenarios.find((item) => item.id === id) ?? sqlScenarios[0];
  const equivalent = JSON.stringify(scenario.mysqlResult) === JSON.stringify(scenario.sqlServerResult);
  return { scenario, equivalent };
}

export function fixtureRows() {
  return payments;
}

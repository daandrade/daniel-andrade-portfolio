"use client";

import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import type { Locale } from "@/types/content";
import { compareScenario, sqlScenarios, type SqlRow } from "./engine";

export function SqlDemo() {
  const t = useTranslations("Sql");
  const locale = useLocale() as Locale;
  const [id, setId] = useState(sqlScenarios[0]?.id ?? "");
  const comparison = useMemo(() => compareScenario(id), [id]);

  return (
    <div className="surface rounded-[2rem] p-5 md:p-7">
      <p className="text-sm text-muted">{t("note")}</p>
      <label className="mt-5 block text-sm">
        {t("scenario")}
        <select
          className="mt-2 w-full rounded-xl border border-line bg-bg px-3 py-2"
          value={id}
          onChange={(event) => setId(event.target.value)}
        >
          {sqlScenarios.map((scenario) => (
            <option key={scenario.id} value={scenario.id}>
              {scenario.title[locale]}
            </option>
          ))}
        </select>
      </label>
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <QueryBlock title={t("mysql")} sql={comparison.scenario.mysql} rows={comparison.scenario.mysqlResult} />
        <QueryBlock
          title={t("sqlserver")}
          sql={comparison.scenario.sqlserver}
          rows={comparison.scenario.sqlServerResult}
        />
      </div>
      <p className="mt-5 text-sm">
        {comparison.equivalent ? t("equivalent") : t("divergence")}
      </p>
      <p className="mt-2 text-sm text-muted">{comparison.scenario.notes[locale]}</p>
    </div>
  );
}

function QueryBlock({ title, sql, rows }: { title: string; sql: string; rows: SqlRow[] }) {
  const columns = rows[0] ? Object.keys(rows[0]) : [];
  return (
    <div className="rounded-2xl border border-line p-4">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-cyan">{title}</p>
      <pre className="mt-3 overflow-auto whitespace-pre-wrap font-mono text-xs text-muted">{sql}</pre>
      <div className="mt-4 overflow-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column} className="border-b border-line py-2 pr-3 font-medium">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td className="py-2 text-muted">∅</td>
              </tr>
            ) : (
              rows.map((row, index) => (
                <tr key={index}>
                  {columns.map((column) => (
                    <td key={column} className="py-2 pr-3 text-muted">
                      {row[column] === null ? "NULL" : String(row[column])}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

"use client";

import { useTranslations } from "next-intl";
import { useEffect, useMemo, useState } from "react";
import {
  advance,
  createInitialState,
  createPayment,
  toggleOutage,
  type ComponentId,
  type PaymentEventCode,
} from "./engine";

const components: ComponentId[] = [
  "client",
  "gateway",
  "service",
  "queue",
  "worker",
  "provider",
  "webhook",
  "database",
];

export function PaymentDemo() {
  const t = useTranslations("Payments");
  const [state, setState] = useState(createInitialState);
  const [speed, setSpeed] = useState(700);
  const [running, setRunning] = useState(true);
  const lastKey = useMemo(
    () => state.payments.at(-1)?.idempotencyKey ?? "order-100",
    [state.payments],
  );

  const formatEvent = (code: PaymentEventCode, detail?: string) =>
    t(`events.${code}`, detail ? { id: detail } : undefined);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setState((current) => advance(current));
    }, speed);
    return () => window.clearInterval(id);
  }, [running, speed]);

  return (
    <div className="surface rounded-[2rem] p-5 md:p-7">
      <p className="text-sm text-muted">{t("note")}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          className="rounded-full bg-blue-strong px-4 py-2 text-sm text-white"
          onClick={() =>
            setState((current) =>
              createPayment(current, {
                idempotencyKey: `order-${current.payments.length + 1}`,
                amount: 129.9,
              }),
            )
          }
        >
          {t("create")}
        </button>
        <button
          type="button"
          className="rounded-full border border-line px-4 py-2 text-sm"
          onClick={() =>
            setState((current) => {
              let next = current;
              for (let i = 0; i < 3; i += 1) {
                next = createPayment(next, {
                  idempotencyKey: `burst-${current.tick}-${i}`,
                  amount: 49 + i,
                });
              }
              return next;
            })
          }
        >
          {t("burst")}
        </button>
        <button
          type="button"
          className="rounded-full border border-line px-4 py-2 text-sm"
          onClick={() =>
            setState((current) => createPayment(current, { idempotencyKey: lastKey, amount: 129.9 }))
          }
        >
          {t("duplicate")}
        </button>
        <button
          type="button"
          className="rounded-full border border-line px-4 py-2 text-sm"
          onClick={() => setState((current) => toggleOutage(current))}
        >
          {t("outage")}: {state.outage ? t("on") : t("off")}
        </button>
        <button
          type="button"
          className="rounded-full border border-line px-4 py-2 text-sm"
          onClick={() => {
            setState(createInitialState());
            setRunning(true);
          }}
        >
          {t("reset")}
        </button>
        <label className="flex items-center gap-2 text-sm text-muted">
          {t("speed")}
          <input
            type="range"
            min={250}
            max={1400}
            value={speed}
            onChange={(event) => setSpeed(Number(event.target.value))}
          />
        </label>
      </div>
      <div className="mt-6 grid gap-3 md:grid-cols-4">
        {components.map((component) => (
          <div key={component} className="rounded-2xl border border-line p-3">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-cyan">
              {t(`components.${component}`)}
            </p>
            <p className="mt-2 text-sm text-muted">
              {formatEvent(state.componentState[component].code, state.componentState[component].detail)}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-4">
        <Stat label={t("queue")} value={String(state.queue.length)} />
        <Stat label={t("inflight")} value={String(state.inflight.length)} />
        <Stat label={t("processed")} value={String(state.processed)} />
        <Stat label={t("duplicates")} value={String(state.duplicatesAvoided)} />
      </div>
      <div className="mt-6">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-cyan">{t("logs")}</p>
        <ul className="mt-3 max-h-56 space-y-2 overflow-auto font-mono text-xs text-muted">
          {state.events.map((event) => (
            <li key={event.id}>
              t{event.at} · {t(`components.${event.component}`)} · {formatEvent(event.code, event.detail)}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-line p-4">
      <p className="text-xs text-muted">{label}</p>
      <p className="mt-2 font-display text-2xl">{value}</p>
    </div>
  );
}

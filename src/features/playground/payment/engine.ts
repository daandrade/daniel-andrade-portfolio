export type ComponentId =
  | "client"
  | "gateway"
  | "service"
  | "queue"
  | "worker"
  | "provider"
  | "webhook"
  | "database";

export type PaymentStatus = "created" | "queued" | "processing" | "authorized" | "failed" | "duplicate";

export type PaymentRecord = {
  id: string;
  idempotencyKey: string;
  amount: number;
  status: PaymentStatus;
};

export type PaymentEventCode =
  | "idle"
  | "request"
  | "accepted"
  | "duplicateBlocked"
  | "created"
  | "enqueued"
  | "processing"
  | "unavailable"
  | "authorized"
  | "received"
  | "ignoredDuplicate"
  | "persisted";

export type SimEvent = {
  id: string;
  at: number;
  component: ComponentId;
  code: PaymentEventCode;
  detail?: string;
};

export type SimulatorState = {
  tick: number;
  outage: boolean;
  payments: PaymentRecord[];
  queue: string[];
  inflight: string[];
  events: SimEvent[];
  duplicatesAvoided: number;
  processed: number;
  componentState: Record<ComponentId, { code: PaymentEventCode; detail?: string }>;
};

const COMPONENTS: ComponentId[] = [
  "client",
  "gateway",
  "service",
  "queue",
  "worker",
  "provider",
  "webhook",
  "database",
];

export function createInitialState(): SimulatorState {
  return {
    tick: 0,
    outage: false,
    payments: [],
    queue: [],
    inflight: [],
    events: [],
    duplicatesAvoided: 0,
    processed: 0,
    componentState: Object.fromEntries(
      COMPONENTS.map((id) => [id, { code: "idle" as const }]),
    ) as Record<ComponentId, { code: PaymentEventCode; detail?: string }>,
  };
}

function pushEvent(
  state: SimulatorState,
  component: ComponentId,
  code: PaymentEventCode,
  detail?: string,
): SimulatorState {
  const event = { code, detail };
  return {
    ...state,
    events: [
      { id: `${state.tick}-${state.events.length}`, at: state.tick, component, ...event },
      ...state.events,
    ].slice(0, 40),
    componentState: { ...state.componentState, [component]: event },
  };
}

export function createPayment(
  state: SimulatorState,
  input: { idempotencyKey: string; amount: number },
): SimulatorState {
  let next = pushEvent(state, "client", "request", input.idempotencyKey);
  next = pushEvent(next, "gateway", "accepted");

  const existing = next.payments.find((payment) => payment.idempotencyKey === input.idempotencyKey);
  if (existing) {
    next = {
      ...next,
      duplicatesAvoided: next.duplicatesAvoided + 1,
    };
    return pushEvent(next, "service", "duplicateBlocked", existing.id);
  }

  const payment: PaymentRecord = {
    id: `pay_${next.payments.length + 1}`,
    idempotencyKey: input.idempotencyKey,
    amount: input.amount,
    status: "queued",
  };

  next = {
    ...next,
    payments: [...next.payments, payment],
    queue: [...next.queue, payment.id],
    inflight: [...next.inflight, payment.id],
  };
  next = pushEvent(next, "service", "created", payment.id);
  return pushEvent(next, "queue", "enqueued", payment.id);
}

export function advance(state: SimulatorState): SimulatorState {
  let next: SimulatorState = { ...state, tick: state.tick + 1 };

  if (next.queue.length === 0) {
    return next;
  }

  const [current, ...rest] = next.queue;
  const payment = next.payments.find((item) => item.id === current);
  if (!payment) {
    return { ...next, queue: rest };
  }

  next = { ...next, queue: rest };
  next = pushEvent(next, "worker", "processing", payment.id);

  if (next.outage) {
    const retried = { ...payment, status: "queued" as const };
    next = {
      ...next,
      queue: [...next.queue, payment.id],
      payments: next.payments.map((item) => (item.id === payment.id ? retried : item)),
    };
    next = pushEvent(next, "provider", "unavailable");
    return next;
  }

  next = pushEvent(next, "provider", "authorized", payment.id);
  next = pushEvent(next, "webhook", "received", payment.id);

  const alreadyPaid = payment.status === "authorized";
  if (alreadyPaid) {
    next = { ...next, duplicatesAvoided: next.duplicatesAvoided + 1 };
    return pushEvent(next, "database", "ignoredDuplicate", payment.id);
  }

  next = {
    ...next,
    processed: next.processed + 1,
    inflight: next.inflight.filter((id) => id !== payment.id),
    payments: next.payments.map((item) =>
      item.id === payment.id ? { ...item, status: "authorized" } : item,
    ),
  };
  return pushEvent(next, "database", "persisted", payment.id);
}

export function toggleOutage(state: SimulatorState): SimulatorState {
  return { ...state, outage: !state.outage };
}

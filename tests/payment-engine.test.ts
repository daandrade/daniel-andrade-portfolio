import { describe, expect, it } from "vitest";
import {
  advance,
  createInitialState,
  createPayment,
  toggleOutage,
} from "@/features/playground/payment/engine";

describe("payment simulator", () => {
  it("creates a payment and processes it through the pipeline", () => {
    let state = createInitialState();
    state = createPayment(state, { idempotencyKey: "order-1", amount: 10 });
    expect(state.payments).toHaveLength(1);
    expect(state.queue).toEqual(["pay_1"]);

    state = advance(state);
    expect(state.processed).toBe(1);
    expect(state.payments[0]?.status).toBe("authorized");
  });

  it("blocks duplicate idempotency keys", () => {
    let state = createInitialState();
    state = createPayment(state, { idempotencyKey: "order-1", amount: 10 });
    state = createPayment(state, { idempotencyKey: "order-1", amount: 10 });
    expect(state.payments).toHaveLength(1);
    expect(state.duplicatesAvoided).toBe(1);
  });

  it("retries while the provider is unavailable", () => {
    let state = createInitialState();
    state = toggleOutage(state);
    state = createPayment(state, { idempotencyKey: "order-2", amount: 20 });
    state = advance(state);
    expect(state.processed).toBe(0);
    expect(state.queue).toContain("pay_1");
    state = toggleOutage(state);
    state = advance(state);
    expect(state.processed).toBe(1);
  });
});

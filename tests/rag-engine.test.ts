import { describe, expect, it } from "vitest";
import { runRag } from "@/features/playground/rag/engine";

describe("rag visualizer", () => {
  it("ranks webhook content for an idempotency question", () => {
    const result = runRag("provider event identifier");
    expect(result.method).toBe("bm25");
    expect(result.selected[0]?.chunk.documentId).toBe("idempotency");
    expect(result.answer.length).toBeGreaterThan(20);
  });

  it("returns no answer when nothing matches", () => {
    const result = runRag("quantum banana orchestra");
    expect(result.selected).toHaveLength(0);
    expect(result.answer).toBe("");
  });
});

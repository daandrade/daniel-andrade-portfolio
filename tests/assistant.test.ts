import { describe, expect, it } from "vitest";
import { composeSearchAnswer } from "@/features/assistant/retrieve";

describe("ask daniel search mode", () => {
  it("answers a tech lead question from verified experience", () => {
    const result = composeSearchAnswer("Has he worked as a Tech Lead?", "en");
    expect(result.mode).toBe("search");
    expect(result.sources.some((source) => source.id === "exp-dubpay")).toBe(true);
    expect(result.answer.toLowerCase()).toContain("tech lead");
  });

  it("refuses unknown topics", () => {
    const result = composeSearchAnswer("xylophone quasar nebula", "en");
    expect(result.sources).toHaveLength(0);
    expect(result.answer).toMatch(/verified/i);
  });
});

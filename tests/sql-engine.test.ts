import { describe, expect, it } from "vitest";
import { compareScenario } from "@/features/playground/sql/engine";

describe("sql comparison fixtures", () => {
  it("detects integer division divergence", () => {
    const result = compareScenario("division");
    expect(result.equivalent).toBe(false);
    expect(result.scenario.mysqlResult[0]?.value).toBe(2.5);
    expect(result.scenario.sqlServerResult[0]?.value).toBe(2);
  });

  it("treats stable pagination as equivalent", () => {
    expect(compareScenario("pagination").equivalent).toBe(true);
  });
});

import { describe, expect, it } from "vitest";
import { getResume } from "@/lib/resume";

describe("resume downloads", () => {
  it("returns the Portuguese file for pt-br", () => {
    expect(getResume("pt-br")).toEqual({
      path: "/resume/CV_Daniel_Andrade_PT.pdf",
      fileName: "CV_Daniel_Andrade_PT.pdf",
    });
  });

  it("returns the English file for en", () => {
    expect(getResume("en")).toEqual({
      path: "/resume/CV_Daniel_Andrade_EN.pdf",
      fileName: "CV_Daniel_Andrade_EN.pdf",
    });
  });
});

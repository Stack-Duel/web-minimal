import { describe, expect, it } from "vitest";
import { languageColor } from "./language-colors";

describe("languageColor", () => {
  it("uses the color of a known language", () => {
    expect(languageColor("python")).toBe("#3776ab");
  });

  it("falls back to a neutral color", () => {
    expect(languageColor("cobol")).toBe("var(--muted-foreground)");
  });
});

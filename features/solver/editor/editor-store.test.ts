import { describe, expect, it } from "vitest";
import { getDraft, setDraft } from "./editor-store";

describe("editor drafts", () => {
  it("keeps a separate draft for each problem and language", () => {
    setDraft("two-sum", "python", "pass");

    expect(getDraft("two-sum", "python")).toBe("pass");
    expect(getDraft("two-sum", "java")).toBe("");
    expect(getDraft("hello-world", "python")).toBe("");
  });
});

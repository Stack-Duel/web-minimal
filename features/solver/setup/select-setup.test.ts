import { describe, expect, it } from "vitest";
import { editableSetups, selectSetup } from "./select-setup";

const setup = (language: string, languageVersion: string) => ({
  id: `${language}-${languageVersion}`,
  language,
  languageName: language,
  languageVersion,
});

const setups = editableSetups([
  setup("java", "25"),
  setup("javascript", "26"),
  setup("python", "3.15"),
  setup("python", "3.14"),
  setup("rust", "1.90"),
]);

const none = { chosen: null, preferred: [], versions: {} };

describe("editableSetups", () => {
  it("leaves out languages the editor does not support", () => {
    expect(setups.map(({ language }) => language)).not.toContain("rust");
  });
});

describe("selectSetup", () => {
  it.each([
    ["JavaScript without preferences", none, "javascript-26"],
    [
      "the chosen language over a preferred one",
      { ...none, chosen: "java" as const, preferred: ["python"] },
      "java-25",
    ],
    [
      "the first preferred language with a setup",
      { ...none, preferred: ["rust", "python", "java"] },
      "python-3.15",
    ],
    [
      "a preferred language when the chosen one has no setup",
      { ...none, chosen: "cpp" as const, preferred: ["python"] },
      "python-3.15",
    ],
    [
      "the saved version",
      { ...none, chosen: "python" as const, versions: { python: "3.14" } },
      "python-3.14",
    ],
    [
      "the newest version when the saved one is gone",
      { ...none, chosen: "python" as const, versions: { python: "3.9" } },
      "python-3.15",
    ],
  ])("picks %s", (_name, preferences, id) => {
    expect(selectSetup(setups, preferences)?.id).toBe(id);
  });

  it("falls back to the first setup when JavaScript has none", () => {
    const [java] = setups;

    expect(selectSetup([java], none)).toBe(java);
  });

  it("picks nothing when the problem has no setups", () => {
    expect(selectSetup([], none)).toBeUndefined();
  });
});

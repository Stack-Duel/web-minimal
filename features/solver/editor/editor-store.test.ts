import { describe, expect, it } from "vitest";
import { useEditorStore } from "./editor-store";

describe("saved editor settings", () => {
  it("drops code saved before drafts had an owner", async () => {
    localStorage.setItem(
      "stackduel-editor",
      JSON.stringify({
        state: { tabSize: 2, drafts: { "two-sum:python": "pass" } },
        version: 0,
      }),
    );
    await useEditorStore.persist.rehydrate();

    expect(useEditorStore.getState().tabSize).toBe(2);
    expect(localStorage.getItem("stackduel-editor")).not.toContain("pass");
  });
});

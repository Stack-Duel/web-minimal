import { EditorState } from "@codemirror/state";
import { language } from "@codemirror/language";
import { describe, expect, it } from "vitest";
import { languageIds, languages } from "./languages";

describe("languages", () => {
  it.each(languageIds)("loads the syntax for %s", async (id) => {
    const extensions = await languages[id].load();

    expect(EditorState.create({ extensions }).facet(language)?.name).toBe(id);
  });
});

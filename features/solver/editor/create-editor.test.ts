import { indentUnit } from "@codemirror/language";
import { EditorView } from "@codemirror/view";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createEditor } from "./create-editor";
import {
  getDraft,
  setDraft,
  setIndentStyle,
  setTabSize,
  useEditorStore,
} from "./editor-store";

const SAVE_DELAY_MS = 300;

let destroy: () => void;

function openEditor() {
  const parent = document.createElement("div");
  destroy = createEditor(parent, "two-sum", "python", "starter");
  const view = EditorView.findFromDOM(parent);

  if (!view) {
    throw new Error("The editor did not open.");
  }

  return view;
}

const type = (view: EditorView, insert: string) =>
  view.dispatch({ changes: { from: 0, insert } });

describe("createEditor", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    useEditorStore.setState(useEditorStore.getInitialState(), true);
  });

  afterEach(() => {
    destroy();
    vi.useRealTimers();
  });

  it("opens the saved draft", () => {
    setDraft("two-sum", "python", "pass");

    expect(openEditor().state.doc.toString()).toBe("pass");
  });

  it("starts from the starter code without saving it as a draft", () => {
    expect(openEditor().state.doc.toString()).toBe("starter");
    destroy();

    expect(getDraft("two-sum", "python")).toBe("");
  });

  it("saves the draft once typing stops", () => {
    type(openEditor(), "return 1;");
    vi.advanceTimersByTime(SAVE_DELAY_MS - 1);
    expect(getDraft("two-sum", "python")).toBe("");
    vi.advanceTimersByTime(1);

    expect(getDraft("two-sum", "python")).toBe("return 1;starter");
  });

  it("saves unsaved typing when the editor closes", () => {
    type(openEditor(), "return 1;");
    destroy();

    expect(getDraft("two-sum", "python")).toBe("return 1;starter");
  });

  it("saves unsaved typing when the page closes", () => {
    type(openEditor(), "return 1;");
    window.dispatchEvent(new Event("pagehide"));

    expect(getDraft("two-sum", "python")).toBe("return 1;starter");
  });

  it("applies new indentation settings to the open editor", () => {
    const view = openEditor();
    expect(view.state.facet(indentUnit)).toBe("    ");
    setTabSize(2);
    expect(view.state.facet(indentUnit)).toBe("  ");
    setIndentStyle("tabs");

    expect(view.state.facet(indentUnit)).toBe("\t");
    expect(view.state.tabSize).toBe(2);
  });
});

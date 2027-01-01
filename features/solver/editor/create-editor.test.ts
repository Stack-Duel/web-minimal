import { indentUnit } from "@codemirror/language";
import { EditorView } from "@codemirror/view";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  claimDrafts,
  getDraft,
  setDraft,
  useDraftStore,
} from "@/shared/drafts/draft-store";
import { createEditor } from "./create-editor";
import {
  getCode,
  setIndentStyle,
  setTabSize,
  useEditorStore,
} from "./editor-store";

const SAVE_DELAY_MS = 300;

let destroy: () => void;

function openEditor() {
  const parent = document.createElement("div");
  destroy = createEditor(parent, null, "two-sum", "python", "starter");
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
    useDraftStore.setState(useDraftStore.getInitialState(), true);
  });

  afterEach(() => {
    destroy();
    vi.useRealTimers();
  });

  it("opens the saved draft", () => {
    setDraft("two-sum", "python", "pass");

    expect(openEditor().state.doc.toString()).toBe("pass");
  });

  it("does not open another player's draft", () => {
    claimDrafts("ann");
    setDraft("two-sum", "python", "pass");

    expect(openEditor().state.doc.toString()).toBe("starter");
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

  describe("reading the code to run", () => {
    const readCode = () => getCode("two-sum", "python", "starter");

    it("includes typing that is not saved yet", () => {
      type(openEditor(), "return 1;");

      expect(readCode()).toBe("return 1;starter");
    });

    it("stays empty when the player clears the editor", () => {
      const view = openEditor();
      view.dispatch({ changes: { from: 0, to: view.state.doc.length } });

      expect(readCode()).toBe("");
    });

    it("uses the draft, or the starter code, when the editor is closed", () => {
      openEditor();
      destroy();
      expect(readCode()).toBe("starter");
      setDraft("two-sum", "python", "pass");

      expect(readCode()).toBe("pass");
    });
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

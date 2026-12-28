import { indentWithTab } from "@codemirror/commands";
import { indentUnit } from "@codemirror/language";
import { Compartment, EditorState } from "@codemirror/state";
import { oneDark } from "@codemirror/theme-one-dark";
import { EditorView, keymap } from "@codemirror/view";
import { basicSetup } from "codemirror";
import { getDraft, setDraft } from "./editor-store";
import { type LanguageId, languages } from "./languages";

const SAVE_DELAY_MS = 300;

const fillParent = EditorView.theme({
  "&": { height: "100%", fontSize: "14px" },
  ".cm-scroller": { fontFamily: "var(--font-geist-mono), monospace" },
});

export function createEditor(
  parent: HTMLElement,
  slug: string,
  language: LanguageId,
) {
  const syntax = new Compartment();
  let saveTimer: ReturnType<typeof setTimeout> | undefined;
  let isDestroyed = false;

  const save = () => {
    clearTimeout(saveTimer);
    saveTimer = undefined;
    setDraft(slug, language, view.state.doc.toString());
  };

  const saveIfPending = () => {
    if (saveTimer !== undefined) {
      save();
    }
  };

  const view = new EditorView({
    parent,
    state: EditorState.create({
      doc: getDraft(slug, language),
      extensions: [
        basicSetup,
        keymap.of([indentWithTab]),
        indentUnit.of("    "),
        EditorView.contentAttributes.of({ "aria-label": "Code editor" }),
        oneDark,
        fillParent,
        syntax.of([]),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            clearTimeout(saveTimer);
            saveTimer = setTimeout(save, SAVE_DELAY_MS);
          }
        }),
      ],
    }),
  });

  window.addEventListener("pagehide", saveIfPending);

  void languages[language].load().then((extension) => {
    if (!isDestroyed) {
      view.dispatch({ effects: syntax.reconfigure(extension) });
    }
  });

  return () => {
    saveIfPending();
    isDestroyed = true;
    window.removeEventListener("pagehide", saveIfPending);
    view.destroy();
  };
}

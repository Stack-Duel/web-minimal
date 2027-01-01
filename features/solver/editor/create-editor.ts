import { indentWithTab } from "@codemirror/commands";
import { indentUnit } from "@codemirror/language";
import { Compartment, EditorState } from "@codemirror/state";
import { EditorView, keymap } from "@codemirror/view";
import { basicSetup } from "codemirror";
import {
  claimDrafts,
  type DraftOwner,
  getDraft,
  setDraft,
} from "@/shared/drafts/draft-store";
import {
  registerEditor,
  selectIndentStyle,
  selectTabSize,
  useEditorStore,
} from "./editor-store";
import { editorTheme } from "./editor-theme";
import { type LanguageId, languages } from "../language/languages";

const SAVE_DELAY_MS = 300;

function indentation() {
  const state = useEditorStore.getState();
  const tabSize = selectTabSize(state);
  const unit =
    selectIndentStyle(state) === "tabs" ? "\t" : " ".repeat(tabSize);
  return [indentUnit.of(unit), EditorState.tabSize.of(tabSize)];
}

export function createEditor(
  parent: HTMLElement,
  owner: DraftOwner,
  slug: string,
  language: LanguageId,
  starterCode: string,
) {
  claimDrafts(owner);

  const syntax = new Compartment();
  const indent = new Compartment();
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
      doc: getDraft(slug, language) || starterCode,
      extensions: [
        basicSetup,
        keymap.of([indentWithTab]),
        EditorView.contentAttributes.of({ "aria-label": "Code editor" }),
        editorTheme,
        indent.of(indentation()),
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
  const unregister = registerEditor({
    slug,
    language,
    getText: () => view.state.doc.toString(),
  });

  const stopWatchingIndent = useEditorStore.subscribe((state, previous) => {
    if (
      state.tabSize !== previous.tabSize ||
      state.indentStyle !== previous.indentStyle
    ) {
      view.dispatch({ effects: indent.reconfigure(indentation()) });
    }
  });

  void languages[language].load().then((extension) => {
    if (!isDestroyed) {
      view.dispatch({ effects: syntax.reconfigure(extension) });
    }
  });

  return () => {
    saveIfPending();
    isDestroyed = true;
    unregister();
    stopWatchingIndent();
    window.removeEventListener("pagehide", saveIfPending);
    view.destroy();
  };
}

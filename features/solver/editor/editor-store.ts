import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { LanguageId } from "../language/languages";

export type IndentStyle = "spaces" | "tabs";

type EditorState = {
  language: LanguageId;
  indentStyle: IndentStyle;
  tabSize: number;
  drafts: Record<string, string>;
};

export const useEditorStore = create<EditorState>()(
  persist(
    (): EditorState => ({
      language: "javascript",
      indentStyle: "spaces",
      tabSize: 4,
      drafts: {},
    }),
    { name: "stackduel-editor" },
  ),
);

export const selectLanguage = (state: EditorState) => state.language;
export const selectIndentStyle = (state: EditorState) => state.indentStyle;
export const selectTabSize = (state: EditorState) => state.tabSize;

const draftKey = (slug: string, language: LanguageId) => `${slug}:${language}`;

export function getDraft(slug: string, language: LanguageId) {
  return useEditorStore.getState().drafts[draftKey(slug, language)] ?? "";
}

export function setDraft(slug: string, language: LanguageId, code: string) {
  useEditorStore.setState(({ drafts }) => ({
    drafts: { ...drafts, [draftKey(slug, language)]: code },
  }));
}

export function setLanguage(language: LanguageId) {
  useEditorStore.setState({ language });
}

export function setIndentStyle(indentStyle: IndentStyle) {
  useEditorStore.setState({ indentStyle });
}

export function setTabSize(tabSize: number) {
  useEditorStore.setState({ tabSize });
}

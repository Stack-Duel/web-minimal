import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { LanguageId } from "./languages";

type EditorState = {
  language: LanguageId;
  drafts: Record<string, string>;
};

export const useEditorStore = create<EditorState>()(
  persist((): EditorState => ({ language: "javascript", drafts: {} }), {
    name: "stackduel-editor",
    storage: createJSONStorage(() => localStorage),
  }),
);

export const selectLanguage = (state: EditorState) => state.language;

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

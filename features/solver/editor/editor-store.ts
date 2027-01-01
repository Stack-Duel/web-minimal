import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getDraft } from "@/shared/drafts/draft-store";
import type { LanguageId } from "../language/languages";

export type IndentStyle = "spaces" | "tabs";

type EditorState = {
  language: LanguageId | null;
  versions: Partial<Record<LanguageId, string>>;
  indentStyle: IndentStyle;
  tabSize: number;
};

export const useEditorStore = create<EditorState>()(
  persist(
    (): EditorState => ({
      language: null,
      versions: {},
      indentStyle: "spaces",
      tabSize: 4,
    }),
    {
      name: "stackduel-editor",
      version: 1,
      migrate: (saved) => ({
        ...(saved as EditorState),
        drafts: undefined,
      }),
    },
  ),
);

export const selectLanguage = (state: EditorState) => state.language;
export const selectVersions = (state: EditorState) => state.versions;
export const selectIndentStyle = (state: EditorState) => state.indentStyle;
export const selectTabSize = (state: EditorState) => state.tabSize;

type OpenEditor = {
  slug: string;
  language: LanguageId;
  getText: () => string;
};

let openEditor: OpenEditor | undefined;

export function registerEditor(editor: OpenEditor) {
  openEditor = editor;

  return () => {
    if (openEditor === editor) {
      openEditor = undefined;
    }
  };
}

export function getCode(
  slug: string,
  language: LanguageId,
  starterCode: string,
) {
  return openEditor?.slug === slug && openEditor.language === language
    ? openEditor.getText()
    : getDraft(slug, language) || starterCode;
}

export function setLanguage(language: LanguageId) {
  useEditorStore.setState({ language });
}

export function setVersion(language: LanguageId, version: string) {
  useEditorStore.setState(({ versions }) => ({
    versions: { ...versions, [language]: version },
  }));
}

export function setIndentStyle(indentStyle: IndentStyle) {
  useEditorStore.setState({ indentStyle });
}

export function setTabSize(tabSize: number) {
  useEditorStore.setState({ tabSize });
}

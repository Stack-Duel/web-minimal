import { useUser } from "@auth0/nextjs-auth0/client";
import { useQuery } from "@tanstack/react-query";
import { myLanguagesQuery } from "@/shared/api/language-queries";
import { selectLanguage, useEditorStore } from "../editor/editor-store";
import { type LanguageId, languageIds } from "./languages";

const DEFAULT_LANGUAGE: LanguageId = "javascript";

export function useLanguage() {
  const chosen = useEditorStore(selectLanguage);
  const { user } = useUser();
  const { data: preferred = [] } = useQuery({
    ...myLanguagesQuery,
    enabled: Boolean(user) && !chosen,
  });

  if (chosen) {
    return chosen;
  }

  const best = preferred.find(({ slug }) =>
    languageIds.includes(slug as LanguageId),
  );
  return (best?.slug as LanguageId | undefined) ?? DEFAULT_LANGUAGE;
}

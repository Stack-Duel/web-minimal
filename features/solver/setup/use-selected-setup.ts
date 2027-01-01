import { useUser } from "@auth0/nextjs-auth0/client";
import { useQuery } from "@tanstack/react-query";
import { myLanguagesQuery } from "@/shared/api/language-queries";
import {
  selectLanguage,
  selectVersions,
  useEditorStore,
} from "../editor/editor-store";
import { type EditableSetup, selectSetup } from "./select-setup";

export function useSelectedSetup(setups: EditableSetup[]) {
  const chosen = useEditorStore(selectLanguage);
  const versions = useEditorStore(selectVersions);
  const { user } = useUser();
  const { data: preferred = [] } = useQuery({
    ...myLanguagesQuery,
    enabled:
      Boolean(user) && !setups.some(({ language }) => language === chosen),
  });

  return selectSetup(setups, {
    chosen,
    versions,
    preferred: preferred.map(({ slug }) => slug),
  });
}

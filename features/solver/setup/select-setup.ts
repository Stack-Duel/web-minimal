import type { Schemas } from "@/shared/api/client";
import { isLanguageId, type LanguageId } from "../language/languages";

export type EditableSetup = Schemas["ProblemSetupSummary"] & {
  language: LanguageId;
};

type Preferences = {
  chosen: LanguageId | null;
  preferred: string[];
  versions: Partial<Record<LanguageId, string>>;
};

const DEFAULT_LANGUAGE: LanguageId = "javascript";

export const editableSetups = (setups: Schemas["ProblemSetupSummary"][]) =>
  setups.filter((setup): setup is EditableSetup =>
    isLanguageId(setup.language),
  );

export function selectSetup(
  setups: EditableSetup[],
  { chosen, preferred, versions }: Preferences,
) {
  const language = [chosen, ...preferred, DEFAULT_LANGUAGE].find((slug) =>
    setups.some((setup) => setup.language === slug),
  );
  const candidates = language
    ? setups.filter((setup) => setup.language === language)
    : setups;

  return (
    candidates.find(
      (setup) => setup.languageVersion === versions[setup.language],
    ) ?? candidates.at(0)
  );
}

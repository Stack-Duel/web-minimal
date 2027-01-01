"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import { setLanguage, setVersion } from "../editor/editor-store";
import type { EditableSetup } from "../setup/select-setup";
import type { LanguageId } from "./languages";

type LanguageSelectProps = {
  setups: EditableSetup[];
  selected: EditableSetup;
};

export function LanguageSelect({ setups, selected }: LanguageSelectProps) {
  const { language, languageVersion } = selected;
  const names = new Map(
    setups.map((setup) => [setup.language, setup.languageName]),
  );
  const versions = setups
    .filter((setup) => setup.language === language)
    .map((setup) => setup.languageVersion);

  return (
    <div className="flex items-center gap-2">
      <Select
        value={language}
        disabled={names.size === 1}
        onValueChange={(value) => setLanguage(value as LanguageId)}
      >
        <SelectTrigger aria-label="Language" className="w-32">
          <SelectValue />
        </SelectTrigger>
        <SelectContent position="popper" align="end">
          {[...names].map(([id, name]) => (
            <SelectItem key={id} value={id}>
              {name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select
        value={languageVersion}
        disabled={versions.length === 1}
        onValueChange={(version) => setVersion(language, version)}
      >
        <SelectTrigger aria-label="Version" className="w-20">
          <SelectValue />
        </SelectTrigger>
        <SelectContent position="popper" align="end" className="min-w-20">
          {versions.map((version) => (
            <SelectItem key={version} value={version}>
              {version}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

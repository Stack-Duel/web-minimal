"use client";

import { useQuery } from "@tanstack/react-query";
import { languagesQuery } from "@/shared/api/language-queries";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import {
  selectVersion,
  setLanguage,
  setVersion,
  useEditorStore,
} from "../editor/editor-store";
import { type LanguageId, languageIds, languages } from "./languages";
import { useLanguage } from "./use-language";

function VersionSelect({ language }: { language: LanguageId }) {
  const chosen = useEditorStore(selectVersion(language));
  const { data } = useQuery(languagesQuery);
  const versions = data?.find(({ slug }) => slug === language)?.versions;

  if (!versions?.length) {
    return null;
  }

  const [latest] = versions;

  return (
    <Select
      value={chosen && versions.includes(chosen) ? chosen : latest}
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
  );
}

export function LanguageSelect() {
  const language = useLanguage();

  return (
    <div className="flex items-center gap-2">
      <Select
        value={language}
        onValueChange={(value) => setLanguage(value as LanguageId)}
      >
        <SelectTrigger aria-label="Language" className="w-32">
          <SelectValue />
        </SelectTrigger>
        <SelectContent position="popper" align="end">
          {languageIds.map((id) => (
            <SelectItem key={id} value={id}>
              {languages[id].label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <VersionSelect language={language} />
    </div>
  );
}

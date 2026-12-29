"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import { selectLanguage, setLanguage, useEditorStore } from "../editor/editor-store";
import { type LanguageId, languageIds, languages } from "./languages";

export function LanguageSelect() {
  const language = useEditorStore(selectLanguage);

  return (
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
  );
}

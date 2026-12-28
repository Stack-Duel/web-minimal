"use client";

import dynamic from "next/dynamic";
import { NativeSelect, NativeSelectOption } from "@/shared/ui/native-select";
import { selectLanguage, setLanguage, useEditorStore } from "./editor-store";
import { type LanguageId, languageIds, languages } from "./languages";

const CodeMirror = dynamic(
  () => import("./code-mirror").then((module) => module.CodeMirror),
  { ssr: false },
);

export function CodeEditor({ slug }: { slug: string }) {
  const language = useEditorStore(selectLanguage);

  return (
    <section
      aria-label="Solution"
      className="flex h-full min-h-96 flex-col overflow-hidden rounded-xl border"
    >
      <div className="border-b p-2">
        <NativeSelect
          size="sm"
          aria-label="Language"
          value={language}
          onChange={(event) => setLanguage(event.target.value as LanguageId)}
        >
          {languageIds.map((id) => (
            <NativeSelectOption key={id} value={id}>
              {languages[id].label}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      </div>
      <div className="min-h-0 flex-1 bg-[#282c34]">
        <CodeMirror slug={slug} language={language} />
      </div>
    </section>
  );
}

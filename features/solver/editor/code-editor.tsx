"use client";

import dynamic from "next/dynamic";
import { EditorSettings } from "./editor-settings";
import { selectLanguage, useEditorStore } from "./editor-store";

const CodeMirror = dynamic(
  () => import("./code-mirror").then((module) => module.CodeMirror),
  { ssr: false },
);

export function CodeEditor({ slug }: { slug: string }) {
  const language = useEditorStore(selectLanguage);

  return (
    <div className="relative h-full">
      <div className="absolute top-2 right-2 z-10">
        <EditorSettings />
      </div>
      <CodeMirror slug={slug} language={language} />
    </div>
  );
}

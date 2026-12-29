"use client";

import dynamic from "next/dynamic";
import { EditorSettings } from "./editor-settings";
import { useLanguage } from "../language/use-language";

const CodeMirror = dynamic(
  () => import("./code-mirror").then((module) => module.CodeMirror),
  { ssr: false },
);

export function CodeEditor({ slug }: { slug: string }) {
  const language = useLanguage();

  return (
    <div className="relative h-full">
      <div className="absolute top-2 right-2 z-10">
        <EditorSettings />
      </div>
      <CodeMirror slug={slug} language={language} />
    </div>
  );
}

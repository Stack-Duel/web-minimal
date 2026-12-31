"use client";

import { useCallback } from "react";
import { createEditor } from "./create-editor";
import type { LanguageId } from "../language/languages";

type CodeMirrorProps = {
  slug: string;
  language: LanguageId;
  starterCode: string;
};

export function CodeMirror({ slug, language, starterCode }: CodeMirrorProps) {
  const attachEditor = useCallback(
    (element: HTMLDivElement) => createEditor(element, slug, language, starterCode),
    [slug, language, starterCode],
  );

  return <div ref={attachEditor} className="h-full" />;
}

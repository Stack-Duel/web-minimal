"use client";

import { useCallback } from "react";
import { createEditor } from "./create-editor";
import type { LanguageId } from "../language/languages";

type CodeMirrorProps = {
  slug: string;
  language: LanguageId;
};

export function CodeMirror({ slug, language }: CodeMirrorProps) {
  const attachEditor = useCallback(
    (element: HTMLDivElement) => createEditor(element, slug, language),
    [slug, language],
  );

  return <div ref={attachEditor} className="h-full" />;
}

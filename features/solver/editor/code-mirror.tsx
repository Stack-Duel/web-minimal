"use client";

import { useCallback } from "react";
import type { DraftOwner } from "@/shared/drafts/draft-store";
import { createEditor } from "./create-editor";
import type { LanguageId } from "../language/languages";

type CodeMirrorProps = {
  owner: DraftOwner;
  slug: string;
  language: LanguageId;
  starterCode: string;
};

export function CodeMirror({
  owner,
  slug,
  language,
  starterCode,
}: CodeMirrorProps) {
  const attachEditor = useCallback(
    (element: HTMLDivElement) =>
      createEditor(element, owner, slug, language, starterCode),
    [owner, slug, language, starterCode],
  );

  return <div ref={attachEditor} className="h-full" />;
}

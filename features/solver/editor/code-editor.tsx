"use client";

import { useQuery } from "@tanstack/react-query";
import dynamic from "next/dynamic";
import { LoadError } from "@/shared/ui/load-error";
import { Skeleton } from "@/shared/ui/skeleton";
import type { EditableSetup } from "../setup/select-setup";
import { setupQuery } from "../setup/setup-query";
import { EditorSettings } from "./editor-settings";
import { ProvidedCode } from "./provided-code";
import { useDraftOwner } from "./use-draft-owner";

const CodeMirror = dynamic(
  () => import("./code-mirror").then((module) => module.CodeMirror),
  { ssr: false },
);

type CodeEditorProps = {
  slug: string;
  setup: EditableSetup;
};

export function CodeEditor({ slug, setup }: CodeEditorProps) {
  const { data, isError, refetch } = useQuery(setupQuery(slug, setup.id));
  const owner = useDraftOwner();

  if (isError) {
    return (
      <LoadError
        message="The starter code could not be loaded"
        onRetry={() => refetch()}
      />
    );
  }

  if (!data || owner === undefined) {
    return <Skeleton className="h-full rounded-none" />;
  }

  return (
    <div className="flex h-full flex-col">
      {data.providedCode && <ProvidedCode code={data.providedCode} />}
      <div className="relative min-h-0 flex-1">
        <div className="absolute top-2 right-2 z-10">
          <EditorSettings />
        </div>
        <CodeMirror
          owner={owner}
          slug={slug}
          language={setup.language}
          starterCode={data.starterCode}
        />
      </div>
    </div>
  );
}

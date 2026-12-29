"use client";

import { useUser } from "@auth0/nextjs-auth0/client";
import { CodeXml, FileText, FlaskConical } from "lucide-react";
import dynamic from "next/dynamic";
import { type KeyboardEvent, type ReactNode, useState } from "react";
import { CodeEditor } from "@/features/solver/editor/code-editor";
import { SubmissionPanel } from "@/features/solver/panels/submission-panel";
import { RunActions, type RunMode } from "@/features/solver/run/run-actions";
import { TestsPanel } from "@/features/solver/panels/tests-panel";
import { Skeleton } from "@/shared/ui/skeleton";
import type { WorkspaceTab } from "@/shared/workspace/state/workspace-context";
import { SolveHeader } from "./solve-header";
import { createSolveWorkspace, type SolveTab } from "./solve-layout";

const WorkspaceView = dynamic(
  () =>
    import("@/shared/workspace/components/workspace-view").then(
      (module) => module.WorkspaceView,
    ),
  { ssr: false, loading: () => <Skeleton className="h-full rounded-xl" /> },
);

type SolveShellProps = {
  slug: string;
  title: string;
  description: ReactNode;
};

export function SolveShell({ slug, title, description }: SolveShellProps) {
  const { user } = useUser();
  const [workspace] = useState(createSolveWorkspace);
  const [lastRun, setLastRun] = useState<RunMode | null>(null);

  const tabs: Record<SolveTab, WorkspaceTab> = {
    description: {
      title: "Description",
      compactTitle: "Problem",
      icon: <FileText className="text-blue-600 dark:text-blue-400" />,
      content: description,
    },
    code: {
      title: "Code",
      icon: <CodeXml className="text-green-600 dark:text-green-400" />,
      content: <CodeEditor slug={slug} />,
    },
    tests: {
      title: "Tests",
      icon: <FlaskConical className="text-indigo-600 dark:text-indigo-400" />,
      content: <TestsPanel />,
    },
    submission: {
      title: "Submission",
      icon: <FlaskConical className="text-indigo-600 dark:text-indigo-400" />,
      content: <SubmissionPanel lastRun={lastRun} />,
    },
  };

  function run(mode: RunMode) {
    setLastRun(mode);
    workspace.openTab("submission");
  }

  function submitOnShortcut(event: KeyboardEvent) {
    if (user && event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      run("submit");
    }
  }

  return (
    <div
      className="flex h-svh flex-col md:h-[calc(100svh-1rem)]"
      onKeyDown={submitOnShortcut}
    >
      <SolveHeader
        slug={slug}
        title={title}
        onResetLayout={workspace.reset}
      />
      <main className="min-h-0 flex-1 px-2 md:px-4">
        <WorkspaceView workspace={workspace} tabs={tabs} />
      </main>
      <footer className="flex shrink-0 items-center justify-end gap-2 px-2 py-2 md:px-4">
        <RunActions slug={slug} onRun={run} />
      </footer>
    </div>
  );
}

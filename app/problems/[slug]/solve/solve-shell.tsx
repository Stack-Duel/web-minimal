"use client";

import { CodeXml, FileText, FlaskConical } from "lucide-react";
import dynamic from "next/dynamic";
import { type ReactNode, useState } from "react";
import { CodeEditor } from "@/features/solver/editor/code-editor";
import { LanguageSelect } from "@/features/solver/language/language-select";
import { SubmissionPanel } from "@/features/solver/panels/submission-panel";
import { RunActions } from "@/features/solver/run/run-actions";
import type { SubmissionKind } from "@/features/solver/run/submission-queries";
import { useSubmission } from "@/features/solver/run/use-submission";
import { PanelMessage } from "@/features/solver/panels/panel-message";
import { TestsPanel } from "@/features/solver/panels/tests-panel";
import { editableSetups } from "@/features/solver/setup/select-setup";
import { useSelectedSetup } from "@/features/solver/setup/use-selected-setup";
import type { Schemas } from "@/shared/api/client";
import { Skeleton } from "@/shared/ui/skeleton";
import type { WorkspaceTab } from "@/shared/workspace/state/workspace-context";
import { SolveHeader } from "./solve-header";
import { createSolveWorkspace, type SolveTab } from "./solve-layout";

const WorkspaceView = dynamic(
  () =>
    import("@/shared/workspace/components/workspace-view").then(
      (module) => module.WorkspaceView,
    ),
  { ssr: false, loading: () => <Skeleton className="h-full rounded-lg" /> },
);

type SolveShellProps = {
  slug: string;
  title: string;
  setups: Schemas["ProblemSetupSummary"][];
  description: ReactNode;
};

const notReady = <PanelMessage>This problem has no setup yet.</PanelMessage>;

export function SolveShell({
  slug,
  title,
  setups: allSetups,
  description,
}: SolveShellProps) {
  const [workspace] = useState(createSolveWorkspace);
  const setups = editableSetups(allSetups);
  const setup = useSelectedSetup(setups);
  const { submission, error, isStarting, canRun, run } = useSubmission(
    slug,
    setup,
  );

  const runCode = (kind: SubmissionKind) => {
    workspace.openTab("submission");
    run(kind);
  };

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
      content: setup ? <CodeEditor slug={slug} setup={setup} /> : notReady,
    },
    tests: {
      title: "Tests",
      icon: <FlaskConical className="text-indigo-600 dark:text-indigo-400" />,
      content: setup ? <TestsPanel slug={slug} setup={setup} /> : notReady,
    },
    submission: {
      title: "Submission",
      icon: <FlaskConical className="text-indigo-600 dark:text-indigo-400" />,
      content: (
        <SubmissionPanel
          slug={slug}
          submission={submission}
          error={error}
          isStarting={isStarting}
        />
      ),
    },
  };

  return (
    <div className="flex h-svh flex-col md:h-[calc(100svh-1rem)]">
      <SolveHeader
        slug={slug}
        title={title}
        languageSelect={
          setup && <LanguageSelect setups={setups} selected={setup} />
        }
        onResetLayout={workspace.reset}
      />
      <main className="min-h-0 flex-1 px-2 md:px-4">
        <WorkspaceView workspace={workspace} tabs={tabs} />
      </main>
      <footer className="flex shrink-0 items-center justify-end gap-3 p-2 md:px-4 md:py-3">
        <RunActions slug={slug} canRun={canRun} onRun={runCode} />
      </footer>
    </div>
  );
}

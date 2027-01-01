import type { Schemas } from "@/shared/api/client";
import { isFinished } from "@/shared/submissions/submission-status";
import { SubmissionStatusBadge } from "@/shared/submissions/submission-status-badge";
import { Skeleton } from "@/shared/ui/skeleton";
import { PanelMessage } from "./panel-message";
import { SubmissionError } from "./submission-error";
import { SubmissionResults } from "./submission-results";
import { TestValue } from "./test-value";

type Submission = Schemas["SubmissionDetail"];

type SubmissionPanelProps = {
  slug: string;
  submission: Submission | undefined;
  error: Error | null;
  isStarting: boolean;
};

function summarize({
  status,
  passedCount,
  testCount,
  runtimeMs,
  memoryKb,
}: Submission) {
  if (!isFinished(status)) {
    return "Your result will appear here.";
  }

  if (status === "Failed") {
    return "Something went wrong on our side. You can send your code again.";
  }

  return [
    `${passedCount} of ${testCount} tests passed`,
    runtimeMs !== null && `${runtimeMs} ms`,
    memoryKb !== null && `${(Number(memoryKb) / 1024).toFixed(1)} MB`,
  ]
    .filter(Boolean)
    .join(" · ");
}

export function SubmissionPanel({
  slug,
  submission,
  error,
  isStarting,
}: SubmissionPanelProps) {
  if (error) {
    return <SubmissionError error={error} />;
  }

  if (isStarting) {
    return <PanelMessage>Sending your code...</PanelMessage>;
  }

  if (!submission) {
    return <PanelMessage>Run or submit your code to see the result.</PanelMessage>;
  }

  const { id, kind, status, compileOutput, results } = submission;

  return (
    <div className="flex flex-col gap-4 p-4">
      <div
        role="status"
        className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground"
      >
        <SubmissionStatusBadge status={status} />
        {summarize(submission)}
      </div>
      {kind === "Run" && status === "Accepted" && (
        <p className="text-sm">
          The sample tests pass. Submit your code to solve the problem.
        </p>
      )}
      {!isFinished(status) && <Skeleton className="h-32" />}
      {compileOutput && (
        <dl>
          <TestValue label="Compiler output" value={compileOutput} />
        </dl>
      )}
      {status !== "CompileError" && results.length > 0 && (
        <SubmissionResults key={id} slug={slug} submission={submission} />
      )}
    </div>
  );
}

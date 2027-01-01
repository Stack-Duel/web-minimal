import { cn } from "@/shared/lib/utils";
import { Badge } from "@/shared/ui/badge";
import { isFinished, type SubmissionStatus } from "./submission-status";

const labels: Record<SubmissionStatus, string> = {
  Queued: "Queued",
  Running: "Running",
  Accepted: "Accepted",
  WrongAnswer: "Wrong answer",
  TimeLimitExceeded: "Time limit exceeded",
  RuntimeError: "Runtime error",
  CompileError: "Compile error",
  Failed: "Could not run",
};

export function SubmissionStatusBadge({ status }: { status: SubmissionStatus }) {
  const isAccepted = status === "Accepted";
  const isFailed = !isAccepted && isFinished(status);

  return (
    <Badge
      variant={isFailed ? "destructive" : "secondary"}
      className={cn(
        isAccepted &&
          "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
        isFailed && "text-red-700 dark:text-red-400",
      )}
    >
      {labels[status]}
    </Badge>
  );
}

import { cn } from "@/shared/lib/utils";
import { Badge } from "@/shared/ui/badge";
import type { SubmissionStatus } from "../api/submission";

const labels: Record<SubmissionStatus, string> = {
  Queued: "Queued",
  Running: "Running",
  Accepted: "Accepted",
  WrongAnswer: "Wrong answer",
  TimeLimitExceeded: "Time limit exceeded",
  MemoryLimitExceeded: "Memory limit exceeded",
  RuntimeError: "Runtime error",
  CompileError: "Compile error",
};

const pending: SubmissionStatus[] = ["Queued", "Running"];

export function SubmissionStatusBadge({ status }: { status: SubmissionStatus }) {
  const isAccepted = status === "Accepted";
  const isFailed = !isAccepted && !pending.includes(status);

  return (
    <Badge
      variant={isFailed ? "destructive" : "secondary"}
      className={cn(
        isAccepted &&
          "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
      )}
    >
      {labels[status]}
    </Badge>
  );
}

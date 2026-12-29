import type { RunMode } from "../run/run-actions";

export function SubmissionPanel({ lastRun }: { lastRun: RunMode | null }) {
  return (
    <div
      role="status"
      className="flex h-full items-center justify-center p-4 text-center text-sm text-muted-foreground"
    >
      {lastRun
        ? `${lastRun === "run" ? "Running" : "Submitting"} code isn't available yet. Your code is saved in this browser.`
        : "Run or submit your solution to see the result here."}
    </div>
  );
}

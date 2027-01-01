import { relativeTime } from "@/shared/lib/date";
import { SubmissionStatusBadge } from "@/shared/submissions/submission-status-badge";
import { Card, CardContent, CardHeader } from "@/shared/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/shared/ui/tooltip";
import type { Submission } from "../api/submission";

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline gap-1.5">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  );
}

export function SubmissionCard({ submission }: { submission: Submission }) {
  const {
    username,
    status,
    language,
    languageVersion,
    sourceCode,
    runtimeMs,
    memoryKb,
    createdAt,
  } = submission;

  return (
    <Card size="sm">
      <CardHeader className="flex items-center gap-2">
        <span className="truncate font-medium">{username}</span>
        <SubmissionStatusBadge status={status} />
        <Tooltip>
          <TooltipTrigger asChild>
            <time
              dateTime={createdAt}
              className="ml-auto shrink-0 text-xs text-muted-foreground"
            >
              {relativeTime(createdAt)}
            </time>
          </TooltipTrigger>
          <TooltipContent>{new Date(createdAt).toLocaleString()}</TooltipContent>
        </Tooltip>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <pre
          tabIndex={0}
          aria-label={`Code by ${username}`}
          className="max-h-80 overflow-auto rounded-md border bg-muted/50 p-3 font-mono text-xs leading-5">
          <code>{sourceCode}</code>
        </pre>
        <dl className="flex flex-wrap gap-x-6 gap-y-1">
          <Metric label="Language" value={`${language} ${languageVersion}`} />
          <Metric
            label="Runtime"
            value={runtimeMs === null ? "N/A" : `${runtimeMs} ms`}
          />
          <Metric
            label="Memory"
            value={memoryKb === null ? "N/A" : `${memoryKb} KB`}
          />
        </dl>
      </CardContent>
    </Card>
  );
}

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { relativeTime } from "@/shared/lib/date";
import { links } from "@/shared/links";
import { SubmissionStatusBadge } from "@/shared/submissions/submission-status-badge";
import { LoadError } from "@/shared/ui/load-error";
import { Skeleton } from "@/shared/ui/skeleton";
import { playerSubmissionsQuery } from "../api/player-queries";

type PlayerSubmissionsProps = { username: string; isMe: boolean };

export function PlayerSubmissions({ username, isMe }: PlayerSubmissionsProps) {
  const { data, isError, refetch } = useQuery(
    playerSubmissionsQuery(username, isMe),
  );

  if (isError) {
    return (
      <LoadError
        message="Submissions could not be loaded."
        onRetry={() => refetch()}
      />
    );
  }

  if (!data) {
    return (
      <div role="status" aria-label="Loading submissions">
        <Skeleton className="h-24" />
      </div>
    );
  }

  if (data.length === 0) {
    return <p className="text-muted-foreground">No submissions yet.</p>;
  }

  return (
    <ul aria-label="Recent submissions" className="divide-y">
      {data.map((submission) => (
        <li
          key={submission.id}
          className="flex flex-wrap items-center gap-x-3 gap-y-1 py-3 first:pt-0 last:pb-0"
        >
          <Link
            href={links.problem(submission.problemSlug)}
            className="min-w-0 truncate font-medium hover:underline"
          >
            {submission.problemTitle}
          </Link>
          <SubmissionStatusBadge status={submission.status} />
          <span className="ml-auto text-xs text-muted-foreground">
            {submission.language} {submission.languageVersion} ·{" "}
            <time dateTime={submission.createdAt}>
              {relativeTime(submission.createdAt)}
            </time>
          </span>
        </li>
      ))}
    </ul>
  );
}

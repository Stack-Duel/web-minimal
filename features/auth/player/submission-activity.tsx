import { useQuery } from "@tanstack/react-query";
import { CalendarDays, Flame } from "lucide-react";
import type { Schemas } from "@/shared/api/client";
import { formatDate } from "@/shared/lib/date";
import { cn } from "@/shared/lib/utils";
import { LoadError } from "@/shared/ui/load-error";
import { Skeleton } from "@/shared/ui/skeleton";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/shared/ui/tooltip";
import { playerSubmissionDaysQuery } from "../api/player-queries";
import { PlayerSection } from "./player-section";
import {
  buildCalendar,
  type CalendarDay,
  currentStreak,
  monthLabels,
} from "./submission-calendar";

const levels = [
  "bg-muted",
  "bg-primary/25",
  "bg-primary/50",
  "bg-primary/75",
  "bg-primary",
];

const plural = (count: number, word: string) =>
  `${count} ${word}${count === 1 ? "" : "s"}`;

function Day({ date, count, level, week, weekday }: CalendarDay) {
  const className = cn("size-3 rounded-xs", levels[level]);
  const style = { gridColumn: week + 1, gridRow: weekday + 2 };

  if (count === 0) {
    return <div className={className} style={style} />;
  }

  const label = `${plural(count, "submission")} on ${formatDate(date)}`;

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div role="img" aria-label={label} className={className} style={style} />
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}

function Calendar({ active }: { active: Schemas["SubmissionDay"][] }) {
  const days = buildCalendar(active, new Date());
  const total = days.reduce((sum, { count }) => sum + count, 0);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap justify-between gap-2 text-muted-foreground">
        <p>{plural(total, "submission")} in the last year</p>
        <p className="flex items-center gap-1">
          <Flame className="size-4" />
          {plural(currentStreak(days), "day")} streak
        </p>
      </div>
      <div
        role="group"
        aria-label="Submissions per day"
        tabIndex={0}
        className="overflow-x-auto pb-1 [direction:rtl]"
      >
        <div className="grid w-max auto-cols-[0.75rem] gap-[3px] [direction:ltr]">
          {monthLabels(days).map(({ week, label }) => (
            <span
              key={week}
              className="w-0 text-xs whitespace-nowrap text-muted-foreground"
              style={{ gridColumn: week + 1, gridRow: 1 }}
            >
              {label}
            </span>
          ))}
          {days.map((day) => (
            <Day key={day.date} {...day} />
          ))}
        </div>
      </div>
    </div>
  );
}

type SubmissionActivityProps = { username: string; isMe: boolean };

function Activity({ username, isMe }: SubmissionActivityProps) {
  const { data, isError, refetch } = useQuery(
    playerSubmissionDaysQuery(username, isMe),
  );

  if (isError) {
    return (
      <LoadError
        message="Submission activity could not be loaded."
        onRetry={() => refetch()}
      />
    );
  }

  if (!data) {
    return (
      <div role="status" aria-label="Loading submission activity">
        <Skeleton className="h-32" />
      </div>
    );
  }

  return data.length === 0 ? (
    <p className="text-muted-foreground">No submission activity yet.</p>
  ) : (
    <Calendar active={data} />
  );
}

export function SubmissionActivity(props: SubmissionActivityProps) {
  return (
    <PlayerSection title="Submission activity" icon={CalendarDays}>
      <Activity {...props} />
    </PlayerSection>
  );
}

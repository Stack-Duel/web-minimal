import { Skeleton } from "@/shared/ui/skeleton";

export function ProblemStatementSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading problem"
      className="flex flex-col gap-4"
    >
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-5 w-32" />
      <Skeleton className="h-24" />
    </div>
  );
}

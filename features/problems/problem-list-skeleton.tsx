import { Skeleton } from "@/shared/ui/skeleton";

const rows = ["w-40", "w-56", "w-32", "w-48", "w-44"];

export function ProblemListSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading problems"
      className="divide-y rounded-xl border"
    >
      {rows.map((width) => (
        <div key={width} className="flex h-12 items-center px-4">
          <Skeleton className={`h-4 ${width}`} />
        </div>
      ))}
    </div>
  );
}

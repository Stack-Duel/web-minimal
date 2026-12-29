import { Skeleton } from "@/shared/ui/skeleton";

export function PlayerSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading profile"
      className="grid gap-4 @3xl:grid-cols-3"
    >
      <Skeleton className="h-44 rounded-xl" />
      <Skeleton className="h-44 rounded-xl @3xl:col-span-2" />
    </div>
  );
}

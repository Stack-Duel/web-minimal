import { Skeleton } from "@/shared/ui/skeleton";

export function PlayerSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading profile"
      className="flex flex-col gap-4"
    >
      <div>
        <Skeleton className="h-28 rounded-xl @3xl:h-37" />
        <div className="flex items-start gap-3.5 px-4 pt-3 @3xl:px-5 @3xl:pt-4">
          <Skeleton className="-mt-12 size-18 shrink-0 rounded-full ring-4 ring-background @3xl:-mt-14 @3xl:size-22" />
          <Skeleton className="h-12 w-40" />
        </div>
      </div>
      <Skeleton className="h-44 rounded-xl" />
    </div>
  );
}

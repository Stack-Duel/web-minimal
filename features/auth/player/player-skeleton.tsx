import { Skeleton } from "@/shared/ui/skeleton";

export function PlayerSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading profile"
      className="flex flex-col gap-4"
    >
      <div className="-mx-2 md:-mx-4">
        <Skeleton className="h-28 rounded-none @3xl:h-37" />
        <div className="-mt-7 flex items-end gap-3.5 px-4 @3xl:-mt-10 @3xl:px-5">
          <Skeleton className="size-18 rounded-full ring-4 ring-background @3xl:size-22" />
          <Skeleton className="mb-2 h-6 w-40" />
        </div>
      </div>
      <Skeleton className="h-44 rounded-xl" />
    </div>
  );
}

import { Skeleton } from "@galarap/ui";

export function SkeletonExample() {
  return (
    <div className="flex max-w-sm flex-col gap-2" aria-busy>
      <Skeleton className="h-4 w-48" />
      <Skeleton className="h-4 w-32" />
    </div>
  );
}

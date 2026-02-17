import { Skeleton } from "@/components/ui/skeleton";

const CardSkeleton = () => (
  <div className="rounded-xl border bg-card p-6 space-y-4">
    <div className="flex items-center justify-between">
      <div className="space-y-2">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-8 w-16" />
      </div>
      <Skeleton className="h-12 w-12 rounded-xl" />
    </div>
  </div>
);

export const IssueCardSkeleton = () => (
  <div className="rounded-xl border bg-card p-5 space-y-3">
    <div className="flex justify-between">
      <Skeleton className="h-5 w-3/4" />
      <Skeleton className="h-5 w-16 rounded-full" />
    </div>
    <Skeleton className="h-4 w-1/2" />
    <Skeleton className="h-12 w-full" />
    <div className="flex gap-3">
      <Skeleton className="h-8 w-16" />
      <Skeleton className="h-8 w-16" />
      <Skeleton className="h-8 w-16" />
    </div>
  </div>
);

export default CardSkeleton;

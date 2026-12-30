import { Skeleton } from "@/components/ui/skeleton";

export function RequirementSkeleton({ page = false }: { page?: boolean }) {
  const content = (
    <div className="grid gap-6 lg:grid-cols-[1fr_280px]" aria-hidden="true">
      <div className="space-y-5">
        <Skeleton className="h-9 w-44" />
        <div className="space-y-6 rounded-xl border border-[#e1eae2] bg-white p-6 sm:p-8">
          <div className="flex flex-wrap justify-between gap-4">
            <div className="w-full space-y-4 sm:w-2/3">
              <Skeleton className="h-6 w-28 rounded-full" />
              <Skeleton className="h-8 w-4/5" />
              <Skeleton className="h-4 w-3/5" />
            </div>
            <Skeleton className="h-16 w-36" />
          </div>
          <div className="space-y-3 border-t pt-6">
            <Skeleton className="h-5 w-44" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </div>
          <div className="flex gap-2"><Skeleton className="h-9 w-32" /><Skeleton className="h-9 w-20" /><Skeleton className="h-9 w-20" /></div>
        </div>
        <Skeleton className="h-7 w-32" />
        <div className="space-y-4 rounded-xl border border-[#e1eae2] bg-white p-6"><Skeleton className="h-5 w-40" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-3/4" /></div>
      </div>
      <Skeleton className="h-40 w-full rounded-2xl" />
    </div>
  );

  return (
    <div role="status" aria-live="polite" className={page ? "min-h-screen bg-[#f8faf7] px-5 pb-20 sm:px-8" : undefined}>
      <span className="sr-only">Loading requirement details...</span>
      {page ? <div className="mx-auto max-w-6xl pt-8 sm:pt-12"><div className="mb-8 space-y-5" aria-hidden="true"><Skeleton className="h-9 w-28" /><Skeleton className="h-4 w-32" /><Skeleton className="h-10 w-72 max-w-full" /></div>{content}</div> : content}
    </div>
  );
}

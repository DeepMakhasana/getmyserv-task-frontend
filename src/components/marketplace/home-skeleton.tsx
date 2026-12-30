import { Skeleton } from "@/components/ui/skeleton";

export function HomeSkeleton() {
  return (
    <main role="status" aria-live="polite" className="min-h-screen bg-[#f8faf7] px-5 pb-20 sm:px-8">
      <span className="sr-only">Loading home page...</span>
      <div aria-hidden="true" className="mx-auto max-w-4xl pt-16 sm:pt-24">
        <div className="flex flex-col items-center gap-5">
          <Skeleton className="h-4 w-64 max-w-full" />
          <Skeleton className="h-10 w-4/5 sm:h-16" />
          <Skeleton className="h-10 w-3/5 sm:h-16" />
          <Skeleton className="h-5 w-3/4 max-w-xl" />
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {[0, 1].map((item) => <div key={item} className="space-y-6 rounded-2xl border border-[#e0eae1] bg-white p-7 sm:p-8"><Skeleton className="size-12 rounded-xl" /><Skeleton className="h-7 w-3/5" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-4/5" /><Skeleton className="h-5 w-36" /></div>)}
        </div>
      </div>
    </main>
  );
}

export default function Loading() {
  return (
    <div className="flex h-full min-h-[70vh] w-full flex-1 flex-col gap-6 p-8 xl:py-12">
      {/* Skeleton header */}
      <div className="space-y-3">
        <div className="h-8 w-56 animate-pulse rounded-lg bg-gray-200" />
        <div className="h-4 w-80 max-w-full animate-pulse rounded-md bg-gray-200" />
      </div>

      {/* Skeleton summary card */}
      <div className="h-32 w-full max-w-[850px] animate-pulse rounded-xl border border-gray-200 bg-gray-100" />

      {/* Skeleton content rows */}
      <div className="w-full max-w-[850px] space-y-3 pt-2">
        <div className="h-12 w-full animate-pulse rounded-lg bg-gray-100" />
        <div className="h-12 w-full animate-pulse rounded-lg bg-gray-100" />
        <div className="h-12 w-full animate-pulse rounded-lg bg-gray-100" />
        <div className="h-12 w-full animate-pulse rounded-lg bg-gray-100" />
      </div>
    </div>
  );
}

/** Placeholder with the same shape as ProductTile, shown while products load. */
export default function ProductTileSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex w-full animate-pulse flex-col gap-2 rounded border border-gray-200 p-4"
    >
      <div className="aspect-square w-full rounded bg-gray-200" />
      <div className="h-3 w-1/3 rounded bg-gray-200" />
      <div className="h-4 w-full rounded bg-gray-200" />
      <div className="h-4 w-2/3 rounded bg-gray-200" />
      <div className="h-4 w-1/2 rounded bg-gray-200" />
      <div className="h-5 w-1/4 rounded bg-gray-200" />
      <div className="mt-auto h-10 w-full rounded bg-gray-300" />
    </div>
  );
}

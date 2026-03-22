export function DinoCardSkeleton() {
  return (
    <div className="bg-white rounded-card shadow-card overflow-hidden animate-pulse">
      <div className="aspect-[4/3] bg-gray-200" />
      <div className="p-5">
        <div className="flex gap-2 mb-3">
          <div className="h-5 w-20 bg-gray-200 rounded-full" />
          <div className="h-5 w-14 bg-gray-200 rounded-full" />
        </div>
        <div className="h-6 bg-gray-200 rounded-lg mb-2 w-3/4" />
        <div className="h-4 bg-gray-200 rounded mb-1 w-full" />
        <div className="h-4 bg-gray-200 rounded mb-4 w-2/3" />
        <div className="flex items-center justify-between mt-4">
          <div className="h-8 w-24 bg-gray-200 rounded-lg" />
          <div className="h-9 w-28 bg-gray-200 rounded-btn" />
        </div>
      </div>
    </div>
  );
}

export default function ProductCardSkeleton() {
  return (
    <div className="card bg-base-100 shadow-md">
      {/* Image Skeleton */}
      <div className="skeleton h-48 w-full"></div>

      {/* Body */}
      <div className="card-body p-4 space-y-3">
        <div className="skeleton h-4 w-full"></div>
        <div className="skeleton h-4 w-3/4"></div>

        <div className="flex justify-between">
          <div className="skeleton h-4 w-16"></div>
          <div className="skeleton h-4 w-20"></div>
        </div>

        <div className="skeleton h-5 w-24"></div>

        <div className="flex gap-2">
          <div className="skeleton h-9 flex-1"></div>
          <div className="skeleton h-9 flex-1"></div>
        </div>
      </div>
    </div>
  );
}

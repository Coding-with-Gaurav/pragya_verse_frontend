// src/components/ui/SkeletonCard.jsx
export default function SkeletonCard() {
  return (
    <div className="bg-gray-800 dark:bg-gray-900 rounded-xl overflow-hidden animate-pulse">
      <div className="bg-gray-700 dark:bg-gray-800 h-48 w-full" />
      <div className="p-4 space-y-3">
        <div className="h-5 bg-gray-700 dark:bg-gray-800 rounded w-3/4" />
        <div className="h-4 bg-gray-700 dark:bg-gray-800 rounded w-1/2" />
      </div>
    </div>
  );
}
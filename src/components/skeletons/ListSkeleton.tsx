interface ListSkeletonProps {
  animationType: string
}

const ListSkeleton = ({ animationType }: ListSkeletonProps) => {
  const getSkeletonClass = () => {
    const baseClass = "bg-gray-200 rounded"
    switch (animationType) {
      case 'pulse':
        return `${baseClass} animate-skeleton-pulse`
      case 'wave':
        return `${baseClass} animate-skeleton-wave relative overflow-hidden`
      case 'shimmer':
        return `${baseClass} animate-skeleton-shimmer bg-skeleton-shimmer bg-no-repeat`
      case 'fade':
        return `${baseClass} animate-skeleton-fade`
      case 'bounce':
        return `${baseClass} animate-skeleton-bounce`
      case 'gradient':
        return `${baseClass} bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 bg-[length:200%_100%] animate-skeleton-wave`
      default:
        return `${baseClass} animate-pulse`
    }
  }

  return (
    <div className="space-y-3">
      {[1, 2, 3, 4, 5].map((item) => (
        <div key={item} className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-full ${getSkeletonClass()}`}></div>
          <div className="flex-1 space-y-2">
            <div className={`h-4 w-3/4 ${getSkeletonClass()}`}></div>
            <div className={`h-3 w-1/2 ${getSkeletonClass()}`}></div>
          </div>
          <div className={`w-6 h-6 rounded ${getSkeletonClass()}`}></div>
        </div>
      ))}
    </div>
  )
}

export default ListSkeleton
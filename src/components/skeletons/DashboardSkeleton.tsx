interface DashboardSkeletonProps {
  animationType: string
}

const DashboardSkeleton = ({ animationType }: DashboardSkeletonProps) => {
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
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <div className={`h-8 w-full ${getSkeletonClass()}`}></div>
          <div className={`h-3 w-3/4 ${getSkeletonClass()}`}></div>
        </div>
        <div className="space-y-2">
          <div className={`h-8 w-full ${getSkeletonClass()}`}></div>
          <div className={`h-3 w-2/3 ${getSkeletonClass()}`}></div>
        </div>
      </div>
      
      <div className={`h-20 w-full rounded-lg ${getSkeletonClass()}`}></div>
      
      <div className="grid grid-cols-3 gap-2">
        <div className={`h-12 w-full ${getSkeletonClass()}`}></div>
        <div className={`h-12 w-full ${getSkeletonClass()}`}></div>
        <div className={`h-12 w-full ${getSkeletonClass()}`}></div>
      </div>
    </div>
  )
}

export default DashboardSkeleton
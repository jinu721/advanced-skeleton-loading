interface SkeletonBaseProps {
  className?: string
  type: string
  speed: string
  children?: React.ReactNode
}

const SkeletonBase = ({ className = '', type, speed, children }: SkeletonBaseProps) => {
  const getAnimationClass = () => {
    const speedMultiplier = speed === 'slow' ? '2s' : speed === 'fast' ? '0.8s' : '1.2s'
    
    switch (type) {
      case 'pulse':
        return `animate-skeleton-pulse`
      case 'wave':
        return `animate-skeleton-wave`
      case 'shimmer':
        return `animate-skeleton-shimmer bg-skeleton-shimmer bg-[length:200px_100%]`
      case 'fade':
        return `animate-skeleton-fade`
      case 'bounce':
        return `animate-skeleton-bounce`
      case 'gradient':
        return `animate-skeleton bg-gradient-to-r from-slate-200 via-slate-300 to-slate-200 bg-[length:200%_100%]`
      default:
        return `animate-skeleton`
    }
  }

  const baseClasses = `bg-slate-200 rounded ${getAnimationClass()}`
  const style = {
    animationDuration: speed === 'slow' ? '2s' : speed === 'fast' ? '0.8s' : '1.2s'
  }

  if (children) {
    return (
      <div className={`${baseClasses} ${className}`} style={style}>
        {children}
      </div>
    )
  }

  return <div className={`${baseClasses} ${className}`} style={style} />
}

export default SkeletonBase
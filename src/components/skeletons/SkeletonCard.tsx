import SkeletonBase from './SkeletonBase'

interface SkeletonCardProps {
  type: string
  speed: string
}

const SkeletonCard = ({ type, speed }: SkeletonCardProps) => {
  return (
    <div className="space-y-4">
      <SkeletonBase 
        type={type} 
        speed={speed} 
        className="h-32 w-full rounded-lg" 
      />
      
      <div className="space-y-2">
        <SkeletonBase 
          type={type} 
          speed={speed} 
          className="h-4 w-3/4" 
        />
        <SkeletonBase 
          type={type} 
          speed={speed} 
          className="h-4 w-1/2" 
        />
      </div>
      
      <div className="flex justify-between items-center">
        <SkeletonBase 
          type={type} 
          speed={speed} 
          className="h-6 w-16 rounded-full" 
        />
        <SkeletonBase 
          type={type} 
          speed={speed} 
          className="h-8 w-20 rounded-md" 
        />
      </div>
    </div>
  )
}

export default SkeletonCard
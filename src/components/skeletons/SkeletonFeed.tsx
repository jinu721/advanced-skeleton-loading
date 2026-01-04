import SkeletonBase from './SkeletonBase'

interface SkeletonFeedProps {
  type: string
  speed: string
}

const SkeletonFeed = ({ type, speed }: SkeletonFeedProps) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-3">
        <SkeletonBase 
          type={type} 
          speed={speed} 
          className="h-8 w-8 rounded-full" 
        />
        <div className="flex-1">
          <SkeletonBase 
            type={type} 
            speed={speed} 
            className="h-3 w-20" 
          />
        </div>
      </div>
      
      <div className="space-y-2">
        <SkeletonBase 
          type={type} 
          speed={speed} 
          className="h-3 w-full" 
        />
        <SkeletonBase 
          type={type} 
          speed={speed} 
          className="h-3 w-4/5" 
        />
      </div>
      
      <SkeletonBase 
        type={type} 
        speed={speed} 
        className="h-20 w-full rounded-lg" 
      />
      
      <div className="flex justify-between">
        <div className="flex space-x-4">
          <SkeletonBase 
            type={type} 
            speed={speed} 
            className="h-6 w-12 rounded-full" 
          />
          <SkeletonBase 
            type={type} 
            speed={speed} 
            className="h-6 w-16 rounded-full" 
          />
        </div>
        <SkeletonBase 
          type={type} 
          speed={speed} 
          className="h-6 w-10 rounded-full" 
        />
      </div>
    </div>
  )
}

export default SkeletonFeed
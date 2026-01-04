import SkeletonBase from './SkeletonBase'

interface SkeletonProfileProps {
  type: string
  speed: string
}

const SkeletonProfile = ({ type, speed }: SkeletonProfileProps) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-4">
        <SkeletonBase 
          type={type} 
          speed={speed} 
          className="h-16 w-16 rounded-full" 
        />
        <div className="space-y-2 flex-1">
          <SkeletonBase 
            type={type} 
            speed={speed} 
            className="h-4 w-32" 
          />
          <SkeletonBase 
            type={type} 
            speed={speed} 
            className="h-3 w-24" 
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
          className="h-3 w-5/6" 
        />
        <SkeletonBase 
          type={type} 
          speed={speed} 
          className="h-3 w-4/6" 
        />
      </div>
      
      <div className="flex space-x-2">
        <SkeletonBase 
          type={type} 
          speed={speed} 
          className="h-8 w-20 rounded-full" 
        />
        <SkeletonBase 
          type={type} 
          speed={speed} 
          className="h-8 w-24 rounded-full" 
        />
      </div>
    </div>
  )
}

export default SkeletonProfile
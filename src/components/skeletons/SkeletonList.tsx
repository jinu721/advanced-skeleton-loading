import SkeletonBase from './SkeletonBase'

interface SkeletonListProps {
  type: string
  speed: string
}

const SkeletonList = ({ type, speed }: SkeletonListProps) => {
  return (
    <div className="space-y-3">
      {Array.from({ length: 4 }).map((_, index) => (
        <div key={index} className="flex items-center space-x-3">
          <SkeletonBase 
            type={type} 
            speed={speed} 
            className="h-10 w-10 rounded-full flex-shrink-0" 
          />
          <div className="flex-1 space-y-2">
            <SkeletonBase 
              type={type} 
              speed={speed} 
              className="h-3 w-full" 
            />
            <SkeletonBase 
              type={type} 
              speed={speed} 
              className="h-3 w-2/3" 
            />
          </div>
        </div>
      ))}
    </div>
  )
}

export default SkeletonList
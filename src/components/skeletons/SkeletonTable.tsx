import SkeletonBase from './SkeletonBase'

interface SkeletonTableProps {
  type: string
  speed: string
}

const SkeletonTable = ({ type, speed }: SkeletonTableProps) => {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <SkeletonBase 
            key={index}
            type={type} 
            speed={speed} 
            className="h-4 w-full" 
          />
        ))}
      </div>
      
      <div className="border-t border-slate-200 pt-3 space-y-2">
        {Array.from({ length: 4 }).map((_, rowIndex) => (
          <div key={rowIndex} className="grid grid-cols-3 gap-3">
            {Array.from({ length: 3 }).map((_, colIndex) => (
              <SkeletonBase 
                key={colIndex}
                type={type} 
                speed={speed} 
                className="h-3 w-full" 
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default SkeletonTable
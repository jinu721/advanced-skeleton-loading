import SkeletonBase from './SkeletonBase'

interface SkeletonChartProps {
  type: string
  speed: string
}

const SkeletonChart = ({ type, speed }: SkeletonChartProps) => {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <SkeletonBase 
          type={type} 
          speed={speed} 
          className="h-4 w-24" 
        />
        <SkeletonBase 
          type={type} 
          speed={speed} 
          className="h-6 w-16 rounded-md" 
        />
      </div>
      
      <div className="h-24 flex items-end justify-between space-x-1">
        {Array.from({ length: 8 }).map((_, index) => {
          const heights = ['h-8', 'h-16', 'h-12', 'h-20', 'h-6', 'h-14', 'h-18', 'h-10']
          return (
            <SkeletonBase 
              key={index}
              type={type} 
              speed={speed} 
              className={`w-3 ${heights[index]} rounded-t`}
            />
          )
        })}
      </div>
      
      <div className="flex justify-center space-x-4">
        <div className="flex items-center space-x-1">
          <SkeletonBase 
            type={type} 
            speed={speed} 
            className="h-2 w-4 rounded-full" 
          />
          <SkeletonBase 
            type={type} 
            speed={speed} 
            className="h-3 w-12" 
          />
        </div>
        <div className="flex items-center space-x-1">
          <SkeletonBase 
            type={type} 
            speed={speed} 
            className="h-2 w-4 rounded-full" 
          />
          <SkeletonBase 
            type={type} 
            speed={speed} 
            className="h-3 w-12" 
          />
        </div>
      </div>
    </div>
  )
}

export default SkeletonChart
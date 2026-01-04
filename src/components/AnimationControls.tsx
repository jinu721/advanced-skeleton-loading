import { Play, Pause, RotateCcw } from 'lucide-react'

interface AnimationControlsProps {
  animationType: string
  onAnimationChange: (type: string) => void
  isLoading: boolean
  onLoadingToggle: (loading: boolean) => void
}

const AnimationControls = ({ 
  animationType, 
  onAnimationChange, 
  isLoading, 
  onLoadingToggle 
}: AnimationControlsProps) => {
  const animations = [
    { id: 'pulse', label: 'Pulse', description: 'Gentle pulsing effect' },
    { id: 'wave', label: 'Wave', description: 'Sliding wave animation' },
    { id: 'shimmer', label: 'Shimmer', description: 'Shimmering light effect' },
    { id: 'fade', label: 'Fade', description: 'Smooth fade in/out' },
    { id: 'bounce', label: 'Bounce', description: 'Subtle bouncing motion' },
    { id: 'gradient', label: 'Gradient', description: 'Moving gradient effect' }
  ]

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-gray-200/50 shadow-sm mb-8">
      <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">
            Animation Style
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {animations.map((animation) => (
              <button
                key={animation.id}
                onClick={() => onAnimationChange(animation.id)}
                className={`p-3 rounded-lg text-sm font-medium transition-all duration-200 text-center ${
                  animationType === animation.id
                    ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-md shadow-blue-500/25'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-800'
                }`}
              >
                <div className="font-semibold">{animation.label}</div>
                <div className="text-xs opacity-80 mt-1">{animation.description}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center gap-4">
          <h3 className="text-lg font-semibold text-gray-700">
            Loading State
          </h3>
          <div className="flex gap-3">
            <button
              onClick={() => onLoadingToggle(!isLoading)}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                isLoading
                  ? 'bg-gradient-to-r from-red-500 to-pink-600 text-white shadow-md shadow-red-500/25'
                  : 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-md shadow-green-500/25'
              }`}
            >
              {isLoading ? <Pause size={18} /> : <Play size={18} />}
              {isLoading ? 'Stop Loading' : 'Start Loading'}
            </button>
            
            <button
              onClick={() => {
                onLoadingToggle(false)
                setTimeout(() => onLoadingToggle(true), 100)
              }}
              className="flex items-center gap-2 px-4 py-3 rounded-lg font-medium bg-gray-500 text-white hover:bg-gray-600 transition-all duration-200"
            >
              <RotateCcw size={18} />
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AnimationControls
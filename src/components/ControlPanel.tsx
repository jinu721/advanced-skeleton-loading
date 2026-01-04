import { Play, Pause, Zap, Clock, Gauge } from 'lucide-react'

interface ControlPanelProps {
  selectedType: string
  onTypeChange: (type: string) => void
  isLoading: boolean
  onLoadingToggle: (loading: boolean) => void
  speed: string
  onSpeedChange: (speed: string) => void
}

const ControlPanel = ({ 
  selectedType, 
  onTypeChange, 
  isLoading, 
  onLoadingToggle, 
  speed, 
  onSpeedChange 
}: ControlPanelProps) => {
  const skeletonTypes = [
    { id: 'pulse', label: 'Pulse', description: 'Gentle opacity animation' },
    { id: 'wave', label: 'Wave', description: 'Sliding wave effect' },
    { id: 'shimmer', label: 'Shimmer', description: 'Shimmering light effect' },
    { id: 'fade', label: 'Fade', description: 'Smooth fade in/out' },
    { id: 'bounce', label: 'Bounce', description: 'Subtle bounce effect' },
    { id: 'gradient', label: 'Gradient', description: 'Moving gradient' }
  ]

  const speedOptions = [
    { id: 'slow', label: 'Slow', icon: Clock },
    { id: 'normal', label: 'Normal', icon: Gauge },
    { id: 'fast', label: 'Fast', icon: Zap }
  ]

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/50 shadow-lg mb-8">
      <div className="flex flex-col lg:flex-row gap-6 items-center justify-center">
        
        <div className="flex items-center gap-4">
          <button
            onClick={() => onLoadingToggle(!isLoading)}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
              isLoading
                ? 'bg-red-500 text-white shadow-lg shadow-red-500/25 hover:bg-red-600'
                : 'bg-green-500 text-white shadow-lg shadow-green-500/25 hover:bg-green-600'
            }`}
          >
            {isLoading ? <Pause size={18} /> : <Play size={18} />}
            {isLoading ? 'Stop Loading' : 'Start Loading'}
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className="text-slate-600 font-medium mr-2 flex items-center">Animation:</span>
          {skeletonTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => onTypeChange(type.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                selectedType === type.id
                  ? 'bg-blue-500 text-white shadow-md shadow-blue-500/25'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
              title={type.description}
            >
              {type.label}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <span className="text-slate-600 font-medium mr-2 flex items-center">Speed:</span>
          {speedOptions.map((option) => {
            const IconComponent = option.icon
            return (
              <button
                key={option.id}
                onClick={() => onSpeedChange(option.id)}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  speed === option.id
                    ? 'bg-purple-500 text-white shadow-md shadow-purple-500/25'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <IconComponent size={14} />
                {option.label}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default ControlPanel
import { useState } from 'react'
import SkeletonShowcase from './components/SkeletonShowcase'
import AnimationControls from './components/AnimationControls'
import LoadingSimulator from './components/LoadingSimulator'

function App() {
  const [animationType, setAnimationType] = useState('pulse')
  const [isLoading, setIsLoading] = useState(true)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-slate-100 to-gray-200">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Advanced Skeleton Loading System
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Explore various skeleton loading patterns and animations for better user experience during content loading
          </p>
          
          <AnimationControls
            animationType={animationType}
            onAnimationChange={setAnimationType}
            isLoading={isLoading}
            onLoadingToggle={setIsLoading}
          />
        </header>
        
        <div className="grid gap-8">
          <LoadingSimulator 
            isLoading={isLoading}
            animationType={animationType}
          />
          
          <SkeletonShowcase 
            animationType={animationType}
          />
        </div>
      </div>
    </div>
  )
}

export default App
import { useState, useEffect } from 'react'
import { User, Mail, Phone, MapPin, Calendar, Star } from 'lucide-react'

interface LoadingSimulatorProps {
  isLoading: boolean
  animationType: string
}

const LoadingSimulator = ({ isLoading, animationType }: LoadingSimulatorProps) => {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (isLoading) {
      setProgress(0)
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval)
            return 100
          }
          return prev + Math.random() * 15
        })
      }, 200)
      return () => clearInterval(interval)
    }
  }, [isLoading])

  const getSkeletonClass = () => {
    const baseClass = "bg-gray-200 rounded"
    switch (animationType) {
      case 'pulse':
        return `${baseClass} animate-skeleton-pulse`
      case 'wave':
        return `${baseClass} animate-skeleton-wave relative overflow-hidden`
      case 'shimmer':
        return `${baseClass} animate-skeleton-shimmer bg-skeleton-shimmer bg-no-repeat`
      case 'fade':
        return `${baseClass} animate-skeleton-fade`
      case 'bounce':
        return `${baseClass} animate-skeleton-bounce`
      case 'gradient':
        return `${baseClass} bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 bg-[length:200%_100%] animate-skeleton-wave`
      default:
        return `${baseClass} animate-pulse`
    }
  }

  const renderContent = () => (
    <div className="bg-white rounded-xl p-6 border border-gray-200/50 shadow-sm">
      <div className="flex items-start gap-6">
        <div className="flex-shrink-0">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
            <User className="w-10 h-10 text-white" />
          </div>
        </div>
        
        <div className="flex-1 space-y-4">
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Sarah Johnson</h3>
            <p className="text-gray-600">Senior Frontend Developer</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-center gap-2 text-gray-600">
              <Mail className="w-4 h-4" />
              <span>sarah.johnson@example.com</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Phone className="w-4 h-4" />
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <MapPin className="w-4 h-4" />
              <span>San Francisco, CA</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Calendar className="w-4 h-4" />
              <span>Joined March 2020</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
              <span className="text-sm text-gray-600 ml-2">4.9 (127 reviews)</span>
            </div>
          </div>
          
          <p className="text-gray-600 leading-relaxed">
            Experienced developer with 8+ years in React, TypeScript, and modern web technologies. 
            Passionate about creating beautiful user interfaces and optimizing performance.
          </p>
        </div>
      </div>
    </div>
  )

  const renderSkeleton = () => (
    <div className="bg-white rounded-xl p-6 border border-gray-200/50 shadow-sm">
      <div className="flex items-start gap-6">
        <div className="flex-shrink-0">
          <div className={`w-20 h-20 rounded-full ${getSkeletonClass()}`}></div>
        </div>
        
        <div className="flex-1 space-y-4">
          <div>
            <div className={`h-6 w-48 mb-2 ${getSkeletonClass()}`}></div>
            <div className={`h-4 w-36 ${getSkeletonClass()}`}></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div className={`h-4 w-full ${getSkeletonClass()}`}></div>
            <div className={`h-4 w-full ${getSkeletonClass()}`}></div>
            <div className={`h-4 w-full ${getSkeletonClass()}`}></div>
            <div className={`h-4 w-full ${getSkeletonClass()}`}></div>
          </div>
          
          <div className={`h-4 w-64 ${getSkeletonClass()}`}></div>
          
          <div className="space-y-2">
            <div className={`h-4 w-full ${getSkeletonClass()}`}></div>
            <div className={`h-4 w-full ${getSkeletonClass()}`}></div>
            <div className={`h-4 w-3/4 ${getSkeletonClass()}`}></div>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-xl p-8 border border-gray-200/50 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Loading Simulation
        </h2>
        
        {isLoading && (
          <div className="flex items-center gap-3">
            <div className="text-sm text-gray-600">
              Progress: {Math.round(progress)}%
            </div>
            <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-300 ease-out"
                style={{ width: `${Math.min(progress, 100)}%` }}
              ></div>
            </div>
          </div>
        )}
      </div>
      
      {isLoading ? renderSkeleton() : renderContent()}
    </div>
  )
}

export default LoadingSimulator
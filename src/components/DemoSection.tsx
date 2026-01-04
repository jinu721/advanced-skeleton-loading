import { useState, useEffect } from 'react'
import { User, ShoppingCart, FileText, BarChart3, MessageSquare, Calendar } from 'lucide-react'
import SkeletonBase from './skeletons/SkeletonBase'

interface DemoSectionProps {
  isLoading: boolean
  selectedType: string
  speed: string
}

const DemoSection = ({ isLoading, selectedType, speed }: DemoSectionProps) => {
  const [loadingStates, setLoadingStates] = useState({
    userCard: true,
    productGrid: true,
    articleList: true,
    dashboard: true,
    comments: true,
    calendar: true
  })

  useEffect(() => {
    if (!isLoading) {
      const delays = [1000, 1500, 2000, 2500, 3000, 3500]
      Object.keys(loadingStates).forEach((key, index) => {
        setTimeout(() => {
          setLoadingStates(prev => ({ ...prev, [key]: false }))
        }, delays[index])
      })
    } else {
      setLoadingStates({
        userCard: true,
        productGrid: true,
        articleList: true,
        dashboard: true,
        comments: true,
        calendar: true
      })
    }
  }, [isLoading])

  const UserCard = () => (
    <div className="bg-white rounded-xl p-6 border border-slate-200/50 shadow-sm">
      <div className="flex items-center space-x-4 mb-4">
        <User className="w-5 h-5 text-slate-600" />
        <h3 className="text-lg font-semibold text-slate-700">User Profile</h3>
      </div>
      
      {loadingStates.userCard ? (
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <SkeletonBase type={selectedType} speed={speed} className="h-16 w-16 rounded-full" />
            <div className="space-y-2 flex-1">
              <SkeletonBase type={selectedType} speed={speed} className="h-4 w-32" />
              <SkeletonBase type={selectedType} speed={speed} className="h-3 w-24" />
            </div>
          </div>
          <div className="space-y-2">
            <SkeletonBase type={selectedType} speed={speed} className="h-3 w-full" />
            <SkeletonBase type={selectedType} speed={speed} className="h-3 w-3/4" />
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center s
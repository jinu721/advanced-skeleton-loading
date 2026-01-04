import CardSkeleton from './skeletons/CardSkeleton'
import ListSkeleton from './skeletons/ListSkeleton'
import ProfileSkeleton from './skeletons/ProfileSkeleton'
import TableSkeleton from './skeletons/TableSkeleton'
import ArticleSkeleton from './skeletons/ArticleSkeleton'
import DashboardSkeleton from './skeletons/DashboardSkeleton'

interface SkeletonShowcaseProps {
  animationType: string
}

const SkeletonShowcase = ({ animationType }: SkeletonShowcaseProps) => {
  const skeletonTypes = [
    {
      title: 'Card Layout',
      description: 'Product cards, blog posts, media cards',
      component: <CardSkeleton animationType={animationType} />
    },
    {
      title: 'List Items',
      description: 'Navigation lists, menu items, search results',
      component: <ListSkeleton animationType={animationType} />
    },
    {
      title: 'User Profile',
      description: 'Profile pages, user cards, contact info',
      component: <ProfileSkeleton animationType={animationType} />
    },
    {
      title: 'Data Table',
      description: 'Tables, spreadsheets, data grids',
      component: <TableSkeleton animationType={animationType} />
    },
    {
      title: 'Article Content',
      description: 'Blog posts, news articles, documentation',
      component: <ArticleSkeleton animationType={animationType} />
    },
    {
      title: 'Dashboard Layout',
      description: 'Analytics dashboards, admin panels',
      component: <DashboardSkeleton animationType={animationType} />
    }
  ]

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-xl p-8 border border-gray-200/50 shadow-sm">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Skeleton Pattern Library
      </h2>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {skeletonTypes.map((skeleton, index) => (
          <div key={index} className="space-y-4">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-700 mb-1">
                {skeleton.title}
              </h3>
              <p className="text-sm text-gray-500">
                {skeleton.description}
              </p>
            </div>
            
            <div className="bg-white rounded-lg p-4 border border-gray-200/50 shadow-sm">
              {skeleton.component}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SkeletonShowcase
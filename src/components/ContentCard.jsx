import React from 'react'
import { Clock, User, TrendingUp, Eye } from 'lucide-react'
import Button from './Button'

const ContentCard = ({ 
  type = 'idea', 
  title, 
  content, 
  metadata = {},
  onSelect,
  onEdit,
  selected = false 
}) => {
  const cardVariants = {
    idea: 'border-l-4 border-l-accent',
    draft: 'border-l-4 border-l-primary',
    suggestions: 'border-l-4 border-l-orange-400'
  }
  
  const icons = {
    idea: TrendingUp,
    draft: Eye,
    suggestions: User
  }
  
  const Icon = icons[type]
  
  return (
    <div className={`bg-surface rounded-lg shadow-card p-4 sm:p-6 transition-all hover:shadow-lg ${cardVariants[type]} ${selected ? 'ring-2 ring-primary' : ''}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          {Icon && <Icon className="w-5 h-5 text-gray-500" />}
          <span className="text-sm font-medium text-gray-600 capitalize">{type}</span>
        </div>
        
        {metadata.estimatedTime && (
          <div className="flex items-center space-x-1 text-xs text-gray-500">
            <Clock className="w-3 h-3" />
            <span>{metadata.estimatedTime}</span>
          </div>
        )}
      </div>
      
      <h3 className="text-lg font-semibold text-text mb-2 leading-tight">{title}</h3>
      
      <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-4 line-clamp-3">
        {content}
      </p>
      
      {metadata.platforms && (
        <div className="flex flex-wrap gap-1 mb-4">
          {metadata.platforms.map((platform) => (
            <span 
              key={platform} 
              className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
            >
              {platform}
            </span>
          ))}
        </div>
      )}
      
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
        {onSelect && (
          <Button 
            variant="primary" 
            size="sm" 
            onClick={() => onSelect()}
            className="flex-1 sm:flex-none"
          >
            Select
          </Button>
        )}
        {onEdit && (
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => onEdit()}
            className="flex-1 sm:flex-none"
          >
            Edit
          </Button>
        )}
      </div>
    </div>
  )
}

export default ContentCard
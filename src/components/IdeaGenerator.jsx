import React, { useState } from 'react'
import { Lightbulb, Sparkles, Search } from 'lucide-react'
import InputForm from './InputForm'
import Button from './Button'
import ContentCard from './ContentCard'
import { generateContentIdeas } from '../services/aiService'

const IdeaGenerator = ({ onIdeaSelect, subscriptionTier, onUpgrade }) => {
  const [formData, setFormData] = useState({
    niche: '',
    targetAudience: '',
    contentFormat: '',
    keywords: ''
  })
  const [ideas, setIdeas] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const contentFormats = [
    { value: 'blog-post', label: 'Blog Post' },
    { value: 'social-media', label: 'Social Media Post' },
    { value: 'video-script', label: 'Video Script' },
    { value: 'email-newsletter', label: 'Email Newsletter' },
    { value: 'infographic', label: 'Infographic Content' }
  ]

  const handleInputChange = (field) => (e) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value
    }))
  }

  const handleGenerateIdeas = async () => {
    if (!formData.niche.trim()) {
      setError('Please enter a niche or topic')
      return
    }

    // Check subscription limits
    const limits = {
      free: 3,
      basic: 10,
      pro: 50
    }

    if (ideas.length >= limits[subscriptionTier]) {
      onUpgrade()
      return
    }

    setLoading(true)
    setError('')

    try {
      const generatedIdeas = await generateContentIdeas(formData)
      setIdeas(prev => [...prev, ...generatedIdeas])
    } catch (err) {
      setError('Failed to generate ideas. Please try again.')
      console.error('Error generating ideas:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleIdeaSelect = (idea) => {
    onIdeaSelect(idea)
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center space-x-2 mb-4">
          <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
            <Lightbulb className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-text">AI Idea Generator</h1>
        </div>
        <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
          Generate content ideas tailored to your niche and audience. Our AI analyzes trends and suggests relevant topics to spark your creativity.
        </p>
      </div>

      {/* Input Form */}
      <div className="bg-surface rounded-lg shadow-card p-4 sm:p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <InputForm
            label="Niche/Topic"
            placeholder="e.g., Digital Marketing, Fitness, Cooking"
            value={formData.niche}
            onChange={handleInputChange('niche')}
            required
          />
          
          <InputForm
            label="Target Audience"
            placeholder="e.g., Small business owners, Fitness enthusiasts"
            value={formData.targetAudience}
            onChange={handleInputChange('targetAudience')}
          />
          
          <InputForm
            label="Content Format"
            type="select"
            placeholder="Select content format"
            value={formData.contentFormat}
            onChange={handleInputChange('contentFormat')}
            options={contentFormats}
          />
          
          <InputForm
            label="Keywords (Optional)"
            placeholder="e.g., SEO, social media, trends"
            value={formData.keywords}
            onChange={handleInputChange('keywords')}
          />
        </div>
        
        <div className="mt-6">
          <Button
            variant="accent"
            size="lg"
            onClick={handleGenerateIdeas}
            loading={loading}
            disabled={!formData.niche.trim()}
            className="w-full sm:w-auto"
          >
            <Sparkles className="w-5 h-5 mr-2" />
            Generate Ideas
          </Button>
        </div>
        
        {error && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        )}
      </div>

      {/* Subscription Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-blue-900">
              {subscriptionTier === 'free' && `Free Plan: ${ideas.length}/3 ideas generated`}
              {subscriptionTier === 'basic' && `Basic Plan: ${ideas.length}/10 ideas generated`}
              {subscriptionTier === 'pro' && `Pro Plan: ${ideas.length}/50 ideas generated`}
            </p>
            <p className="text-xs text-blue-700 mt-1">
              {subscriptionTier === 'free' && 'Upgrade for more ideas and advanced features'}
            </p>
          </div>
          {subscriptionTier === 'free' && (
            <Button variant="outline" size="sm" onClick={onUpgrade}>
              Upgrade
            </Button>
          )}
        </div>
      </div>

      {/* Generated Ideas */}
      {ideas.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-text flex items-center">
            <Search className="w-5 h-5 mr-2" />
            Generated Ideas ({ideas.length})
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {ideas.map((idea, index) => (
              <ContentCard
                key={index}
                type="idea"
                title={idea.title}
                content={idea.description}
                metadata={{
                  platforms: idea.suggestedPlatforms,
                  estimatedTime: idea.estimatedTime
                }}
                onSelect={() => handleIdeaSelect(idea)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default IdeaGenerator
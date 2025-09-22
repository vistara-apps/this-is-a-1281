import React, { useState, useEffect } from 'react'
import { Target, TrendingUp, Users, BarChart3 } from 'lucide-react'
import ContentCard from './ContentCard'
import Button from './Button'
import { predictPlatformPerformance } from '../services/aiService'

const PlatformPredictor = ({ generatedContent, subscriptionTier, onUpgrade }) => {
  const [predictions, setPredictions] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (generatedContent && subscriptionTier !== 'free') {
      generatePredictions()
    }
  }, [generatedContent, subscriptionTier])

  const generatePredictions = async () => {
    if (!generatedContent) return

    setLoading(true)
    setError('')

    try {
      const platformPredictions = await predictPlatformPerformance(generatedContent)
      setPredictions(platformPredictions)
    } catch (err) {
      setError('Failed to generate platform predictions. Please try again.')
      console.error('Error predicting platform performance:', err)
    } finally {
      setLoading(false)
    }
  }

  const getPlatformIcon = (platform) => {
    const icons = {
      'LinkedIn': '💼',
      'Twitter': '🐦',
      'Instagram': '📸',
      'Facebook': '👥',
      'TikTok': '🎵',
      'YouTube': '📺',
      'Medium': '📝',
      'Reddit': '🤖'
    }
    return icons[platform] || '📱'
  }

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600 bg-green-100'
    if (score >= 60) return 'text-yellow-600 bg-yellow-100'
    return 'text-red-600 bg-red-100'
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center space-x-2 mb-4">
          <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
            <Target className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-text">Platform Performance Predictor</h1>
        </div>
        <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
          Analyze your content against platform trends and audience preferences to optimize distribution strategy.
        </p>
      </div>

      {/* Content Overview */}
      {generatedContent ? (
        <div className="bg-surface rounded-lg shadow-card p-4 sm:p-6">
          <h3 className="text-lg font-semibold text-text mb-2">Content Analysis</h3>
          <ContentCard
            type="draft"
            title={generatedContent.title}
            content={generatedContent.content.substring(0, 200) + '...'}
            metadata={{
              wordCount: generatedContent.wordCount,
              readingTime: generatedContent.readingTime
            }}
          />
        </div>
      ) : (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-yellow-800 text-sm">
            Please generate content in the Content Assembler first.
          </p>
        </div>
      )}

      {/* Subscription Requirement */}
      {subscriptionTier === 'free' && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-900">
                Platform Predictions require a paid subscription
              </p>
              <p className="text-xs text-blue-700 mt-1">
                Upgrade to Basic or Pro to access AI-powered platform analysis
              </p>
            </div>
            <Button variant="outline" size="sm" onClick={onUpgrade}>
              Upgrade Now
            </Button>
          </div>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="bg-surface rounded-lg shadow-card p-8 text-center">
          <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Analyzing platform performance...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-700 text-sm">{error}</p>
        </div>
      )}

      {/* Platform Predictions */}
      {predictions.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-text flex items-center">
              <BarChart3 className="w-5 h-5 mr-2" />
              Platform Performance Predictions
            </h2>
            <Button
              variant="outline"
              size="sm"
              onClick={generatePredictions}
              loading={loading}
            >
              Refresh Analysis
            </Button>
          </div>

          {/* Platform Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {predictions.map((prediction, index) => (
              <div key={index} className="bg-surface rounded-lg shadow-card p-4 sm:p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl">{getPlatformIcon(prediction.platform)}</span>
                    <h3 className="font-semibold text-text">{prediction.platform}</h3>
                  </div>
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${getScoreColor(prediction.score)}`}>
                    {prediction.score}%
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Engagement Potential</span>
                    <div className="flex items-center space-x-1">
                      <TrendingUp className="w-3 h-3 text-green-500" />
                      <span className="font-medium">{prediction.engagement}%</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Audience Match</span>
                    <div className="flex items-center space-x-1">
                      <Users className="w-3 h-3 text-blue-500" />
                      <span className="font-medium">{prediction.audienceMatch}%</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-gray-100">
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {prediction.reasoning}
                    </p>
                  </div>

                  {prediction.suggestions && (
                    <div className="pt-2">
                      <h4 className="text-xs font-medium text-gray-700 mb-1">Optimization Tips:</h4>
                      <ul className="text-xs text-gray-600 space-y-1">
                        {prediction.suggestions.map((suggestion, idx) => (
                          <li key={idx} className="flex items-start space-x-1">
                            <span className="text-accent mt-0.5">•</span>
                            <span>{suggestion}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Best Platform Recommendation */}
          {predictions.length > 0 && (
            <div className="bg-gradient-to-r from-accent/10 to-primary/10 rounded-lg p-4 sm:p-6">
              <h3 className="text-lg font-semibold text-text mb-2 flex items-center">
                <Target className="w-5 h-5 mr-2 text-accent" />
                Recommended Platform
              </h3>
              {(() => {
                const bestPlatform = predictions.reduce((best, current) => 
                  current.score > best.score ? current : best
                )
                return (
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-gray-700">
                        <strong>{bestPlatform.platform}</strong> shows the highest potential with a 
                        <span className="text-accent font-semibold"> {bestPlatform.score}% match score</span>
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        {bestPlatform.reasoning}
                      </p>
                    </div>
                    <div className="mt-3 sm:mt-0">
                      <span className="text-2xl">{getPlatformIcon(bestPlatform.platform)}</span>
                    </div>
                  </div>
                )
              })()}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default PlatformPredictor
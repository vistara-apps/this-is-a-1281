import React, { useState } from 'react'
import { FileText, Wand2, Edit } from 'lucide-react'
import InputForm from './InputForm'
import Button from './Button'
import ContentCard from './ContentCard'
import { assembleContent } from '../services/aiService'

const ContentAssembler = ({ selectedIdea, onContentGenerated, subscriptionTier, onUpgrade }) => {
  const [formData, setFormData] = useState({
    additionalContext: '',
    tone: '',
    length: '',
    keyPoints: ''
  })
  const [generatedContent, setGeneratedContent] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const toneOptions = [
    { value: 'professional', label: 'Professional' },
    { value: 'casual', label: 'Casual' },
    { value: 'humorous', label: 'Humorous' },
    { value: 'inspirational', label: 'Inspirational' },
    { value: 'educational', label: 'Educational' }
  ]

  const lengthOptions = [
    { value: 'short', label: 'Short (100-300 words)' },
    { value: 'medium', label: 'Medium (300-800 words)' },
    { value: 'long', label: 'Long (800+ words)' }
  ]

  const handleInputChange = (field) => (e) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value
    }))
  }

  const handleAssembleContent = async () => {
    if (!selectedIdea) {
      setError('Please select an idea first')
      return
    }

    // Check subscription limits
    if (subscriptionTier === 'free') {
      onUpgrade()
      return
    }

    setLoading(true)
    setError('')

    try {
      const content = await assembleContent({
        idea: selectedIdea,
        ...formData
      })
      setGeneratedContent(content)
      onContentGenerated(content)
    } catch (err) {
      setError('Failed to generate content. Please try again.')
      console.error('Error assembling content:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleRefineContent = async () => {
    if (!generatedContent) return

    setLoading(true)
    try {
      const refinedContent = await assembleContent({
        idea: selectedIdea,
        previousContent: generatedContent.content,
        refinementRequest: 'Please refine and improve this content',
        ...formData
      })
      setGeneratedContent(refinedContent)
      onContentGenerated(refinedContent)
    } catch (err) {
      setError('Failed to refine content. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center space-x-2 mb-4">
          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
            <FileText className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-text">AI Content Assembler</h1>
        </div>
        <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
          Transform your selected idea into polished content. Provide context and preferences to get AI-generated drafts.
        </p>
      </div>

      {/* Selected Idea */}
      {selectedIdea ? (
        <div className="bg-surface rounded-lg shadow-card p-4 sm:p-6">
          <h3 className="text-lg font-semibold text-text mb-2">Selected Idea</h3>
          <ContentCard
            type="idea"
            title={selectedIdea.title}
            content={selectedIdea.description}
            metadata={{
              platforms: selectedIdea.suggestedPlatforms,
              estimatedTime: selectedIdea.estimatedTime
            }}
          />
        </div>
      ) : (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-yellow-800 text-sm">
            Please select an idea from the Idea Generator first.
          </p>
        </div>
      )}

      {/* Content Assembly Form */}
      {selectedIdea && (
        <div className="bg-surface rounded-lg shadow-card p-4 sm:p-6">
          <h3 className="text-lg font-semibold text-text mb-4">Content Preferences</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <InputForm
              label="Tone"
              type="select"
              placeholder="Select tone"
              value={formData.tone}
              onChange={handleInputChange('tone')}
              options={toneOptions}
            />
            
            <InputForm
              label="Length"
              type="select"
              placeholder="Select length"
              value={formData.length}
              onChange={handleInputChange('length')}
              options={lengthOptions}
            />
          </div>
          
          <div className="mt-4 space-y-4">
            <InputForm
              label="Key Points (Optional)"
              type="textarea"
              placeholder="Enter specific points you want to include..."
              value={formData.keyPoints}
              onChange={handleInputChange('keyPoints')}
              rows={3}
            />
            
            <InputForm
              label="Additional Context"
              type="textarea"
              placeholder="Any additional context, links, or requirements..."
              value={formData.additionalContext}
              onChange={handleInputChange('additionalContext')}
              rows={3}
            />
          </div>
          
          <div className="mt-6">
            <Button
              variant="primary"
              size="lg"
              onClick={handleAssembleContent}
              loading={loading}
              disabled={subscriptionTier === 'free'}
              className="w-full sm:w-auto"
            >
              <Wand2 className="w-5 h-5 mr-2" />
              Generate Content
            </Button>
          </div>
          
          {error && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}
        </div>
      )}

      {/* Subscription Requirement */}
      {subscriptionTier === 'free' && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-900">
                Content Assembly requires a paid subscription
              </p>
              <p className="text-xs text-blue-700 mt-1">
                Upgrade to Basic or Pro to access the AI Content Assembler
              </p>
            </div>
            <Button variant="outline" size="sm" onClick={onUpgrade}>
              Upgrade Now
            </Button>
          </div>
        </div>
      )}

      {/* Generated Content */}
      {generatedContent && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-text flex items-center">
              <Edit className="w-5 h-5 mr-2" />
              Generated Content
            </h2>
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefineContent}
              loading={loading}
            >
              Refine
            </Button>
          </div>
          
          <ContentCard
            type="draft"
            title={generatedContent.title}
            content={generatedContent.content}
            metadata={{
              wordCount: generatedContent.wordCount,
              readingTime: generatedContent.readingTime
            }}
          />
          
          <div className="bg-surface rounded-lg shadow-card p-4 sm:p-6">
            <h4 className="font-semibold text-text mb-3">Full Content</h4>
            <div className="prose max-w-none">
              <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
                {generatedContent.content}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ContentAssembler
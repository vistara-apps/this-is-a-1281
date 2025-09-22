import React, { useState } from 'react'
import Header from './components/Header'
import IdeaGenerator from './components/IdeaGenerator'
import ContentAssembler from './components/ContentAssembler'
import PlatformPredictor from './components/PlatformPredictor'
import SubscriptionModal from './components/SubscriptionModal'

function App() {
  const [activeTab, setActiveTab] = useState('ideas')
  const [selectedIdea, setSelectedIdea] = useState(null)
  const [generatedContent, setGeneratedContent] = useState(null)
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false)
  const [subscriptionTier, setSubscriptionTier] = useState('free')

  const handleIdeaSelect = (idea) => {
    setSelectedIdea(idea)
    setActiveTab('assemble')
  }

  const handleContentGenerated = (content) => {
    setGeneratedContent(content)
    setActiveTab('predict')
  }

  return (
    <div className="min-h-screen bg-bg">
      <Header 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        subscriptionTier={subscriptionTier}
        onUpgrade={() => setShowSubscriptionModal(true)}
      />
      
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-fade-in">
          {activeTab === 'ideas' && (
            <IdeaGenerator 
              onIdeaSelect={handleIdeaSelect}
              subscriptionTier={subscriptionTier}
              onUpgrade={() => setShowSubscriptionModal(true)}
            />
          )}
          
          {activeTab === 'assemble' && (
            <ContentAssembler 
              selectedIdea={selectedIdea}
              onContentGenerated={handleContentGenerated}
              subscriptionTier={subscriptionTier}
              onUpgrade={() => setShowSubscriptionModal(true)}
            />
          )}
          
          {activeTab === 'predict' && (
            <PlatformPredictor 
              generatedContent={generatedContent}
              subscriptionTier={subscriptionTier}
              onUpgrade={() => setShowSubscriptionModal(true)}
            />
          )}
        </div>
      </main>

      {showSubscriptionModal && (
        <SubscriptionModal 
          onClose={() => setShowSubscriptionModal(false)}
          onSubscribe={(tier) => {
            setSubscriptionTier(tier)
            setShowSubscriptionModal(false)
          }}
        />
      )}
    </div>
  )
}

export default App
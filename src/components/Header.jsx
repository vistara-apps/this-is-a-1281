import React from 'react'
import { Sparkles, Lightbulb, FileText, Target } from 'lucide-react'
import Button from './Button'

const Header = ({ activeTab, setActiveTab, subscriptionTier, onUpgrade }) => {
  const tabs = [
    { id: 'ideas', label: 'Ideas', icon: Lightbulb },
    { id: 'assemble', label: 'Assemble', icon: FileText },
    { id: 'predict', label: 'Predict', icon: Target }
  ]

  return (
    <header className="bg-surface shadow-card border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-text">ContentSpark AI</h1>
              <p className="text-xs text-gray-500 hidden sm:block">Ignite Your Content Creation</p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex space-x-1">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-primary text-white'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </div>
                </button>
              )
            })}
          </nav>

          {/* Subscription Status */}
          <div className="flex items-center space-x-3">
            <div className="hidden sm:block">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                subscriptionTier === 'free' 
                  ? 'bg-gray-100 text-gray-700'
                  : subscriptionTier === 'basic'
                  ? 'bg-blue-100 text-blue-700'
                  : 'bg-accent/10 text-accent'
              }`}>
                {subscriptionTier === 'free' ? 'Free' : subscriptionTier === 'basic' ? 'Basic' : 'Pro'}
              </span>
            </div>
            {subscriptionTier === 'free' && (
              <Button variant="outline" size="sm" onClick={onUpgrade}>
                Upgrade
              </Button>
            )}
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden pb-4">
          <nav className="flex space-x-1">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-primary text-white'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center justify-center space-x-1">
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </div>
                </button>
              )
            })}
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header
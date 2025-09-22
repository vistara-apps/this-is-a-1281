import React from 'react'
import { Check, X, Crown, Zap } from 'lucide-react'
import Modal from './Modal'
import Button from './Button'

const SubscriptionModal = ({ onClose, onSubscribe }) => {
  const plans = [
    {
      name: 'Basic',
      price: '$19',
      period: '/month',
      icon: Zap,
      color: 'blue',
      features: [
        '10 AI-generated ideas per month',
        'Content assembly for all formats',
        'Basic platform predictions',
        'Email support',
        'Export to common formats'
      ],
      limitations: []
    },
    {
      name: 'Pro',
      price: '$49',
      period: '/month',
      icon: Crown,
      color: 'accent',
      popular: true,
      features: [
        '50 AI-generated ideas per month',
        'Unlimited content assembly',
        'Advanced platform analytics',
        'Priority support',
        'Team collaboration (up to 3 users)',
        'Custom tone training',
        'Advanced export options',
        'Performance tracking'
      ],
      limitations: []
    }
  ]

  const handleSubscribe = (planName) => {
    // In a real app, this would integrate with a payment processor
    onSubscribe(planName.toLowerCase())
  }

  return (
    <Modal
      title="Choose Your Plan"
      onClose={onClose}
      size="lg"
    >
      <div className="space-y-6">
        <div className="text-center">
          <p className="text-gray-600">
            Unlock the full power of ContentSpark AI with advanced features and higher limits.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {plans.map((plan) => {
            const Icon = plan.icon
            const isPopular = plan.popular

            return (
              <div 
                key={plan.name}
                className={`relative rounded-lg border-2 p-6 ${
                  isPopular 
                    ? 'border-accent shadow-lg scale-105' 
                    : 'border-gray-200'
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-accent text-white px-3 py-1 rounded-full text-xs font-medium">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center">
                  <div className={`w-12 h-12 mx-auto mb-4 rounded-full flex items-center justify-center ${
                    plan.color === 'accent' ? 'bg-accent' : 'bg-blue-500'
                  }`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-semibold text-text">{plan.name}</h3>
                  
                  <div className="mt-4 mb-6">
                    <span className="text-3xl font-bold text-text">{plan.price}</span>
                    <span className="text-gray-500">{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <Check className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant={isPopular ? 'accent' : 'primary'}
                  size="lg"
                  onClick={() => handleSubscribe(plan.name)}
                  className="w-full"
                >
                  Choose {plan.name}
                </Button>
              </div>
            )
          })}
        </div>

        <div className="text-center">
          <p className="text-xs text-gray-500">
            All plans include a 7-day free trial. Cancel anytime.
          </p>
        </div>
      </div>
    </Modal>
  )
}

export default SubscriptionModal
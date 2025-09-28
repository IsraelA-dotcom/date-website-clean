'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

const tiers = [
  {
    name: 'Free',
    price: '$0',
    description: 'Get a glimpse into our exclusive community.',
    features: ['Browse profiles', 'Receive messages', 'Limited search filters'],
    cta: 'Sign Up for Free',
    href: '/signup',
    featured: false,
  },
  {
    name: 'Premium',
    price: '$49',
    description: 'Unlock the full potential of your dating experience.',
    features: [
      'Unlimited messaging',
      'Advanced search filters',
      'See who likes you',
      'Profile visibility controls',
    ],
    cta: 'Choose Premium',
    href: '/signup?tier=premium',
    featured: true,
  },
  {
    name: 'Elite',
    price: '$99',
    description: 'For those who demand the absolute best.',
    features: [
      'All Premium features',
      'Profile boost once a month',
      'Priority support',
      'Incognito mode',
    ],
    cta: 'Go Elite',
    href: '/signup?tier=elite',
    featured: false,
  },
]

export default function PricingPage() {
  return (
    <div className="w-full bg-white text-gray-800">
      <div className="max-w-6xl mx-auto py-20 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-5xl font-extrabold tracking-tight">Find Your Perfect Plan</h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-600">Choose the plan that aligns with your relationship goals.</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mt-16 grid md:grid-cols-3 gap-8"
        >
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-lg shadow-lg p-8 flex flex-col ${tier.featured ? 'border-2 border-indigo-600' : 'border'}`}>
              <h3 className="text-2xl font-semibold">{tier.name}</h3>
              <p className="mt-4 text-4xl font-bold">{tier.price}<span className="text-lg font-medium text-gray-500">/mo</span></p>
              <p className="mt-4 text-gray-600">{tier.description}</p>
              <ul className="mt-8 space-y-4 flex-grow">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <svg className="flex-shrink-0 h-6 w-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                    <span className="ml-3 text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link href={tier.href}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className={`mt-8 block w-full py-3 px-6 text-center rounded-md font-medium ${tier.featured ? 'bg-indigo-600 text-white' : 'bg-indigo-100 text-indigo-700'}`}>
                  {tier.cta}
                </motion.button>
              </Link>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

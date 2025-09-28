'use client'

import { useState } from 'react'
import { loadStripe } from '@stripe/stripe-js'
import { Elements, useStripe } from '@stripe/react-stripe-js'

/**
 * @name VerificationForm
 * @description The core form component that handles the verification logic.
 * It must be wrapped in an `Elements` provider.
 */
const VerificationForm = () => {
  const stripe = useStripe()
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  const handleSubmit = async (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()

    if (!stripe) {
      // Stripe.js has not yet loaded.
      return
    }

    setIsProcessing(true)
    setErrorMessage(null)

    try {
      // 1. Create a VerificationSession on the server
      const response = await fetch('/api/stripe/create-verification-session', {
        method: 'POST',
      })

      const { clientSecret, error } = await response.json()

      if (error || !clientSecret) {
        throw new Error(error?.message || 'Failed to create verification session.')
      }

      // 2. Launch the Stripe Identity modal using the clientSecret
      const { error: submitError } = await stripe.verifyIdentity(clientSecret)

      if (submitError) {
        throw submitError
      }

      // If the user completes the flow, they will be redirected.
      // You can handle success states via webhooks.
    } catch (error: any) {
      setErrorMessage(error.message || 'An unknown error occurred.')
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div className="mx-auto max-w-md rounded-lg bg-white p-8 shadow-lg">
      <h2 className="mb-4 text-center font-serif text-3xl text-brand-navy">
        Verify Your Identity
      </h2>
      <p className="mb-6 text-center text-gray-600">
        To ensure the safety and trust of our community, we require identity
        verification. This helps us confirm you are who you say you are.
      </p>
      <button
        onClick={handleSubmit}
        disabled={!stripe || isProcessing}
        className="w-full rounded-md bg-brand-red px-4 py-3 font-semibold text-white shadow-sm transition hover:bg-brand-red/90 disabled:cursor-not-allowed disabled:bg-gray-400"
      >
        {isProcessing ? 'Processing...' : 'Verify My Identity'}
      </button>
      {errorMessage && (
        <div className="mt-4 text-center font-sans text-sm text-red-600">
          {errorMessage}
        </div>
      )}
    </div>
  )
}

/**
 * @name IdentityVerification
 * @description The main export component that wraps the form with the Stripe Elements provider.
 */
const IdentityVerification = () => {
  // Ensure you have your Stripe publishable key in .env.local
  const stripePromise = loadStripe(
    process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
  )

  return (
    <Elements stripe={stripePromise}>
      <VerificationForm />
    </Elements>
  )
}

export default IdentityVerification

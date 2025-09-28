'use client'

import { useState } from 'react'
import Link from 'next/link'
import { acceptTerms } from './actions'

export default function Step5Page({ searchParams }: { searchParams: { message: string } }) {
  const [agreed, setAgreed] = useState(false)

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-md">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">One Last Step</h1>
          <p className="mt-2 text-gray-600">Please review and accept our terms to complete your registration.</p>
        </div>
        <form className="space-y-6">
          <div className="flex items-start">
            <div className="flex items-center h-5">
              <input
                id="terms"
                name="terms"
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
              />
            </div>
            <div className="ml-3 text-sm">
              <label htmlFor="terms" className="font-medium text-gray-700">
                I agree to the{' '}
                <Link href="/terms" className="font-medium text-indigo-600 hover:text-indigo-500" target="_blank">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link href="/privacy" className="font-medium text-indigo-600 hover:text-indigo-500" target="_blank">
                  Privacy Policy
                </Link>
                .
              </label>
            </div>
          </div>
          <button
            formAction={acceptTerms}
            disabled={!agreed}
            className="w-full px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Finish Sign Up
          </button>
          {searchParams?.message && (
            <p className="mt-4 p-4 bg-red-100 text-red-700 text-center rounded-md">
              {searchParams.message}
            </p>
          )}
        </form>
      </div>
    </div>
  )
}


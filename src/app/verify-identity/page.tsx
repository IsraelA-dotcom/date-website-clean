import IdentityVerification from '@/components/auth/IdentityVerification'

/**
 * @name VerifyIdentityPage
 * @description A dedicated page for users to complete the Stripe Identity verification process.
 */
const VerifyIdentityPage = () => {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-brand-cream/50 px-4 py-12">
      <IdentityVerification />
    </main>
  )
}

export default VerifyIdentityPage

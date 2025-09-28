


import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import AuthButton from '@/components/AuthButton'
import HowItWorksClient from '@/components/how-it-works/HowItWorksClient'

// Revalidate page when cache is cleared
export const revalidate = 0

export default function HowItWorksPage() {
  return (
    <div className="bg-brand-purple-dark text-white">
      <Header authButton={<AuthButton />} />
      <main>
        <HowItWorksClient />
      </main>
      <Footer />
    </div>
  )
}

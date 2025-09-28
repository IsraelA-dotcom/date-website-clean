
import AuthButton from '@/components/AuthButton'
import Footer from '@/components/layout/Footer'
import Header from '@/components/layout/Header'
import SafetyPageClient from '@/components/safety/SafetyPageClient'

export const dynamic = 'force-dynamic'

export default function SafetyPage() {
  return (
    <div className="bg-brand-purple-dark text-white">
      <Header authButton={<AuthButton />} />
      <main>
        <SafetyPageClient />
      </main>
      <Footer />
    </div>
  )
}


import AuthButton from '@/components/AuthButton'
import Header from '@/components/layout/Header'
import HeroSection from '@/components/home/HeroSection'
import WhySugarNeeds from '@/components/home/WhySugarNeeds'
import HowItWorks from '@/components/home/HowItWorks'
import Testimonials from '@/components/home/Testimonials'
import MembershipOptions from '@/components/home/MembershipOptions'
import SafetyAndSecurity from '@/components/home/SafetyAndSecurity'
import FAQ from '@/components/home/FAQ'
import Contact from '@/components/home/Contact'
import Mission from '@/components/home/Mission'
import Values from '@/components/home/Values'
import FinalCTA from '@/components/home/FinalCTA'
import Footer from '@/components/layout/Footer'

export default function Home() {
  return (
    <div className="w-full">
      <Header authButton={<AuthButton />} />
      <HeroSection />
      <WhySugarNeeds />
      <HowItWorks />
      <Testimonials />
      <MembershipOptions />
      <SafetyAndSecurity />
      <FAQ />
      <Contact />
      <Mission />
      <Values />
      <FinalCTA />
      <Footer />
    </div>
  );
}

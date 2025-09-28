
import Header from '@/components/layout/Header';
import AuthButton from '@/components/AuthButton';
import AboutPageClient from '@/components/about/AboutPageClient';

export default function AboutPage() {
  return (
    <div className="bg-brand-purple-dark text-white">
      <Header authButton={<AuthButton />} />
      <AboutPageClient />
    </div>
  );
}

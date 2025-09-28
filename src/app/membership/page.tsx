import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import MembershipOptions from '@/components/home/MembershipOptions';
import AuthButton from '@/components/AuthButton';

export default function MembershipPage() {
  return (
    <>
      <Header authButton={<AuthButton />} />
      <main className='min-h-screen bg-brand-cream pb-20 pt-24 md:pt-32'>
        <MembershipOptions />
      </main>
      <Footer />
    </>
  );
}

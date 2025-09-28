import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FAQ from '@/components/home/FAQ';
import AuthButton from '@/components/AuthButton';

export default function FAQPage() {
  return (
    <>
      <Header authButton={<AuthButton />} />
      <main className='min-h-screen bg-brand-cream pb-20 pt-24 md:pt-32'>
        <FAQ />
        <section className='container mx-auto px-6 mt-16'>
          <h3 className='text-2xl font-bold text-brand-purple-dark mb-6 text-center'>
            Still Have Questions?
          </h3>
          <p className='text-lg text-brand-navy/80 text-center max-w-2xl mx-auto mb-8'>
            If you can't find the answer you're looking for, our support team is
            here to help you 24/7. Reach out to us and we'll get back to you as
            soon as possible.
          </p>
          <div className='flex justify-center'>
            <a
              href='/contact'
              className='rounded-full bg-gradient-to-r from-purple-500 to-pink-600 px-8 py-3 font-semibold text-white shadow-lg transition-transform duration-300 hover:scale-105'
            >
              Contact Support
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

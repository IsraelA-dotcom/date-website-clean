import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Contact from '@/components/home/Contact';
import AuthButton from '@/components/AuthButton';

export default function ContactPage() {
  return (
    <>
      <Header authButton={<AuthButton />} />
      <main className='min-h-screen bg-brand-cream pb-20 pt-24 md:pt-32'>
        <Contact />
        <section className='container mx-auto px-6 mt-16'>
          <h3 className='text-2xl font-bold text-brand-purple-dark mb-6 text-center'>
            We're Here to Help
          </h3>
          <p className='text-lg text-brand-navy/80 text-center max-w-2xl mx-auto mb-8'>
            Our dedicated support team is available around the clock to answer
            your questions and provide assistance. Don't hesitate to reach out!
          </p>
          <div className='flex justify-center'>
            <a
              href='mailto:info@SugarNeeds.com'
              className='rounded-full bg-gradient-to-r from-purple-500 to-pink-600 px-8 py-3 font-semibold text-white shadow-lg transition-transform duration-300 hover:scale-105'
            >
              Email Us
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

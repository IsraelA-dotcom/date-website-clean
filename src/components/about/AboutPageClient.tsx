'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Footer from '@/components/layout/Footer'

import Image from 'next/image'

const JoinNowButton = () => (
  <Link href="/signup">
    <motion.button
      className="rounded-full bg-gradient-to-r from-purple-500 to-pink-600 px-10 py-4 font-semibold text-white shadow-lg transition-transform duration-300 hover:scale-1.05"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      Join Now
    </motion.button>
  </Link>
)

const AboutPageClient = () => {
  return (
    <>
      {/* Hero Section */}
      <section
        className="relative flex h-[85vh] items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.pexels.com/photos/3779791/pexels-photo-3779791.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')" }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 mx-auto max-w-3xl rounded-lg bg-brand-purple-dark/80 p-12 text-center shadow-2xl backdrop-blur-md"
        >
          <h1 className="font-serif text-5xl text-white">About LuxeMatch</h1>
          <p className="mt-6 text-lg text-gray-200 leading-relaxed">
            LuxeMatch stands at the forefront of sophisticated matchmaking, where accomplished individuals make exceptional connections. Here, your aspirations can become reality, empowering you to elevate your lifestyle by finding someone who not only shares your values and ambitions but complements them.
          </p>
          <p className="mt-6 text-base font-light text-purple-200/90">
            You know what you want. Find it on LuxeMatch.
          </p>
        </motion.div>
      </section>

      {/* Main Content */}
      <main className="bg-brand-cream py-24">
        <div className="container mx-auto max-w-4xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8 }}
          className="space-y-12 text-center"
        >
          <div className="space-y-4">
            <h2 className="font-serif text-4xl text-brand-purple-dark">Our Origins</h2>
            <p className="text-lg leading-relaxed text-brand-navy/90">
              Founded in 2023, LuxeMatch was built on the idea that transparency and shared ambition are the keys to successful relationships. We created a space where driven people could meet like-minded partners without the games found on other dating sites.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-4xl text-brand-purple-dark">LuxeMatch Today</h2>
            <p className="text-lg leading-relaxed text-brand-navy/90">
              Today, LuxeMatch is the leading luxury dating app for finding relationships on your terms. We have created a community where individuals are empowered to find the partnerships that match their ambitions and desires.
            </p>
            <p className="text-lg leading-relaxed text-brand-navy/90">
              Our platform offers enhanced privacy features, rigorous verification, and a seamless user experience, ensuring that our members can connect with confidence and discretion.
            </p>
          </div>

          <JoinNowButton />
        </motion.div>
        </div>
      </main>

      

      {/* Founder's Message */}
      <section className="bg-brand-purple-dark py-24">
        <div className="container mx-auto max-w-4xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative mx-auto mb-12 h-56 w-56">
              <Image
                src="https://images.pexels.com/photos/5439473/pexels-photo-5439473.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                alt="A portrait of the LuxeMatch founder"
                layout="fill"
                objectFit="cover"
                className="rounded-full"
              />
            </div>
            <h2 className="font-serif text-4xl text-white">A Message from Our Founder</h2>
            <div className="mx-auto mt-8 max-w-3xl space-y-6 text-purple-200/90">
              <p className="text-center text-lg">LuxeMatch is more than a platform; it's a philosophy.</p>
              <p className="text-left text-lg leading-relaxed">
                We believe that true connection is born from shared ambition and mutual respect. In a world of fleeting swipes, we wanted to create a space where meaningful, long-term partnerships could flourish. That's why we built LuxeMatch—a community for those who refuse to settle for anything less than extraordinary.
              </p>
              <p className="text-left text-lg leading-relaxed">
                Our mission is to empower you to build the life and relationships you've always envisioned. We provide the tools, the community, and the security to connect with confidence. Your next chapter starts here.
              </p>
              <p className="text-center text-lg">You know what you want. Find it on LuxeMatch.</p>
            </div>
            <p className="mt-8 font-semibold text-white">Alex Sterling, Founder & CEO</p>
            <div className="mt-10">
              <JoinNowButton />
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default AboutPageClient;

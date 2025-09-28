'use client'

import { motion, Variants } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

const sectionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2,
    },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
}

const HowItWorksClient = () => {
  return (
    <>
      {/* Hero Section */}
      <motion.section
        className="relative flex h-screen items-center justify-center text-white"
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
      >
        <Image
          src="https://images.pexels.com/photos/3769727/pexels-photo-3769727.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
          alt="Couple embracing"
          layout="fill"
          objectFit="cover"
          className="z-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-purple-dark via-brand-purple-dark/50 to-transparent" />
        <motion.div 
          className="relative z-10 max-w-2xl text-center p-8 bg-brand-purple-dark/70 backdrop-blur-md rounded-lg border border-white/20"
          variants={itemVariants}
        >
          <h1 className="font-serif text-5xl font-bold leading-tight">
            How LuxeMatch Works
          </h1>
          <p className="mt-4 text-lg text-purple-200/90">
            We've created a simple, direct path to finding a partner who understands your ambition and lifestyle. No games, just results.
          </p>
          <p className="mt-4 text-lg font-semibold">You know what you want. We'll help you find it.</p>
          <Link href="/signup">
            <motion.button
              className="mt-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-600 px-10 py-4 font-semibold text-white shadow-lg transition-transform duration-300 hover:scale-1.05"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Join Now
            </motion.button>
          </Link>
        </motion.div>
      </motion.section>

      {/* Getting Started Section */}
      <section className="bg-brand-cream py-24">
        <div className="container mx-auto px-6">
          <motion.h2 
            className="text-center font-serif text-4xl text-brand-purple-dark mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            Getting Started On LuxeMatch
          </motion.h2>

          <div className="max-w-4xl mx-auto space-y-24">
            {/* Step 1: Sign Up */}
            <motion.div 
              className="flex flex-col md:flex-row items-center gap-12"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <div className="md:w-1/2">
                <Image 
                  src="https://images.pexels.com/photos/4065624/pexels-photo-4065624.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                  alt="Person signing up on a phone"
                  width={500}
                  height={500}
                  className="rounded-lg shadow-xl"
                />
              </div>
              <div className="md:w-1/2 text-left">
                <h3 className="font-serif text-3xl text-brand-purple-dark mb-4">1. Sign Up</h3>
                <p className="text-lg text-brand-navy/90 mb-6">
                  Your journey begins with a simple, secure sign-up. Create your profile in minutes and tell us about the success you're seeking—in life and in love.
                </p>
                <Link href="/signup">
                  <motion.button
                    className="font-semibold text-purple-400 transition-colors duration-300 hover:text-white"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Sign Up Now &rarr;
                  </motion.button>
                </Link>
              </div>
            </motion.div>

            {/* Step 2: Upload Photo and Get Verified */}
            <motion.div 
              className="flex flex-col md:flex-row-reverse items-center gap-12"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <div className="md:w-1/2">
                <Image 
                  src="https://images.pexels.com/photos/532568/pexels-photo-532568.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                  alt="Professional person for verification"
                  width={500}
                  height={500}
                  className="rounded-lg shadow-xl"
                />
              </div>
              <div className="md:w-1/2 text-left">
                <h3 className="font-serif text-3xl text-brand-purple-dark mb-4">2. Verify Your Profile</h3>
                <p className="text-lg text-brand-navy/90 mb-6">
                  Authenticity is key. Upload a recent photo and complete our verification process to gain a trusted badge on your profile, increasing your visibility and match potential.
                </p>
                <Link href="/profile">
                  <motion.button
                    className="font-semibold text-brand-purple-dark transition-colors duration-300 hover:text-brand-navy"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Verify Your Profile &rarr;
                  </motion.button>
                </Link>
              </div>
            </motion.div>

            {/* Step 3: Complete Your Profile */}
            <motion.div 
              className="flex flex-col md:flex-row items-center gap-12"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <div className="md:w-1/2">
                <Image 
                  src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                  alt="Person completing their profile on a laptop"
                  width={500}
                  height={500}
                  className="rounded-lg shadow-xl"
                />
              </div>
              <div className="md:w-1/2 text-left">
                <h3 className="font-serif text-3xl text-brand-purple-dark mb-4">3. Complete Your Profile</h3>
                <p className="text-lg text-brand-navy/90 mb-6">
                  A detailed profile attracts quality partners. Share your ambitions, lifestyle, and what you're looking for in a relationship to help our algorithm find your perfect match.
                </p>
                <Link href="/profile">
                  <motion.button
                    className="font-semibold text-brand-purple-dark transition-colors duration-300 hover:text-brand-navy"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Complete Your Profile &rarr;
                  </motion.button>
                </Link>
              </div>
            </motion.div>

            {/* Text-based steps */}
            <div className="space-y-12 text-center max-w-3xl mx-auto">
              <motion.div variants={itemVariants}>
                <h3 className="font-serif text-3xl text-brand-purple-dark mb-4">4. Connect With Quality Partners</h3>
                <p className="text-lg text-brand-navy/90">Explore profiles of ambitious and attractive individuals who have been vetted by our team. Use our advanced filters to narrow down your search and find exactly who you're looking for.</p>
              </motion.div>
              <motion.div variants={itemVariants}>
                <h3 className="font-serif text-3xl text-brand-purple-dark mb-4">5. Send Messages</h3>
                <p className="text-lg text-brand-navy/90">Initiate meaningful conversations with our secure messaging system. Break the ice, share your goals, and see if the chemistry is right.</p>
              </motion.div>
              <motion.div variants={itemVariants}>
                <h3 className="font-serif text-3xl text-brand-purple-dark mb-4">6. Find What You Want</h3>
                <p className="text-lg text-brand-navy/90">Whether you're seeking a long-term relationship, a powerful partnership, or a mentorship opportunity, LuxeMatch provides the platform to make it happen.</p>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative bg-brand-cream py-24">

        <div className="container relative z-10 mx-auto max-w-3xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-serif text-4xl leading-tight text-brand-purple-dark">
              You know what you want. <br /> Find it on LuxeMatch.
            </h2>
            <p className="mt-6 text-lg text-brand-navy/90">100% Free to Join</p>
            <Link href="/signup">
              <motion.button
                className="mt-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-600 px-10 py-4 font-semibold text-white shadow-lg transition-transform duration-300 hover:scale-1.05"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Join Now
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  )
}

export default HowItWorksClient

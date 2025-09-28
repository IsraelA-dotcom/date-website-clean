'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

const SafetyPageClient = () => {
  return (
    <>
      {/* Hero Section */}
      <section
        className="relative flex h-[75vh] items-center justify-center bg-cover bg-center text-white"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/3771836/pexels-photo-3771836.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')",
        }}
      >
        <div className="absolute inset-0 bg-brand-purple-dark/70" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center"
        >
          <h1 className="font-serif text-5xl md:text-6xl">Safety in Online Dating</h1>
          <p className="mt-4 text-lg font-light">Your Guide to a Secure Experience</p>
          <motion.div
            className="mt-12"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Link href="#our-approach">
              <span className="inline-block rounded-full border-2 border-white p-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </span>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Our Dedicated Approach Section */}
      <section id="our-approach" className="bg-brand-cream py-24">
        <div className="container mx-auto max-w-4xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="font-serif text-4xl text-brand-purple-dark">
              Our Dedicated Approach to Your Safety
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-brand-navy/90">
              The team at LuxeMatch is committed to providing the best possible
              experience for our members. We take your safety and security very
              seriously. Every member is held to a high standard of conduct.
              We have a zero-tolerance policy for any form of harassment,
              misrepresentation, or fraudulent activity.
            </p>
          </motion.div>
        </div>
      </section>

      {/* How We Use Technology Section */}
      <section className="bg-brand-purple-dark py-24">
        <div className="container mx-auto max-w-5xl px-6 text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="font-serif text-4xl text-white">
              How We Use Technology To Help Protect You
            </h2>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-purple-200/90">
              Our platform is equipped with modern technology to create a secure
              environment where you can connect with confidence.
            </p>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
            className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-4"
          >
            {[
              {
                icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
                title: 'Data Encryption',
                desc: 'All your personal information and messages are encrypted to protect your privacy.',
              },
              {
                icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
                title: 'Profile Verification',
                desc: 'We use advanced methods to verify profiles, ensuring you connect with genuine members.',
              },
              {
                icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H7a3 3 0 00-3 3v8a3 3 0 003 3z',
                title: 'Secure Messaging',
                desc: 'Our messaging system is designed to be secure, so you can communicate with peace of mind.',
              },
              {
                icon: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
                title: 'Fraud Detection',
                desc: 'We proactively monitor for suspicious activity to prevent fraud and scams.',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                className="text-center"
              >
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-purple-200/50 text-white">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-10 w-10"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d={item.icon}
                    />
                  </svg>
                </div>
                <h3 className="font-serif text-xl text-white">{item.title}</h3>
                <p className="mt-2 text-purple-200/90">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Making A Safe Dating Profile */}
      <section className="bg-brand-cream py-24">
        <div className="container mx-auto max-w-5xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-center font-serif text-4xl text-brand-purple-dark">
              Making A Safe Dating Profile
            </h2>
            <ul className="mt-12 list-disc space-y-6 pl-6 text-left text-lg leading-relaxed text-brand-navy/90">
              <li>
                <strong>Be Selective with Your Photos:</strong> Avoid photos that
                reveal your specific location, like your home or workplace. Use
                images that showcase your personality without giving away too
                much personal information.
              </li>
              <li>
                <strong>Keep Your Profile General:</strong> Don't include your last
                name, phone number, email, or social media handles in your
                profile. Keep the conversation on the platform until you're
                ready to share more.
              </li>
              <li>
                <strong>Be Vague About Your Routine:</strong> Avoid mentioning
                specific places you frequent. This helps protect your privacy and
                personal safety.
              </li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Are You Ready to Date Safely? */}
      <section className="bg-brand-purple-dark py-24">
        <div className="container mx-auto max-w-4xl px-6 text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="text-center font-serif text-4xl text-white">
              Are You Ready to Date Safely?
            </h2>
            <p className="mt-8 text-lg leading-relaxed text-purple-200/90">
              Before you start connecting, take a moment to ensure you're in the
              right mindset. Dating should be exciting, not stressful. If you're
              feeling anxious or pressured, it's okay to take a step back. Your
              emotional well-being is a top priority.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-purple-200/90">
              When you're ready, approach dating with a positive and open
              attitude, but always keep your safety in mind.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Dating Honestly And With Respect */}
      <section className="bg-brand-cream py-24">
        <div className="container mx-auto max-w-4xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="font-serif text-4xl text-brand-purple-dark">
              Dating Honestly And With Respect
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-brand-navy/90">
              Authenticity is the foundation of any great relationship. Be honest
              about who you are and what you're looking for. Respect your
              matches' boundaries and expectations. This approach fosters trust
              and leads to more meaningful connections.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Dating Safely and Comfortably */}
      <section className="bg-brand-purple-dark py-24">
        <div className="container mx-auto max-w-4xl px-6 text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="font-serif text-4xl text-white">
              Dating Safely and Comfortably
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-purple-200/90">
              Your comfort is paramount. Always choose date locations where you
              feel secure. If you ever feel uneasy, you have the right to end the
              date. Trust your intuition—it's your best guide.
            </p>
          </motion.div>
        </div>
      </section>

      {/* During the First Date */}
      <section className="bg-brand-cream py-24">
        <div className="container mx-auto max-w-4xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="font-serif text-4xl text-brand-purple-dark">
              During the First Date
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-brand-navy/90">
              Arrange your own transportation. Meet at the location. Avoid
              sharing too many personal details until you're comfortable. And
              most importantly, have fun! The goal is to see if there's a spark
              in a safe and relaxed setting.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Final CTA Links */}
      <section className="bg-brand-purple-dark py-24">
        <div className="container mx-auto max-w-5xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <p className="font-semibold text-purple-400">
              <Link
                href="/terms-of-service"
                className="transition-colors duration-300 hover:text-white"
              >
                REVIEW OUR TERMS AND CONDITIONS OF SERVICE AND PRIVACY POLICY
              </Link>
            </p>
            <p className="font-semibold text-purple-400">
              <Link
                href="/about"
                className="transition-colors duration-300 hover:text-white"
              >
                FOR MORE INFORMATION ON OUR COMPANY AND OUR MISSION, PLEASE VISIT
                OUR ABOUT US PAGE
              </Link>
            </p>
            <p className="font-semibold text-purple-400">
              <Link
                href="/contact"
                className="transition-colors duration-300 hover:text-white"
              >
                IF YOU HAVE ANY QUESTIONS, PLEASE VISIT OUR CONTACT US PAGE
              </Link>
            </p>
          </motion.div>
        </div>
      </section>
    </>
  )
}

export default SafetyPageClient

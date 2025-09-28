'use client'

import { motion, Variants } from 'framer-motion'
import Image from 'next/image'

const sectionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.5,
      staggerChildren: 0.3
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
};

const About = () => {
  return (
    <motion.section 
      className="bg-white py-24"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="container mx-auto max-w-6xl px-6">
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="font-serif text-4xl text-brand-purple-dark mb-4">About Sugar Needs</h2>
          <p className="text-lg text-brand-navy/80 max-w-3xl mx-auto">
            At Sugar Needs, we bridge the gap between people who are ready to redefine the traditional relationship dynamic.
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div variants={itemVariants}>
            <div className="relative rounded-2xl overflow-hidden shadow-xl h-[500px]">
              <Image 
                src="https://images.pexels.com/photos/5082976/pexels-photo-5082976.jpeg" 
                alt="Couple enjoying dinner together" 
                fill
                style={{ objectFit: 'cover' }}
                className="transition-transform duration-500 hover:scale-105"
              />
            </div>
          </motion.div>
          
          <motion.div variants={itemVariants} className="space-y-6">
            <h3 className="text-2xl font-bold text-brand-navy">Our Platform</h3>
            <p className="text-brand-navy/80">
              Our platform empowers Sugar Daddies and Sugar Babies to explore connections built on respect, trust, and mutual benefit.
            </p>
            
            <h3 className="text-2xl font-bold text-brand-navy pt-4">Our Mission</h3>
            <p className="text-brand-navy/80">
              To provide a safe, inclusive, and user-friendly space where individuals can connect, communicate, and create the lifestyle and relationships they desire.
            </p>
          </motion.div>
        </div>
        
        <motion.h3 variants={itemVariants} className="text-2xl font-bold text-brand-navy text-center mb-12">
          Who Are We Here For?
        </motion.h3>
        
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <motion.div 
            variants={itemVariants}
            className="bg-brand-cream rounded-xl p-8 shadow-lg"
          >
            <div className="mb-6 text-purple-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h4 className="text-xl font-bold text-brand-navy mb-4">Sugar Babies</h4>
            <p className="text-brand-navy/80">
              Ambitious individuals seeking mentorship, financial support, or a partner who appreciates their aspirations and values their company.
            </p>
          </motion.div>
          
          <motion.div 
            variants={itemVariants}
            className="bg-brand-cream rounded-xl p-8 shadow-lg"
          >
            <div className="mb-6 text-purple-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h4 className="text-xl font-bold text-brand-navy mb-4">Sugar Daddies</h4>
            <p className="text-brand-navy/80">
              Successful, generous individuals looking to share their wealth, experience, and companionship with someone who complements their life.
            </p>
          </motion.div>
        </div>
        
        <motion.div variants={itemVariants} className="text-center">
          <p className="text-lg text-brand-navy/80 italic">
            Our philosophy celebrates modern relationships built on transparency, shared interests, and clear boundaries.
          </p>
        </motion.div>
      </div>
    </motion.section>
  )
}

export default About;
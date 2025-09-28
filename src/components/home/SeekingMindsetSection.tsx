'use client'

import Link from 'next/link'
import { motion, Variants } from 'framer-motion'
import Image from 'next/image'

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: 'easeOut',
      staggerChildren: 0.2
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const LuxeMatchMindset = () => {
  return (
    <motion.section 
      className="bg-brand-purple-dark py-24 text-center text-white"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="container mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 md:grid-cols-2">
        <motion.div variants={itemVariants} className="flex justify-center">
          <Image 
            src="https://images.pexels.com/photos/7793743/pexels-photo-7793743.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
            alt="Stylish couple in a luxurious setting"
            width={550}
            height={366}
            className="rounded-lg shadow-2xl object-cover"
          />
        </motion.div>
        <motion.div 
          className="text-center md:text-left"
          variants={sectionVariants}
        >
          <motion.h2 variants={itemVariants} className="font-serif text-4xl text-white">The LuxeMatch Mindset</motion.h2>
          <motion.p variants={itemVariants} className="mt-8 text-lg leading-relaxed text-purple-200/80">
            We believe relationships should be mutually beneficial. Our members are ambitious, driven, and know what they want in a partner. They don't settle for less than extraordinary.
          </motion.p>
          <motion.p variants={itemVariants} className="mt-6 text-lg leading-relaxed text-purple-200/80">
            On our platform, you're encouraged to be upfront about your expectations and desires. This honesty fosters genuine connections built on shared goals and mutual respect.
          </motion.p>
          <motion.div variants={itemVariants}>
            <Link href="/signup">
              <motion.button
                className="mt-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-600 px-10 py-4 font-semibold text-white shadow-lg transition-transform duration-300 hover:scale-1.05"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Join Now
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  )
}

export default LuxeMatchMindset;

'use client';

import { motion, Variants } from 'framer-motion';
import Link from 'next/link';

const sectionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.5,
      staggerChildren: 0.3,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
};

const FinalCTA = () => {
  return (
    <motion.section
      className='bg-brand-purple-dark py-12'
      variants={sectionVariants}
      initial='hidden'
      whileInView='visible'
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className='container mx-auto px-6 text-center'>
        <motion.h2
          variants={itemVariants}
          className='font-serif text-3xl text-white mb-4'
        >
          Tired of swiping right and left with no real connections?
        </motion.h2>
        <motion.p
          variants={itemVariants}
          className='text-lg text-purple-200 mb-6'
        >
          You've just found the place where genuine matches happen. We're not
          just another dating site; we're your personal guide to finding
          meaningful relationships.
        </motion.p>
        <motion.div variants={itemVariants}>
          <Link href='/signup'>
            <motion.button
              className='rounded-full bg-gradient-to-r from-purple-500 to-pink-600 px-10 py-4 font-semibold text-white shadow-lg transition-transform duration-300 hover:scale-105'
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Sign Up and Start Connecting
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default FinalCTA;

'use client';

import { motion, Variants } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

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

const Mission = () => {
  return (
    <motion.section
      className='bg-white py-20'
      variants={sectionVariants}
      initial='hidden'
      whileInView='visible'
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className='container mx-auto px-6 max-w-3xl text-center'>
        <motion.h2
          variants={itemVariants}
          className='font-serif text-4xl text-brand-purple-dark mb-4'
        >
          Our Mission
        </motion.h2>
        <motion.p
          variants={itemVariants}
          className='text-lg text-brand-navy/80'
        >
          To provide a safe, inclusive, and user-friendly space where
          individuals can connect, communicate, and create the lifestyle and
          relationships they desire.
        </motion.p>
      </div>
    </motion.section>
  );
};

export default Mission;

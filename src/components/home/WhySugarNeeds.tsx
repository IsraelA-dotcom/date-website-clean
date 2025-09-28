'use client';

import Link from 'next/link';
import { motion, Variants } from 'framer-motion';
import Image from 'next/image';

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: 'easeOut',
      staggerChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const WhySugarNeeds = () => {
  return (
    <motion.section
      className='bg-white py-24 md:py-32 pl-16'
      variants={sectionVariants}
      initial='hidden'
      whileInView='visible'
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className='container mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-32 px-6'>
        <div className='md:w-1/2'>
          <motion.h2
            variants={itemVariants}
            className='font-serif text-4xl md:text-5xl text-brand-purple-dark mb-6'
          >
            Why Sugar Needs?
          </motion.h2>
          <motion.ul
            variants={itemVariants}
            className='list-disc pl-6 text-lg text-brand-navy/80 mb-8 space-y-3'
          >
            <li>
              Tailored Experiences: Our platform is built to create matches
              based on compatibility and shared goals.
            </li>
            <li>
              Privacy & Security: We prioritize your confidentiality with
              state-of-the-art data protection systems.
            </li>
            <li>
              Exclusive Members: Join a community of goal-oriented individuals
              seeking meaningful arrangements.
            </li>
          </motion.ul>
          <motion.p
            variants={itemVariants}
            className='text-lg text-brand-navy/80 mb-6'
          >
            Ready to Make Chemistry Happen?
          </motion.p>
          <Link href='/signup'>
            <motion.button
              className='rounded-full bg-gradient-to-r from-purple-500 to-pink-600 px-8 py-3 font-semibold text-white shadow-lg transition-transform duration-300 hover:scale-105'
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Create Your Account
            </motion.button>
          </Link>
        </div>
        <div className='md:w-1/2 flex justify-center'>
          <motion.div variants={itemVariants}>
            <Image
              src='https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80'
              alt='Couple smiling together'
              width={500}
              height={400}
              className='rounded-xl shadow-lg object-cover'
            />
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default WhySugarNeeds;

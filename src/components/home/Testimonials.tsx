'use client';

import Link from 'next/link';
import { motion, Variants } from 'framer-motion';

const testimonialVariants: Variants = {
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

const testimonials = [
  {
    quote:
      'Sugar Needs changed my life. I found someone who truly understands my needs and appreciates me for who I am.',
    name: 'Jessica',
    role: 'Sugar Baby',
  },
  {
    quote:
      'As a busy professional, I wanted an arrangement that was clear and fulfilling. This platform made it easy to connect with someone compatible.',
    name: 'David',
    role: 'Sugar Daddy',
  },
  {
    quote:
      'I love how secure and user-friendly Sugar Needs is. It’s more than a dating site; it’s a lifestyle connection.',
    name: 'Emily',
    role: 'Sugar Baby',
  },
];

const Testimonials = () => {
  return (
    <section className='relative py-24 bg-brand-purple-dark'>
      <motion.div
        className='container mx-auto px-6 text-center'
        variants={testimonialVariants}
        initial='hidden'
        whileInView='visible'
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.h2
          variants={itemVariants}
          className='font-serif text-4xl mb-4 text-white'
        >
          Real Stories, Real Chemistry
        </motion.h2>
        <div className='mx-auto max-w-4xl border-t border-b border-white/10 py-12 grid grid-cols-1 md:grid-cols-3 gap-10 bg-white/10 rounded-xl shadow-lg'>
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className='flex flex-col items-center px-4'
            >
              <p className='text-lg italic text-white/90 mb-6'>"{t.quote}"</p>
              <div className='w-12 h-1 bg-pink-400 mb-4 rounded-full' />
              <p className='font-semibold text-white'>{t.name}</p>
              <p className='text-white/60 text-sm'>{t.role}</p>
            </motion.div>
          ))}
        </div>
        <motion.div variants={itemVariants} className='mt-16'>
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
      </motion.div>
    </section>
  );
};

export default Testimonials;

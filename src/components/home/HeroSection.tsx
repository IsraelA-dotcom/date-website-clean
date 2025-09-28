'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, Variants, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: 'easeOut',
    },
  },
};

const HeroSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  return (
    <section
      ref={ref}
      className='relative flex h-screen items-center justify-center bg-brand-purple-dark text-white overflow-hidden pt-12 md:pt-20'
    >
      {/* Background Video */}
      <video
        className='absolute inset-0 w-full h-full object-cover opacity-60'
        src='/videos/hero_video.mp4'
        autoPlay
        loop
        muted
        playsInline
        poster='/images/hero_poster.jpg'
      />
      {/* Gradient Overlay */}
      <div className='absolute inset-0 bg-gradient-to-t from-brand-purple-dark via-brand-purple-dark/70 to-transparent z-10' />

      <motion.div
        className='relative z-20 text-center px-4 flex flex-col items-center'
        variants={containerVariants}
        initial='hidden'
        animate='visible'
      >
        <motion.h1
          className='font-serif text-5xl md:text-7xl leading-tight drop-shadow-lg mb-4'
          variants={itemVariants}
        >
          Welcome to <span className='text-pink-400'>Sugar Needs</span>
        </motion.h1>
        <motion.h2
          className='font-serif text-3xl md:text-4xl mt-2 text-purple-200 drop-shadow-md mb-6'
          variants={itemVariants}
        >
          Where Connections Turn Into Chemistry
        </motion.h2>
        <motion.p
          className='mt-4 text-xl font-light text-gray-100 max-w-2xl mx-auto drop-shadow'
          variants={itemVariants}
        >
          Discover meaningful, rewarding connections in a safe and exclusive
          community.
        </motion.p>
        <motion.div variants={itemVariants} className='mt-10'>
          <Link href='/signup'>
            <motion.button
              className='rounded-full bg-gradient-to-r from-purple-500 to-pink-600 px-12 py-5 font-bold text-white text-lg shadow-xl transition-transform duration-300 hover:scale-105 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-pink-300'
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.97 }}
            >
              Create Your Account
            </motion.button>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;

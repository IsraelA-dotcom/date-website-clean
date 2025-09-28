'use client';

import { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import Image from 'next/image';

const valuesData = [
  {
    name: 'Authenticity',
    description:
      'We believe in real connections between real people. Our platform encourages members to be their genuine selves, creating the foundation for meaningful relationships based on honesty.',
    imageUrl:
      'https://images.pexels.com/photos/4557876/pexels-photo-4557876.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
  },
  {
    name: 'Safety',
    description:
      'Your security and privacy are our top priorities. We implement robust verification processes and privacy controls to ensure you can connect with confidence.',
    imageUrl:
      'https://images.pexels.com/photos/4101143/pexels-photo-4101143.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
  },
  {
    name: 'Inclusivity',
    description:
      'We welcome individuals from all walks of life who share our values of respect and genuine connection. Our community celebrates diversity and creates space for everyone to find their match.',
    imageUrl:
      'https://images.pexels.com/photos/7148384/pexels-photo-7148384.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
  },
  {
    name: 'Chemistry',
    description:
      'We understand that true connection goes beyond profiles and pictures. Our platform is designed to help you discover and nurture the natural chemistry that makes relationships special.',
    imageUrl:
      'https://images.pexels.com/photos/4609038/pexels-photo-4609038.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
  },
];

const sectionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5, staggerChildren: 0.2 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const Values = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <motion.section
      className='bg-brand-cream py-24'
      variants={sectionVariants}
      initial='hidden'
      whileInView='visible'
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className='container mx-auto px-6'>
        <motion.div className='mb-16 text-center' variants={itemVariants}>
          <h2 className='font-serif text-4xl text-brand-purple-dark'>
            Our Core Values
          </h2>
        </motion.div>
        <div className='grid items-start gap-16 md:grid-cols-2'>
          <div className='sticky top-24'>
            <AnimatePresence mode='wait'>
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className='relative h-96 w-full'
              >
                <Image
                  src={valuesData[activeIndex].imageUrl}
                  alt={valuesData[activeIndex].name}
                  layout='fill'
                  objectFit='cover'
                  className='rounded-lg shadow-2xl'
                />
              </motion.div>
            </AnimatePresence>
          </div>
          <motion.div
            className='space-y-4'
            variants={{
              visible: { transition: { staggerChildren: 0.1 } },
            }}
          >
            {valuesData.map((value, index) => (
              <motion.div
                key={value.name}
                variants={itemVariants}
                onClick={() => setActiveIndex(index)}
                className={`cursor-pointer rounded-lg transition-all duration-300 ${
                  activeIndex === index
                    ? 'bg-purple-500/20'
                    : 'hover:bg-purple-500/10'
                }`}
              >
                <div className='flex items-center justify-between p-4'>
                  <span className='font-serif text-3xl text-brand-purple-dark'>
                    {value.name}
                  </span>
                  <motion.span
                    animate={{
                      rotate: activeIndex === index ? 90 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className='text-2xl text-pink-500'
                  >
                    ›
                  </motion.span>
                </div>
                <AnimatePresence>
                  {activeIndex === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{
                        duration: 0.3,
                        ease: 'easeInOut',
                      }}
                      className='overflow-hidden'
                    >
                      <p className='px-4 pb-4 text-brand-navy/80'>
                        {value.description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Values;

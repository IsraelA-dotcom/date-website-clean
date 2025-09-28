'use client';

import { useState } from 'react';
import { motion, Variants, AnimatePresence } from 'framer-motion';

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

type FAQItemProps = {
  question: string;
  answer: string;
};

const FAQItem = ({ question, answer }: FAQItemProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      variants={itemVariants}
      className='border-b border-gray-200 py-5'
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className='flex w-full justify-between items-center text-left focus:outline-none'
      >
        <h3 className='text-lg font-semibold text-brand-navy'>{question}</h3>
        <span className='ml-6 flex-shrink-0'>
          <svg
            className={`h-6 w-6 text-purple-500 transform ${
              isOpen ? 'rotate-180' : 'rotate-0'
            } transition-transform duration-300`}
            xmlns='http://www.w3.org/2000/svg'
            fill='none'
            viewBox='0 0 24 24'
            stroke='currentColor'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M19 9l-7 7-7-7'
            />
          </svg>
        </span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className='overflow-hidden'
          >
            <p className='mt-4 text-brand-navy/80'>{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const FAQ = () => {
  const faqs = [
    {
      q: 'Is Sugar Needs a dating platform?',
      a: 'We are more than just a dating site. Sugar Needs is designed for individuals seeking mutually beneficial relationships that align with their personal goals and lifestyles.',
    },
    {
      q: 'How does Sugar Needs ensure my privacy?',
      a: 'We employ robust security measures, including encryption and profile verification, to protect your information.',
    },
    {
      q: 'Can I use Sugar Needs on mobile?',
      a: 'Yes, our platform is fully optimized for mobile use, ensuring you can connect on the go.',
    },
    {
      q: 'What payment options do you offer?',
      a: 'We accept all major credit cards and secure online payment options.',
    },
  ];

  return (
    <motion.section
      className='bg-brand-cream py-24'
      variants={sectionVariants}
      initial='hidden'
      whileInView='visible'
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className='container mx-auto max-w-4xl px-6'>
        <motion.div variants={itemVariants} className='text-center mb-16'>
          <h2 className='font-serif text-4xl text-brand-purple-dark mb-4'>
            Common Questions About Sugar Needs
          </h2>
          <p className='text-lg text-brand-navy/80 max-w-3xl mx-auto'>
            Find answers to frequently asked questions about our platform and
            services.
          </p>
        </motion.div>

        <div className='bg-white rounded-2xl shadow-xl p-8 md:p-12'>
          {faqs.map((faq, index) => (
            <FAQItem key={index} question={faq.q} answer={faq.a} />
          ))}
        </div>

        <motion.div variants={itemVariants} className='text-center mt-12'>
          <p className='text-lg text-brand-navy/80'>
            Have more questions?{' '}
            <a
              href='/contact'
              className='text-purple-600 font-semibold hover:text-purple-800 transition-colors'
            >
              Contact our support team
            </a>
            .
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default FAQ;

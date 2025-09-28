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

const MembershipOptions = () => {
  return (
    <motion.section
      className='bg-brand-cream py-24'
      variants={sectionVariants}
      initial='hidden'
      whileInView='visible'
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className='container mx-auto max-w-5xl px-6 text-center'>
        <motion.h2
          variants={itemVariants}
          className='font-serif text-4xl text-brand-purple-dark mb-12'
        >
          Choose the Membership That Suits You
        </motion.h2>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-8 mt-12'>
          {/* Free Membership */}
          <motion.div
            variants={itemVariants}
            className='bg-white rounded-xl shadow-xl overflow-hidden'
          >
            <div className='bg-brand-navy p-6 text-white'>
              <h3 className='text-2xl font-semibold'>Free Membership</h3>
            </div>
            <div className='p-8 text-left'>
              <ul className='space-y-4'>
                <li className='flex items-start'>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    className='h-6 w-6 text-green-500 mr-2 flex-shrink-0'
                    fill='none'
                    viewBox='0 0 24 24'
                    stroke='currentColor'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M5 13l4 4L19 7'
                    />
                  </svg>
                  <span>Create a profile</span>
                </li>
                <li className='flex items-start'>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    className='h-6 w-6 text-green-500 mr-2 flex-shrink-0'
                    fill='none'
                    viewBox='0 0 24 24'
                    stroke='currentColor'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M5 13l4 4L19 7'
                    />
                  </svg>
                  <span>Browse limited profiles</span>
                </li>
                <li className='flex items-start'>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    className='h-6 w-6 text-green-500 mr-2 flex-shrink-0'
                    fill='none'
                    viewBox='0 0 24 24'
                    stroke='currentColor'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M5 13l4 4L19 7'
                    />
                  </svg>
                  <span>Send a few introductory messages</span>
                </li>
              </ul>
              <div className='mt-8 text-center'>
                <span className='text-2xl font-bold text-brand-purple-dark'>
                  $0
                </span>
                <span className='text-gray-500 ml-2'>/ month</span>
              </div>
            </div>
          </motion.div>

          {/* Premium Membership */}
          <motion.div
            variants={itemVariants}
            className='bg-white rounded-xl shadow-xl overflow-hidden border-2 border-brand-purple-dark relative'
          >
            <div className='absolute top-0 right-0 bg-brand-purple-dark text-white px-4 py-1 rounded-bl-lg text-sm font-semibold'>
              RECOMMENDED
            </div>
            <div className='bg-gradient-to-r from-purple-500 to-pink-600 p-6 text-white'>
              <h3 className='text-2xl font-semibold'>Premium Membership</h3>
            </div>
            <div className='p-8 text-left'>
              <ul className='space-y-4'>
                <li className='flex items-start'>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    className='h-6 w-6 text-green-500 mr-2 flex-shrink-0'
                    fill='none'
                    viewBox='0 0 24 24'
                    stroke='currentColor'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M5 13l4 4L19 7'
                    />
                  </svg>
                  <span>Access unlimited messaging</span>
                </li>
                <li className='flex items-start'>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    className='h-6 w-6 text-green-500 mr-2 flex-shrink-0'
                    fill='none'
                    viewBox='0 0 24 24'
                    stroke='currentColor'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M5 13l4 4L19 7'
                    />
                  </svg>
                  <span>Advanced search filters</span>
                </li>
                <li className='flex items-start'>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    className='h-6 w-6 text-green-500 mr-2 flex-shrink-0'
                    fill='none'
                    viewBox='0 0 24 24'
                    stroke='currentColor'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M5 13l4 4L19 7'
                    />
                  </svg>
                  <span>Profile boosting</span>
                </li>
                <li className='flex items-start'>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    className='h-6 w-6 text-green-500 mr-2 flex-shrink-0'
                    fill='none'
                    viewBox='0 0 24 24'
                    stroke='currentColor'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M5 13l4 4L19 7'
                    />
                  </svg>
                  <span>More exclusive features</span>
                </li>
              </ul>
              <div className='mt-8 text-center'>
                <span className='text-2xl font-bold text-brand-purple-dark'>
                  $49.95
                </span>
                <span className='text-gray-500 ml-2'>/ month</span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.p
          variants={itemVariants}
          className='mt-12 text-lg text-brand-navy/80'
        >
          Experience the best of Sugar Needs by upgrading your account today!
        </motion.p>

        <motion.div variants={itemVariants} className='mt-8'>
          <Link href='/signup'>
            <motion.button
              className='rounded-full bg-gradient-to-r from-purple-500 to-pink-600 px-10 py-4 font-semibold text-white shadow-lg transition-transform duration-300 hover:scale-1.05'
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Create Your Account
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default MembershipOptions;

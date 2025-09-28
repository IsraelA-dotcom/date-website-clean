'use client';

import { useState } from 'react';
import { motion, Variants } from 'framer-motion';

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

const Contact = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormState((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormState({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
    }, 1500);
  };

  return (
    <motion.section
      className='bg-brand-cream py-20'
      variants={sectionVariants}
      initial='hidden'
      whileInView='visible'
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className='container mx-auto px-6 max-w-2xl text-center'>
        <motion.div variants={itemVariants} className='mb-6'>
          <h2 className='font-serif text-4xl text-brand-purple-dark'>
            Let’s Connect
          </h2>
        </motion.div>

        <motion.div variants={itemVariants} className='mb-6'>
          <p className='text-lg text-brand-navy/80'>
            Have a question, concern, or feedback? Our friendly customer support
            team is here to assist you.
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className='mb-6'>
          <p className='text-lg text-brand-navy/80'>
            Email:{' '}
            <a
              href='mailto:info@SugarNeeds.com'
              className='text-brand-purple-dark underline'
            >
              info@SugarNeeds.com
            </a>
          </p>
        </motion.div>

        <motion.div variants={itemVariants}>
          {isSubmitted ? (
            <div className='bg-green-50 border border-green-200 rounded-2xl p-8 text-center'>
              <div className='mb-4 text-green-500'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  className='h-16 w-16 mx-auto'
                  fill='none'
                  viewBox='0 0 24 24'
                  stroke='currentColor'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
                  />
                </svg>
              </div>
              <h3 className='text-2xl font-bold text-brand-navy mb-4'>
                Thank You!
              </h3>
              <p className='text-lg text-brand-navy/80 mb-6'>
                Thank you for contacting us, we will get back to you as soon as
                possible.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className='rounded-full bg-gradient-to-r from-purple-500 to-pink-600 px-8 py-3 font-semibold text-white shadow-lg transition-transform duration-300 hover:scale-105'
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className='mt-8 flex flex-col gap-4'>
              <input
                type='text'
                placeholder='Your Name'
                className='rounded px-4 py-2 border border-brand-purple-dark'
                name='name'
                value={formState.name}
                onChange={handleChange}
                required
              />
              <input
                type='email'
                placeholder='Your Email'
                className='rounded px-4 py-2 border border-brand-purple-dark'
                name='email'
                value={formState.email}
                onChange={handleChange}
                required
              />
              <textarea
                placeholder='Your Message'
                className='rounded px-4 py-2 border border-brand-purple-dark'
                rows={5}
                name='message'
                value={formState.message}
                onChange={handleChange}
                required
              />
              <button
                type='submit'
                disabled={isSubmitting}
                className='rounded-full bg-gradient-to-r from-purple-500 to-pink-600 px-8 py-3 font-semibold text-white shadow-lg transition-transform duration-300 hover:scale-105 disabled:opacity-70 disabled:cursor-not-allowed'
              >
                {isSubmitting ? (
                  <span className='flex items-center justify-center'>
                    <svg
                      className='animate-spin -ml-1 mr-3 h-5 w-5 text-white'
                      xmlns='http://www.w3.org/2000/svg'
                      fill='none'
                      viewBox='0 0 24 24'
                    >
                      <circle
                        className='opacity-25'
                        cx='12'
                        cy='12'
                        r='10'
                        stroke='currentColor'
                        strokeWidth='4'
                      ></circle>
                      <path
                        className='opacity-75'
                        fill='currentColor'
                        d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
                      ></path>
                    </svg>
                    Sending...
                  </span>
                ) : (
                  'Send Message'
                )}
              </button>
            </form>
          )}
        </motion.div>

        <motion.div variants={itemVariants} className='mt-6'>
          <p className='text-brand-navy/80'>
            Thank you for contacting us, we will get back to you as soon as
            possible.
            <br />
            Thank you once again.
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Contact;

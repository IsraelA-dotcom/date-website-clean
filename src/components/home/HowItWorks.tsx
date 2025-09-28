'use client';

import Image from 'next/image';
import { motion, Variants } from 'framer-motion';

const sectionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, staggerChildren: 0.3 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
};

const steps = [
  {
    number: '01',
    title: 'Join the Platform',
    description:
      'Create a free account in just a few minutes. Customize your profile and make it stand out by sharing your story, goals, and interests.',
  },
  {
    number: '02',
    title: 'Search Smarter, Not Harder',
    description:
      'Use our advanced search filters to find members based on age, location, lifestyle preferences, and more.',
  },
  {
    number: '03',
    title: 'Start the Conversation',
    description:
      'Send messages, chat, and share ideas with potential matches. Our intuitive messaging system ensures your communication is seamless and private.',
  },
  {
    number: '04',
    title: 'Meet and Build Chemistry',
    description:
      'Once you’ve found someone you click with, take the next step to meet in person. Begin building a relationship that works for both of you!',
  },
];

const HowItWorks = () => (
  <motion.section
    className='bg-white py-24'
    variants={sectionVariants}
    initial='hidden'
    whileInView='visible'
    viewport={{ once: true, amount: 0.3 }}
  >
    <div className='container mx-auto max-w-6xl px-6'>
      <motion.div variants={itemVariants} className='text-center mb-16'>
        <h2 className='font-serif text-4xl text-brand-purple-dark mb-4'>
          How It Works
        </h2>
        <p className='text-lg text-brand-navy/80 max-w-3xl mx-auto'>
          Discover How Sugar Needs Brings People Together
        </p>
      </motion.div>
      <div className='grid md:grid-cols-2 lg:grid-cols-4 gap-8'>
        {steps.map((step, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className='bg-brand-cream rounded-xl p-8 shadow-lg relative overflow-hidden'
          >
            <div className='absolute -top-4 -right-4 bg-gradient-to-br from-purple-500 to-pink-600 w-16 h-16 rounded-full flex items-center justify-center transform rotate-12'>
              <span className='text-white font-bold text-lg transform -rotate-12'>
                {step.number}
              </span>
            </div>
            <h3 className='text-xl font-bold text-brand-navy mb-4'>
              {step.title}
            </h3>
            <p className='text-brand-navy/80'>{step.description}</p>
          </motion.div>
        ))}
      </div>
      <div className='flex justify-center mt-16'>
        <Image
          src='https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=800&q=80'
          alt='Couple walking together'
          width={600}
          height={400}
          className='rounded-xl shadow-lg object-cover'
        />
      </div>
    </div>
  </motion.section>
);

export default HowItWorks;

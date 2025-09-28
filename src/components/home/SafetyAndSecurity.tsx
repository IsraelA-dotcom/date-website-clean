'use client';

import { motion, Variants } from 'framer-motion';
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

const SafetyAndSecurity = () => {
  return (
    <motion.section
      className='bg-brand-cream py-20 pl-16'
      variants={sectionVariants}
      initial='hidden'
      whileInView='visible'
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className='container mx-auto px-6 flex flex-col md:flex-row items-center gap-10'>
        <div className='md:w-1/2'>
          <motion.div variants={itemVariants} className='text-center mb-16'>
            <h2 className='font-serif text-4xl text-brand-purple-dark mb-4'>
              Your Safety Is Our Priority
            </h2>
            <ul className='list-disc pl-6 text-lg text-brand-navy/80 mb-6 text-left'>
              <li>
                Secure Platform: We use advanced encryption and data protection
                protocols.
              </li>
              <li>
                Verified Profiles: Every profile is reviewed and verified for
                authenticity.
              </li>
              <li>
                Report & Block: Tools to report inappropriate behavior or block
                users.
              </li>
            </ul>
            <h3 className='font-bold text-brand-navy mb-2'>Top Safety Tips:</h3>
            <ul className='list-disc pl-6 text-brand-navy/80 mb-4 text-left'>
              <li>
                Protect Your Privacy: Avoid sharing sensitive information such
                as financial details, addresses, or personal identification.
              </li>
              <li>
                Take Your Time: Build trust by getting to know someone through
                messaging before arranging to meet.
              </li>
              <li>
                Meet in Public Places: Always choose a public location for the
                first meeting, and inform someone you trust about your plans.
              </li>
              <li>
                Trust Your Instincts: If something feels off, step back and
                reassess.
              </li>
            </ul>
            <p className='text-lg text-brand-navy/80'>
              Need assistance? Our support team is available 24/7 to help.
            </p>
          </motion.div>
        </div>
        <div className='md:w-1/2 flex justify-center'>
          <Image
            src='https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=80'
            alt='Couple feeling safe together'
            width={500}
            height={400}
            className='rounded-xl shadow-lg object-cover'
          />
        </div>
      </div>
    </motion.section>
  );
};

export default SafetyAndSecurity;

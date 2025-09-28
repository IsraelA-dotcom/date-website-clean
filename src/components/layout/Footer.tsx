'use client';

import Link from 'next/link';
import { FaTwitter, FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className='bg-brand-navy text-white pt-12 pb-6 border-t border-brand-purple-dark/20'>
      <div className='container mx-auto px-6'>
        <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-10 pb-10 border-b border-white/10'>
          {/* Logo and Social */}
          <div className='lg:col-span-2 flex flex-col gap-4'>
            <span className='text-2xl font-extrabold tracking-tight text-white'>
              Sugar Needs
            </span>
            <p className='text-sm text-white/80 max-w-xs mt-2'>
              Your premier destination for creating meaningful and mutually
              rewarding relationships. We bridge the gap between people who are
              ready to redefine the traditional relationship dynamic.
            </p>
            <div className='flex gap-4 mt-4'>
              <a
                href='#'
                title='Twitter'
                className='hover:text-pink-400 transition-colors'
              >
                <FaTwitter size={22} />
              </a>
              <a
                href='#'
                title='Instagram'
                className='hover:text-pink-400 transition-colors'
              >
                <FaInstagram size={22} />
              </a>
              <a
                href='#'
                title='LinkedIn'
                className='hover:text-pink-400 transition-colors'
              >
                <FaLinkedin size={22} />
              </a>
              <a
                href='#'
                title='YouTube'
                className='hover:text-pink-400 transition-colors'
              >
                <FaYoutube size={22} />
              </a>
            </div>
          </div>
          {/* Company Links */}
          <div>
            <h3 className='text-lg font-bold mb-4 text-white'>Company</h3>
            <ul className='space-y-2'>
              <li>
                <Link
                  href='/about'
                  className='hover:text-pink-400 transition-colors text-white/80'
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href='/how-it-works'
                  className='hover:text-pink-400 transition-colors text-white/80'
                >
                  How It Works
                </Link>
              </li>
              <li>
                <Link
                  href='/contact'
                  className='hover:text-pink-400 transition-colors text-white/80'
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
          {/* Support Links */}
          <div>
            <h3 className='text-lg font-bold mb-4 text-white'>Support</h3>
            <ul className='space-y-2'>
              <li>
                <Link
                  href='/faq'
                  className='hover:text-pink-400 transition-colors text-white/80'
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href='/safety'
                  className='hover:text-pink-400 transition-colors text-white/80'
                >
                  Safety & Security
                </Link>
              </li>
              <li>
                <Link
                  href='/membership'
                  className='hover:text-pink-400 transition-colors text-white/80'
                >
                  Membership Options
                </Link>
              </li>
            </ul>
          </div>
          {/* Legal Links */}
          <div>
            <h3 className='text-lg font-bold mb-4 text-white'>Legal</h3>
            <ul className='space-y-2'>
              <li>
                <Link
                  href='/privacy'
                  className='hover:text-pink-400 transition-colors text-white/80'
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href='/terms'
                  className='hover:text-pink-400 transition-colors text-white/80'
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href='/cookies'
                  className='hover:text-pink-400 transition-colors text-white/80'
                >
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className='flex flex-col md:flex-row items-center justify-between mt-8 gap-4'>
          <div className='text-sm text-white/70'>
            © {new Date().getFullYear()} Sugar Needs. All rights reserved.
          </div>
          <div className='flex gap-4 text-sm'>
            <Link
              href='/sitemap'
              className='hover:text-pink-400 transition-colors text-white/70'
            >
              Sitemap
            </Link>
            <Link
              href='/accessibility'
              className='hover:text-pink-400 transition-colors text-white/70'
            >
              Accessibility
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

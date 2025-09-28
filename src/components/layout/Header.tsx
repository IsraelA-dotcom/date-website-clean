'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';

interface HeaderProps {
  authButton: React.ReactNode;
}

const Header = ({ authButton }: HeaderProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-colors duration-500 ${
        isScrolled
          ? 'bg-brand-navy shadow-lg' // No border when scrolled
          : 'bg-transparent shadow-none' // No border at top
      }`}
    >
      <div className='container mx-auto flex items-center justify-between px-6 py-3'>
        {/* Logo */}
        <Link href='/' className='flex items-center gap-2'>
          <span className='text-2xl font-serif font-bold tracking-tight text-white drop-shadow'>
            Sugar Needs
          </span>
        </Link>
        {/* Desktop Navigation */}
        <nav className='hidden md:flex gap-8 items-center'>
          <Link
            href='/about'
            className='text-white/80 font-medium hover:text-pink-400 transition-colors'
          >
            About Us
          </Link>
          <Link
            href='/how-it-works'
            className='text-white/80 font-medium hover:text-pink-400 transition-colors'
          >
            How It Works
          </Link>
          <Link
            href='/safety'
            className='text-white/80 font-medium hover:text-pink-400 transition-colors'
          >
            Safety & Security
          </Link>
          <Link
            href='/membership'
            className='text-white/80 font-medium hover:text-pink-400 transition-colors'
          >
            Membership
          </Link>
          <Link
            href='/faq'
            className='text-white/80 font-medium hover:text-pink-400 transition-colors'
          >
            FAQ
          </Link>
          <Link
            href='/contact'
            className='text-white/80 font-medium hover:text-pink-400 transition-colors'
          >
            Contact
          </Link>
        </nav>
        {/* Auth Button & CTA */}
        <div className='hidden md:flex items-center gap-4'>
          {/* Wrap authButton in a span to allow custom styling */}
          <span className='login-btn-premium'>{authButton}</span>
          <Link href='/signup'>
            <button className='rounded-full bg-gradient-to-r from-purple-500 to-pink-600 px-7 py-2 font-bold text-white shadow-xl hover:scale-105 hover:shadow-2xl transition-transform duration-200'>
              Join Now
            </button>
          </Link>
        </div>
        {/* Mobile Menu Button */}
        <button
          className='md:hidden p-2 rounded-full bg-brand-navy/70 hover:bg-brand-navy/90 transition'
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <svg
              xmlns='http://www.w3.org/2000/svg'
              fill='none'
              viewBox='0 0 24 24'
              strokeWidth={2}
              stroke='currentColor'
              className='h-7 w-7 text-white'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                d='M6 18L18 6M6 6l12 12'
              />
            </svg>
          ) : (
            <svg
              xmlns='http://www.w3.org/2000/svg'
              fill='none'
              viewBox='0 0 24 24'
              strokeWidth={2}
              stroke='currentColor'
              className='h-7 w-7 text-white'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                d='M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5'
              />
            </svg>
          )}
        </button>
      </div>
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className='md:hidden bg-brand-navy/95 px-6 py-6 border-t border-brand-purple-dark/20 shadow-lg'>
          <nav className='flex flex-col gap-4 text-lg font-semibold'>
            <Link
              href='/about'
              onClick={() => setIsMobileMenuOpen(false)}
              className='text-white/90 hover:text-pink-400'
            >
              About Us
            </Link>
            <Link
              href='/how-it-works'
              onClick={() => setIsMobileMenuOpen(false)}
              className='text-white/90 hover:text-pink-400'
            >
              How It Works
            </Link>
            <Link
              href='/safety'
              onClick={() => setIsMobileMenuOpen(false)}
              className='text-white/90 hover:text-pink-400'
            >
              Safety & Security
            </Link>
            <Link
              href='/membership'
              onClick={() => setIsMobileMenuOpen(false)}
              className='text-white/90 hover:text-pink-400'
            >
              Membership
            </Link>
            <Link
              href='/faq'
              onClick={() => setIsMobileMenuOpen(false)}
              className='text-white/90 hover:text-pink-400'
            >
              FAQ
            </Link>
            <Link
              href='/contact'
              onClick={() => setIsMobileMenuOpen(false)}
              className='text-white/90 hover:text-pink-400'
            >
              Contact
            </Link>
            <div className='pt-4'>{authButton}</div>
            <Link href='/signup' onClick={() => setIsMobileMenuOpen(false)}>
              <button className='w-full rounded-full bg-gradient-to-r from-purple-500 to-pink-600 px-7 py-3 font-bold text-white shadow-xl mt-2'>
                Join Now
              </button>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;

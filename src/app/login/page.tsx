import { login, signInWithGoogle } from './actions';
import Link from 'next/link';

export default function LoginPage({
  searchParams,
}: {
  searchParams: { message: string };
}) {
  return (
    <main className='flex min-h-screen w-full items-center justify-center bg-brand-purple-dark px-4 py-12'>
      <div className='w-full max-w-md p-8 bg-white/90 rounded-2xl shadow-2xl border border-brand-purple/20 flex flex-col gap-8'>
        <div className='text-center'>
          <h1 className='text-3xl md:text-4xl font-serif font-bold text-brand-purple mb-2'>
            Sign In
          </h1>
          <p className='text-lg text-brand-purple/70 mb-6'>
            Welcome back! Please log in to your account.
          </p>
        </div>
        <form className='flex flex-col gap-6'>
          <div>
            <input
              id='email'
              name='email'
              type='email'
              autoComplete='email'
              required
              placeholder='Email Address'
              className='w-full px-5 py-3 rounded-lg bg-transparent border border-brand-purple/30 text-brand-purple placeholder-brand-purple/40 focus:outline-none focus:ring-2 focus:ring-pink-400 text-lg'
            />
          </div>
          <div>
            <input
              id='password'
              name='password'
              type='password'
              autoComplete='current-password'
              required
              placeholder='Password'
              className='w-full px-5 py-3 rounded-lg bg-transparent border border-brand-purple/30 text-brand-purple placeholder-brand-purple/40 focus:outline-none focus:ring-2 focus:ring-pink-400 text-lg'
            />
          </div>
          <button
            formAction={login}
            className='w-full rounded-full bg-gradient-to-r from-brand-purple to-pink-600 px-8 py-3 font-bold text-white text-lg shadow-xl hover:scale-105 hover:shadow-2xl transition-transform duration-200 focus:outline-none focus:ring-4 focus:ring-pink-300'
          >
            Continue
          </button>

          {searchParams?.message && (
            <p className='mt-2 p-3 bg-red-100 text-red-700 text-center rounded-md'>
              {searchParams.message}
            </p>
          )}
        </form>
        <div className='flex justify-between items-center mt-2'>
          <Link
            href='/signup'
            className='text-brand-purple hover:text-pink-600 font-semibold transition-colors'
          >
            Create an account
          </Link>
          <Link
            href='/'
            className='text-brand-purple/60 hover:text-pink-600 text-sm transition-colors'
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}

'use client'

import MultiStepSignUp from '@/components/auth/MultiStepSignUp';

/**
 * @name SignUpPage
 * @description The entry point for the new multi-step user registration process.
 */
const SignUpPage = () => {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-brand-purple-dark px-4 py-12">
      <MultiStepSignUp />
    </main>
  );
};

export default SignUpPage;

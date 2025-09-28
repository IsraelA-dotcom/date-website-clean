'use client'

import { Mail, ShieldCheck } from 'lucide-react';
import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { MultiStepFormData } from '@/lib/types';

interface Step3Props {
  register: UseFormRegister<MultiStepFormData>;
  errors: FieldErrors<MultiStepFormData>;
}


const Step3Account = ({ register, errors }: Step3Props) => {

  const inputStyles = "w-full rounded-lg border-2 border-purple-200/50 bg-transparent p-4 text-lg font-semibold text-white placeholder-purple-200/50 transition-colors focus:border-purple-400 focus:outline-none focus:ring-0";

  return (
    <div className="space-y-6 text-center">
      <h2 className="font-serif text-3xl font-bold text-white">Create Your Account</h2>
      <p className="text-purple-200/80">Let&apos;s get you set up with a secure account.</p>
      

            <div className="space-y-4">
        <div className="relative">
          <Mail className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-purple-200/50" size={20} />
          <input
            type="email"
            id="email"
            placeholder="Email Address"
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Please enter a valid email'
              }
            })}
            className={`${inputStyles} pl-12`}
          />
          {errors.email && <p className="mt-1 text-sm text-red-500 text-left pl-2">{errors.email.message}</p>}
        </div>
        <div className="relative">
          <ShieldCheck className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-purple-200/50" size={20} />
          <input
            type="password"
            id="password"
            placeholder="Password"
            {...register('password', {
              required: 'Password is required',
              minLength: {
                value: 8,
                message: 'Password must be at least 8 characters'
              }
            })}
            className={`${inputStyles} pl-12`}
          />
          {errors.password && <p className="mt-1 text-sm text-red-500 text-left pl-2">{errors.password.message}</p>}
        </div>
      </div>

    </div>
  )
}

export default Step3Account

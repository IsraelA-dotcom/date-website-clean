'use client'

import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { MultiStepFormData } from '@/lib/types';

interface Step8Props {
  register: UseFormRegister<MultiStepFormData>;
  errors: FieldErrors<MultiStepFormData>;
}

const Step8ProfileIntro = ({ register, errors }: Step8Props) => {

  const textAreaStyles = "w-full h-40 resize-none rounded-lg border-2 border-purple-200/20 bg-transparent p-4 text-lg font-semibold text-white placeholder-purple-200/50 transition-colors focus:border-purple-400 focus:outline-none focus:ring-0";

  return (
    <div className="text-center">
      <h2 className="font-serif text-3xl font-bold text-white">Introduce Yourself</h2>
      <p className="mt-2 text-purple-200/80">
        Write a brief intro. What makes you unique?
      </p>

      <div className="relative mt-8 max-w-lg mx-auto">
        <label htmlFor="profileIntro" className="sr-only">Profile Introduction</label>
        <textarea
          id="profileIntro"
          placeholder="Tell us a little about yourself..."
          {...register('profileIntro', {
            required: 'Introduction is required',
            minLength: {
              value: 50,
              message: 'Introduction must be at least 50 characters'
            },
            maxLength: {
              value: 300,
              message: 'Introduction must be 300 characters or less'
            }
          })}
          className={textAreaStyles}
          maxLength={300}
        />
        {errors.profileIntro && <p className="mt-2 text-sm text-red-500 text-left">{errors.profileIntro.message}</p>}
      </div>
    </div>
  )
}

export default Step8ProfileIntro

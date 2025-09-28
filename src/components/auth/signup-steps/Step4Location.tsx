'use client'

import { MapPin } from 'lucide-react';
import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { MultiStepFormData } from '@/lib/types';

interface Step4Props {
  register: UseFormRegister<MultiStepFormData>;
  errors: FieldErrors<MultiStepFormData>;
}

const Step4Location = ({ register, errors }: Step4Props) => {

  const inputStyles = "w-full rounded-lg border-2 border-purple-200/50 bg-transparent p-4 text-lg font-semibold text-white placeholder-purple-200/50 transition-colors focus:border-purple-400 focus:outline-none focus:ring-0 pl-12";

  return (
    <div className="text-center">
      <h2 className="font-serif text-3xl font-bold text-white">Where are you located?</h2>
      <p className="mt-2 text-purple-200/80">
        Your city helps us connect you with people in your area.
      </p>

      <div className="relative mt-8 max-w-sm mx-auto">
        <label htmlFor="location" className="sr-only">Location</label>
        <MapPin className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-purple-200/50" size={20} />
        <input
          type="text"
          id="location"
          placeholder="Enter your city"
          {...register('location', {
            required: 'Location is required',
            minLength: {
              value: 2,
              message: 'Location must be at least 2 characters'
            }
          })}
          className={inputStyles}
        />
        {errors.location && <p className="mt-2 text-sm text-red-500">{errors.location.message}</p>}
      </div>
    </div>
  )
}

export default Step4Location

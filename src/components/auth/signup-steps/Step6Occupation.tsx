'use client'

import { Briefcase, ChevronDown } from 'lucide-react';
import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { MultiStepFormData } from '@/lib/types';

interface Step6Props {
  register: UseFormRegister<MultiStepFormData>;
  errors: FieldErrors<MultiStepFormData>;
}

const Step6Occupation = ({ register, errors }: Step6Props) => {

  const jobOptions = [
    'Technology',
    'Finance',
    'Healthcare',
    'Education',
    'Entrepreneur',
    'Creative',
    'Hospitality',
    'Student',
    'Other',
  ];

  const baseStyles = "w-full rounded-lg border-2 border-purple-200/20 bg-transparent p-4 text-lg font-semibold text-white transition-colors focus:border-purple-400 focus:outline-none focus:ring-0";
  const selectStyles = `${baseStyles} appearance-none pl-12 pr-10`;

  return (
    <div className="text-center">
      <h2 className="font-serif text-3xl font-bold text-white">What is your occupation?</h2>
      <p className="mt-2 text-purple-200/80">
        Sharing your profession can be a great conversation starter.
      </p>

      <div className="relative mt-8 max-w-sm mx-auto">
        <label htmlFor="occupation" className="sr-only">Occupation</label>
        <Briefcase className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-purple-200/50" size={20} />
        <select
          id="occupation"
          defaultValue=""
          {...register('occupation', {
            required: 'Please select your occupation',
            validate: value => value !== "" || 'Please select your occupation'
          })}
          className={selectStyles}
        >
          <option value="" disabled>Select your occupation</option>
          {jobOptions.map((job) => (
            <option key={job} value={job} className="bg-brand-purple-dark text-white">
              {job}
            </option>
          ))}
        </select>
        {/* Dropdown Indicator */}
        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-purple-200/50" size={20} />
        {errors.occupation && <p className="mt-2 text-sm text-red-500">{errors.occupation.message}</p>}
      </div>
    </div>
  )
}

export default Step6Occupation

'use client'

import { UseFormRegister, FieldErrors, Control, useController } from 'react-hook-form';
import { MultiStepFormData } from '@/lib/types';

interface Step7Props {
  register: UseFormRegister<MultiStepFormData>;
  control: Control<MultiStepFormData>;
  errors: FieldErrors<MultiStepFormData>;
}

const relationshipGoals = ['Long-Term', 'Short-Term', 'Friendship', 'Unsure']

const Step7PartnerPreferences = ({ register, control, errors }: Step7Props) => {

  const { field: relationshipGoalField } = useController({
    name: 'relationshipGoal',
    control,
    rules: { required: 'Please select a relationship goal' }
  });

  const renderGoalButton = (value: string) => {
    const isSelected = relationshipGoalField.value === value;
    return (
      <button
        key={value}
        type="button"
        onClick={() => relationshipGoalField.onChange(value)}
        className={`rounded-full border-2 px-6 py-2 font-semibold transition-all duration-200 ${
          isSelected
            ? 'border-transparent bg-gradient-to-r from-purple-500 to-pink-600 text-white'
            : 'border-purple-200/20 bg-transparent text-purple-200 hover:border-purple-400 hover:bg-white/5'
        }`}
      >
        {value}
      </button>
    )
  }

  const inputStyles = "w-full rounded-lg border-2 border-purple-200/20 bg-transparent p-4 text-center text-lg font-semibold text-white placeholder-purple-200/50 transition-colors focus:border-purple-400 focus:outline-none focus:ring-0";

  return (
    <div className="space-y-8 text-center">
      <div>
        <h2 className="font-serif text-3xl font-bold text-white">Who are you looking for?</h2>
        <p className="mt-2 text-purple-200/80">Help us find your ideal partner by specifying your preferences.</p>
      </div>

      <div>
        <h3 className="font-serif text-xl font-bold text-white">Age Range</h3>
        <div className="mt-4 flex items-center justify-center gap-4">
          <div className="w-24">
            <input
              type="number"
              placeholder="Min"
              {...register('partnerMinAge', {
                required: 'Minimum age is required',
                pattern: {
                  value: /^\d+$/,
                  message: 'Must be a number'
                },
                min: {
                  value: 18,
                  message: 'Minimum age must be at least 18'
                }
              })}
              className={inputStyles}
            />
          </div>
          <span className="text-xl font-bold text-purple-200/80">to</span>
          <div className="w-24">
            <input
              type="number"
              placeholder="Max"
              {...register('partnerMaxAge', {
                required: 'Maximum age is required',
                pattern: {
                  value: /^\d+$/,
                  message: 'Must be a number'
                },
                min: {
                  value: 18,
                  message: 'Maximum age must be at least 18'
                }
              })}
              className={inputStyles}
            />
          </div>
        </div>
        {errors.partnerMinAge && <p className="mt-2 text-sm text-red-500">{errors.partnerMinAge.message}</p>}
        {errors.partnerMaxAge && !errors.partnerMinAge && <p className="mt-2 text-sm text-red-500">{errors.partnerMaxAge.message}</p>}
      </div>

      <div>
        <h3 className="font-serif text-xl font-bold text-white">Relationship Goal</h3>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          {relationshipGoals.map((goal) => renderGoalButton(goal))}
        </div>
        {errors.relationshipGoal && <p className="mt-2 text-sm text-red-500">{errors.relationshipGoal.message}</p>}
      </div>
    </div>
  )
}

export default Step7PartnerPreferences

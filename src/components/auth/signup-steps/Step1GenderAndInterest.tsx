'use client';
import { useController, Control, FieldErrors, useForm } from 'react-hook-form';
import { useEffect } from 'react';
import { MultiStepFormData } from '@/lib/types';
import useSignupForm from '@/hooks/useSignupForm';

interface StepProps {
  formData: MultiStepFormData;
  updateFormData: (data: Partial<MultiStepFormData>) => void;
}

const Step1GenderAndInterest = ({ formData, updateFormData }: StepProps) => {
  const { control } = useForm();

  const { field: genderField } = useController({
    name: 'gender',
    control: control,
    rules: { required: 'Please select your gender' },
  });

  const { field: interestedInField } = useController({
    name: 'interestedIn',
    control: control,
    rules: { required: 'Please select who you are interested in' },
  });

  const { goToStep } = useSignupForm();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    goToStep(2);
  };

  // Automatically sync "Interested In" based on selected gender
  useEffect(() => {
    const gender = genderField.value;
    if (gender === 'Male' && interestedInField.value !== 'Females') {
      interestedInField.onChange('Females');
    } else if (gender === 'Female' && interestedInField.value !== 'Males') {
      interestedInField.onChange('Males');
    }
  }, [genderField.value]);

  const renderButton = (
    field: typeof genderField | typeof interestedInField,
    value: string,
  ) => {
    const isSelected = field.value === value;
    return (
      <button
        type='button'
        onClick={() => field.onChange(value)}
        className={`w-full rounded-lg border-2 py-4 text-center font-semibold transition-all duration-200 ${
          isSelected
            ? 'border-transparent bg-gradient-to-r from-purple-500 to-pink-600 text-white'
            : 'border-purple-200/20 bg-transparent text-purple-200 hover:border-purple-400 hover:bg-white/5'
        }`}
      >
        {value}
      </button>
    );
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className='space-y-8 text-center'>
        <div>
          <h2 className='font-serif text-3xl font-bold text-white'>
            I am a...
          </h2>
          <p className='mt-2 text-purple-200/80'>
            This helps us find the right matches for you.
          </p>
          <div className='mt-6 grid grid-cols-2 gap-4'>
            {renderButton(genderField, 'Male')}
            {renderButton(genderField, 'Female')}
          </div>
          {genderField.error && (
            <p className='mt-2 text-sm text-red-500'>
              {genderField.error.message}
            </p>
          )}
        </div>

        <div>
          <h2 className='font-serif text-3xl font-bold text-white'>
            Interested in...
          </h2>
          <p className='mt-2 text-purple-200/80'>
            Let us know who you're looking to connect with.
          </p>
          <div className='mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3'>
            {renderButton(interestedInField, 'Females')}
            {renderButton(interestedInField, 'Males')}
            {renderButton(interestedInField, 'Everyone')}
          </div>
          {interestedInField.error && (
            <p className='mt-2 text-sm text-red-500'>
              {interestedInField.error.message}
            </p>
          )}
        </div>
      </div>
    </form>
  );
};

export default Step1GenderAndInterest;

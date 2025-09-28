'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import { completeMultiStepSignup } from '@/app/signup/actions';
import {
  step1Schema,
  step2Schema,
  step3Schema,
  step4Schema,
  step5Schema,
  step6Schema,
  step7Schema,
  step8Schema,
  step9Schema,
  step10Schema,
} from '@/lib/validationSchemas';
import { MultiStepFormData } from '@/lib/types';
import Step1GenderAndInterest from './signup-steps/Step1GenderAndInterest';
import Step2Birthday from './signup-steps/Step2Birthday';
import Step3Account from './signup-steps/Step3Account';
import Step4Location from './signup-steps/Step4Location';
import Step5Lifestyle from './signup-steps/Step5Lifestyle';
import Step6Occupation from './signup-steps/Step6Occupation';
import Step7PartnerPreferences from './signup-steps/Step7PartnerPreferences';
import Step8ProfileIntro from './signup-steps/Step8ProfileIntro';
import Step9PhotoUploads from './signup-steps/Step9PhotoUploads';
import Step10FaceVerification from './signup-steps/Step10FaceVerification';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

const TOTAL_STEPS = 10;

const MultiStepSignUp = () => {
  const router = useRouter();

  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors },
    watch,
    control,
  } = useForm<MultiStepFormData>({
    // The resolver is now more complex, so we handle it inside handleNext
    defaultValues: {
      gender: '',
      interestedIn: '',
      birthDay: '',
      birthMonth: '',
      birthYear: '',
      email: '',
      password: '',
      location: '',
      smoking: '',
      drinking: '',
      occupation: '',
      partnerMinAge: '18',
      partnerMaxAge: '35',
      relationshipGoal: '',
      profileIntro: '',
      photos: [],
    },
  });

  const formData = watch(); // To pass current data to children if needed

  const processForm = async (data: MultiStepFormData) => {
    setIsLoading(true);
    setError(null);

    // This will be updated to handle file uploads correctly with react-hook-form
    const formDataToSubmit = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (key === 'photos' && Array.isArray(value)) {
        value.forEach((file) => {
          formDataToSubmit.append('photos', file);
        });
      } else if (value !== null && value !== undefined) {
        formDataToSubmit.append(key, String(value));
      }
    });
    const result = await completeMultiStepSignup(formDataToSubmit);

    setIsLoading(false);

    // 4. Handle the result
    if (result.success) {
      setCurrentStep(currentStep + 1); // Move to the final verification screen
    } else {
      setError(result.error || 'An unexpected error occurred.');
    }
  };

  const handleNext = async () => {
    let fieldsToValidate: (keyof MultiStepFormData)[] = [];
    switch (currentStep) {
      case 1:
        fieldsToValidate = Object.keys(
          step1Schema.shape,
        ) as (keyof MultiStepFormData)[];
        break;
      case 2:
        fieldsToValidate = Object.keys(
          step2Schema.shape,
        ) as (keyof MultiStepFormData)[];
        break;
      case 3:
        fieldsToValidate = Object.keys(
          step3Schema.shape,
        ) as (keyof MultiStepFormData)[];
        break;
      case 4:
        fieldsToValidate = Object.keys(
          step4Schema.shape,
        ) as (keyof MultiStepFormData)[];
        break;
      case 5:
        fieldsToValidate = Object.keys(
          step5Schema.shape,
        ) as (keyof MultiStepFormData)[];
        break;
      case 6:
        fieldsToValidate = Object.keys(
          step6Schema.shape,
        ) as (keyof MultiStepFormData)[];
        break;
      case 7:
        fieldsToValidate = Object.keys(
          step7Schema.shape,
        ) as (keyof MultiStepFormData)[];
        break;
      case 8:
        fieldsToValidate = Object.keys(
          step8Schema.shape,
        ) as (keyof MultiStepFormData)[];
        break;
      case 9:
        fieldsToValidate = Object.keys(
          step9Schema.shape,
        ) as (keyof MultiStepFormData)[];
        break;
      case 10:
        fieldsToValidate = Object.keys(
          step10Schema.shape,
        ) as (keyof MultiStepFormData)[];
        break;
      default:
        break;
    }

    // Trigger validation for the current step's fields
    const isValid = await trigger(fieldsToValidate);
    if (isValid) {
      setCurrentStep((step) => Math.min(step + 1, TOTAL_STEPS));
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const progressPercentage = ((currentStep - 1) / (TOTAL_STEPS - 1)) * 100;

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1GenderAndInterest control={control} errors={errors} />;
      case 2:
        return <Step2Birthday control={control} errors={errors} />;
      case 3:
        return <Step3Account register={register} errors={errors} />;
      case 4:
        return <Step4Location register={register} errors={errors} />;
      case 5:
        return <Step5Lifestyle control={control} errors={errors} />;
      case 6:
        return <Step6Occupation register={register} errors={errors} />;
      case 7:
        return (
          <Step7PartnerPreferences
            register={register}
            control={control}
            errors={errors}
          />
        );
      case 8:
        return <Step8ProfileIntro register={register} errors={errors} />;
      case 9:
        return (
          <Step9PhotoUploads control={control} errors={errors} watch={watch} />
        );
      case 10:
        return (
          <Step10FaceVerification
            control={control}
            errors={errors}
            formData={formData}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className='w-full max-w-2xl rounded-2xl border border-purple-200/10 bg-white/5 p-8 shadow-2xl backdrop-blur-lg'>
      <div className='mb-8 text-center'>
        <p className='text-sm font-semibold uppercase tracking-wider text-purple-300'>
          Sign Up
        </p>
        <div className='relative mt-4 h-2 w-full rounded-full bg-purple-900/50'>
          <div
            className='absolute left-0 top-0 h-2 rounded-full bg-gradient-to-r from-purple-400 to-pink-500 transition-all duration-500 ease-in-out'
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>

      {error && (
        <div className='mb-4 rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-700'>
          <p className='font-semibold'>Error</p>
          <p>{error}</p>
        </div>
      )}

      <AnimatePresence mode='wait'>
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
          className='min-h-[300px]'
        >
          {renderStep()}
        </motion.div>
      </AnimatePresence>

      {/* Hide buttons on the final verification screen */}
      {currentStep < TOTAL_STEPS && !isLoading && (
        <div className='mt-8 flex items-center justify-between'>
          {currentStep > 1 ? (
            <button
              onClick={handleBack}
              className='rounded-full px-6 py-2 text-sm font-semibold text-purple-200 transition-colors hover:bg-white/10'
            >
              Back
            </button>
          ) : (
            <div></div> // Placeholder to keep the 'Continue' button to the right
          )}
          <button
            onClick={
              currentStep === TOTAL_STEPS
                ? handleSubmit(processForm)
                : handleNext
            }
            disabled={isLoading}
            className='ml-auto flex items-center justify-center rounded-full bg-gradient-to-r from-purple-500 to-pink-600 px-10 py-3 font-semibold text-white shadow-lg transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50'
          >
            {isLoading
              ? 'Submitting...'
              : currentStep === TOTAL_STEPS
              ? 'Create Account'
              : 'Continue'}
          </button>
        </div>
      )}
    </div>
  );
};

export default MultiStepSignUp;

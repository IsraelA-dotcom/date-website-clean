'use client'

import { notFound } from 'next/navigation';
import useSignupForm from '@/hooks/useSignupForm';
import Step1GenderAndInterest from '@/components/auth/signup-steps/Step1GenderAndInterest';
import Step2Birthday from '@/components/auth/signup-steps/Step2Birthday';
import Step3Account from '@/components/auth/signup-steps/Step3Account';
import Step4Location from '@/components/auth/signup-steps/Step4Location';
import Step5Lifestyle from '@/components/auth/signup-steps/Step5Lifestyle';
import Step6Occupation from '@/components/auth/signup-steps/Step6Occupation';
import Step7PartnerPreferences from '@/components/auth/signup-steps/Step7PartnerPreferences';
import Step8ProfileIntro from '@/components/auth/signup-steps/Step8ProfileIntro';
import Step9PhotoUploads from '@/components/auth/signup-steps/Step9PhotoUploads';
import Step10FaceVerification from '@/components/auth/signup-steps/Step10FaceVerification';

export default function SignupStepPage({
  params,
}: {
  params: { stepId: string };
}) {
  const stepId = parseInt(params.stepId);
  const { formData, updateFormData } = useSignupForm();

  if (isNaN(stepId) || stepId < 1 || stepId > 10) {
    return notFound();
  }

  const renderStep = () => {
    switch (stepId) {
      case 1:
        return (
          <Step1GenderAndInterest
            formData={formData}
            updateFormData={updateFormData}
          />
        );
      case 2:
        return (
          <Step2Birthday formData={formData} updateFormData={updateFormData} />
        );
      case 3:
        return (
          <Step3Account formData={formData} updateFormData={updateFormData} />
        );
      case 4:
        return (
          <Step4Location formData={formData} updateFormData={updateFormData} />
        );
      case 5:
        return (
          <Step5Lifestyle formData={formData} updateFormData={updateFormData} />
        );
      case 6:
        return (
          <Step6Occupation
            formData={formData}
            updateFormData={updateFormData}
          />
        );
      case 7:
        return (
          <Step7PartnerPreferences
            formData={formData}
            updateFormData={updateFormData}
          />
        );
      case 8:
        return (
          <Step8ProfileIntro
            formData={formData}
            updateFormData={updateFormData}
          />
        );
      case 9:
        return (
          <Step9PhotoUploads
            formData={formData}
            updateFormData={updateFormData}
          />
        );
      case 10:
        return (
          <Step10FaceVerification
            formData={formData}
            updateFormData={updateFormData}
          />
        );
      default:
        return notFound();
    }
  };

  return (
    <main className='flex min-h-screen w-full items-center justify-center bg-brand-purple-dark px-4 py-12'>
      {renderStep()}
    </main>
  );
}

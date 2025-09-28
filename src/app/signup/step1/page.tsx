'use client'

import Step1GenderAndInterest from '@/components/auth/signup-steps/Step1GenderAndInterest';
import useSignupForm from '@/hooks/useSignupForm';

export default function Step1Page() {
  const { formData, updateFormData } = useSignupForm();
  return <Step1GenderAndInterest formData={formData} updateFormData={updateFormData} />;
}

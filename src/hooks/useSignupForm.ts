'use client'

import { useState } from 'react';
import type { MultiStepFormData } from '@/lib/types';

export const useSignupForm = () => {
  const [formData, setFormData] = useState<MultiStepFormData>(() => {
    if (typeof window !== 'undefined') {
      const savedData = localStorage.getItem('signupFormData');
      return savedData ? JSON.parse(savedData) : {};
    }
    return {};
  });

  const [currentStep, setCurrentStep] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const savedStep = localStorage.getItem('signupCurrentStep');
      return savedStep ? parseInt(savedStep) : 1;
    }
    return 1;
  });

  const updateFormData = (newData: Partial<MultiStepFormData>) => {
    const updatedData = { ...formData, ...newData };
    setFormData(updatedData);
    localStorage.setItem('signupFormData', JSON.stringify(updatedData));
  };

  const goToStep = (step: number) => {
    setCurrentStep(step);
    localStorage.setItem('signupCurrentStep', step.toString());
  };

  return { formData, currentStep, updateFormData, goToStep };
};

export default useSignupForm;
